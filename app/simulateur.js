(()=>{var Rl="170";var hu=0,sc=1,uu=2;var ph=1,Cl=2,Pn=3,ni=0,Gt=1,on=2,Qn=0,Ji=1,rc=2,ac=3,oc=4,du=5,xi=100,fu=101,pu=102,mu=103,gu=104,xu=200,vu=201,yu=202,_u=203,co=204,ho=205,bu=206,Mu=207,Su=208,Eu=209,wu=210,Tu=211,Au=212,Ru=213,Cu=214,uo=0,fo=1,po=2,es=3,mo=4,go=5,xo=6,vo=7,mh=0,Pu=1,Iu=2,ei=0,Lu=1,Du=2,Uu=3,Pl=4,Nu=5,Ou=6,ku=7;var gh=300,ts=301,ns=302,yo=303,_o=304,ra=306,Ps=1e3,yi=1001,bo=1002,cn=1003,Fu=1004;var Ks=1005;var xn=1006,Pa=1007;var _i=1008;var On=1009,xh=1010,vh=1011,Is=1012,Il=1013,bi=1014,Dn=1015,Os=1016,Ll=1017,Dl=1018,is=1020,yh=35902,_h=1021,bh=1022,ln=1023,Mh=1024,Sh=1025,Ki=1026,ss=1027,Eh=1028,Ul=1029,wh=1030,Nl=1031;var Ol=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,Mo=35840,So=35841,Eo=35842,wo=35843,To=36196,Ao=37492,Ro=37496,Co=37808,Po=37809,Io=37810,Lo=37811,Do=37812,Uo=37813,No=37814,Oo=37815,ko=37816,Fo=37817,zo=37818,Bo=37819,Ho=37820,Vo=37821,Ir=36492,Go=36494,Wo=36495,Th=36283,qo=36284,Xo=36285,$o=36286;var Dr=2300,Yo=2301,Ia=2302,lc=2400,cc=2401,hc=2402;var zu=3200,Bu=3201;var Ah=0,Hu=1,jn="",Ut="srgb",hs="srgb-linear",aa="linear",rt="srgb";var Ii=7680;var uc=519,Vu=512,Gu=513,Wu=514,Rh=515,qu=516,Xu=517,$u=518,Yu=519,Zo=35044;var dc="300 es",Un=2e3,Ur=2001,ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lr=Math.PI/180,Jo=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function Zu(i,e){return(i%e+e)%e}function La(i,e,t){return(1-t)*i+t*e}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function at(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],S=s[1],E=s[4],b=s[7],N=s[2],T=s[5],C=s[8];return r[0]=a*x+o*S+c*N,r[3]=a*m+o*E+c*T,r[6]=a*f+o*b+c*C,r[1]=l*x+h*S+u*N,r[4]=l*m+h*E+u*T,r[7]=l*f+h*b+u*C,r[2]=d*x+p*S+g*N,r[5]=d*m+p*E+g*T,r[8]=d*f+p*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Da=new He;function Ch(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=Nr("canvas");return i.style.display="block",i}var fc={};function As(i){i in fc||(fc[i]=!0,console.warn(i))}function Ku(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ju(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pc=[.64,.33,.3,.6,.15,.06],mc=[.2126,.7152,.0722],gc=[.3127,.329],xc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[hs]:{primaries:pc,whitePoint:gc,transfer:aa,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:mc,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:pc,whitePoint:gc,transfer:rt,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:mc,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});var Li,Ko=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=Nr("canvas")),Li.width=e.width,Li.height=e.height;let n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ua(s[a].image)):r.push(Ua(s[a]))}else r=Ua(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var td=0,Yt=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=xn,a=_i,o=ln,c=On,l=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ti(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=gh;Yt.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,b=(p+1)/2,N=(f+1)/2,T=(h+d)/4,C=(u+x)/4,U=(g+m)/4;return E>b&&E>N?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=C/n):b>N?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=U/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=C/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Or(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*x,S=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let N=Math.sqrt(E),T=Math.atan2(N,f*S);m=Math.sin(m*T)/N,o=Math.sin(o*T)/N}let b=o*S;if(c=c*m+d*b,l=l*m+p*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new A,yc=new Nt,Fn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(e.matrixWorld),this.union(js)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),Qs.subVectors(this.max,ys),Di.subVectors(e.a,ys),Ui.subVectors(e.b,ys),Ni.subVectors(e.c,ys),Xn.subVectors(Ui,Di),$n.subVectors(Ni,Ui),hi.subVectors(Di,Ni);let t=[0,-Xn.z,Xn.y,0,-$n.z,$n.y,0,-hi.z,hi.y,Xn.z,0,-Xn.x,$n.z,0,-$n.x,hi.z,0,-hi.x,-Xn.y,Xn.x,0,-$n.y,$n.x,0,-hi.y,hi.x,0];return!Oa(t,Di,Ui,Ni,Qs)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,Di,Ui,Ni,Qs))?!1:(er.crossVectors(Xn,$n),t=[er.x,er.y,er.z],Oa(t,Di,Ui,Ni,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wn=[new A,new A,new A,new A,new A,new A,new A,new A],sn=new A,js=new Fn,Di=new A,Ui=new A,Ni=new A,Xn=new A,$n=new A,hi=new A,ys=new A,Qs=new A,er=new A,ui=new A;function Oa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=e.dot(ui),l=t.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nd=new Fn,_s=new A,ka=new A,rs=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(ka)),this.expandByPoint(_s.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new A,Fa=new A,tr=new A,Yn=new A,za=new A,nr=new A,Ba=new A,Ls=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tr),o=Yn.dot(this.direction),c=-Yn.dot(tr),l=Yn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(tr,d),p}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,s,r){za.subVectors(t,e),nr.subVectors(n,e),Ba.crossVectors(za,nr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,e);let c=o*this.direction.dot(nr.crossVectors(Yn,nr));if(c<0)return null;let l=o*this.direction.dot(za.cross(Yn));if(l<0||c+l>a)return null;let h=-o*Yn.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,x,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(id,e,sd)}lookAt(e,t,n){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Zn.crossVectors(n,qt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Zn.crossVectors(n,qt)),Zn.normalize(),ir.crossVectors(qt,Zn),s[0]=Zn.x,s[4]=ir.x,s[8]=qt.x,s[1]=Zn.y,s[5]=ir.y,s[9]=qt.y,s[2]=Zn.z,s[6]=ir.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],S=n[3],E=n[7],b=n[11],N=n[15],T=s[0],C=s[4],U=s[8],M=s[12],_=s[1],P=s[5],B=s[9],k=s[13],H=s[2],K=s[6],W=s[10],te=s[14],V=s[3],se=s[7],fe=s[11],Ee=s[15];return r[0]=a*T+o*_+c*H+l*V,r[4]=a*C+o*P+c*K+l*se,r[8]=a*U+o*B+c*W+l*fe,r[12]=a*M+o*k+c*te+l*Ee,r[1]=h*T+u*_+d*H+p*V,r[5]=h*C+u*P+d*K+p*se,r[9]=h*U+u*B+d*W+p*fe,r[13]=h*M+u*k+d*te+p*Ee,r[2]=g*T+x*_+m*H+f*V,r[6]=g*C+x*P+m*K+f*se,r[10]=g*U+x*B+m*W+f*fe,r[14]=g*M+x*k+m*te+f*Ee,r[3]=S*T+E*_+b*H+N*V,r[7]=S*C+E*P+b*K+N*se,r[11]=S*U+E*B+b*W+N*fe,r[15]=S*M+E*k+b*te+N*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+x*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],S=u*m*l-x*d*l+x*c*p-o*m*p-u*c*f+o*d*f,E=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,b=h*x*l-g*u*l+g*o*p-a*x*p-h*o*f+a*u*f,N=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,T=t*S+n*E+s*b+r*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=S*C,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*C,e[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*f+n*c*f)*C,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*C,e[4]=E*C,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*C,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*C,e[8]=b*C,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*C,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*f+t*o*f)*C,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*C,e[12]=N*C,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,S=c*l,E=c*h,b=c*u,N=n.x,T=n.y,C=n.z;return s[0]=(1-(x+f))*N,s[1]=(p+b)*N,s[2]=(g-E)*N,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(d+f))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+E)*C,s[9]=(m-S)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],rn.copy(this);let l=1/r,h=1/a,u=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Un){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Un)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,p=(n+s)*h,g,x;if(o===Un)g=(a+r)*u,x=-2*u;else if(o===Ur)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oi=new A,rn=new lt,id=new A(0,0,0),sd=new A(1,1,1),Zn=new A,ir=new A,qt=new A,_c=new lt,bc=new Nt,en=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rd=0,Mc=new A,ki=new Nt,An=new lt,sr=new A,bs=new A,ad=new A,od=new Nt,Sc=new A(1,0,0),Ec=new A(0,1,0),wc=new A(0,0,1),Tc={type:"added"},ld={type:"removed"},Fi={type:"childadded",child:null},Ha={type:"childremoved",child:null},wt=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new en,n=new Nt,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new He}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(bs,sr,this.up):An.lookAt(sr,bs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(An),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ld),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new A(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new A,Rn=new A,Va=new A,Cn=new A,zi=new A,Bi=new A,Ac=new A,Ga=new A,Wa=new A,qa=new A,Xa=new bt,$a=new bt,Ya=new bt,Ln=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),an.subVectors(e,t),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){an.subVectors(s,t),Rn.subVectors(n,t),Va.subVectors(e,t);let a=an.dot(an),o=an.dot(Rn),c=an.dot(Va),l=Rn.dot(Rn),h=Rn.dot(Va),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(a,Cn.y),c.addScaledVector(o,Cn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xa.setScalar(0),$a.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),Ya.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xa,r.x),a.addScaledVector($a,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(e,t,n,s){return an.subVectors(n,t),Rn.subVectors(e,t),an.cross(Rn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),an.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),Bi.subVectors(r,n),Ga.subVectors(e,n);let c=zi.dot(Ga),l=Bi.dot(Ga);if(c<=0&&l<=0)return t.copy(n);Wa.subVectors(e,s);let h=zi.dot(Wa),u=Bi.dot(Wa);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(zi,a);qa.subVectors(e,r);let p=zi.dot(qa),g=Bi.dot(qa);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Bi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ac.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Ac,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(zi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Zu(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Za(a,r,e+1/3),this.g=Za(a,r,e),this.b=Za(a,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ke.fromWorkingColorSpace(Dt.copy(this),e),Math.round(Vt(Dt.r*255,0,255))*65536+Math.round(Vt(Dt.g*255,0,255))*256+Math.round(Vt(Dt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ut){Ke.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(rr);let n=La(Jn.h,rr.h,t),s=La(Jn.s,rr.s,t),r=La(Jn.l,rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new qe;qe.NAMES=Ph;var cd=0,zn=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ti(),this.name="",this.blending=Ji,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends zn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new A,ar=new Fe,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zo&&(e.usage=this.usage),e}};var Fr=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},hd=0,Qt=new lt,Ja=new wt,Hi=new A,Xt=new Fn,Ms=new Fn,Ct=new A,Bt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ch(e)?zr:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Xt.min,Ms.min),Xt.expandByPoint(Ct),Ct.addVectors(Xt.max,Ms.max),Xt.expandByPoint(Ct)):(Xt.expandByPoint(Ms.min),Xt.expandByPoint(Ms.max))}Xt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ct.fromBufferAttribute(o,l),c&&(Hi.fromBufferAttribute(e,l),Ct.add(Hi)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new A,c[U]=new A;let l=new A,h=new A,u=new A,d=new Fe,p=new Fe,g=new Fe,x=new A,m=new A;function f(U,M,_){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[U].add(x),o[M].add(x),o[_].add(x),c[U].add(m),c[M].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,M=S.length;U<M;++U){let _=S[U],P=_.start,B=_.count;for(let k=P,H=P+B;k<H;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new A,b=new A,N=new A,T=new A;function C(U){N.fromBufferAttribute(s,U),T.copy(N);let M=o[U];E.copy(M),E.sub(N.multiplyScalar(N.dot(M))).normalize(),b.crossVectors(T,M);let P=b.dot(c[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,P)}for(let U=0,M=S.length;U<M;++U){let _=S[U],P=_.start,B=_.count;for(let k=P,H=P+B;k<H;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new $t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new lt,di=new Ls,or=new rs,Cc=new A,lr=new A,cr=new A,hr=new A,Ka=new A,ur=new A,Pc=new A,dr=new A,re=class extends wt{constructor(e=new Bt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ka.fromBufferAttribute(u,e),a?ur.addScaledVector(Ka,h):ur.addScaledVector(Ka.sub(t),h))}t.add(ur)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(or.containsPoint(di.origin)===!1&&(di.intersectSphere(or,Cc)===null||di.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),di.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,N=E;b<N;b+=3){let T=o.getX(b),C=o.getX(b+1),U=o.getX(b+2);s=fr(this,f,e,n,l,h,u,T,C,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let S=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=fr(this,a,e,n,l,h,u,S,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,N=E;b<N;b+=3){let T=b,C=b+1,U=b+2;s=fr(this,f,e,n,l,h,u,T,C,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let S=m,E=m+1,b=m+2;s=fr(this,a,e,n,l,h,u,S,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ud(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ni,o),c===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(dr);return l<t.near||l>t.far?null:{distance:l,point:dr.clone(),object:i}}function fr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,lr),i.getVertexPosition(c,cr),i.getVertexPosition(l,hr);let h=ud(i,e,t,n,lr,cr,hr,Pc);if(h){let u=new A;Ln.getBarycoord(Pc,lr,cr,hr,u),s&&(h.uv=Ln.getInterpolatedAttribute(s,o,c,l,u,new Fe)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,c,l,u,new Fe)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};Ln.getNormal(lr,cr,hr,d.normal),h.face=d,h.barycoord=u}return h}var Pt=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(x,m,f,S,E,b,N,T,C,U,M){let _=b/C,P=N/U,B=b/2,k=N/2,H=T/2,K=C+1,W=U+1,te=0,V=0,se=new A;for(let fe=0;fe<W;fe++){let Ee=fe*P-k;for(let Ie=0;Ie<K;Ie++){let tt=Ie*_-B;se[x]=tt*S,se[m]=Ee*E,se[f]=H,l.push(se.x,se.y,se.z),se[x]=0,se[m]=0,se[f]=T>0?1:-1,h.push(se.x,se.y,se.z),u.push(Ie/C),u.push(1-fe/U),te+=1}}for(let fe=0;fe<U;fe++)for(let Ee=0;Ee<C;Ee++){let Ie=d+Ee+K*fe,tt=d+Ee+K*(fe+1),q=d+(Ee+1)+K*(fe+1),ne=d+(Ee+1)+K*fe;c.push(Ie,tt,ne),c.push(tt,q,ne),V+=6}o.addGroup(p,V,M),p+=V,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var fd={clone:as,merge:kt},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends zn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Un}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new A,Ic=new Fe,Lc=new Fe,Ft=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Lc),t.subVectors(Lc,Ic)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vi=-90,Gi=1,el=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Vi,Gi,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Vi,Gi,e,t);r.layers=this.layers,this.add(r);let a=new Ft(Vi,Gi,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Vi,Gi,e,t);o.layers=this.layers,this.add(o);let c=new Ft(Vi,Gi,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Vi,Gi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hr=class extends Yt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ts,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Qn});r.uniforms.tEquirect.value=t;let a=new re(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=xn),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ja=new A,gd=new A,xd=new He,In=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ja.subVectors(n,t).cross(gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xd.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new rs,pr=new A,Us=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],S=s[13],E=s[14],b=s[15];if(n[0].setComponents(c-r,d-l,m-p,b-f).normalize(),n[1].setComponents(c+r,d+l,m+p,b+f).normalize(),n[2].setComponents(c+a,d+h,m+g,b+S).normalize(),n[3].setComponents(c-a,d-h,m-g,b-S).normalize(),n[4].setComponents(c-o,d-u,m-x,b-E).normalize(),t===Un)n[5].setComponents(c+o,d+u,m+x,b+E).normalize();else if(t===Ur)n[5].setComponents(o,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pr.x=s.normal.x>0?e.max.x:e.min.x,pr.y=s.normal.y>0?e.max.y:e.min.y,pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let S=f*d-a;for(let E=0;E<l;E++){let b=E*u-r;g.push(b,-S,0),x.push(0,0,1),m.push(E/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<o;S++){let E=S+l*f,b=S+l*(f+1),N=S+1+l*(f+1),T=S+1+l*f;p.push(E,b,T),p.push(b,N,T)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,of=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,vf=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`#ifdef USE_MORPHTARGETS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,Xp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,Kp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:yd,alphahash_pars_fragment:_d,alphamap_fragment:bd,alphamap_pars_fragment:Md,alphatest_fragment:Sd,alphatest_pars_fragment:Ed,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Id,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:kd,color_fragment:Fd,color_pars_fragment:zd,color_pars_vertex:Bd,color_vertex:Hd,common:Vd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:qd,displacementmap_vertex:Xd,emissivemap_fragment:$d,emissivemap_pars_fragment:Yd,colorspace_fragment:Zd,colorspace_pars_fragment:Jd,envmap_fragment:Kd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:ef,envmap_physical_pars_fragment:df,envmap_vertex:tf,fog_vertex:nf,fog_pars_vertex:sf,fog_fragment:rf,fog_pars_fragment:af,gradientmap_pars_fragment:of,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:hf,lights_pars_begin:uf,lights_toon_fragment:ff,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:xf,lights_physical_pars_fragment:vf,lights_fragment_begin:yf,lights_fragment_maps:_f,lights_fragment_end:bf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:Ef,logdepthbuf_vertex:wf,map_fragment:Tf,map_pars_fragment:Af,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:If,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:Uf,morphtarget_pars_vertex:Nf,morphtarget_vertex:Of,normal_fragment_begin:kf,normal_fragment_maps:Ff,normal_pars_fragment:zf,normal_pars_vertex:Bf,normal_vertex:Hf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:qf,iridescence_pars_fragment:Xf,opaque_fragment:$f,packing:Yf,premultiplied_alpha_fragment:Zf,project_vertex:Jf,dithering_fragment:Kf,dithering_pars_fragment:jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:op,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:xp,worldpos_vertex:vp,background_vert:yp,background_frag:_p,backgroundCube_vert:bp,backgroundCube_frag:Mp,cube_vert:Sp,cube_frag:Ep,depth_vert:wp,depth_frag:Tp,distanceRGBA_vert:Ap,distanceRGBA_frag:Rp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Ip,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Up,meshlambert_vert:Np,meshlambert_frag:Op,meshmatcap_vert:kp,meshmatcap_frag:Fp,meshnormal_vert:zp,meshnormal_frag:Bp,meshphong_vert:Hp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:qp,meshtoon_frag:Xp,points_vert:$p,points_frag:Yp,shadow_vert:Zp,shadow_frag:Jp,sprite_vert:Kp,sprite_frag:jp},ae={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},mn={basic:{uniforms:kt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:kt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:kt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:kt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:kt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:kt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:kt([ae.points,ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:kt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:kt([ae.common,ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:kt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:kt([ae.sprite,ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:kt([ae.common,ae.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:kt([ae.lights,ae.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};mn.physical={uniforms:kt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var mr={r:0,b:0,g:0},pi=new en,Qp=new lt;function em(i,e,t,n,s,r,a){let o=new qe(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?t:e).get(E)),E}function x(S){let E=!1,b=g(S);b===null?f(o,c):b&&b.isColor&&(f(b,1),E=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,E){let b=g(E);b&&(b.isCubeTexture||b.mapping===ra)?(h===void 0&&(h=new re(new Pt(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:as(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(E.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(pi)),h.material.toneMapped=Ke.getTransfer(b.colorSpace)!==rt,(u!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new re(new Zt(2,2),new vn({name:"BackgroundMaterial",uniforms:as(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(b.colorSpace)!==rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,E){S.getRGB(mr,Ih(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),c=E,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(o,c)},render:x,addToRenderList:m}}function tm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,P,B,k,H){let K=!1,W=u(k,B,P);r!==W&&(r=W,l(r.object)),K=p(_,k,B,H),K&&g(_,k,B,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(_,P,B,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,P,B){let k=B.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let K=H[P.id];K===void 0&&(K={},H[P.id]=K);let W=K[k];return W===void 0&&(W=d(c()),K[k]=W),W}function d(_){let P=[],B=[],k=[];for(let H=0;H<t;H++)P[H]=0,B[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:k,object:_,attributes:{},index:null}}function p(_,P,B,k){let H=r.attributes,K=P.attributes,W=0,te=B.getAttributes();for(let V in te)if(te[V].location>=0){let fe=H[V],Ee=K[V];if(Ee===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Ee=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Ee=_.instanceColor)),fe===void 0||fe.attribute!==Ee||Ee&&fe.data!==Ee.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(_,P,B,k){let H={},K=P.attributes,W=0,te=B.getAttributes();for(let V in te)if(te[V].location>=0){let fe=K[V];fe===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor));let Ee={};Ee.attribute=fe,fe&&fe.data&&(Ee.data=fe.data),H[V]=Ee,W++}r.attributes=H,r.attributesNum=W,r.index=k}function x(){let _=r.newAttributes;for(let P=0,B=_.length;P<B;P++)_[P]=0}function m(_){f(_,0)}function f(_,P){let B=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;B[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),H[_]!==P&&(i.vertexAttribDivisor(_,P),H[_]=P)}function S(){let _=r.newAttributes,P=r.enabledAttributes;for(let B=0,k=P.length;B<k;B++)P[B]!==_[B]&&(i.disableVertexAttribArray(B),P[B]=0)}function E(_,P,B,k,H,K,W){W===!0?i.vertexAttribIPointer(_,P,B,H,K):i.vertexAttribPointer(_,P,B,k,H,K)}function b(_,P,B,k){x();let H=k.attributes,K=B.getAttributes(),W=P.defaultAttributeValues;for(let te in K){let V=K[te];if(V.location>=0){let se=H[te];if(se===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let fe=se.normalized,Ee=se.itemSize,Ie=e.get(se);if(Ie===void 0)continue;let tt=Ie.buffer,q=Ie.type,ne=Ie.bytesPerElement,ye=q===i.INT||q===i.UNSIGNED_INT||se.gpuType===Il;if(se.isInterleavedBufferAttribute){let oe=se.data,Ce=oe.stride,De=se.offset;if(oe.isInstancedInterleavedBuffer){for(let Ve=0;Ve<V.locationSize;Ve++)f(V.location+Ve,oe.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ve=0;Ve<V.locationSize;Ve++)m(V.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ve=0;Ve<V.locationSize;Ve++)E(V.location+Ve,Ee/V.locationSize,q,fe,Ce*ne,(De+Ee/V.locationSize*Ve)*ne,ye)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)f(V.location+oe,se.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<V.locationSize;oe++)m(V.location+oe);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let oe=0;oe<V.locationSize;oe++)E(V.location+oe,Ee/V.locationSize,q,fe,Ee*ne,Ee/V.locationSize*oe*ne,ye)}}else if(W!==void 0){let fe=W[te];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(V.location,fe);break;case 3:i.vertexAttrib3fv(V.location,fe);break;case 4:i.vertexAttrib4fv(V.location,fe);break;default:i.vertexAttrib1fv(V.location,fe)}}}}S()}function N(){U();for(let _ in n){let P=n[_];for(let B in P){let k=P[B];for(let H in k)h(k[H].object),delete k[H];delete P[B]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let B in P){let k=P[B];for(let H in k)h(k[H].object),delete k[H];delete P[B]}delete n[_.id]}function C(_){for(let P in n){let B=n[P];if(B[_.id]===void 0)continue;let k=B[_.id];for(let H in k)h(k[H].object),delete k[H];delete B[_.id]}}function U(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:M,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function nm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function im(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==On&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Dn&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:N,maxSamples:T}}function sm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,E=S*4,b=f.clippingState||null;c.value=b,b=h(g,d,E,p);for(let N=0;N!==E;++N)b[N]=t[N];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,b=p;E!==x;++E,b+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function rm(i){let e=new WeakMap;function t(a,o){return o===yo?a.mapping=ts:o===_o&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yo||o===_o)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new tl(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vr=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zi=4,Dc=[.125,.215,.35,.446,.526,.582],vi=20,Qa=new Vr,Uc=new qe,eo=null,to=0,no=0,io=!1,gi=(1+Math.sqrt(5))/2,Wi=1/gi,Nc=[new A(-gi,Wi,0),new A(gi,Wi,0),new A(-Wi,0,gi),new A(Wi,0,gi),new A(0,gi,-Wi),new A(0,gi,Wi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eo,to,no),this._renderer.xr.enabled=io,e.scissorTest=!1,gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Os,format:ln,colorSpace:hs,depthBuffer:!1},s=Oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=om(r,e,t)}return s}_compileMaterial(e){let t=new re(this._lodPlanes[0],e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,s){let o=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Uc),h.toneMapping=ei,h.autoClear=!1;let p=new zt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new re(new Pt,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Uc),x=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):S===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let E=this._cubeSize;gr(s,S*E,f>2?E:0,E,E),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;gr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nc[(s-r-1)%Nc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);let f=[],S=0;for(let C=0;C<vi;++C){let U=C/x,M=Math.exp(-U*U/2);f.push(M),C===0?S+=M:C<m&&(S+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;let b=this._sizeLods[s],N=3*b*(s>E-Zi?s-E+Zi:0),T=4*(this._cubeSize-b);gr(t,N,T,3*b,2*b),c.setRenderTarget(t),c.render(u,Qa)}};function am(i){let e=[],t=[],n=[],s=i,r=i-Zi+1+Dc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Zi?c=Dc[a-i+Zi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,S=new Float32Array(x*g*p),E=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,U=T>2?0:-1,M=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];S.set(M,x*g*T),E.set(d,m*g*T);let _=[T,T,T,T,T,T];b.set(_,f*g*T)}let N=new Bt;N.setAttribute("position",new $t(S,x)),N.setAttribute("uv",new $t(E,m)),N.setAttribute("faceIndex",new $t(b,f)),e.push(N),s>Zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Oc(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function om(i,e,t){let n=new Float32Array(vi),s=new A(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function kc(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Fc(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function lm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===yo||c===_o,h=c===ts||c===ns;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Gr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Gr(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hm(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let E=0,b=S.length;E<b;E+=3){let N=S[E+0],T=S[E+1],C=S[E+2];d.push(N,T,T,C,C,N)}}else if(g!==void 0){let S=g.array;x=g.version;for(let E=0,b=S.length/3-1;E<b;E+=3){let N=E+0,T=E+1,C=E+2;d.push(N,T,T,C,C,N)}}else return;let m=new(Ch(d)?zr:Fr)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function um(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*x[S];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let b=o.attributes.position.count*E,N=1;b>e.maxTextureSize&&(N=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*N*4*u),C=new kr(T,b,N,u);C.type=Dn,C.needsUpdate=!0;let U=E*4;for(let _=0;_<u;_++){let P=m[_],B=f[_],k=S[_],H=b*N*4*_;for(let K=0;K<P.count;K++){let W=K*U;p===!0&&(s.fromBufferAttribute(P,K),T[H+W+0]=s.x,T[H+W+1]=s.y,T[H+W+2]=s.z,T[H+W+3]=0),g===!0&&(s.fromBufferAttribute(B,K),T[H+W+4]=s.x,T[H+W+5]=s.y,T[H+W+6]=s.z,T[H+W+7]=0),x===!0&&(s.fromBufferAttribute(k,K),T[H+W+8]=s.x,T[H+W+9]=s.y,T[H+W+10]=s.z,T[H+W+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Fe(b,N)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function pm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Wr=class extends Yt{constructor(e,t,n,s,r,a,o,c,l,h=Ki){if(h!==Ki&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=bi),n===void 0&&h===ss&&(n=is),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dh=new Yt,zc=new Wr(1,1),Uh=new kr,Nh=new Qo,Oh=new Hr,Bc=[],Hc=[],Vc=new Float32Array(16),Gc=new Float32Array(9),Wc=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oa(i,e){let t=Hc[e];t===void 0&&(t=new Int32Array(e),Hc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),At(t,n)}}function _m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Gc.set(n),i.uniformMatrix3fv(this.addr,!1,Gc),At(t,n)}}function bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),At(t,n)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=Rh,r=zc):r=Dh,t.setTexture2D(e||r,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nh,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Oh,s)}function Dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uh,s)}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return vm;case 35674:return ym;case 35675:return _m;case 35676:return bm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return Em;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Nm(i,e){i.uniform1fv(this.addr,e)}function Om(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function km(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Fm(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function zm(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bm(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hm(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vm(i,e){i.uniform1iv(this.addr,e)}function Gm(i,e){i.uniform2iv(this.addr,e)}function Wm(i,e){i.uniform3iv(this.addr,e)}function qm(i,e){i.uniform4iv(this.addr,e)}function Xm(i,e){i.uniform1uiv(this.addr,e)}function $m(i,e){i.uniform2uiv(this.addr,e)}function Ym(i,e){i.uniform3uiv(this.addr,e)}function Zm(i,e){i.uniform4uiv(this.addr,e)}function Jm(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Dh,r[a])}function Km(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nh,r[a])}function jm(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Oh,r[a])}function Qm(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uh,r[a])}function e0(i){switch(i){case 5126:return Nm;case 35664:return Om;case 35665:return km;case 35666:return Fm;case 35674:return zm;case 35675:return Bm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return qm;case 5125:return Xm;case 36294:return $m;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Um(t.type)}},il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e0(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},so=/(\w+)(\])?(\[|\.)?/g;function qc(i,e){i.seq.push(e),i.map[e.id]=e}function t0(i,e,t){let n=i.name,s=n.length;for(so.lastIndex=0;;){let r=so.exec(n),a=so.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qc(t,l===void 0?new nl(o,i,e):new il(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new sl(o),qc(t,u)),t=u}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);t0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var n0=37297,i0=0;function s0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $c=new He;function r0(i){Ke._getMatrix($c,Ke.workingColorSpace,i);let e=`mat3( ${$c.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+s0(i.getShaderSource(e),a)}else return s}function a0(i,e){let t=r0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o0(i,e){let t;switch(e){case Lu:t="Linear";break;case Du:t="Reinhard";break;case Uu:t="Cineon";break;case Pl:t="ACESFilmic";break;case Ou:t="AgX";break;case ku:t="Neutral";break;case Nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xr=new A;function l0(){Ke.getLuminanceCoefficients(xr);let i=xr.x.toFixed(4),e=xr.y.toFixed(4),t=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function h0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rs(i){return i!==""}function Zc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(d0,p0)}var f0=new Map;function p0(i,e){let t=We[e];if(t===void 0){let n=f0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rl(t)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(m0,g0)}function g0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function x0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function v0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function _0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:e="ENVMAP_BLENDING_MULTIPLY";break;case Pu:e="ENVMAP_BLENDING_MIX";break;case Iu:e="ENVMAP_BLENDING_ADD";break}return e}function b0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function M0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=x0(t),l=v0(t),h=y0(t),u=_0(t),d=b0(t),p=c0(t),g=h0(r),x=s.createProgram(),m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),f.length>0&&(f+=`
`)):(m=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),f=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?We.tonemapping_pars_fragment:"",t.toneMapping!==ei?o0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,a0("linearToOutputTexel",t.outputColorSpace),l0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=rl(a),a=Zc(a,t),a=Jc(a,t),o=rl(o),o=Zc(o,t),o=Jc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=S+m+a,b=S+f+o,N=Xc(s,s.VERTEX_SHADER,E),T=Xc(s,s.FRAGMENT_SHADER,b);s.attachShader(x,N),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(N).trim(),H=s.getShaderInfoLog(T).trim(),K=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,T);else{let te=Yc(s,N,"vertex"),V=Yc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+te+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||H==="")&&(W=!1);W&&(P.diagnostics={runnable:K,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(N),s.deleteShader(T),U=new Qi(s,x),M=u0(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,n0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=T,this}var S0=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ol(e),t.set(e,n)),n}},ol=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function E0(i,e,t,n,s,r,a){let o=new Ds,c=new al,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,P,B,k){let H=B.fog,K=k.geometry,W=M.isMeshStandardMaterial?B.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),V=te&&te.mapping===ra?te.image.height:null,se=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ee=fe!==void 0?fe.length:0,Ie=0;K.morphAttributes.position!==void 0&&(Ie=1),K.morphAttributes.normal!==void 0&&(Ie=2),K.morphAttributes.color!==void 0&&(Ie=3);let tt,q,ne,ye;if(se){let st=mn[se];tt=st.vertexShader,q=st.fragmentShader}else tt=M.vertexShader,q=M.fragmentShader,c.update(M),ne=c.getVertexShaderID(M),ye=c.getFragmentShaderID(M);let oe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,Ve=k.isBatchedMesh===!0,$=!!M.map,Q=!!M.matcap,ve=!!te,R=!!M.aoMap,ft=!!M.lightMap,ke=!!M.bumpMap,Xe=!!M.normalMap,Re=!!M.displacementMap,pt=!!M.emissiveMap,Pe=!!M.metalnessMap,w=!!M.roughnessMap,v=M.anisotropy>0,O=M.clearcoat>0,Z=M.dispersion>0,j=M.iridescence>0,Y=M.sheen>0,we=M.transmission>0,he=v&&!!M.anisotropyMap,me=O&&!!M.clearcoatMap,Je=O&&!!M.clearcoatNormalMap,ee=O&&!!M.clearcoatRoughnessMap,ge=j&&!!M.iridescenceMap,Le=j&&!!M.iridescenceThicknessMap,Ue=Y&&!!M.sheenColorMap,xe=Y&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Ge=!!M.specularColorMap,ut=!!M.specularIntensityMap,I=we&&!!M.transmissionMap,le=we&&!!M.thicknessMap,G=!!M.gradientMap,J=!!M.alphaMap,pe=M.alphaTest>0,ue=!!M.alphaHash,ze=!!M.extensions,_t=ei;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_t=i.toneMapping);let It={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:q,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ve,batchingColor:Ve&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:hs,alphaToCoverage:!!M.alphaToCoverage,map:$,matcap:Q,envMap:ve,envMapMode:ve&&te.mapping,envMapCubeUVHeight:V,aoMap:R,lightMap:ft,bumpMap:ke,normalMap:Xe,displacementMap:d&&Re,emissiveMap:pt,normalMapObjectSpace:Xe&&M.normalMapType===Hu,normalMapTangentSpace:Xe&&M.normalMapType===Ah,metalnessMap:Pe,roughnessMap:w,anisotropy:v,anisotropyMap:he,clearcoat:O,clearcoatMap:me,clearcoatNormalMap:Je,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:j,iridescenceMap:ge,iridescenceThicknessMap:Le,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:xe,specularMap:Ze,specularColorMap:Ge,specularIntensityMap:ut,transmission:we,transmissionMap:I,thicknessMap:le,gradientMap:G,opaque:M.transparent===!1&&M.blending===Ji&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:ue,combine:M.combine,mapUv:$&&x(M.map.channel),aoMapUv:R&&x(M.aoMap.channel),lightMapUv:ft&&x(M.lightMap.channel),bumpMapUv:ke&&x(M.bumpMap.channel),normalMapUv:Xe&&x(M.normalMap.channel),displacementMapUv:Re&&x(M.displacementMap.channel),emissiveMapUv:pt&&x(M.emissiveMap.channel),metalnessMapUv:Pe&&x(M.metalnessMap.channel),roughnessMapUv:w&&x(M.roughnessMap.channel),anisotropyMapUv:he&&x(M.anisotropyMap.channel),clearcoatMapUv:me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Je&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(M.sheenRoughnessMap.channel),specularMapUv:Ze&&x(M.specularMap.channel),specularColorMapUv:Ge&&x(M.specularColorMap.channel),specularIntensityMapUv:ut&&x(M.specularIntensityMap.channel),transmissionMapUv:I&&x(M.transmissionMap.channel),thicknessMapUv:le&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Xe||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&($||J),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:$&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:pt&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)_.push(P),_.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(_,M),E(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function E(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let _=g[M.type],P;if(_){let B=mn[_];P=fd.clone(B.uniforms)}else P=M.uniforms;return P}function N(M,_){let P;for(let B=0,k=h.length;B<k;B++){let H=h[B];if(H.cacheKey===_){P=H,++P.usedTimes;break}}return P===void 0&&(P=new M0(i,_,M,r),h.push(P)),P}function T(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:N,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:U}}function w0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||T0),n.length>1&&n.sort(d||Qc),s.length>1&&s.sort(d||Qc)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function A0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new eh,i.set(n,[a])):s>=r.length?(a=new eh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new qe};break;case"SpotLight":t={position:new A,direction:new A,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P0=0;function I0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new R0,t=C0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new lt,a=new lt;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,S=0,E=0,b=0,N=0,T=0,C=0;l.sort(I0);for(let M=0,_=l.length;M<_;M++){let P=l[M],B=P.color,k=P.intensity,H=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],k);C++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=P.shadow.matrix,S++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(k),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let te=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,te.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=te.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=K,b++}x++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(B).multiplyScalar(k),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(k),W.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==S||U.numPointShadows!==E||U.numSpotShadows!==b||U.numSpotMaps!==N||U.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=S,U.numPointShadows=E,U.numSpotShadows=b,U.numSpotMaps=N,U.numLightProbes=C,n.version=P0++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let E=l[f];if(E.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(E.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function th(i){let e=new L0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function D0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new th(i),e.set(s,[o])):r>=a.length?(o=new th(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ll=class extends zn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends zn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},U0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`;function O0(i,e,t){let n=new Us,s=new Fe,r=new Fe,a=new bt,o=new ll({depthPacking:Bu}),c=new cl,l={},h=t.maxTextureSize,u={[ni]:Gt,[Gt]:ni,[on]:on},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:U0,fragmentShader:N0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let f=this.type;this.render=function(T,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=f!==Pn&&this.type===Pn,H=f===Pn&&this.type!==Pn;for(let K=0,W=T.length;K<W;K++){let te=T[K],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y)),V.map===null||k===!0||H===!0){let Ee=this.type!==Pn?{minFilter:cn,magFilter:cn}:{};V.map!==null&&V.map.dispose(),V.map=new kn(s.x,s.y,Ee),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let fe=V.getViewportCount();for(let Ee=0;Ee<fe;Ee++){let Ie=V.getViewport(Ee);a.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),B.viewport(a),V.updateMatrices(te,Ee),n=V.getFrustum(),b(C,U,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Pn&&S(V,U),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,P)};function S(T,C){let U=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new kn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,U,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,U,p,x,null)}function E(T,C,U,M){let _=null,P=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)_=P;else if(_=U.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=_.uuid,k=C.uuid,H=l[B];H===void 0&&(H={},l[B]=H);let K=H[k];K===void 0&&(K=_.clone(),H[k]=K,C.addEventListener("dispose",N)),_=K}if(_.visible=C.visible,_.wireframe=C.wireframe,M===Pn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=i.properties.get(_);B.light=U}return _}function b(T,C,U,M,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let k=e.update(T),H=T.material;if(Array.isArray(H)){let K=k.groups;for(let W=0,te=K.length;W<te;W++){let V=K[W],se=H[V.materialIndex];if(se&&se.visible){let fe=E(T,se,M,_);T.onBeforeShadow(i,T,C,U,k,fe,V),i.renderBufferDirect(U,null,k,fe,T,V),T.onAfterShadow(i,T,C,U,k,fe,V)}}}else if(H.visible){let K=E(T,H,M,_);T.onBeforeShadow(i,T,C,U,k,K,null),i.renderBufferDirect(U,null,k,K,T,null),T.onAfterShadow(i,T,C,U,k,K,null)}}let B=T.children;for(let k=0,H=B.length;k<H;k++)b(B[k],C,U,M,_)}function N(T){T.target.removeEventListener("dispose",N);for(let U in l){let M=l[U],_=T.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var k0={[uo]:fo,[po]:xo,[mo]:vo,[es]:go,[fo]:uo,[xo]:po,[vo]:mo,[go]:es};function F0(i,e){function t(){let I=!1,le=new bt,G=null,J=new bt(0,0,0,0);return{setMask:function(pe){G!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),G=pe)},setLocked:function(pe){I=pe},setClear:function(pe,ue,ze,_t,It){It===!0&&(pe*=_t,ue*=_t,ze*=_t),le.set(pe,ue,ze,_t),J.equals(le)===!1&&(i.clearColor(pe,ue,ze,_t),J.copy(le))},reset:function(){I=!1,G=null,J.set(-1,0,0,0)}}}function n(){let I=!1,le=!1,G=null,J=null,pe=null;return{setReversed:function(ue){if(le!==ue){let ze=e.get("EXT_clip_control");le?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let _t=pe;pe=null,this.setClear(_t)}le=ue},getReversed:function(){return le},setTest:function(ue){ue?oe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ue){G!==ue&&!I&&(i.depthMask(ue),G=ue)},setFunc:function(ue){if(le&&(ue=k0[ue]),J!==ue){switch(ue){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ue}},setLocked:function(ue){I=ue},setClear:function(ue){pe!==ue&&(le&&(ue=1-ue),i.clearDepth(ue),pe=ue)},reset:function(){I=!1,G=null,J=null,pe=null,le=!1}}}function s(){let I=!1,le=null,G=null,J=null,pe=null,ue=null,ze=null,_t=null,It=null;return{setTest:function(st){I||(st?oe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(st){le!==st&&!I&&(i.stencilMask(st),le=st)},setFunc:function(st,tn,Sn){(G!==st||J!==tn||pe!==Sn)&&(i.stencilFunc(st,tn,Sn),G=st,J=tn,pe=Sn)},setOp:function(st,tn,Sn){(ue!==st||ze!==tn||_t!==Sn)&&(i.stencilOp(st,tn,Sn),ue=st,ze=tn,_t=Sn)},setLocked:function(st){I=st},setClear:function(st){It!==st&&(i.clearStencil(st),It=st)},reset:function(){I=!1,le=null,G=null,J=null,pe=null,ue=null,ze=null,_t=null,It=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,S=null,E=null,b=null,N=null,T=null,C=new qe(0,0,0),U=0,M=!1,_=null,P=null,B=null,k=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=te>=2);let se=null,fe={},Ee=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),tt=new bt().fromArray(Ee),q=new bt().fromArray(Ie);function ne(I,le,G,J){let pe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(I,ue),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<G;ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(le+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ue}let ye={};ye[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(es),ke(!1),Xe(sc),oe(i.CULL_FACE),R(Qn);function oe(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ce(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function De(I,le){return u[I]!==le?(i.bindFramebuffer(I,le),u[I]=le,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Ve(I,le){let G=p,J=!1;if(I){G=d.get(le),G===void 0&&(G=[],d.set(le,G));let pe=I.textures;if(G.length!==pe.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ze=pe.length;ue<ze;ue++)G[ue]=i.COLOR_ATTACHMENT0+ue;G.length=pe.length,J=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,J=!0);J&&i.drawBuffers(G)}function $(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let Q={[xi]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};Q[mu]=i.MIN,Q[gu]=i.MAX;let ve={[xu]:i.ZERO,[vu]:i.ONE,[yu]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[bu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[Au]:i.ONE_MINUS_CONSTANT_COLOR,[Ru]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(I,le,G,J,pe,ue,ze,_t,It,st){if(I===Qn){x===!0&&(Ce(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),I!==du){if(I!==m||st!==M){if((f!==xi||b!==xi)&&(i.blendEquation(i.FUNC_ADD),f=xi,b=xi),st)switch(I){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,E=null,N=null,T=null,C.set(0,0,0),U=0,m=I,M=st}return}pe=pe||le,ue=ue||G,ze=ze||J,(le!==f||pe!==b)&&(i.blendEquationSeparate(Q[le],Q[pe]),f=le,b=pe),(G!==S||J!==E||ue!==N||ze!==T)&&(i.blendFuncSeparate(ve[G],ve[J],ve[ue],ve[ze]),S=G,E=J,N=ue,T=ze),(_t.equals(C)===!1||It!==U)&&(i.blendColor(_t.r,_t.g,_t.b,It),C.copy(_t),U=It),m=I,M=!1}function ft(I,le){I.side===on?Ce(i.CULL_FACE):oe(i.CULL_FACE);let G=I.side===Gt;le&&(G=!G),ke(G),I.blending===Ji&&I.transparent===!1?R(Qn):R(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),pt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(I){_!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),_=I)}function Xe(I){I!==hu?(oe(i.CULL_FACE),I!==P&&(I===sc?i.cullFace(i.BACK):I===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),P=I}function Re(I){I!==B&&(W&&i.lineWidth(I),B=I)}function pt(I,le,G){I?(oe(i.POLYGON_OFFSET_FILL),(k!==le||H!==G)&&(i.polygonOffset(le,G),k=le,H=G)):Ce(i.POLYGON_OFFSET_FILL)}function Pe(I){I?oe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function w(I){I===void 0&&(I=i.TEXTURE0+K-1),se!==I&&(i.activeTexture(I),se=I)}function v(I,le,G){G===void 0&&(se===null?G=i.TEXTURE0+K-1:G=se);let J=fe[G];J===void 0&&(J={type:void 0,texture:void 0},fe[G]=J),(J.type!==I||J.texture!==le)&&(se!==G&&(i.activeTexture(G),se=G),i.bindTexture(I,le||ye[I]),J.type=I,J.texture=le)}function O(){let I=fe[se];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ue(I){tt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function xe(I){q.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function Ze(I,le){let G=l.get(le);G===void 0&&(G=new WeakMap,l.set(le,G));let J=G.get(I);J===void 0&&(J=i.getUniformBlockIndex(le,I.name),G.set(I,J))}function Ge(I,le){let J=l.get(le).get(I);c.get(le)!==J&&(i.uniformBlockBinding(le,J,I.__bindingPointIndex),c.set(le,J))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,fe={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,S=null,E=null,b=null,N=null,T=null,C=new qe(0,0,0),U=0,M=!1,_=null,P=null,B=null,k=null,H=null,tt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:De,drawBuffers:Ve,useProgram:$,setBlending:R,setMaterial:ft,setFlipSided:ke,setCullFace:Xe,setLineWidth:Re,setPolygonOffset:pt,setScissorTest:Pe,activeTexture:w,bindTexture:v,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:ge,texImage3D:Le,updateUBOMapping:Ze,uniformBlockBinding:Ge,texStorage2D:Je,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:we,compressedTexSubImage2D:he,compressedTexSubImage3D:me,scissor:Ue,viewport:xe,reset:ut}}function nh(i,e,t,n){let s=z0(n);switch(t){case _h:return i*e;case Mh:return i*e;case Sh:return i*e*2;case Eh:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case wh:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case bh:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case wo:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ir:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Th:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z0(i){switch(i){case On:case xh:return{byteLength:1,components:1};case Is:case vh:case Os:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case bi:case Il:case Dn:return{byteLength:4,components:1};case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function B0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return p?new OffscreenCanvas(w,v):Nr("canvas")}function x(w,v,O){let Z=1,j=Pe(w);if((j.width>O||j.height>O)&&(Z=O/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let Y=Math.floor(Z*j.width),we=Math.floor(Z*j.height);u===void 0&&(u=g(Y,we));let he=v?g(Y,we):u;return he.width=Y,he.height=we,he.getContext("2d").drawImage(w,0,0,Y,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+we+")."),he}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,v,O,Z,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),v===i.RGBA){let we=j?aa:Ke.getTransfer(Z);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=we===rt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(w,v){let O;return w?v===null||v===bi||v===is?O=i.DEPTH24_STENCIL8:v===Dn?O=i.DEPTH32F_STENCIL8:v===Is&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===bi||v===is?O=i.DEPTH_COMPONENT24:v===Dn?O=i.DEPTH_COMPONENT32F:v===Is&&(O=i.DEPTH_COMPONENT16),O}function N(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==cn&&w.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function T(w){let v=w.target;v.removeEventListener("dispose",T),U(v),v.isVideoTexture&&h.delete(v)}function C(w){let v=w.target;v.removeEventListener("dispose",C),_(v)}function U(w){let v=n.get(w);if(v.__webglInit===void 0)return;let O=w.source,Z=d.get(O);if(Z){let j=Z[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(w),Object.keys(Z).length===0&&d.delete(O)}n.remove(w)}function M(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let O=w.source,Z=d.get(O);delete Z[v.__cacheKey],a.memory.textures--}function _(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let j=0;j<v.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(v.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=w.textures;for(let Z=0,j=O.length;Z<j;Z++){let Y=n.get(O[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(w)}let P=0;function B(){P=0}function k(){let w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function H(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function K(w,v){let O=n.get(w);if(w.isVideoTexture&&Re(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,w,v);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function W(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){q(O,w,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function te(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){q(O,w,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function V(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){ne(O,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let se={[Ps]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},fe={[cn]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Ee={[Vu]:i.NEVER,[Yu]:i.ALWAYS,[Gu]:i.LESS,[Rh]:i.LEQUAL,[Wu]:i.EQUAL,[$u]:i.GEQUAL,[qu]:i.GREATER,[Xu]:i.NOTEQUAL};function Ie(w,v){if(v.type===Dn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===xn||v.magFilter===Pa||v.magFilter===Ks||v.magFilter===_i||v.minFilter===xn||v.minFilter===Pa||v.minFilter===Ks||v.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,se[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,se[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,se[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,fe[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===cn||v.minFilter!==Ks&&v.minFilter!==_i||v.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function tt(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",T));let Z=v.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let Y=H(v);if(Y!==w.__cacheKey){j[Y]===void 0&&(j[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[Y].usedTimes++;let we=j[w.__cacheKey];we!==void 0&&(j[w.__cacheKey].usedTimes--,we.usedTimes===0&&M(v)),w.__cacheKey=Y,w.__webglTexture=j[Y].texture}return O}function q(w,v,O){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let j=tt(w,v),Y=v.source;t.bindTexture(Z,w.__webglTexture,i.TEXTURE0+O);let we=n.get(Y);if(Y.version!==we.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let he=Ke.getPrimaries(Ke.workingColorSpace),me=v.colorSpace===jn?null:Ke.getPrimaries(v.colorSpace),Je=v.colorSpace===jn||he===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ee=x(v.image,!1,s.maxTextureSize);ee=pt(v,ee);let ge=r.convert(v.format,v.colorSpace),Le=r.convert(v.type),Ue=E(v.internalFormat,ge,Le,v.colorSpace,v.isVideoTexture);Ie(Z,v);let xe,Ze=v.mipmaps,Ge=v.isVideoTexture!==!0,ut=we.__version===void 0||j===!0,I=Y.dataReady,le=N(v,ee);if(v.isDepthTexture)Ue=b(v.format===ss,v.type),ut&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ue,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ee.width,ee.height,0,ge,Le,null));else if(v.isDataTexture)if(Ze.length>0){Ge&&ut&&t.texStorage2D(i.TEXTURE_2D,le,Ue,Ze[0].width,Ze[0].height);for(let G=0,J=Ze.length;G<J;G++)xe=Ze[G],Ge?I&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,xe.width,xe.height,ge,Le,xe.data):t.texImage2D(i.TEXTURE_2D,G,Ue,xe.width,xe.height,0,ge,Le,xe.data);v.generateMipmaps=!1}else Ge?(ut&&t.texStorage2D(i.TEXTURE_2D,le,Ue,ee.width,ee.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,ge,Le,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ee.width,ee.height,0,ge,Le,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ge&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ue,Ze[0].width,Ze[0].height,ee.depth);for(let G=0,J=Ze.length;G<J;G++)if(xe=Ze[G],v.format!==ln)if(ge!==null)if(Ge){if(I)if(v.layerUpdates.size>0){let pe=nh(xe.width,xe.height,v.format,v.type);for(let ue of v.layerUpdates){let ze=xe.data.subarray(ue*pe/xe.data.BYTES_PER_ELEMENT,(ue+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ue,xe.width,xe.height,1,ge,ze)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,xe.width,xe.height,ee.depth,ge,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Ue,xe.width,xe.height,ee.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,xe.width,xe.height,ee.depth,ge,Le,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Ue,xe.width,xe.height,ee.depth,0,ge,Le,xe.data)}else{Ge&&ut&&t.texStorage2D(i.TEXTURE_2D,le,Ue,Ze[0].width,Ze[0].height);for(let G=0,J=Ze.length;G<J;G++)xe=Ze[G],v.format!==ln?ge!==null?Ge?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,xe.width,xe.height,ge,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?I&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,xe.width,xe.height,ge,Le,xe.data):t.texImage2D(i.TEXTURE_2D,G,Ue,xe.width,xe.height,0,ge,Le,xe.data)}else if(v.isDataArrayTexture)if(Ge){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ue,ee.width,ee.height,ee.depth),I)if(v.layerUpdates.size>0){let G=nh(ee.width,ee.height,v.format,v.type);for(let J of v.layerUpdates){let pe=ee.data.subarray(J*G/ee.data.BYTES_PER_ELEMENT,(J+1)*G/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,ge,Le,pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,Le,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ee.width,ee.height,ee.depth,0,ge,Le,ee.data);else if(v.isData3DTexture)Ge?(ut&&t.texStorage3D(i.TEXTURE_3D,le,Ue,ee.width,ee.height,ee.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,Le,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ee.width,ee.height,ee.depth,0,ge,Le,ee.data);else if(v.isFramebufferTexture){if(ut)if(Ge)t.texStorage2D(i.TEXTURE_2D,le,Ue,ee.width,ee.height);else{let G=ee.width,J=ee.height;for(let pe=0;pe<le;pe++)t.texImage2D(i.TEXTURE_2D,pe,Ue,G,J,0,ge,Le,null),G>>=1,J>>=1}}else if(Ze.length>0){if(Ge&&ut){let G=Pe(Ze[0]);t.texStorage2D(i.TEXTURE_2D,le,Ue,G.width,G.height)}for(let G=0,J=Ze.length;G<J;G++)xe=Ze[G],Ge?I&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,ge,Le,xe):t.texImage2D(i.TEXTURE_2D,G,Ue,ge,Le,xe);v.generateMipmaps=!1}else if(Ge){if(ut){let G=Pe(ee);t.texStorage2D(i.TEXTURE_2D,le,Ue,G.width,G.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Le,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ge,Le,ee);m(v)&&f(Z),we.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ne(w,v,O){if(v.image.length!==6)return;let Z=tt(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let Y=n.get(j);if(j.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);let we=Ke.getPrimaries(Ke.workingColorSpace),he=v.colorSpace===jn?null:Ke.getPrimaries(v.colorSpace),me=v.colorSpace===jn||we===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Je=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Je&&!ee?ge[J]=x(v.image[J],!0,s.maxCubemapSize):ge[J]=ee?v.image[J].image:v.image[J],ge[J]=pt(v,ge[J]);let Le=ge[0],Ue=r.convert(v.format,v.colorSpace),xe=r.convert(v.type),Ze=E(v.internalFormat,Ue,xe,v.colorSpace),Ge=v.isVideoTexture!==!0,ut=Y.__version===void 0||Z===!0,I=j.dataReady,le=N(v,Le);Ie(i.TEXTURE_CUBE_MAP,v);let G;if(Je){Ge&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ze,Le.width,Le.height);for(let J=0;J<6;J++){G=ge[J].mipmaps;for(let pe=0;pe<G.length;pe++){let ue=G[pe];v.format!==ln?Ue!==null?Ge?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,ue.width,ue.height,Ue,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,Ze,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,ue.width,ue.height,Ue,xe,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,Ze,ue.width,ue.height,0,Ue,xe,ue.data)}}}else{if(G=v.mipmaps,Ge&&ut){G.length>0&&le++;let J=Pe(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ze,J.width,J.height)}for(let J=0;J<6;J++)if(ee){Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Ue,xe,ge[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,ge[J].width,ge[J].height,0,Ue,xe,ge[J].data);for(let pe=0;pe<G.length;pe++){let ze=G[pe].image[J].image;Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,ze.width,ze.height,Ue,xe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,Ze,ze.width,ze.height,0,Ue,xe,ze.data)}}else{Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,xe,ge[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,Ue,xe,ge[J]);for(let pe=0;pe<G.length;pe++){let ue=G[pe];Ge?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Ue,xe,ue.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,Ze,Ue,xe,ue.image[J])}}}m(v)&&f(i.TEXTURE_CUBE_MAP),Y.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ye(w,v,O,Z,j,Y){let we=r.convert(O.format,O.colorSpace),he=r.convert(O.type),me=E(O.internalFormat,we,he,O.colorSpace),Je=n.get(v),ee=n.get(O);if(ee.__renderTarget=v,!Je.__hasExternalTextures){let ge=Math.max(1,v.width>>Y),Le=Math.max(1,v.height>>Y);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,me,ge,Le,v.depth,0,we,he,null):t.texImage2D(j,Y,me,ge,Le,0,we,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Xe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,ee.__webglTexture,0,ke(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,ee.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(w,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let Z=v.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=b(v.stencilBuffer,j),we=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=ke(v);Xe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Y,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,w)}else{let Z=v.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],we=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),me=E(Y.internalFormat,we,he,Y.colorSpace),Je=ke(v);O&&Xe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,me,v.width,v.height):Xe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);let j=Z.__webglTexture,Y=ke(v);if(v.depthTexture.format===Ki)Xe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(v.depthTexture.format===ss)Xe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function De(w){let v=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=Z}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(v.__webglFramebuffer,w)}else if(O){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),oe(v.__webglDepthbuffer[Z],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),oe(v.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(w,v,O){let Z=n.get(w);v!==void 0&&ye(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&De(w)}function $(w){let v=w.texture,O=n.get(w),Z=n.get(v);w.addEventListener("dispose",C);let j=w.textures,Y=w.isWebGLCubeRenderTarget===!0,we=j.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[he]=[];for(let me=0;me<v.mipmaps.length;me++)O.__webglFramebuffer[he][me]=i.createFramebuffer()}else O.__webglFramebuffer[he]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)O.__webglFramebuffer[he]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(we)for(let he=0,me=j.length;he<me;he++){let Je=n.get(j[he]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Xe(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let he=0;he<j.length;he++){let me=j[he];O.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[he]);let Je=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),ge=E(me.internalFormat,Je,ee,me.colorSpace,w.isXRRenderTarget===!0),Le=ke(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ge,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,O.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps&&v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)ye(O.__webglFramebuffer[he][me],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else ye(O.__webglFramebuffer[he],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(v)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let he=0,me=j.length;he<me;he++){let Je=j[he],ee=n.get(Je);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),Ie(i.TEXTURE_2D,Je),ye(O.__webglFramebuffer,w,Je,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(Je)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),Ie(he,v),v.mipmaps&&v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)ye(O.__webglFramebuffer[me],w,v,i.COLOR_ATTACHMENT0,he,me);else ye(O.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,he,0);m(v)&&f(he),t.unbindTexture()}w.depthBuffer&&De(w)}function Q(w){let v=w.textures;for(let O=0,Z=v.length;O<Z;O++){let j=v[O];if(m(j)){let Y=S(w),we=n.get(j).__webglTexture;t.bindTexture(Y,we),f(Y),t.unbindTexture()}}}let ve=[],R=[];function ft(w){if(w.samples>0){if(Xe(w)===!1){let v=w.textures,O=w.width,Z=w.height,j=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(w),he=v.length>1;if(he)for(let me=0;me<v.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let me=0;me<v.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[me]);let Je=n.get(v[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,j,i.NEAREST),c===!0&&(ve.length=0,R.length=0,ve.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ve.push(Y),R.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let me=0;me<v.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,we.__webglColorRenderbuffer[me]);let Je=n.get(v[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ke(w){return Math.min(s.maxSamples,w.samples)}function Xe(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function pt(w,v){let O=w.colorSpace,Z=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==hs&&O!==jn&&(Ke.getTransfer(O)===rt?(Z!==ln||j!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Pe(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=Ve,this.setupRenderTarget=$,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Xe}function H0(i,e){function t(n,s=jn){let r,a=Ke.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.BYTE;if(n===vh)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Os)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===bh)return i.RGB;if(n===ln)return i.RGBA;if(n===Mh)return i.LUMINANCE;if(n===Sh)return i.LUMINANCE_ALPHA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Eh)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===wh)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Pr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===So||n===Eo||n===wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ao)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No||n===Oo||n===ko||n===Fo||n===zo||n===Bo||n===Ho||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===Go||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===qo||n===Xo||n===$o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hl=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qe=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:G0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new ul,m=t.getContextAttributes(),f=null,S=null,E=[],b=[],N=new Fe,T=null,C=new Ft;C.viewport=new bt;let U=new Ft;U.viewport=new bt;let M=[C,U],_=new hl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=E[q];return ne===void 0&&(ne=new Cs,E[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=E[q];return ne===void 0&&(ne=new Cs,E[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=E[q];return ne===void 0&&(ne=new Cs,E[q]=ne),ne.getHandSpace()};function k(q){let ne=b.indexOf(q.inputSource);if(ne===-1)return;let ye=E[ne];ye!==void 0&&(ye.update(q.inputSource,q.frame,l||a),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let q=0;q<E.length;q++){let ne=b[q];ne!==null&&(b[q]=null,E[q].disconnect(ne))}P=null,B=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,S=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new kn(p.framebufferWidth,p.framebufferHeight,{format:ln,type:On,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,ye=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?ss:Ki,ye=m.stencil?is:bi);let Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new kn(d.textureWidth,d.textureHeight,{format:ln,type:On,depthTexture:new Wr(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(q){for(let ne=0;ne<q.removed.length;ne++){let ye=q.removed[ne],oe=b.indexOf(ye);oe>=0&&(b[oe]=null,E[oe].disconnect(ye))}for(let ne=0;ne<q.added.length;ne++){let ye=q.added[ne],oe=b.indexOf(ye);if(oe===-1){for(let De=0;De<E.length;De++)if(De>=b.length){b.push(ye),oe=De;break}else if(b[De]===null){b[De]=ye,oe=De;break}if(oe===-1)break}let Ce=E[oe];Ce&&Ce.connect(ye)}}let W=new A,te=new A;function V(q,ne,ye){W.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(ye.matrixWorld);let oe=W.distanceTo(te),Ce=ne.projectionMatrix.elements,De=ye.projectionMatrix.elements,Ve=Ce[14]/(Ce[10]-1),$=Ce[14]/(Ce[10]+1),Q=(Ce[9]+1)/Ce[5],ve=(Ce[9]-1)/Ce[5],R=(Ce[8]-1)/Ce[0],ft=(De[8]+1)/De[0],ke=Ve*R,Xe=Ve*ft,Re=oe/(-R+ft),pt=Re*-R;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pt),q.translateZ(Re),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Pe=Ve+Re,w=$+Re,v=ke-pt,O=Xe+(oe-pt),Z=Q*$/w*Pe,j=ve*$/w*Pe;q.projectionMatrix.makePerspective(v,O,Z,j,Pe,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function se(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ne=q.near,ye=q.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),_.near=U.near=C.near=ne,_.far=U.far=C.far=ye,(P!==_.near||B!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,B=_.far),C.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,_.layers.mask=C.layers.mask|U.layers.mask;let oe=q.parent,Ce=_.cameras;se(_,oe);for(let De=0;De<Ce.length;De++)se(Ce[De],oe);Ce.length===2?V(_,C,U):_.projectionMatrix.copy(C.projectionMatrix),fe(q,_,oe)};function fe(q,ne,ye){ye===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Jo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Ee=null;function Ie(q,ne){if(h=ne.getViewerPose(l||a),g=ne,h!==null){let ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let oe=!1;ye.length!==_.cameras.length&&(_.cameras.length=0,oe=!0);for(let De=0;De<ye.length;De++){let Ve=ye[De],$=null;if(p!==null)$=p.getViewport(Ve);else{let ve=u.getViewSubImage(d,Ve);$=ve.viewport,De===0&&(e.setRenderTargetTextures(S,ve.colorTexture,d.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(S))}let Q=M[De];Q===void 0&&(Q=new Ft,Q.layers.enable(De),Q.viewport=new bt,M[De]=Q),Q.matrix.fromArray(Ve.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ve.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set($.x,$.y,$.width,$.height),De===0&&(_.matrix.copy(Q.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),oe===!0&&_.cameras.push(Q)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&x.init(e,De,s.renderState)}}for(let ye=0;ye<E.length;ye++){let oe=b[ye],Ce=E[ye];oe!==null&&Ce!==void 0&&Ce.update(oe,ne,l||a)}Ee&&Ee(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let tt=new Lh;tt.setAnimationLoop(Ie),this.setAnimationLoop=function(q){Ee=q},this.dispose=function(){}}},mi=new en,q0=new lt;function X0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ih(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,E,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,S,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Gt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Gt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=e.get(f),E=S.envMap,b=S.envMapRotation;E&&(m.envMap.value=E,mi.copy(b),mi.x*=-1,mi.y*=-1,mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(mi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,S,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){let b=E.program;n.uniformBlockBinding(S,b)}function l(S,E){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",m));let N=E.program;n.updateUBOMapping(S,N);let T=e.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){let E=u();S.__bindingPointIndex=E;let b=i.createBuffer(),N=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,N,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let E=s[S.id],b=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,C=b.length;T<C;T++){let U=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,_=U.length;M<_;M++){let P=U[M];if(p(P,T,M,N)===!0){let B=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],H=0;for(let K=0;K<k.length;K++){let W=k[K],te=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+H,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,E,b,N){let T=S.value,C=E+"_"+b;if(N[C]===void 0)return typeof T=="number"||typeof T=="boolean"?N[C]=T:N[C]=T.clone(),!0;{let U=N[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return N[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(S){let E=S.uniforms,b=0,N=16;for(let C=0,U=E.length;C<U;C++){let M=Array.isArray(E[C])?E[C]:[E[C]];for(let _=0,P=M.length;_<P;_++){let B=M[_],k=Array.isArray(B.value)?B.value:[B.value];for(let H=0,K=k.length;H<K;H++){let W=k[H],te=x(W),V=b%N,se=V%te.boundary,fe=V+se;b+=se,fe!==0&&N-fe<te.storage&&(b+=N-fe),B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=te.storage}}}let T=b%N;return T>0&&(b+=N-T),S.__size=b,S.__cache={},this}function x(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){let E=S.target;E.removeEventListener("dispose",m);let b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var qr=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=ei,this.toneMappingExposure=1;let b=this,N=!1,T=0,C=0,U=null,M=-1,_=null,P=new bt,B=new bt,k=null,H=new qe(0),K=0,W=t.width,te=t.height,V=1,se=null,fe=null,Ee=new bt(0,0,W,te),Ie=new bt(0,0,W,te),tt=!1,q=new Us,ne=!1,ye=!1,oe=new lt,Ce=new lt,De=new A,Ve=new bt,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ve(){return U===null?V:1}let R=n;function ft(y,L){return t.getContext(y,L)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),R===null){let L="webgl2";if(R=ft(L,y),R===null)throw ft(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let ke,Xe,Re,pt,Pe,w,v,O,Z,j,Y,we,he,me,Je,ee,ge,Le,Ue,xe,Ze,Ge,ut,I;function le(){ke=new cm(R),ke.init(),Ge=new H0(R,ke),Xe=new im(R,ke,e,Ge),Re=new F0(R,ke),Xe.reverseDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),pt=new dm(R),Pe=new w0,w=new B0(R,ke,Re,Pe,Xe,Ge,pt),v=new rm(b),O=new lm(b),Z=new vd(R),ut=new tm(R,Z),j=new hm(R,Z,pt,ut),Y=new pm(R,j,Z,pt),Ue=new fm(R,Xe,w),ee=new sm(Pe),we=new E0(b,v,O,ke,Xe,ut,ee),he=new X0(b,Pe),me=new A0,Je=new D0(ke),Le=new em(b,v,O,Re,Y,p,c),ge=new O0(b,Y,Xe),I=new $0(R,pt,Xe,Re),xe=new nm(R,ke,pt),Ze=new um(R,ke,pt),pt.programs=we.programs,b.capabilities=Xe,b.extensions=ke,b.properties=Pe,b.renderLists=me,b.shadowMap=ge,b.state=Re,b.info=pt}le();let G=new dl(b,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let y=ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(W,te,!1))},this.getSize=function(y){return y.set(W,te)},this.setSize=function(y,L,F=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,te=L,t.width=Math.floor(y*V),t.height=Math.floor(L*V),F===!0&&(t.style.width=y+"px",t.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(W*V,te*V).floor()},this.setDrawingBufferSize=function(y,L,F){W=y,te=L,V=F,t.width=Math.floor(y*F),t.height=Math.floor(L*F),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(Ee)},this.setViewport=function(y,L,F,z){y.isVector4?Ee.set(y.x,y.y,y.z,y.w):Ee.set(y,L,F,z),Re.viewport(P.copy(Ee).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Ie)},this.setScissor=function(y,L,F,z){y.isVector4?Ie.set(y.x,y.y,y.z,y.w):Ie.set(y,L,F,z),Re.scissor(B.copy(Ie).multiplyScalar(V).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(y){Re.setScissorTest(tt=y)},this.setOpaqueSort=function(y){se=y},this.setTransparentSort=function(y){fe=y},this.getClearColor=function(y){return y.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(y=!0,L=!0,F=!0){let z=0;if(y){let D=!1;if(U!==null){let ie=U.texture.format;D=ie===Ol||ie===Nl||ie===Ul}if(D){let ie=U.texture.type,de=ie===On||ie===bi||ie===Is||ie===is||ie===Ll||ie===Dl,_e=Le.getClearColor(),be=Le.getClearAlpha(),Ne=_e.r,Be=_e.g,Me=_e.b;de?(g[0]=Ne,g[1]=Be,g[2]=Me,g[3]=be,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ne,x[1]=Be,x[2]=Me,x[3]=be,R.clearBufferiv(R.COLOR,0,x))}else z|=R.COLOR_BUFFER_BIT}L&&(z|=R.DEPTH_BUFFER_BIT),F&&(z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),me.dispose(),Je.dispose(),Pe.dispose(),v.dispose(),O.dispose(),Y.dispose(),ut.dispose(),I.dispose(),we.dispose(),G.dispose(),G.removeEventListener("sessionstart",Jl),G.removeEventListener("sessionend",Kl),ci.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let y=pt.autoReset,L=ge.enabled,F=ge.autoUpdate,z=ge.needsUpdate,D=ge.type;le(),pt.autoReset=y,ge.enabled=L,ge.autoUpdate=F,ge.needsUpdate=z,ge.type=D}function ue(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ze(y){let L=y.target;L.removeEventListener("dispose",ze),_t(L)}function _t(y){It(y),Pe.remove(y)}function It(y){let L=Pe.get(y).programs;L!==void 0&&(L.forEach(function(F){we.releaseProgram(F)}),y.isShaderMaterial&&we.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,F,z,D,ie){L===null&&(L=$);let de=D.isMesh&&D.matrixWorld.determinant()<0,_e=ou(y,L,F,z,D);Re.setMaterial(z,de);let be=F.index,Ne=1;if(z.wireframe===!0){if(be=j.getWireframeAttribute(F),be===void 0)return;Ne=2}let Be=F.drawRange,Me=F.attributes.position,je=Be.start*Ne,dt=(Be.start+Be.count)*Ne;ie!==null&&(je=Math.max(je,ie.start*Ne),dt=Math.min(dt,(ie.start+ie.count)*Ne)),be!==null?(je=Math.max(je,0),dt=Math.min(dt,be.count)):Me!=null&&(je=Math.max(je,0),dt=Math.min(dt,Me.count));let mt=dt-je;if(mt<0||mt===1/0)return;ut.setup(D,z,_e,F,be);let Ht,nt=xe;if(be!==null&&(Ht=Z.get(be),nt=Ze,nt.setIndex(Ht)),D.isMesh)z.wireframe===!0?(Re.setLineWidth(z.wireframeLinewidth*ve()),nt.setMode(R.LINES)):nt.setMode(R.TRIANGLES);else if(D.isLine){let Te=z.linewidth;Te===void 0&&(Te=1),Re.setLineWidth(Te*ve()),D.isLineSegments?nt.setMode(R.LINES):D.isLineLoop?nt.setMode(R.LINE_LOOP):nt.setMode(R.LINE_STRIP)}else D.isPoints?nt.setMode(R.POINTS):D.isSprite&&nt.setMode(R.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)nt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))nt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Te=D._multiDrawStarts,En=D._multiDrawCounts,it=D._multiDrawCount,nn=be?Z.get(be).bytesPerElement:1,Pi=Pe.get(z).currentProgram.getUniforms();for(let Wt=0;Wt<it;Wt++)Pi.setValue(R,"_gl_DrawID",Wt),nt.render(Te[Wt]/nn,En[Wt])}else if(D.isInstancedMesh)nt.renderInstances(je,mt,D.count);else if(F.isInstancedBufferGeometry){let Te=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,En=Math.min(F.instanceCount,Te);nt.renderInstances(je,mt,En)}else nt.render(je,mt)};function st(y,L,F){y.transparent===!0&&y.side===on&&y.forceSinglePass===!1?(y.side=Gt,y.needsUpdate=!0,Js(y,L,F),y.side=ni,y.needsUpdate=!0,Js(y,L,F),y.side=on):Js(y,L,F)}this.compile=function(y,L,F=null){F===null&&(F=y),f=Je.get(F),f.init(L),E.push(f),F.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),y!==F&&y.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let z=new Set;return y.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ie=D.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let _e=ie[de];st(_e,F,D),z.add(_e)}else st(ie,F,D),z.add(ie)}),E.pop(),f=null,z},this.compileAsync=function(y,L,F=null){let z=this.compile(y,L,F);return new Promise(D=>{function ie(){if(z.forEach(function(de){Pe.get(de).currentProgram.isReady()&&z.delete(de)}),z.size===0){D(y);return}setTimeout(ie,10)}ke.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let tn=null;function Sn(y){tn&&tn(y)}function Jl(){ci.stop()}function Kl(){ci.start()}let ci=new Lh;ci.setAnimationLoop(Sn),typeof self!="undefined"&&ci.setContext(self),this.setAnimationLoop=function(y){tn=y,G.setAnimationLoop(y),y===null?ci.stop():ci.start()},G.addEventListener("sessionstart",Jl),G.addEventListener("sessionend",Kl),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(L),L=G.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,L,U),f=Je.get(y,E.length),f.init(L),E.push(f),Ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(Ce),ye=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,ye),m=me.get(y,S.length),m.init(),S.push(m),G.enabled===!0&&G.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();ie!==null&&Ca(ie,L,-1/0,b.sortObjects)}Ca(y,L,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(se,fe),Q=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Q&&Le.addToRenderList(m,y),this.info.render.frame++,ne===!0&&ee.beginShadows();let F=f.state.shadowsArray;ge.render(F,y,L),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,D=m.transmissive;if(f.setupLights(),L.isArrayCamera){let ie=L.cameras;if(D.length>0)for(let de=0,_e=ie.length;de<_e;de++){let be=ie[de];Ql(z,D,y,be)}Q&&Le.render(y);for(let de=0,_e=ie.length;de<_e;de++){let be=ie[de];jl(m,y,be,be.viewport)}}else D.length>0&&Ql(z,D,y,L),Q&&Le.render(y),jl(m,y,L);U!==null&&(w.updateMultisampleRenderTarget(U),w.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(b,y,L),ut.resetDefaultState(),M=-1,_=null,E.pop(),E.length>0?(f=E[E.length-1],ne===!0&&ee.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ca(y,L,F,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)F=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){z&&Ve.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ce);let de=Y.update(y),_e=y.material;_e.visible&&m.push(y,de,_e,F,Ve.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){let de=Y.update(y),_e=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ve.copy(y.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ve.copy(de.boundingSphere.center)),Ve.applyMatrix4(y.matrixWorld).applyMatrix4(Ce)),Array.isArray(_e)){let be=de.groups;for(let Ne=0,Be=be.length;Ne<Be;Ne++){let Me=be[Ne],je=_e[Me.materialIndex];je&&je.visible&&m.push(y,de,je,F,Ve.z,Me)}}else _e.visible&&m.push(y,de,_e,F,Ve.z,null)}}let ie=y.children;for(let de=0,_e=ie.length;de<_e;de++)Ca(ie[de],L,F,z)}function jl(y,L,F,z){let D=y.opaque,ie=y.transmissive,de=y.transparent;f.setupLightsView(F),ne===!0&&ee.setGlobalState(b.clippingPlanes,F),z&&Re.viewport(P.copy(z)),D.length>0&&Zs(D,L,F),ie.length>0&&Zs(ie,L,F),de.length>0&&Zs(de,L,F),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ql(y,L,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new kn(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Os:On,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=f.state.transmissionRenderTarget[z.id],de=z.viewport||P;ie.setSize(de.z,de.w);let _e=b.getRenderTarget();b.setRenderTarget(ie),b.getClearColor(H),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear(),Q&&Le.render(F);let be=b.toneMapping;b.toneMapping=ei;let Ne=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),ne===!0&&ee.setGlobalState(b.clippingPlanes,z),Zs(y,F,z),w.updateMultisampleRenderTarget(ie),w.updateRenderTargetMipmap(ie),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Me=0,je=L.length;Me<je;Me++){let dt=L[Me],mt=dt.object,Ht=dt.geometry,nt=dt.material,Te=dt.group;if(nt.side===on&&mt.layers.test(z.layers)){let En=nt.side;nt.side=Gt,nt.needsUpdate=!0,ec(mt,F,z,Ht,nt,Te),nt.side=En,nt.needsUpdate=!0,Be=!0}}Be===!0&&(w.updateMultisampleRenderTarget(ie),w.updateRenderTargetMipmap(ie))}b.setRenderTarget(_e),b.setClearColor(H,K),Ne!==void 0&&(z.viewport=Ne),b.toneMapping=be}function Zs(y,L,F){let z=L.isScene===!0?L.overrideMaterial:null;for(let D=0,ie=y.length;D<ie;D++){let de=y[D],_e=de.object,be=de.geometry,Ne=z===null?de.material:z,Be=de.group;_e.layers.test(F.layers)&&ec(_e,L,F,be,Ne,Be)}}function ec(y,L,F,z,D,ie){y.onBeforeRender(b,L,F,z,D,ie),y.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),D.onBeforeRender(b,L,F,z,y,ie),D.transparent===!0&&D.side===on&&D.forceSinglePass===!1?(D.side=Gt,D.needsUpdate=!0,b.renderBufferDirect(F,L,z,D,y,ie),D.side=ni,D.needsUpdate=!0,b.renderBufferDirect(F,L,z,D,y,ie),D.side=on):b.renderBufferDirect(F,L,z,D,y,ie),y.onAfterRender(b,L,F,z,D,ie)}function Js(y,L,F){L.isScene!==!0&&(L=$);let z=Pe.get(y),D=f.state.lights,ie=f.state.shadowsArray,de=D.state.version,_e=we.getParameters(y,D.state,ie,L,F),be=we.getProgramCacheKey(_e),Ne=z.programs;z.environment=y.isMeshStandardMaterial?L.environment:null,z.fog=L.fog,z.envMap=(y.isMeshStandardMaterial?O:v).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",ze),Ne=new Map,z.programs=Ne);let Be=Ne.get(be);if(Be!==void 0){if(z.currentProgram===Be&&z.lightsStateVersion===de)return nc(y,_e),Be}else _e.uniforms=we.getUniforms(y),y.onBeforeCompile(_e,b),Be=we.acquireProgram(_e,be),Ne.set(be,Be),z.uniforms=_e.uniforms;let Me=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Me.clippingPlanes=ee.uniform),nc(y,_e),z.needsLights=cu(y),z.lightsStateVersion=de,z.needsLights&&(Me.ambientLightColor.value=D.state.ambient,Me.lightProbe.value=D.state.probe,Me.directionalLights.value=D.state.directional,Me.directionalLightShadows.value=D.state.directionalShadow,Me.spotLights.value=D.state.spot,Me.spotLightShadows.value=D.state.spotShadow,Me.rectAreaLights.value=D.state.rectArea,Me.ltc_1.value=D.state.rectAreaLTC1,Me.ltc_2.value=D.state.rectAreaLTC2,Me.pointLights.value=D.state.point,Me.pointLightShadows.value=D.state.pointShadow,Me.hemisphereLights.value=D.state.hemi,Me.directionalShadowMap.value=D.state.directionalShadowMap,Me.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Me.spotShadowMap.value=D.state.spotShadowMap,Me.spotLightMatrix.value=D.state.spotLightMatrix,Me.spotLightMap.value=D.state.spotLightMap,Me.pointShadowMap.value=D.state.pointShadowMap,Me.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=Be,z.uniformsList=null,Be}function tc(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Qi.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function nc(y,L){let F=Pe.get(y);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.batchingColor=L.batchingColor,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.instancingMorph=L.instancingMorph,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function ou(y,L,F,z,D){L.isScene!==!0&&(L=$),w.resetTextureUnits();let ie=L.fog,de=z.isMeshStandardMaterial?L.environment:null,_e=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:hs,be=(z.isMeshStandardMaterial?O:v).get(z.envMap||de),Ne=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Be=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Me=!!F.morphAttributes.position,je=!!F.morphAttributes.normal,dt=!!F.morphAttributes.color,mt=ei;z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(mt=b.toneMapping);let Ht=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=Ht!==void 0?Ht.length:0,Te=Pe.get(z),En=f.state.lights;if(ne===!0&&(ye===!0||y!==_)){let jt=y===_&&z.id===M;ee.setState(z,y,jt)}let it=!1;z.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==En.state.version||Te.outputColorSpace!==_e||D.isBatchedMesh&&Te.batching===!1||!D.isBatchedMesh&&Te.batching===!0||D.isBatchedMesh&&Te.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Te.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Te.instancing===!1||!D.isInstancedMesh&&Te.instancing===!0||D.isSkinnedMesh&&Te.skinning===!1||!D.isSkinnedMesh&&Te.skinning===!0||D.isInstancedMesh&&Te.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Te.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Te.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Te.instancingMorph===!1&&D.morphTexture!==null||Te.envMap!==be||z.fog===!0&&Te.fog!==ie||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==Ne||Te.vertexTangents!==Be||Te.morphTargets!==Me||Te.morphNormals!==je||Te.morphColors!==dt||Te.toneMapping!==mt||Te.morphTargetsCount!==nt)&&(it=!0):(it=!0,Te.__version=z.version);let nn=Te.currentProgram;it===!0&&(nn=Js(z,L,D));let Pi=!1,Wt=!1,xs=!1,gt=nn.getUniforms(),pn=Te.uniforms;if(Re.useProgram(nn.program)&&(Pi=!0,Wt=!0,xs=!0),z.id!==M&&(M=z.id,Wt=!0),Pi||_!==y){Re.buffers.depth.getReversed()?(oe.copy(y.projectionMatrix),ju(oe),Qu(oe),gt.setValue(R,"projectionMatrix",oe)):gt.setValue(R,"projectionMatrix",y.projectionMatrix),gt.setValue(R,"viewMatrix",y.matrixWorldInverse);let Wn=gt.map.cameraPosition;Wn!==void 0&&Wn.setValue(R,De.setFromMatrixPosition(y.matrixWorld)),Xe.logarithmicDepthBuffer&&gt.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&gt.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),_!==y&&(_=y,Wt=!0,xs=!0)}if(D.isSkinnedMesh){gt.setOptional(R,D,"bindMatrix"),gt.setOptional(R,D,"bindMatrixInverse");let jt=D.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),gt.setValue(R,"boneTexture",jt.boneTexture,w))}D.isBatchedMesh&&(gt.setOptional(R,D,"batchingTexture"),gt.setValue(R,"batchingTexture",D._matricesTexture,w),gt.setOptional(R,D,"batchingIdTexture"),gt.setValue(R,"batchingIdTexture",D._indirectTexture,w),gt.setOptional(R,D,"batchingColorTexture"),D._colorsTexture!==null&&gt.setValue(R,"batchingColorTexture",D._colorsTexture,w));let vs=F.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&Ue.update(D,F,nn),(Wt||Te.receiveShadow!==D.receiveShadow)&&(Te.receiveShadow=D.receiveShadow,gt.setValue(R,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(pn.envMap.value=be,pn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&L.environment!==null&&(pn.envMapIntensity.value=L.environmentIntensity),Wt&&(gt.setValue(R,"toneMappingExposure",b.toneMappingExposure),Te.needsLights&&lu(pn,xs),ie&&z.fog===!0&&he.refreshFogUniforms(pn,ie),he.refreshMaterialUniforms(pn,z,V,te,f.state.transmissionRenderTarget[y.id]),Qi.upload(R,tc(Te),pn,w)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Qi.upload(R,tc(Te),pn,w),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&gt.setValue(R,"center",D.center),gt.setValue(R,"modelViewMatrix",D.modelViewMatrix),gt.setValue(R,"normalMatrix",D.normalMatrix),gt.setValue(R,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let jt=z.uniformsGroups;for(let Wn=0,qn=jt.length;Wn<qn;Wn++){let ic=jt[Wn];I.update(ic,nn),I.bind(ic,nn)}}return nn}function lu(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function cu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,L,F){Pe.get(y.texture).__webglTexture=L,Pe.get(y.depthTexture).__webglTexture=F;let z=Pe.get(y);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,L){let F=Pe.get(y);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,F=0){U=y,T=L,C=F;let z=!0,D=null,ie=!1,de=!1;if(y){let be=Pe.get(y);if(be.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(R.FRAMEBUFFER,null),z=!1;else if(be.__webglFramebuffer===void 0)w.setupRenderTarget(y);else if(be.__hasExternalTextures)w.rebindTextures(y,Pe.get(y.texture).__webglTexture,Pe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Me=y.depthTexture;if(be.__boundDepthTexture!==Me){if(Me!==null&&Pe.has(Me)&&(y.width!==Me.image.width||y.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(de=!0);let Be=Pe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[L])?D=Be[L][F]:D=Be[L],ie=!0):y.samples>0&&w.useMultisampledRTT(y)===!1?D=Pe.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?D=Be[F]:D=Be,P.copy(y.viewport),B.copy(y.scissor),k=y.scissorTest}else P.copy(Ee).multiplyScalar(V).floor(),B.copy(Ie).multiplyScalar(V).floor(),k=tt;if(Re.bindFramebuffer(R.FRAMEBUFFER,D)&&z&&Re.drawBuffers(y,D),Re.viewport(P),Re.scissor(B),Re.setScissorTest(k),ie){let be=Pe.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,be.__webglTexture,F)}else if(de){let be=Pe.get(y.texture),Ne=L||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,be.__webglTexture,F||0,Ne)}M=-1},this.readRenderTargetPixels=function(y,L,F,z,D,ie,de){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){Re.bindFramebuffer(R.FRAMEBUFFER,_e);try{let be=y.texture,Ne=be.format,Be=be.type;if(!Xe.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&F>=0&&F<=y.height-D&&R.readPixels(L,F,z,D,Ge.convert(Ne),Ge.convert(Be),ie)}finally{let be=U!==null?Pe.get(U).__webglFramebuffer:null;Re.bindFramebuffer(R.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(y,L,F,z,D,ie,de){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){let be=y.texture,Ne=be.format,Be=be.type;if(!Xe.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=y.width-z&&F>=0&&F<=y.height-D){Re.bindFramebuffer(R.FRAMEBUFFER,_e);let Me=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Me),R.bufferData(R.PIXEL_PACK_BUFFER,ie.byteLength,R.STREAM_READ),R.readPixels(L,F,z,D,Ge.convert(Ne),Ge.convert(Be),0);let je=U!==null?Pe.get(U).__webglFramebuffer:null;Re.bindFramebuffer(R.FRAMEBUFFER,je);let dt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ku(R,dt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Me),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ie),R.deleteBuffer(Me),R.deleteSync(dt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,L=null,F=0){y.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,y=arguments[1]);let z=Math.pow(2,-F),D=Math.floor(y.image.width*z),ie=Math.floor(y.image.height*z),de=L!==null?L.x:0,_e=L!==null?L.y:0;w.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,F,0,0,de,_e,D,ie),Re.unbindTexture()},this.copyTextureToTexture=function(y,L,F=null,z=null,D=0){y.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,y=arguments[1],L=arguments[2],D=arguments[3]||0,F=null);let ie,de,_e,be,Ne,Be,Me,je,dt,mt=y.isCompressedTexture?y.mipmaps[D]:y.image;F!==null?(ie=F.max.x-F.min.x,de=F.max.y-F.min.y,_e=F.isBox3?F.max.z-F.min.z:1,be=F.min.x,Ne=F.min.y,Be=F.isBox3?F.min.z:0):(ie=mt.width,de=mt.height,_e=mt.depth||1,be=0,Ne=0,Be=0),z!==null?(Me=z.x,je=z.y,dt=z.z):(Me=0,je=0,dt=0);let Ht=Ge.convert(L.format),nt=Ge.convert(L.type),Te;L.isData3DTexture?(w.setTexture3D(L,0),Te=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(w.setTexture2DArray(L,0),Te=R.TEXTURE_2D_ARRAY):(w.setTexture2D(L,0),Te=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);let En=R.getParameter(R.UNPACK_ROW_LENGTH),it=R.getParameter(R.UNPACK_IMAGE_HEIGHT),nn=R.getParameter(R.UNPACK_SKIP_PIXELS),Pi=R.getParameter(R.UNPACK_SKIP_ROWS),Wt=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,be),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ne),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Be);let xs=y.isDataArrayTexture||y.isData3DTexture,gt=L.isDataArrayTexture||L.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let pn=Pe.get(y),vs=Pe.get(L),jt=Pe.get(pn.__renderTarget),Wn=Pe.get(vs.__renderTarget);Re.bindFramebuffer(R.READ_FRAMEBUFFER,jt.__webglFramebuffer),Re.bindFramebuffer(R.DRAW_FRAMEBUFFER,Wn.__webglFramebuffer);for(let qn=0;qn<_e;qn++)xs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pe.get(y).__webglTexture,D,Be+qn),y.isDepthTexture?(gt&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pe.get(L).__webglTexture,D,dt+qn),R.blitFramebuffer(be,Ne,ie,de,Me,je,ie,de,R.DEPTH_BUFFER_BIT,R.NEAREST)):gt?R.copyTexSubImage3D(Te,D,Me,je,dt+qn,be,Ne,ie,de):R.copyTexSubImage2D(Te,D,Me,je,dt+qn,be,Ne,ie,de);Re.bindFramebuffer(R.READ_FRAMEBUFFER,null),Re.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else gt?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(Te,D,Me,je,dt,ie,de,_e,Ht,nt,mt.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(Te,D,Me,je,dt,ie,de,_e,Ht,mt.data):R.texSubImage3D(Te,D,Me,je,dt,ie,de,_e,Ht,nt,mt):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,D,Me,je,ie,de,Ht,nt,mt.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,D,Me,je,mt.width,mt.height,Ht,mt.data):R.texSubImage2D(R.TEXTURE_2D,D,Me,je,ie,de,Ht,nt,mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,En),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,it),R.pixelStorei(R.UNPACK_SKIP_PIXELS,nn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wt),D===0&&L.generateMipmaps&&R.generateMipmap(Te),Re.unbindTexture()},this.copyTextureToTexture3D=function(y,L,F=null,z=null,D=0){return y.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,y=arguments[2],L=arguments[3],D=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,L,F,z,D)},this.initRenderTarget=function(y){Pe.get(y).__webglFramebuffer===void 0&&w.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),Re.unbindTexture()},this.resetState=function(){T=0,C=0,U=null,Re.reset(),ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Xr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$r=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zo,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new A,Yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},si=class extends zn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qi,Ss=new A,Xi=new A,$i=new A,Yi=new Fe,Es=new Fe,kh=new lt,vr=new A,ws=new A,yr=new A,ih=new Fe,ro=new Fe,sh=new Fe,Mi=class extends wt{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fl(t,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Yr(n,3,0,!1)),qi.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=qi,this.material=e,this.center=new Fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),kh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-$i.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_r(vr.set(-.5,-.5,0),$i,a,Xi,s,r),_r(ws.set(.5,-.5,0),$i,a,Xi,s,r),_r(yr.set(.5,.5,0),$i,a,Xi,s,r),ih.set(0,0),ro.set(1,0),sh.set(1,1);let o=e.ray.intersectTriangle(vr,ws,yr,!1,Ss);if(o===null&&(_r(ws.set(-.5,.5,0),$i,a,Xi,s,r),ro.set(0,1),o=e.ray.intersectTriangle(vr,yr,ws,!1,Ss),o===null))return;let c=e.ray.origin.distanceTo(Ss);c<e.near||c>e.far||t.push({distance:c,point:Ss.clone(),uv:Ln.getInterpolation(Ss,vr,ws,yr,ih,ro,sh,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _r(i,e,t,n,s,r){Yi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*Yi.x-s*Yi.y,Es.y=s*Yi.x+r*Yi.y):Es.copy(Yi),i.copy(e),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(kh)}var ri=class extends zn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zr=new A,Jr=new A,rh=new lt,Ts=new Ls,br=new rs,ao=new A,ah=new A,pl=class extends wt{constructor(e=new Bt,t=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Zr.fromBufferAttribute(t,s-1),Jr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Zr.distanceTo(Jr);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;rh.copy(s).invert(),Ts.copy(e.ray).applyMatrix4(rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),S=h.getX(x+1),E=Mr(this,e,Ts,c,f,S);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Mr(this,e,Ts,c,x,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let f=Mr(this,e,Ts,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Mr(this,e,Ts,c,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Zr.fromBufferAttribute(a,s),Jr.fromBufferAttribute(a,r),t.distanceSqToSegment(Zr,Jr,ao,ah)>n)return;ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);if(!(c<e.near||c>e.far))return{distance:c,point:ah.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var oh=new A,lh=new A,Si=class extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)oh.fromBufferAttribute(t,s),lh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+oh.distanceTo(lh);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends Yt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new A,h=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$e=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(p,2));function S(){let b=new A,N=new A,T=0,C=(t-e)/n;for(let U=0;U<=r;U++){let M=[],_=U/r,P=_*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,H=k*c+o,K=Math.sin(H),W=Math.cos(H);N.x=P*K,N.y=-_*n+m,N.z=P*W,u.push(N.x,N.y,N.z),b.set(K,C,W).normalize(),d.push(b.x,b.y,b.z),p.push(k,1-_),M.push(g++)}x.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let _=x[M][U],P=x[M+1][U],B=x[M+1][U+1],k=x[M][U+1];(e>0||M!==0)&&(h.push(_,P,k),T+=3),(t>0||M!==r-1)&&(h.push(P,B,k),T+=3)}l.addGroup(f,T,0),f+=T}function E(b){let N=g,T=new Fe,C=new A,U=0,M=b===!0?e:t,_=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;let P=g;for(let B=0;B<=s;B++){let H=B/s*c+o,K=Math.cos(H),W=Math.sin(H);C.x=M*W,C.y=m*_,C.z=M*K,u.push(C.x,C.y,C.z),d.push(0,_,0),T.x=K*.5+.5,T.y=W*.5*_+.5,p.push(T.x,T.y),g++}for(let B=0;B<s;B++){let k=N+B,H=P+B;b===!0?h.push(H,H+1,k):h.push(H+1,H,k),U+=3}l.addGroup(f,U,b===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},os=class i extends $e{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sr=new A,Er=new A,oo=new A,wr=new Ln,Ei=class extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Lr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:f}=wr;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),wr.getNormal(oo),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let E=(S+1)%3,b=u[S],N=u[E],T=wr[h[S]],C=wr[h[E]],U=`${b}_${N}`,M=`${N}_${b}`;M in d&&d[M]?(oo.dot(d[M].normal)<=r&&(p.push(T.x,T.y,T.z),p.push(C.x,C.y,C.z)),d[M]=null):U in d||(d[U]={index0:l[S],index1:l[E],normal:oo.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];Sr.fromBufferAttribute(o,x),Er.fromBufferAttribute(o,m),p.push(Sr.x,Sr.y,Sr.z),p.push(Er.x,Er.y,Er.z)}this.setAttribute("position",new ct(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var jr=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,p=new A,g=new Fe;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let S=f+m,E=S,b=S+n+1,N=S+n+2,T=S+1;o.push(E,b,T),o.push(b,N,T)}}this.setIndex(o),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hn=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let S=[],E=f/n,b=0;f===0&&a===0?b=.5/t:f===n&&c===Math.PI&&(b=-.5/t);for(let N=0;N<=t;N++){let T=N/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+b,1-E),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let E=h[f][S+1],b=h[f][S],N=h[f+1][S],T=h[f+1][S+1];(f!==0||a>0)&&p.push(E,b,T),(f!==n-1||c<Math.PI)&&p.push(b,N,T)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ls=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(x,m,S),a.push(m,f,S)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mt=class extends zn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Tr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=e,o=2*t-n;break;case hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cc:a=e,c=2*n-t;break;case hc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let N=0;N!==o;++N)r[N]=f*a[h+N]+S*a[l+N]+E*a[c+N]+b*a[u+N];return r}},gl=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},xl=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Y0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Yo;var wi=class extends un{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Dr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends un{};vl.prototype.ValueTypeName="color";var yl=class extends un{};yl.prototype.ValueTypeName="number";var _l=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qr=class extends un{InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends un{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Dr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends un{};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Z0=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lo=new lt,ch=new A,hh=new A,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wl=class extends El{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ia=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=uh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=uh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function uh(){return performance.now()}var Fl="\\[\\]\\.:\\/",J0=new RegExp("["+Fl+"]","g"),zl="[^"+Fl+"]",K0="[^"+Fl.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",zl),Q0=/(WCOD+)?/.source.replace("WCOD",K0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),ng=new RegExp("^"+j0+Q0+eg+tg+"$"),ig=["material","materials","bones","map"],Tl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Tl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var dh=new lt,sa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ls(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dh),this}intersectObject(e,t=!0,n=[]){return Al(e,this,n,t),n.sort(fh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Al(e[s],this,n,t);return n.sort(fh),n}};function fh(i,e){return i.distance-e.distance}function Al(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Al(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);function Jt(i,e,t,n,s){let r=Math.cos(t),a=Math.sin(t);return{x:i+n*r+s*a,z:e-n*a+s*r}}function yn(i,e,t,n,s){let r=n-i,a=s-e,o=Math.cos(t),c=Math.sin(t);return{x:r*o-a*c,z:r*c+a*o}}function Bn(i,e,t,n,s=0){return{cx:i,cz:e,hx:t,hz:n,h:s}}function ks(i,e,t,n,s){let r=Jt(i.x,i.z,i.h,e,t);return Bn(r.x,r.z,n,s,i.h)}function ds(i,e,t,n){return Bn((i+e)/2,(t+n)/2,(e-i)/2,(n-t)/2,0)}function Fh(i){let e=Math.cos(i.h),t=Math.sin(i.h);return[{x:e,z:-t},{x:t,z:e}]}function zh(i,e){let t=Fh(i),n=Fh(e),s=e.cx-i.cx,r=e.cz-i.cz,a=[t[0],t[1],n[0],n[1]];for(let o of a){let c=i.hx*Math.abs(t[0].x*o.x+t[0].z*o.z)+i.hz*Math.abs(t[1].x*o.x+t[1].z*o.z),l=e.hx*Math.abs(n[0].x*o.x+n[0].z*o.z)+e.hz*Math.abs(n[1].x*o.x+n[1].z*o.z);if(Math.abs(s*o.x+r*o.z)>c+l)return!1}return!0}function Bl(i,e,t,n=0){let s=yn(i.cx,i.cz,i.h,e,t);return Math.abs(s.x)<=i.hx+n&&Math.abs(s.z)<=i.hz+n}function la(i,e,t){let n=yn(i.cx,i.cz,i.h,e,t),s=Math.max(0,Math.abs(n.x)-i.hx),r=Math.max(0,Math.abs(n.z)-i.hz);return Math.hypot(s,r)}function Bh(i,e,t,n,s=.002){return i<n-s&&t<e-s}function sg(i,e){let t=i-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t}function ca(i,e){let t=sg(i,e);return t>Math.PI/2&&(t-=Math.PI),t<-Math.PI/2&&(t+=Math.PI),t}var ht=(i,e,t)=>Math.max(e,Math.min(t,i)),Fs=(i,e,t)=>i+(e-i)*t;function fs(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new Kr(s);return a.colorSpace=Ut,a.anisotropy=4,n&&(a.wrapS=a.wrapT=Ps,a.repeat.set(n[0],n[1])),a}function Hh(){return fs(512,512,(i,e,t)=>{i.fillStyle="#8d9096",i.fillRect(0,0,e,t);for(let n=0;n<9e3;n++){let s=120+Math.random()*40;i.fillStyle=`rgba(${s},${s},${s+4},${Math.random()*.25})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}i.strokeStyle="rgba(60,60,60,0.35)",i.lineWidth=2,i.strokeRect(0,0,e,t)},[12,8])}function Hn(i,e={}){let{w:t=512,h:n=256,bg:s="rgba(0,0,0,0)",color:r="#ffffff",font:a="bold 120px sans-serif",border:o=null,sub:c=null,subFont:l="bold 56px sans-serif"}=e;return fs(t,n,h=>{h.fillStyle=s,h.fillRect(0,0,t,n),o&&(h.strokeStyle=o,h.lineWidth=16,h.strokeRect(8,8,t-16,n-16)),h.fillStyle=r,h.textAlign="center",h.textBaseline="middle",h.font=a,h.fillText(i,t/2,c?n*.4:n/2),c&&(h.font=l,h.fillText(c,t/2,n*.76))})}function Hl(i="#f2c200",e="rgba(0,0,0,0)",t=null){return fs(512,512,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=i,n.lineWidth=34;for(let a=-s;a<s*2;a+=96)n.beginPath(),n.moveTo(a,0),n.lineTo(a+r,r),n.stroke();n.lineWidth=24,n.strokeRect(12,12,s-24,r-24),t&&(n.fillStyle="#111",n.fillRect(56,r/2-70,s-112,140),n.fillStyle=i,n.font="bold 92px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,s/2,r/2+4))})}function Vl(i){return fs(256,256,(e,t,n)=>{e.fillStyle="#b8874f",e.fillRect(0,0,t,n);for(let s=0;s<1500;s++)e.fillStyle=`rgba(90,60,30,${Math.random()*.12})`,e.fillRect(Math.random()*t,Math.random()*n,3,1);e.fillStyle="rgba(210,190,150,0.8)",e.fillRect(t/2-14,0,28,n),i&&(e.fillStyle="#222",e.font="bold 40px sans-serif",e.textAlign="center",e.fillText(i,t/2,n*.7),e.font="28px sans-serif",e.fillText("\u2191 \u2191",t/2,n*.3))})}function Gl(){return fs(256,64,(i,e,t)=>{i.fillStyle="#c49a63",i.fillRect(0,0,e,t);for(let n=0;n<40;n++){i.strokeStyle=`rgba(110,75,35,${.1+Math.random()*.2})`,i.lineWidth=1+Math.random()*2,i.beginPath();let s=Math.random()*t;i.moveTo(0,s),i.bezierCurveTo(e/3,s+Math.random()*8-4,2*e/3,s+Math.random()*8-4,e,s),i.stroke()}})}function Vh(){return fs(512,320,(i,e,t)=>{i.fillStyle="#d9d9d9",i.fillRect(0,0,e,t),i.fillStyle="#111",i.font="bold 34px sans-serif",i.fillText("PLAQUE DE CAPACIT\xC9",24,48),i.font="28px sans-serif",i.fillText("Centre de charge : 600 mm",24,100),i.fillText("Hauteur \u2264 3,0 m : 2000 kg",24,150),i.fillText("Hauteur > 3,0 m : 1200 kg",24,200),i.fillText("Lev\xE9e maximale : 4,5 m",24,250),i.fillText("M\xE2t : triplex  \xB7  Propane",24,298)})}var vt={W:1,D:1.2,DECK:.15,POCKET_TOP:.12,STRINGERS:[-.47,0,.47]},Ye={x0:-8.1,bayW:2.7,bays:6,levels:[1.5,3],height:4.4,rows:{A:{zFront:8,zBack:9.1,face:0},B:{zFront:2,zBack:.9,face:Math.PI}}},dn={parking:{minX:-23.3,maxX:-20.7,minZ:-13.4,maxZ:-8},walkway:{minX:-30,maxX:16,minZ:-4.6,maxZ:-3.4},horn:[{minX:-11.2,maxX:-8.6,minZ:2.3,maxZ:7.7},{minX:8.6,maxX:11.2,minZ:2.3,maxZ:7.7}],truckBed:{minX:18,maxX:20.5,minZ:-16,maxZ:-6.5,y:1.3},inclineRamp:null},zs={x:-22,z:-9,h:0};function Vn(i,e,t){let n=Ye.rows[i],s=Ye.x0+(e+.5)*Ye.bayW,r=(n.zFront+n.zBack)/2,a=t===0?0:Ye.levels[t-1];return{x:s,z:r,y:a,face:n.face,minX:Ye.x0+e*Ye.bayW,maxX:Ye.x0+(e+1)*Ye.bayW,minZ:Math.min(n.zFront,n.zBack),maxZ:Math.max(n.zFront,n.zBack)}}var Wl={};function et(i,e){return Wl[i]||(Wl[i]=new Mt(e)),Wl[i]}function xt(i,e,t,n,s=0,r=0,a=0,o=!0){let c=new re(new Pt(i,e,t),n);return c.position.set(s,r,a),c.castShadow=o,c.receiveShadow=!0,c}var ha=class{constructor(e,t="high"){this.scene=e,this.quality=t,this.staticObstacles=[],this.surfaces=[],this.pallets=[],this.cones=[],this.pedestrians=[],this.falling=[],this.time=0,this.root=new Qe,this.exGroup=new Qe,e.add(this.root),e.add(this.exGroup),this.pulsers=[],this.build()}addObstacle(e,t,n,s,r,a,o,c){this.staticObstacles.push({obb:ds(e,t,n,s),y0:r,y1:a,kind:o,label:c})}floorDecal(e,t,n,s,r,a=.006){let o=new re(new Zt(t-e,s-n),r);return o.rotation.x=-Math.PI/2,o.position.set((e+t)/2,a,(n+s)/2),o.receiveShadow=!0,this.root.add(o),o}line(e,t,n,s,r=15909376,a=.1){let o=Math.hypot(n-e,s-t),c=new re(new Zt(a,o),et("line"+r,{color:r,roughness:.6}));c.rotation.x=-Math.PI/2,c.rotation.z=-Math.atan2(n-e,s-t),c.position.set((e+n)/2,.005,(t+s)/2),c.receiveShadow=!0,this.root.add(c)}build(){let e=this.root,t=new Mt({map:Hh(),roughness:.92,metalness:0}),n=new re(new Zt(60,34),t);n.rotation.x=-Math.PI/2,n.position.set(0,0,-3),n.receiveShadow=!0,e.add(n);let s=et("wall",{color:14211806,roughness:.9}),r=new Mt({map:Hl("#f2c200","#1a1a1a"),roughness:.8}),a=7,o=[[-30.3,-30,-20,14],[30,30.3,-20,14],[-30.3,30.3,-20.3,-20],[-30.3,30.3,14,14.3]];for(let[d,p,g,x]of o){let m=p-d,f=x-g;e.add(xt(m,a,f,s,(d+p)/2,a/2,(g+x)/2,!1));let S=xt(m+.02,.6,f+.02,r,(d+p)/2,.3,(g+x)/2,!1);e.add(S),this.addObstacle(d,p,g,x,0,a,"wall","mur")}let c=xt(4,4,.05,et("door",{color:6122878,roughness:.6,metalness:.4}),24,2,-19.95,!1);e.add(c);let l=et("roofbeam",{color:7042176,roughness:.7,metalness:.3});for(let d=-24;d<=24;d+=8)e.add(xt(.3,.5,34,l,d,6.8,-3,!1));let h=et("col",{color:10527914,roughness:.9}),u=et("guard",{color:15909376,roughness:.5});for(let[d,p]of[[-18,4],[18,4],[-6,-17.5],[8,-17.5]])e.add(xt(.5,a,.5,h,d,a/2,p)),e.add(xt(.8,1,.8,u,d,.5,p)),this.addObstacle(d-.4,d+.4,p-.4,p+.4,0,a,"structure","colonne");this.buildRacks(),this.buildTruck(),this.buildMarkings(),this.buildDecor()}buildRacks(){let e=et("upright",{color:2052008,roughness:.5,metalness:.3}),t=et("beam",{color:15760384,roughness:.5,metalness:.3}),n=Ye.bays*Ye.bayW;for(let[s,r]of Object.entries(Ye.rows)){let a=Math.min(r.zFront,r.zBack),o=Math.max(r.zFront,r.zBack),c=r.zFront<r.zBack?1:-1;for(let l=0;l<=Ye.bays;l++){let h=Ye.x0+l*Ye.bayW;for(let d of[a+.04,o-.04])this.root.add(xt(.09,Ye.height,.09,e,h,Ye.height/2,d)),this.addObstacle(h-.06,h+.06,d-.06,d+.06,0,Ye.height,"rack","montant de palettier");for(let d=.5;d<Ye.height;d+=1)this.root.add(xt(.04,.04,o-a-.08,e,h,d,(a+o)/2,!1));let u=r.zFront+(c>0?-.05:.05);this.root.add(xt(.2,.4,.12,et("guard",{}),h,.2,u)),this.addObstacle(h-.1,h+.1,u-.06,u+.06,0,.4,"rack","prot\xE8ge-montant")}for(let l of Ye.levels){for(let h of[r.zFront,r.zBack]){let u=h+c*(h===r.zFront?.04:-.04);this.root.add(xt(n,.12,.06,t,Ye.x0+n/2,l-.06,u)),this.addObstacle(Ye.x0,Ye.x0+n,u-.03,u+.03,l-.12,l,"rack","lisse de palettier")}for(let h=0;h<Ye.bays;h++){let u=Vn(s,h,1);this.surfaces.push({obb:ds(u.minX+.08,u.maxX-.08,a+.02,o-.02),y:l,kind:"rack"})}}for(let l=0;l<Ye.bays;l++)for(let h=0;h<=Ye.levels.length;h++){let u=Vn(s,l,h),d=Hn(`${s}${l+1}-${h+1}`,{w:256,h:96,bg:"#ffffff",color:"#111",font:"bold 64px sans-serif"}),p=new re(new Zt(.5,.19),new zt({map:d})),g=h===0?.6:Ye.levels[h-1]-.06,x=r.zFront+(c>0?-.075:.075);p.position.set(u.x,g,x),p.rotation.y=r.face===0?Math.PI:0,this.root.add(p)}}}buildTruck(){let e=dn.truckBed,t=et("bed",{color:4869973,roughness:.7,metalness:.4}),n=new Mt({map:Gl(),roughness:.9}),s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,a=e.maxX-e.minX,o=e.maxZ-e.minZ;this.root.add(xt(a,.25,o,t,s,e.y-.125,r));let c=xt(a-.05,.02,o-.05,n,s,e.y+.001,r);this.root.add(c),this.root.add(xt(a*.8,e.y-.6,o*.9,et("chassis",{color:2236962,roughness:.8}),s,(e.y-.25)/2+.35,r));let l=et("tire",{color:1447446,roughness:.95});for(let g of[e.minZ+1.2,e.minZ+2.3,e.maxZ-1.2])for(let x of[e.minX+.25,e.maxX-.25]){let m=new re(new $e(.5,.5,.35,20),l);m.rotation.z=Math.PI/2,m.position.set(x,.5,g),m.castShadow=!0,this.root.add(m)}let h=et("cab",{color:11740717,roughness:.5,metalness:.3}),u=e.maxZ,d=e.maxZ+1.9;this.root.add(xt(a,2.6,d-u,h,s,.5+1.3,(u+d)/2));let p=xt(a*.9,.9,.05,et("glass",{color:2241348,roughness:.1,metalness:.6}),s,2.5,d+.01,!1);this.root.add(p);for(let g of[e.minX+.25,e.maxX-.25]){let x=new re(new $e(.5,.5,.35,20),l);x.rotation.z=Math.PI/2,x.position.set(g,.5,u+1),this.root.add(x)}this.root.add(xt(.3,.25,.3,et("guard",{}),e.minX-.05,.125,e.minZ+.6)),this.addObstacle(e.minX,e.maxX,e.minZ,e.maxZ,0,e.y,"truck","plateau du camion"),this.addObstacle(e.minX,e.maxX,u,d,0,3.2,"truck","cabine du camion"),this.surfaces.push({obb:ds(e.minX+.05,e.maxX-.05,e.minZ+.05,e.maxZ-.05),y:e.y,kind:"truck"})}buildMarkings(){let e=dn,t=et("walk",{color:3055183,roughness:.7}),n=e.walkway;this.floorDecal(n.minX,n.maxX,n.minZ,n.maxZ,t,.004);let s=Hn("PI\xC9TONS",{w:512,h:128,color:"#ffffff",font:"bold 90px sans-serif"});for(let h=-26;h<15;h+=10){let u=this.floorDecal(h-1.2,h+1.2,n.minZ+.2,n.maxZ-.2,new Mt({map:s,transparent:!0}),.007);u.rotation.z=Math.PI}this.line(n.minX,n.minZ,n.maxX,n.minZ,16777215,.08),this.line(n.minX,n.maxZ,n.maxX,n.maxZ,16777215,.08);let r=Hl("#f2c200","rgba(0,0,0,0)","KLAXON");for(let h of e.horn)this.floorDecal(h.minX,h.maxX,h.minZ,h.maxZ,new Mt({map:r,transparent:!0}),.006);for(let[h,u,d]of[[-11.8,1.6,Math.PI/2],[11.8,1.6,-Math.PI/2]])this.sign(h,u,d,"KLAXONNEZ","#c0392b");let a=e.parking;this.line(a.minX,a.minZ,a.minX,a.maxZ),this.line(a.maxX,a.minZ,a.maxX,a.maxZ),this.line(a.minX,a.minZ,a.maxX,a.minZ);let o=Hn("P",{w:256,h:256,color:"#f2c200",font:"bold 200px sans-serif"});this.floorDecal(a.minX+.4,a.maxX-.4,a.minZ+.3,a.minZ+2.1,new Mt({map:o,transparent:!0}),.007).rotation.z=Math.PI;let c=Ye.x0,l=Ye.x0+Ye.bays*Ye.bayW;this.line(c,7.85,l,7.85,15909376,.08),this.line(c,2.15,l,2.15,15909376,.08),this.line(-28,-2.6,16,-2.6,15909376,.12),this.line(-28,-5.4,16,-5.4,15909376,.12),this.sign(-20,-2.2,Math.PI,"MAX 8 km/h","#1f4fa8")}sign(e,t,n,s,r){let a=et("pole",{color:8947848,metalness:.6,roughness:.4}),o=xt(.06,2.2,.06,a,e,1.1,t);this.root.add(o);let c=Hn(s,{w:512,h:256,bg:r,color:"#ffffff",font:"bold 84px sans-serif",border:"#ffffff"});for(let l of[0,Math.PI]){let h=new re(new Zt(1,.5),new Mt({map:c}));h.position.set(e,2.3,t),h.rotation.y=n+l,this.root.add(h)}this.addObstacle(e-.08,e+.08,t-.08,t+.08,0,2.6,"structure","poteau de signalisation")}buildDecor(){let e=et("cage",{color:10134445,roughness:.5,metalness:.6,wireframe:!0}),t=xt(2.2,2,1.2,e,-27.5,1,11.5,!1);this.root.add(t);let n=et("tank",{color:15132390,roughness:.4,metalness:.5});for(let s=0;s<4;s++){let r=new re(new $e(.18,.18,.75,16),n);r.rotation.z=Math.PI/2,r.position.set(-28.2+s*.45,.25+s%2*.4,11.5),this.root.add(r)}this.addObstacle(-28.7,-26.3,10.8,12.2,0,2,"structure","cage \xE0 propane"),this.sign(-25.6,10.6,Math.PI,"PROPANE","#c0392b");for(let s=0;s<4;s++)this.decorStack(-26+s*1.4,4,2)}decorStack(e,t,n){let s=et("woodd",{color:12094293,roughness:.9}),r=new Mt({map:Vl(""),roughness:.9}),a=0;for(let o=0;o<n;o++)this.root.add(xt(1,.15,1.2,s,e,a+.075,t)),this.root.add(xt(.95,.9,1.1,r,e,a+.15+.45,t)),a+=1.05;this.addObstacle(e-.5,e+.5,t-.6,t+.6,0,a,"pallet","palettes entrepos\xE9es")}clearExercise(){for(let e of this.pallets)this.scene.remove(e.mesh);for(let e of this.cones)this.exGroup.remove(e.mesh);for(let e of this.pedestrians)this.scene.remove(e.mesh);for(this.pallets=[],this.cones=[],this.pedestrians=[],this.falling=[],this.pulsers=[];this.exGroup.children.length;)this.exGroup.remove(this.exGroup.children[0])}addPallet({id:e,x:t,z:n,h:s=0,baseY:r=0,mass:a=600,load:o="boxes",loadH:c=.9,color:l=null}){let h=new Qe,u=et("wood",{map:Gl(),roughness:.9});for(let m of vt.STRINGERS)h.add(xt(.06,.12,vt.D,u,m,.06,0));for(let m=0;m<7;m++){let f=-vt.D/2+.06+m*((vt.D-.12)/6);h.add(xt(vt.W,.03,.12,u,0,.135,f))}let d=vt.DECK;if(o==="boxes"){let m=new Mt({map:Vl(e),roughness:.9});h.add(xt(.95,c,1.1,m,0,vt.DECK+c/2,0));let f=new re(new Pt(.97,c*.9,1.12),new Mt({color:16777215,transparent:!0,opacity:.18,roughness:.2}));f.position.y=vt.DECK+c*.5,h.add(f),d+=c}else if(o==="drums"){let m=et("drum"+(l||2254506),{color:l||2254506,roughness:.4,metalness:.5});for(let[f,S]of[[-.24,-.3],[.24,-.3],[-.24,.3],[.24,.3]]){let E=new re(new $e(.22,.22,c,18),m);E.position.set(f,vt.DECK+c/2,S),E.castShadow=!0,h.add(E)}d+=c}else if(o==="blocks"){let m=et("blocks",{color:9342606,roughness:.95});h.add(xt(.95,c,1.15,m,0,vt.DECK+c/2,0)),d+=c}let p=Hn(e,{w:256,h:128,bg:"#ffffff",color:"#111",font:"bold 54px sans-serif",sub:`${a} kg`,subFont:"bold 40px sans-serif",border:"#c0392b"}),g=new Mi(new si({map:p,depthTest:!0}));g.scale.set(.7,.35,1),g.position.set(0,d+.3,0),h.add(g),this.scene.add(h);let x={id:e,x:t,z:n,h:s,baseY:r,mass:a,height:d,mesh:h,carried:!1,tilt:0,sprite:g};return x.obb=()=>Bn(x.x,x.z,vt.W/2,vt.D/2,x.h),this.pallets.push(x),this.syncPallet(x),x}syncPallet(e){e.mesh.position.set(e.x,e.baseY,e.z),e.mesh.quaternion.identity(),e.mesh.rotation.set(0,0,0),e.mesh.rotation.order="YXZ",e.mesh.rotation.y=e.h,e.mesh.rotation.x=-e.tilt}addCone(e,t){let n=new Qe,s=new re(new os(.17,.7,20),et("cone",{color:16734720,roughness:.6}));s.position.y=.35,s.castShadow=!0,n.add(s);let r=new re(new $e(.095,.115,.1,20),et("white",{color:16777215}));r.position.y=.42,n.add(r);let a=xt(.38,.03,.38,et("coneb",{color:2236962}),0,.015,0);n.add(a),n.position.set(e,0,t),this.exGroup.add(n);let o={x:e,z:t,mesh:n,knocked:!1,fall:0,fallDir:0};return this.cones.push(o),o}knockCone(e,t,n){e.knocked=!0,e.fallDir=Math.atan2(t,n)}addPedestrian(e,t=1.1,n=16742912){let s=new Qe,r=new re(new $e(.2,.17,.7,12),et("vest"+n,{color:n,roughness:.6,emissive:n,emissiveIntensity:.15}));r.position.y=1.15,s.add(r);let a=new re(new $e(.205,.19,.06,12),et("refl",{color:15658734,emissive:7829367}));a.position.y=1.05,s.add(a);let o=new re(new hn(.13,14,10),et("skin",{color:14263162}));o.position.y=1.65,s.add(o);let c=new re(new hn(.145,14,8,0,Math.PI*2,0,Math.PI/2),et("helmet",{color:16777215}));c.position.y=1.68,s.add(c);let l=et("pants",{color:2241365}),h=[];for(let d of[-.09,.09]){let p=new re(new Pt(.12,.8,.14),l);p.geometry.translate(0,-.4,0),p.position.set(d,.8,0),p.castShadow=!0,s.add(p),h.push(p)}r.castShadow=o.castShadow=!0,this.scene.add(s);let u={path:e,idx:1,x:e[0][0],z:e[0][1],h:0,speed:t,mesh:s,legs:h,phase:0,waiting:!1,scripted:!1};return this.pedestrians.push(u),u}addTargetZone(e,t,n,s,r="ZONE"){let a=new Qe,o=new re(new Zt(t-e,s-n),new zt({color:2600544,transparent:!0,opacity:.28,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set((e+t)/2,.012,(n+s)/2),a.add(o);let c=new Si(new Ei(new Pt(t-e,.02,s-n)),new ri({color:3066993}));c.position.copy(o.position),a.add(c);let l=Hn(r,{w:512,h:128,color:"#2ecc71",font:"bold 80px sans-serif"}),h=new Mi(new si({map:l,transparent:!0}));return h.scale.set(2,.5,1),h.position.set((e+t)/2,2.3,(n+s)/2),a.add(h),this.exGroup.add(a),this.pulsers.push(o.material),{minX:e,maxX:t,minZ:n,maxZ:s,group:a,obb:ds(e,t,n,s)}}addBayHighlight(e,t,n,s){let r=Vn(e,t,n),a=1.2,o=new Pt(r.maxX-r.minX-.2,a,r.maxZ-r.minZ),c=new re(o,new zt({color:3066993,transparent:!0,opacity:.18,depthWrite:!1}));c.position.set(r.x,r.y+a/2+.01,r.z),this.exGroup.add(c);let l=new Si(new Ei(o),new ri({color:3066993}));if(l.position.copy(c.position),this.exGroup.add(l),this.pulsers.push(c.material),s){let h=Hn(s,{w:512,h:128,color:"#2ecc71",font:"bold 80px sans-serif"}),u=new Mi(new si({map:h,transparent:!0}));u.scale.set(2,.5,1),u.position.set(r.x,r.y+a+.5,r.z),this.exGroup.add(u)}return{...r,row:e,bay:t,level:n,mesh:c,edges:l}}addCheckpoint(e,t,n){let s=new Qe,r=new re(new jr(1.15,1.4,40),new zt({color:3447003,transparent:!0,opacity:.8,side:on}));r.rotation.x=-Math.PI/2,r.position.y=.015,s.add(r);let a=new re(new $e(.06,.06,2.5,8),new zt({color:3447003,transparent:!0,opacity:.6}));a.position.y=1.25,s.add(a);let o=Hn(String(n),{w:128,h:128,color:"#ffffff",bg:"#3498db",font:"bold 90px sans-serif"}),c=new Mi(new si({map:o}));return c.scale.set(.6,.6,1),c.position.y=2.8,s.add(c),s.position.set(e,0,t),this.exGroup.add(s),{x:e,z:t,group:s,ring:r,beacon:a,done:!1}}setCheckpointState(e,t){let n=t==="done"?3066993:t==="active"?15844367:3447003;e.ring.material.color.setHex(n),e.beacon.material.color.setHex(n),e.group.visible=t!=="hidden"}getObstacles(e){let t=this.staticObstacles.slice();for(let n of this.pallets)if(!(n.carried||n.falling||n===e)){if(n.fallen){let s=n.fallBox;t.push({obb:ds(s.minX,s.maxX,s.minZ,s.maxZ),y0:0,y1:s.maxY,kind:"pallet",ref:n,label:"charge tomb\xE9e"});continue}t.push({obb:n.obb(),y0:n.baseY,y1:n.baseY+n.height,kind:"pallet",ref:n,label:`palette ${n.id}`})}for(let n of this.cones)n.knocked||t.push({obb:Bn(n.x,n.z,.19,.19,0),y0:0,y1:.7,kind:"cone",ref:n,label:"c\xF4ne"});for(let n of this.pedestrians)t.push({obb:Bn(n.x,n.z,.25,.25,n.h),y0:0,y1:1.8,kind:"pedestrian",ref:n,label:"pi\xE9ton"});return t}supportHeight(e,t,n){let s=0;for(let r of this.surfaces)r.y<=t+.001&&r.y>s&&Bl(r.obb,e.cx,e.cz)&&(s=r.y);for(let r of this.pallets){if(r===n||r.carried)continue;let a=r.baseY+r.height;a<=t+.001&&a>s&&Bl(r.obb(),e.cx,e.cz,-.1)&&(s=a)}return s}addFalling(e,t){e.falling=!0,this.falling.push({p:e,body:t})}updateFalling(e){for(let t of this.falling){let{p:n,body:s}=t;s.step(e),s.originWorld(n.mesh.position),n.mesh.quaternion.copy(s.q);for(let r of s.impacts)this.onImpact&&this.onImpact(r);s.impacts.length=0,s.asleep&&(n.falling=!1,n.fallen=!0,n.fallBox=s.footprint(),n.x=(n.fallBox.minX+n.fallBox.maxX)/2,n.z=(n.fallBox.minZ+n.fallBox.maxZ)/2,n.baseY=0,t.done=!0)}this.falling=this.falling.filter(t=>!t.done)}update(e,t){this.time+=e,this.updateFalling(e);let n=.18+.12*Math.sin(this.time*4);for(let s of this.pulsers)s.opacity=n;for(let s of this.cones)s.knocked&&s.fall<Math.PI/2-.15&&(s.fall=Math.min(Math.PI/2-.15,s.fall+e*6),s.mesh.rotation.set(0,0,0),s.mesh.rotation.order="YXZ",s.mesh.rotation.y=s.fallDir,s.mesh.rotation.x=s.fall);for(let s of this.pedestrians)(!s.scripted||s.stopped)&&this.updatePedestrian(s,e,t)}updatePedestrian(e,t,n){if(e.stopped){e.mesh.position.set(e.x,0,e.z);return}let s=e.path[e.idx],r=s[0]-e.x,a=s[1]-e.z,o=Math.hypot(r,a),c=!1;if(n&&!e.scripted){let u=la(n.chassisOBB(),e.x,e.z);u<1.6&&(c=!0),e.waiting&&u<3&&(c=!0)}if(e.waiting=c,o<.1)e.idx=(e.idx+1)%e.path.length,e.pause&&(e.pauseT=e.pause);else if(e.pauseT>0)e.pauseT-=t;else if(!c){let u=Math.min(o,e.speed*t);e.x+=r/o*u,e.z+=a/o*u,e.h=Math.atan2(r,a),e.phase+=t*e.speed*6}let l=!c&&!(e.pauseT>0)&&o>=.1,h=l?Math.sin(e.phase)*.5:0;e.legs[0].rotation.x=h,e.legs[1].rotation.x=-h,e.mesh.position.set(e.x,l?Math.abs(Math.sin(e.phase))*.03:0,e.z),e.mesh.rotation.y=e.h}knockPedestrian(e){e.stopped=!0,e.mesh.rotation.x=-Math.PI/2+.1,e.mesh.position.y=.2}inRect(e,t,n){return t>=e.minX&&t<=e.maxX&&n>=e.minZ&&n<=e.maxZ}palletInRect(e,t){return this.inRect(t,e.x,e.z)}localOf(e,t,n){return yn(e.x,e.z,e.h,t,n)}};var fn={g:9.81,truck:{m:3600,h:.7,z:-.85},carriage:{m:300,dh:.4,z:.5},halfTrack:.47,rearPivot:1.6,gyration:.6,muLoad:.3,muGround:.55};function da(i,e){let t=fn,n=[{m:t.truck.m,h:t.truck.h,z:t.truck.z},{m:t.carriage.m,h:i+t.carriage.dh,z:t.carriage.z}];e&&n.push({m:e.m,h:e.h,z:e.z});let s=0,r=0,a=0;for(let x of n)s+=x.m,r+=x.m*x.h,a+=x.m*x.z;let o=r/s,c=a/s,l=t.halfTrack,h=t.rearPivot,u=Math.max(.02,l*(h+c)/Math.hypot(l,h)),d=t.g*u/o,p=0,g=0;for(let x of n)x.z>0?p+=x.m*x.z:g+=x.m*-x.z;return{m:s,hc:o,zc:c,dLat:u,aLatLimit:d,mFront:p,mRear:g,parts:n}}function Bs(i,e){return(fn.g*i.mFront+Math.max(0,e)*i.m*i.hc)/Math.max(1,fn.g*i.mRear)}function fa(i,e,t,n,s=fn.gyration){let r=Math.cos(i),a=Math.sin(i),o=n*(e*a+t*r),c=fn.g*(e*r-t*a);return(o-c)/(s*s+e*e+t*t)}var ps=new A,ua=class{constructor({mass:e,size:t,com:n,position:s,quaternion:r,velocity:a,angularVelocity:o}){this.m=e,this.size=t.clone(),this.com=n.clone(),this.pos=s.clone(),this.q=r.clone(),this.v=a.clone(),this.w=o.clone();let[c,l,h]=[t.x,t.y,t.z];this.Ibody=new A(e*(l*l+h*h)/12,e*(c*c+h*h)/12,e*(c*c+l*l)/12),this.corners=[];for(let u of[-.5,.5])for(let d of[0,1])for(let p of[-.5,.5])this.corners.push(new A(u*c,d*l,p*h).sub(n));this.asleep=!1,this.restT=0,this.impacts=[]}invI(e){let t=this.q.clone().invert(),n=e.clone().applyQuaternion(t);return n.set(n.x/this.Ibody.x,n.y/this.Ibody.y,n.z/this.Ibody.z),n.applyQuaternion(this.q)}invMass(e,t){let n=e.clone().cross(t);return 1/this.m+t.dot(this.invI(n).cross(e))}step(e){if(this.asleep)return;let t=8,n=e/t;for(let s=0;s<t;s++){this.v.y-=fn.g*n,this.pos.addScaledVector(this.v,n);let r=new Nt(this.w.x*n*.5,this.w.y*n*.5,this.w.z*n*.5,0).multiply(this.q);this.q.set(this.q.x+r.x,this.q.y+r.y,this.q.z+r.z,this.q.w+r.w).normalize(),this.contacts()}this.v.length()<.08&&this.w.length()<.15&&this.pos.y<Math.max(this.size.x,this.size.y,this.size.z)?(this.restT+=e,this.restT>.6&&(this.asleep=!0,this.v.set(0,0,0),this.w.set(0,0,0))):this.restT=0}contacts(){let t=fn.muGround,n=new A(0,1,0),s=0;for(let r=0;r<2;r++)for(let a of this.corners){let o=a.clone().applyQuaternion(this.q),c=this.pos.y+o.y;if(c>=0)continue;s=Math.min(s,c);let l=this.w.clone().cross(o).add(this.v);if(l.y>=0)continue;let h=-(1+.15)*l.y/this.invMass(o,n);-l.y>1.5&&r===0&&this.impacts.push(-l.y),this.applyImpulse(n.clone().multiplyScalar(h),o);let u=this.w.clone().cross(o).add(this.v),d=new A(u.x,0,u.z),p=d.length();if(p>1e-4){let g=d.multiplyScalar(1/p),x=Math.min(p/this.invMass(o,g),t*h);this.applyImpulse(g.multiplyScalar(-x),o)}}s<0&&(this.pos.y-=s*.8)}applyImpulse(e,t){this.v.addScaledVector(e,1/this.m),this.w.add(this.invI(t.clone().cross(e)))}originWorld(e=new A){return e.copy(this.com).negate().applyQuaternion(this.q).add(this.pos)}footprint(){let e=1/0,t=-1/0,n=1/0,s=-1/0,r=0;for(let a of this.corners)ps.copy(a).applyQuaternion(this.q).add(this.pos),e=Math.min(e,ps.x),t=Math.max(t,ps.x),n=Math.min(n,ps.z),s=Math.max(s,ps.z),r=Math.max(r,ps.y);return{minX:e,maxX:t,minZ:n,maxZ:s,maxY:r}}};var Se={wheelbase:1.6,maxSteer:1.15,steerRate:2,vMaxFwd:3.4,vMaxRev:2.6,accel:1.3,brake:4.2,coast:.9,maxFork:4.5,liftUp:.42,liftDown:.5,tiltMin:-6*Math.PI/180,tiltMax:10*Math.PI/180,tiltRate:4*Math.PI/180,forkLen:1.1,forkX:.24,forkThick:.045,forkHeelZ:.5,bodyHalfW:.58,rearZ:-2.15,frontZ:.3,emptyMass:3900};function ms(i){return i<=3?2e3:1200}var Ae=(i,e={})=>new Mt({color:i,roughness:.55,metalness:.2,...e});function ce(i,e,t,n,s,r,a){let o=new re(new Pt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}var pa=class{constructor(e){this.scene=e,this.listeners=[],this.buildMesh(),this.reset({x:0,z:0,h:0})}on(e){this.listeners.push(e)}emit(e,t={}){for(let n of this.listeners)n(e,t)}reset(e){this.x=e.x,this.z=e.z,this.h=e.h,this.v=0,this.steer=0,this.yawRate=0,this.forkY=0,this.tilt=0,this.liftVel=0,this.liftHold=0,this.engineOn=!1,this.belt=!1,this.parkBrake=!0,this.carried=null,this.carriedLocal=null,this.engaged=new Set,this.stability=0,this.overT=0,this.tipping=!1,this.pitching=!1,this.roll=0,this.tipSide=1,this.rollVel=0,this.pitch=0,this.pitchVel=0,this.liftWarned=!1,this.fwdWarned=!1,this.loadSlide=0,this.slideVel=0,this.accLong=0,this.latAcc=0,this.aLatLimit=3,this.mp=null,this.loadPrev=null,this.loadVel=new A,this.loadAngVel=new A,this.frozen=!1,this.noTip=!1,this.ignoreCapacity=!1,this.showSpots=!1,this.controlsOverride=!1,this.lastInput=null,this.horn=!1,this.lastHorn=-99,this.time=0,this.lastCollisionT=-9,this.lifting=0,this.blockedMsgT=-9,this.rollGroup.rotation.set(0,0,0),this.rollGroup.position.set(0,0,0),this.driver.parent!==this.bodyGroup&&(this.driver.parent&&this.driver.parent.remove(this.driver),this.bodyGroup.add(this.driver)),this.driver.position.set(0,1.12,-.98),this.driver.rotation.set(0,0,0),this.bodyGroup.position.set(0,0,0),this.syncMesh()}buildMesh(){let e=new Qe,t=new Qe,n=new Qe;e.add(t),t.add(n),this.root=e,this.rollGroup=t,this.bodyGroup=n;let s=Ae(16103424),r=Ae(2829099,{roughness:.7}),a=Ae(1118481,{roughness:.9}),o=Ae(8225932,{metalness:.5,roughness:.45}),c=Ae(9080985,{metalness:.7,roughness:.35});this.partObjs={};let l=($,Q)=>{var ve;return((ve=this.partObjs)[$]||(ve[$]=[])).push(Q),Q.traverse(R=>{R.userData.part=$}),Q};n.add(l("chassis",ce(1.12,.6,2.15,s,0,.805,-.85))),n.add(l("chassis",ce(.56,.36,2.15,s,0,.33,-.85))),n.add(l("contrepoids",ce(1.16,.62,.6,r,0,.84,-1.85))),n.add(l("contrepoids",ce(.56,.36,.6,r,0,.35,-1.85))),n.add(l("capot",ce(.95,.28,.72,s,0,1.24,-1.39)));for(let $=0;$<5;$++)n.add(l("capot",ce(.6,.012,.03,r,0,1.383,-1.6+$*.07)));n.add(l("chassis",ce(1.14,.1,.5,a,0,.3,.05)));let h=new re(new $e(.17,.17,.8,20),Ae(15263976,{metalness:.6}));h.rotation.z=Math.PI/2,h.position.set(0,1.37,-1.95),n.add(l("propane",h));for(let $ of[-1,1]){let Q=new re(new hn(.17,16,10,0,Math.PI*2,0,Math.PI/2),Ae(15263976,{metalness:.6}));Q.rotation.z=-$*Math.PI/2,Q.position.set($*.4,1.37,-1.95),n.add(l("propane",Q)),n.add(l("propane",ce(.07,.06,.3,r,$*.25,1.18,-1.95)));let ve=new re(new ls(.178,.012,6,24,Math.PI),Ae(2236962));ve.rotation.y=Math.PI/2,ve.position.set($*.25,1.37,-1.95),n.add(l("propane",ve)),n.add(l("propane",ce(.05,.04,.05,Ae(8947848,{metalness:.7}),$*.25,1.37,-2.13)))}let u=new re(new $e(.035,.035,.08,10),Ae(13214247,{metalness:.8}));u.rotation.z=Math.PI/2,u.position.set(.53,1.37,-1.95),n.add(l("propane",u));let d=Ae(3027252,{roughness:.85});n.add(l("siege",ce(.44,.04,.42,Ae(5592405,{metalness:.5}),0,1.125,-.95))),n.add(l("siege",ce(.5,.1,.47,d,0,1.19,-.95)));for(let $ of[-1,1])n.add(l("siege",ce(.05,.05,.44,d,$*.235,1.255,-.95)));let p=ce(.5,.52,.1,d,0,1.5,-1.2);p.rotation.x=-.12,n.add(l("siege",p));for(let $ of[-1,1]){let Q=ce(.06,.4,.12,d,$*.24,1.47,-1.18);Q.rotation.x=-.12,n.add(l("siege",Q))}n.add(l("siege",ce(.03,.03,.12,Ae(1118481),-.2,1.135,-.72)));let g=Ae(1784427,{roughness:.8});this.seatBelt=new Qe,this.seatBelt.add(ce(.03,.03,.3,g,-.265,1.255,-.95)),this.seatBelt.add(ce(.03,.03,.3,g,.265,1.255,-.95));for(let $ of[-1,1])this.seatBelt.add(ce(.03,.08,.05,Ae(8947848,{metalness:.7}),$*.265,1.22,-1.1));this.beltBuckleL=ce(.25,.03,.04,g,-.14,1.255,-.78),this.beltBuckleR=ce(.25,.03,.04,g,.14,1.255,-.78),this.seatBelt.add(this.beltBuckleL,this.beltBuckleR,ce(.06,.04,.05,Ae(11579568,{metalness:.8}),0,1.255,-.78)),n.add(l("ceinture",this.seatBelt)),n.add(ce(.7,.03,.45,Ae(1842204,{roughness:1}),0,1.12,-.42)),this.pedals={};for(let[$,Q,ve]of[["pedale-approche",.17,.09],["pedale-frein",.04,.11],["pedale-acc",-.13,.08]]){let R=new Qe;R.position.set(Q,1.14,-.42);let ft=ce(ve+.015,.022,.2,Ae(12830926,{metalness:.6,roughness:.35,emissive:2105376}),0,.06,.08);ft.rotation.x=-.65;for(let Xe=-2;Xe<=2;Xe++){let Re=ce(ve,.006,.012,Ae(1710618),0,.014,Xe*.035);ft.add(Re)}let ke=new re(new $e(.012,.012,ve+.02,8),Ae(3355443));ke.rotation.z=Math.PI/2,R.add(ke),R.add(ft),n.add(l($,R)),this.pedals[$]=R}n.add(l("tableau",ce(.85,.28,.25,r,0,1.23,-.12)));let x=ce(.16,.08,.01,new Mt({color:666130,emissive:1997370,emissiveIntensity:.6}),-.02,1.36,-.25);x.rotation.x=-.6,n.add(l("tableau",x));let m=ce(.06,.4,.06,a,0,1.38,-.32);m.rotation.x=-.5,n.add(l("volant",m)),this.dirLever=new Qe;let f=new re(new $e(.045,.045,.06,12),Ae(2236962));f.position.set(0,1.47,-.369),f.rotation.x=-.5,n.add(l("inverseur",f)),this.dirLever.position.set(.035,1.47,-.369);let S=ce(.16,.015,.015,a,.08,0,0),E=new re(new hn(.02),Ae(2236962));E.position.set(.16,0,0),this.dirLever.add(S,E),n.add(l("inverseur",this.dirLever)),this.key=new Qe;let b=new re(new $e(.034,.034,.014,16),Ae(11581116,{metalness:.8,roughness:.3}));b.position.set(-.27,1.374,-.17),n.add(l("cle",b)),this.key.position.set(-.27,1.378,-.17),this.key.add(ce(.014,.06,.035,Ae(13937962,{metalness:.8,emissive:3351040}),0,.03,0)),this.key.add(ce(.045,.035,.014,Ae(2052008),0,.075,0)),n.add(l("cle",this.key)),this.parkLever=new Qe,n.add(l("frein-park",ce(.09,.06,.14,r,.38,1.135,-.4)));let N=new re(new $e(.015,.015,.11,8),Ae(8947848,{metalness:.7}));N.rotation.z=Math.PI/2,N.position.set(.38,1.18,-.4),n.add(l("frein-park",N)),this.parkLever.position.set(.38,1.18,-.4),this.parkLever.add(ce(.03,.28,.03,a,0,.14,0),ce(.045,.09,.045,Ae(12597547),0,.3,0)),n.add(l("frein-park",this.parkLever));let T=new re(new ls(.17,.02,8,24),a);T.position.set(0,1.55,-.42),T.rotation.x=-1.1,n.add(l("volant",T)),this.steeringWheel=T;let C=new re(new $e(.018,.018,.06,8),Ae(3355443));C.position.set(.15,0,.05),C.rotation.x=Math.PI/2,T.add(C);let U=new re(new $e(.055,.055,.05,18),a);U.rotation.x=Math.PI/2,U.position.z=-.01,T.add(U);for(let $ of[Math.PI/2,Math.PI*7/6,Math.PI*11/6]){let Q=ce(.115,.022,.012,a,Math.cos($)*.11,Math.sin($)*.11,0);Q.rotation.z=$,T.add(Q)}let M=new re(new $e(.045,.045,.02,18),Ae(11542046));M.rotation.x=Math.PI/2,M.position.z=.022,T.add(l("klaxon",M));let _=new re(new Zt(.3,.19),new zt({map:Vh()}));_.position.set(.22,1.385,-.2),_.rotation.x=-.9,_.rotation.y=Math.PI,_.rotation.order="YXZ",n.add(l("plaque",_)),this.levers=[],n.add(l("levier-levee",ce(.2,.14,.13,r,-.37,1.3,-.29))),["levier-levee","levier-incl","levier-aux"].forEach(($,Q)=>{let ve=new re(new os(.022,.05,10),a);ve.position.set(-(.31+Q*.06),1.395,-.29),n.add(l($,ve));let R=new Qe;R.position.set(-(.31+Q*.06),1.37,-.29);let ft=ce(.02,.18,.02,a,0,.09,0),ke=new re(new hn(.025),Ae([12597547,2719929,2600544][Q]));ke.position.set(0,.18,0),R.add(ft,ke),R.rotation.x=-.3,n.add(l($,R)),this.levers.push(R)});for(let[$,Q,ve,R]of[[.5,-.05,1.12,.12],[-.5,-.05,1.12,.12],[.5,-1.35,1,0],[-.5,-1.35,1,0]]){let ft=ce(.07,ve,.07,a,$,1.1+ve/2,Q);ft.rotation.x=R,n.add(l("protege",ft))}n.add(l("marchepied",ce(.12,.03,.32,Ae(5592405,{metalness:.6}),.6,.55,-.55)));let P=ce(.03,.4,.03,Ae(2236962),.57,1.72,-.06);n.add(l("marchepied",P));for(let $ of[1.56,1.88])n.add(l("marchepied",ce(.07,.03,.03,Ae(2236962),.54,$,-.06)));for(let $ of[-.68,-.42])n.add(l("marchepied",ce(.05,.05,.03,Ae(5592405,{metalness:.6}),.575,.52,$)));let B=Ae(14147043,{metalness:.9,roughness:.15}),k=Ae(2829099,{roughness:.7});this.tiltCyls=[];for(let $ of[-1,1]){let Q=$*.47,ve=new re(new $e(.045,.045,1,12),c),R=new re(new $e(.022,.022,1,10),B),ft=new re(new $e(.03,.03,.1,10),k);ft.rotation.z=Math.PI/2,ve.castShadow=R.castShadow=!0;let ke=ce(.1,.1,.09,k,Q,1.15,-.22);ft.position.set(Q,1.18,-.22),n.add(l("verins-incl",ve),l("verins-incl",R),l("verins-incl",ke),l("verins-incl",ft)),this.tiltCyls.push({barrel:ve,rod:R,a:new A(Q,1.18,-.22),mastPt:new A(Q,.96,-.02)})}n.add(l("alarme",ce(.14,.09,.06,Ae(14721024),0,1.2,-2.17))),n.add(l("alarme",ce(.1,.06,.01,Ae(2236962),0,1.2,-2.203)));for(let $=-1;$<=1;$++)n.add(l("alarme",ce(.08,.006,.012,Ae(10066329),0,1.2+$*.017,-2.208)));for(let $ of[-.53,.53])n.add(l("protege",ce(.06,.07,1.55,a,$,2.2,-.65)));for(let $ of[.1,-1.4])n.add(l("protege",ce(1.12,.07,.06,a,0,2.2,$)));for(let $=0;$<7;$++)n.add(l("protege",ce(1,.05,.035,a,0,2.22,-1.25+$*.2)));let H=new re(new $e(.06,.07,.12,12),new Mt({color:16747520,emissive:16738816,emissiveIntensity:1}));H.position.set(-.4,2.31,-1.3),n.add(l("gyrophare",H)),this.beacon=H;for(let $ of[-.45,.45]){let Q=new re(new Pt(.12,.08,.03),new Mt({color:16777198,emissive:16777164,emissiveIntensity:.8}));Q.position.set($,2.125,.12),n.add(l("feux",Q)),n.add(l("feux",ce(.04,.04,.04,a,$,2.17,.1)));let ve=new re(new Pt(.12,.08,.03),new Mt({color:16720418,emissive:11141120,emissiveIntensity:.6}));ve.position.set($,1,-2.16),n.add(l("feux",ve))}for(let $ of[.13,-1.43]){let Q=new re(new $e(.035,.03,.06,12),new Mt({color:1986520,emissive:1986520,emissiveIntensity:.8}));Q.rotation.x=Math.PI/2,Q.position.set(-.3,2.265,$),n.add(l("point-bleu",Q))}let K=new re(new $e(.1,.1,.72,16),r);K.rotation.z=Math.PI/2,K.position.set(0,.33,.02),n.add(l("roues-av",K));for(let $ of[-1,1]){n.add(l("mat",ce(.09,.16,.22,r,$*.38,.3,.24)));let Q=new re(new $e(.03,.03,.14,10),Ae(8947848,{metalness:.7}));Q.rotation.z=Math.PI/2,Q.position.set($*.38,.3,.33),n.add(l("mat",Q))}n.add(l("contrepoids",ce(.12,.08,.06,Ae(8947848,{metalness:.6}),0,.5,-2.17)));let W=new re(new ls(.05,.012,8,16),Ae(8947848,{metalness:.6}));W.position.set(0,1.17,-1.7),W.rotation.x=Math.PI/2,n.add(l("contrepoids",W));let te=new $e(.33,.33,.26,22),V=new $e(.27,.27,.2,20);this.frontWheels=[];for(let $ of[-.47,.47]){let Q=new re(te,a);Q.rotation.z=Math.PI/2,Q.position.set($,.33,0),Q.castShadow=!0,n.add(l("roues-av",Q));let ve=new re(new $e(.19,.19,.27,18),Ae(14201856,{metalness:.4,roughness:.5}));ve.rotation.z=Math.PI/2,ve.position.set($,.33,0),n.add(l("roues-av",ve));let R=new re(new $e(.07,.07,.29,12),Ae(5592405,{metalness:.7}));R.rotation.z=Math.PI/2,R.position.set($,.33,0),n.add(l("roues-av",R)),this.frontWheels.push(Q)}this.rearPivots=[];for(let $ of[-.4,.4]){let Q=new Qe;Q.position.set($,.27,-Se.wheelbase);let ve=new re(V,a);ve.rotation.z=Math.PI/2,ve.castShadow=!0,Q.add(ve);let R=new re(new $e(.15,.15,.21,16),Ae(14201856,{metalness:.4,roughness:.5}));R.rotation.z=Math.PI/2,Q.add(R),n.add(l("roues-ar",Q)),this.rearPivots.push(Q)}let se=new Qe;se.position.set(0,.22,.36),n.add(se),this.mast=se;let fe=new Qe;for(let $ of[-.38,.38])fe.add(ce(.06,2.3,.12,o,$,1.15,0));fe.add(ce(.88,.08,.1,o,0,2.28,0)),fe.add(ce(.88,.1,.1,o,0,.1,0)),se.add(l("mat",fe)),this.midMast=new Qe;for(let $ of[-.35,.35])this.midMast.add(ce(.05,2.25,.1,c,$,1.15,.03));this.midMast.add(ce(.72,.07,.08,c,0,2.26,.03)),se.add(l("mat",this.midMast)),this.innerMast=new Qe;for(let $ of[-.32,.32])this.innerMast.add(ce(.05,2.2,.08,o,$,1.15,.06));this.innerMast.add(ce(.58,.06,.07,o,0,2.24,.06)),se.add(l("mat",this.innerMast));let Ee=new re(new $e(.05,.05,2.1,10),c);Ee.position.set(0,1.1,-.04),se.add(l("verin-levee",Ee));for(let $ of[-1,1]){let Q=ce(.12,.08,.08,Ae(2829099,{roughness:.7}),$*.43,.96,-.02);se.add(l("verins-incl",Q));let ve=new re(new $e(.03,.03,.1,10),Ae(2829099));ve.rotation.z=Math.PI/2,ve.position.set($*.47,.96,-.02),se.add(l("verins-incl",ve))}this.chains=[];for(let $ of[-.15,.15]){let Q=ce(.03,1,.02,a,$,0,.09);se.add(l("chaines",Q)),this.chains.push(Q)}let Ie=new Qe;n.add(Ie),this.carriage=Ie,Ie.add(l("tablier",ce(1,.42,.07,r,0,.3,-.04)));for(let $=0;$<4;$++)Ie.add(l("dosseret",ce(.03,.7,.03,r,-.45+$*.3,.85,-.04)));Ie.add(l("dosseret",ce(1,.05,.05,r,0,1.2,-.04)));for(let $ of[-Se.forkX,Se.forkX]){Ie.add(l("fourches",ce(.12,.62,.045,a,$,.31,0))),Ie.add(l("fourches",ce(.12,Se.forkThick,Se.forkLen,a,$,Se.forkThick/2,Se.forkLen/2)));let Q=ce(.12,.02,.08,a,$,.012,Se.forkLen+.03);Ie.add(l("fourches",Q)),Ie.add(l("fourches",ce(.13,.06,.08,a,$,.52,-.06)));let ve=new re(new $e(.014,.014,.07,8),Ae(12597547));ve.position.set($,.58,-.06),Ie.add(l("fourches",ve))}let tt=new zt({color:3112447,transparent:!0,opacity:.85,depthWrite:!1});this.blueSpotRear=new re(new Ns(.5,32),tt),this.blueSpotRear.rotation.x=-Math.PI/2,this.blueSpotRear.position.set(0,.02,-5),e.add(l("point-bleu",this.blueSpotRear)),this.blueSpotFront=new re(new Ns(.5,32),tt),this.blueSpotFront.rotation.x=-Math.PI/2,this.blueSpotFront.position.set(0,.02,4.2),e.add(l("point-bleu",this.blueSpotFront));let q=new Qe,ne=Ae(14263162),ye=Ae(3426654),oe=Ae(16742912,{emissive:16734720,emissiveIntensity:.15}),Ce=Ae(2240831);q.add(ce(.4,.55,.26,oe,0,.55,0));let De=new re(new hn(.12,14,10),ne);De.position.set(0,.97,.02),q.add(De);let Ve=new re(new hn(.135,14,8,0,Math.PI*2,0,Math.PI/2),Ae(16777215));Ve.position.set(0,1,.02),q.add(Ve),q.add(ce(.38,.14,.45,Ce,0,.12,.2));for(let $ of[-.11,.11])q.add(ce(.13,.45,.13,Ce,$,-.1,.42));for(let $ of[-.24,.24]){let Q=ce(.09,.42,.09,ye,$,.6,.18);Q.rotation.x=-1,q.add(Q)}this.beltStrap=ce(.06,.62,.02,Ae(1118481),0,.55,.135),this.beltStrap.rotation.z=.7,q.add(this.beltStrap),q.position.set(0,1.12,-.98),n.add(q),this.driver=q,this.cabAnchor=new wt,this.cabAnchor.position.set(0,2.02,-.8),n.add(this.cabAnchor),this.forkCamAnchor=new wt,this.forkCamAnchor.position.set(0,.25,.05),Ie.add(this.forkCamAnchor),this.scene.add(e)}syncMesh(){this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.h,this.pitch>0?(this.rollGroup.position.set(0,0,0),this.bodyGroup.position.set(0,0,0),this.rollGroup.rotation.set(this.pitch,0,0)):this.roll>0?this.rollGroup.rotation.set(0,0,this.tipSide>0?this.roll:-this.roll):this.rollGroup.rotation.set(0,0,0);for(let l of this.rearPivots)l.rotation.y=-this.steer;this.steeringWheel.rotation.z=this.steer*3,this.mast.rotation.x=-this.tilt;let e=new A(0,1,0);for(let l of this.tiltCyls){let h=l.mastPt.clone().applyAxisAngle(new A(1,0,0),-this.tilt).add(this.mast.position),u=h.clone().sub(l.a),d=u.length();u.normalize();let p=new Nt().setFromUnitVectors(e,u),g=.3;l.barrel.quaternion.copy(p),l.barrel.scale.set(1,g,1),l.barrel.position.copy(l.a).addScaledVector(u,g/2);let x=Math.max(.05,d-g+.04);l.rod.quaternion.copy(p),l.rod.scale.set(1,x,1),l.rod.position.copy(h).addScaledVector(u,-x/2)}let t=Math.max(0,this.forkY-1.6);this.midMast.position.y=t*.5,this.innerMast.position.y=t;let n=-Math.asin(ht(this.forkY/Se.forkLen,0,1)),s=Math.max(this.tilt,n);this.carriage.position.set(0,this.forkY+.22*(1-Math.cos(this.tilt)),.5+Math.sin(this.tilt)*-this.forkY),this.carriage.rotation.x=-s;let r=2.25+t;for(let l of this.chains){let h=Math.max(.3,r-(this.forkY+.5));l.scale.y=h,l.position.y=this.forkY+.5-.22+h/2}for(let l of this.frontWheels)l.rotation.x+=0;let a=this.time;if(this.beacon.material.emissiveIntensity=this.engineOn?Math.sin(a*12)>0?1.6:.1:0,this.blueSpotRear.visible=this.showSpots||this.engineOn&&this.v<-.05,this.blueSpotFront.visible=this.showSpots||this.engineOn&&this.v>.05,this.beltStrap.visible=this.belt,this.beltBuckleL.position.x=this.belt?-.14:-.2,this.beltBuckleR.position.x=this.belt?.14:.2,this.controlsOverride)return;let o=this.lastInput||{},c=Math.abs(o.throttle||0)*(this.engineOn?1:0);this.pedals["pedale-acc"].rotation.x=.3*c,this.pedals["pedale-frein"].rotation.x=.3*Math.min(1,o.brake||0),this.pedals["pedale-approche"].rotation.x=0,this.levers[0].rotation.x=-.3-.35*(this.lifting||0),this.levers[1].rotation.x=-.3-.35*Math.sign(o.tilt||0),this.dirLever.rotation.y=this.v>.05?-.35:this.v<-.05?.35:0,this.parkLever.rotation.x=this.parkBrake?-.5:.3,this.key.rotation.z=this.engineOn?-1.2:0}attach(e,t){this.forkY=t,this.carried=e,e.carried=!0,this.carriedLocal={lx:0,lz:Se.forkHeelZ+.6,dh:0},this.updateCarried()}detachFall(){let e=this.carried;return this.carried=null,this.carriedLocal=null,e&&(e.carried=!1),e}parts(e,t,n,s=!0){let r=Math.sin(n)*Se.forkLen,a=Math.max(0,t+Math.min(0,r)),o=t+Se.forkThick+Math.max(0,r),c=[{name:"chassis",obb:ks(e,0,(Se.rearZ+Se.frontZ)/2,Se.bodyHalfW,(Se.frontZ-Se.rearZ)/2),y0:.05,y1:2.25},{name:"mast",obb:ks(e,0,.42,.48,.1),y0:.05,y1:Math.max(2.3,t+1.25)}];for(let l of[-Se.forkX,Se.forkX])c.push({name:"fork",lx:l,obb:ks(e,l,Se.forkHeelZ+Se.forkLen/2,.06,Se.forkLen/2),y0:a,y1:o,rise:r});if(s&&this.carried){let l=this.carried,h=this.carriedLocal,u=Jt(e.x,e.z,e.h,h.lx,h.lz),d=t-.07;c.push({name:"load",obb:Bn(u.x,u.z,vt.W/2,vt.D/2,e.h+h.dh),y0:d,y1:d+l.height})}return c}chassisOBB(){return ks(this,0,(Se.rearZ+.5+Se.frontZ)/2+.4,Se.bodyHalfW,(Se.frontZ+1.6-Se.rearZ)/2)}forkInPocket(e,t,n){let s=ca(t.h,n.h);if(Math.abs(s)>.14)return!1;let r=e.obb,a=yn(n.x,n.z,n.h,r.cx,r.cz);if(Math.abs(Math.abs(a.x)-.235)>.145)return!1;let o=e.y0-n.baseY,c=e.y1-Math.max(0,e.rise)-n.baseY;return o<-.02?!1:this.engaged.has(n)?c<=vt.POCKET_TOP+.01:e.y1-n.baseY<=vt.POCKET_TOP+.005}insertion(e,t){let n=0;for(let s of[-Se.forkX,Se.forkX]){let r=Jt(e.x,e.z,e.h,s,Se.forkHeelZ),a=Jt(e.x,e.z,e.h,s,Se.forkHeelZ+Se.forkLen),o=yn(t.x,t.z,t.h,r.x,r.z).z,c=yn(t.x,t.z,t.h,a.x,a.z).z,l=Math.max(Math.min(o,c),-vt.D/2),h=Math.min(Math.max(o,c),vt.D/2);n+=Math.max(0,h-l)}return n/2}collide(e,t,n,s){let r=this.parts(e,t,n),a=s.getObstacles(this.carried),o=[],c=new Map;for(let l of a){let h=Math.hypot(l.obb.hx,l.obb.hz);if(!(Math.hypot(l.obb.cx-e.x,l.obb.cz-e.z)>h+4.2)){for(let u of r)if(Bh(u.y0,u.y1,l.y0,l.y1)&&zh(u.obb,l.obb)){if(u.name==="fork"&&l.kind==="pallet"&&this.forkInPocket(u,e,l.ref)){c.set(l.ref,(c.get(l.ref)||0)+1);continue}o.push({part:u,obs:l})}}}return{hits:o,pockets:c}}update(e,t,n){if(this.time+=e,this.lastInput=t,this.frozen){this.v=0,this.syncMesh();return}if(this.tipping||this.pitch>.03){let p=this.v;this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),4*e),this.accLong=(this.v-p)/e,this.x+=Math.sin(this.h)*this.v*e,this.z+=Math.cos(this.h)*this.v*e,this.yawRate*=Math.max(0,1-3*e),this.h+=this.yawRate*e,this.tipping||this.updateMast(e,t,n),this.updateStability(e,n),this.updateCarried(e,n),this.syncMesh();return}let r=ht(t.steer,-1,1)*Se.maxSteer-this.steer,a=Se.steerRate*(t.analogSteer?1.5:1)*e;this.steer+=ht(r,-a,a),!t.analogSteer&&Math.abs(t.steer)<.01&&(this.steer-=ht(this.steer,-e*.9,e*.9));let o=this.engineOn?ht(t.throttle,-1,1):0;this.parkBrake&&Math.abs(t.throttle)>.1?(this.time-this.blockedMsgT>3&&(this.emit("hint",{text:"Frein de stationnement serr\xE9 : desserrez-le (P)."}),this.blockedMsgT=this.time),o=0):!this.engineOn&&Math.abs(t.throttle)>.1&&this.time-this.blockedMsgT>3&&(this.emit("hint",{text:"Moteur arr\xEAt\xE9 : d\xE9marrez-le (E)."}),this.blockedMsgT=this.time);let c=this.carried?this.carried.mass:0,l=Se.accel*(1-.35*c/2e3),h=0;if(o>.02?h=this.v<-.05?Se.brake*o:l*o:o<-.02?h=this.v>.05?-Se.brake*-o:l*o:h=-Math.sign(this.v)*Math.min(Math.abs(this.v)/e,Se.coast),t.brake>0||this.parkBrake){let p=this.parkBrake?6:Se.brake*t.brake;h=-Math.sign(this.v)*Math.min(Math.abs(this.v)/e,p)}let u=this.v;this.v=ht(this.v+h*e,-Se.vMaxRev,Se.vMaxFwd),Math.sign(u)!==Math.sign(this.v)&&Math.abs(o)<.02&&(this.v=0),this.decel=(u-this.v)/e*Math.sign(u||1),this.prevVForAcc=u,this.updateMast(e,t,n),this.yawRate=this.v*Math.tan(this.steer)/Se.wheelbase;let d=.8*fn.g/Math.max(.3,Math.abs(this.v));if(Math.abs(this.yawRate)>d&&(this.yawRate=Math.sign(this.yawRate)*d),Math.abs(this.v)>1e-4){let p=this.h+this.yawRate*e,g=(this.h+p)/2,x={x:this.x+Math.sin(g)*this.v*e,z:this.z+Math.cos(g)*this.v*e,h:p},m=this.collide(x,this.forkY,this.tilt,n),f=!1;for(let S of m.hits){let E=S.obs;if(E.kind==="cone"){n.knockCone(E.ref,Math.sin(this.h)*Math.sign(this.v),Math.cos(this.h)*Math.sign(this.v)),this.emit("cone",{cone:E.ref});continue}if(E.kind==="pedestrian"){this.emit("pedestrian_hit",{ped:E.ref,speed:Math.abs(this.v)}),f=!0;continue}f=!0,this.time-this.lastCollisionT>1&&(this.lastCollisionT=this.time,this.emit("collision",{obs:E,part:S.part.name,speed:Math.abs(this.v)}))}f?this.v=0:(this.x=x.x,this.z=x.z,this.h=x.h,this.engaged=new Set([...m.pockets.keys()]))}this.accLong=ht((this.v-this.prevVForAcc)/e,-15,15),this.updateStability(e,n),this.updateCarried(e,n),this.syncMesh()}updateMast(e,t,n){let s=this.engineOn?ht(t.lift,-1,1):0,r=this.engineOn?ht(t.tilt,-1,1):0;Math.abs(s)>.05?this.liftHold+=e:this.liftHold=0;let a=t.analogLift?1:ht(.25+this.liftHold*1,.25,1),o=t.fine?.3:1,c=this.carried?1-.4*this.carried.mass/2e3:1,l=0;s>.05?l=Se.liftUp*s*a*o*c*e:s<-.05&&(l=Se.liftDown*s*a*o*e);let h=r*Se.tiltRate*(t.fine?.4:1)*e;if(this.lifting=l!==0?Math.sign(l):0,l===0&&h===0)return;let u=ht(this.forkY+l,0,Se.maxFork),d=ht(this.tilt+h,Se.tiltMin,Se.tiltMax);if(u===this.forkY&&d===this.tilt){this.lifting=0;return}let p={x:this.x,z:this.z,h:this.h};if(!this.carried&&u>this.forkY){let f=this.collide(p,this.forkY,this.tilt,n);for(let[S,E]of f.pockets)if(u+Se.forkThick>S.baseY+vt.POCKET_TOP){if(E<2)continue;let N=this.insertion(p,S);if(N<.85){this.emitBlocked("bad_engage","Fourches insuffisamment engag\xE9es : avancez jusqu'au dosseret.");return}if(S.mass>ms(u)&&!this.ignoreCapacity){this.emitBlocked("overload",`Surcharge : ${S.mass} kg > capacit\xE9 ${ms(u)} kg.`);return}let T=yn(this.x,this.z,this.h,S.x,S.z);this.carried=S,S.carried=!0,this.carriedLocal={lx:T.x,lz:T.z,dh:ca(S.h,this.h)},this.emit("picked",{pallet:S,insertion:N});break}}if(this.carried&&u>this.forkY&&this.carried.mass>ms(u)&&!this.ignoreCapacity&&(u=this.forkY,this.emitBlocked("overload",`Surcharge : ${this.carried.mass} kg d\xE9passe la capacit\xE9 de ${ms(u+.01)} kg au-del\xE0 de 3,0 m.`),d===this.tilt))return;let g=null;if(this.carried&&u<this.forkY){let f=this.carried,S=this.carriedLocal,E=Jt(this.x,this.z,this.h,S.lx,S.lz),b=Bn(E.x,E.z,vt.W/2,vt.D/2,this.h+S.dh),N=n.supportHeight(b,f.baseY+.02,f);u-.07<=N&&(f.baseY=N,f.carried=!1,f.tilt=0,f.x=E.x,f.z=E.z,f.h=this.h+S.dh,n.syncPallet(f),g=f,this.carried=null,this.carriedLocal=null,this.engaged.add(f))}let x=this.collide(p,u,d,n),m=x.hits.filter(f=>f.obs.kind!=="cone");if(m.length){if(g){g.carried=!0,this.carried=g;let E=yn(this.x,this.z,this.h,g.x,g.z);this.carriedLocal={lx:E.x,lz:E.z,dh:ca(g.h,this.h)}}let f=m[0].obs,S=m[0].part.name==="load"?"La charge":m[0].part.name==="fork"?"Les fourches":"Le m\xE2t";f.kind==="pallet"&&m[0].part.name==="fork"&&d!==this.tilt&&this.engaged.size===0?this.emitBlocked("mast_blocked","Fourches inclin\xE9es : mettez-les \xE0 l'horizontale pour engager la palette."):this.emitBlocked("mast_blocked",`${S} touche : ${f.label}.`),f.kind==="rack"&&Math.abs(l)>0&&this.time-this.lastCollisionT>1.5&&(this.lastCollisionT=this.time,this.emit("collision",{obs:f,part:m[0].part.name,speed:.4,mast:!0}));return}this.forkY=u,this.tilt=d,this.engaged=new Set([...x.pockets.keys()]),g&&this.emit("placed",{pallet:g})}emitBlocked(e,t){this.lifting=0,this.time-this.blockedMsgT>2&&(this.blockedMsgT=this.time,this.emit(e,{text:t}))}updateCarried(e=0,t=null){if(!this.carried)return;let n=this.carried,s=this.carriedLocal;this.updateLoadSlide(e);let r=s.lz+this.loadSlide,a=Jt(this.x,this.z,this.h,s.lx,r);n.x=a.x,n.z=a.z,n.h=this.h+s.dh,n.baseY=this.forkY-.07+Math.sin(this.tilt)*.2,n.tilt=this.tilt*Math.cos(s.dh),this.root.updateMatrixWorld(!0);let o=new lt().compose(new A(s.lx,n.baseY,r),new Nt().setFromEuler(new en(-this.tilt*Math.cos(s.dh),s.dh,0,"YXZ")),new A(1,1,1)),c=new lt().multiplyMatrices(this.bodyGroup.matrixWorld,o),l=new A,h=new Nt,u=new A;if(c.decompose(l,h,u),n.mesh.position.copy(l),n.mesh.quaternion.copy(h),this.loadPrev&&e>0){this.loadVel.copy(l).sub(this.loadPrev.pos).divideScalar(e);let d=h.clone().multiply(this.loadPrev.q.clone().invert());d.w<0&&(d.x=-d.x,d.y=-d.y,d.z=-d.z,d.w=-d.w),this.loadAngVel.set(d.x,d.y,d.z).multiplyScalar(2/e)}this.loadPrev={pos:l,q:h},t&&(this.roll>.3||this.loadSlide>.52)&&this.releaseLoad(t)}updateLoadSlide(e){if(!e||!this.carried)return;let t=fn.g,n=fn.muLoad,s=this.tilt,a=ht(-this.accLong,-15,15)*Math.cos(s)+t*Math.sin(this.pitch-s),o=n*t*Math.cos(s);if(this.slideVel<=0&&this.loadSlide<=0&&a<=o){this.slideVel=0,this.loadSlide=0;return}let c=a-Math.sign(this.slideVel||1)*o*.9;this.slideVel+=c*e,this.slideVel<0&&this.loadSlide<=0&&(this.slideVel=0),this.loadSlide=Math.max(0,this.loadSlide+this.slideVel*e),this.slideVel>.4&&!this.slideWarned&&(this.slideWarned=!0,this.emit("load_slide",{}))}releaseLoad(e){let t=this.carried;if(!t)return;let n=t.height>.25?.15+(t.height-.15)*.5:.075,s=new A(0,n,0),r=new ua({mass:t.mass,size:new A(vt.W,t.height,vt.D),com:s,position:s.clone().applyQuaternion(t.mesh.quaternion).add(t.mesh.position),quaternion:t.mesh.quaternion,velocity:this.loadVel.clone().add(new A(Math.sin(this.h),0,Math.cos(this.h)).multiplyScalar(this.slideVel)),angularVelocity:this.loadAngVel.clone()});this.carried=null,this.carriedLocal=null,t.carried=!1,this.loadSlide=0,this.slideVel=0,this.loadPrev=null,this.engaged=new Set,e.addFalling(t,r),this.emit("load_fall",{pallet:t,height:t.baseY})}loadInfo(){if(!this.carried)return null;let e=this.carried,t=e.height>.25?.15+(e.height-.15)*.5:.075;return{m:e.mass,h:e.baseY+t,z:this.carriedLocal.lz+this.loadSlide}}updateStability(e,t){let n=this.mp=da(this.forkY,this.loadInfo());this.aLatLimit=n.aLatLimit;let s=this.tipping?this.v*this.yawRate:this.v*this.yawRate;this.latAcc=Math.abs(s);let r=ht(-this.accLong*Math.sign(this.v||1)*Math.sign(this.v||1),-15,15),a=-this.accLong;if(this.fwdRatio=Bs(n,a),this.stability=Math.max(this.latAcc/n.aLatLimit,this.fwdRatio),this.pitch<=0&&!this.noTip){if(this.roll<=0){let o=s>=0?1:-1;if(fa(0,n.dLat,n.hc,Math.abs(s))>0){this.tipSide=o;let c=o>0?-Se.bodyHalfW:Se.bodyHalfW;this.rollGroup.position.set(c,0,0),this.bodyGroup.position.set(-c,0,0),this.roll=1e-4,this.rollVel=0}}if(this.roll>0){let o=s*this.tipSide,c=fa(this.roll,n.dLat,n.hc,o);this.rollVel+=c*e,this.roll+=this.rollVel*e;let l=1.42;this.roll>=l&&(this.roll=l,Math.abs(this.rollVel)>.3&&this.emit("impact",{speed:this.rollVel*2.2}),this.rollVel=Math.abs(this.rollVel)>.4?-.2*this.rollVel:0),this.roll<=0&&(this.rollVel<-.4&&this.emit("impact",{speed:-this.rollVel*.5}),this.roll=0,this.rollVel=0,this.liftWarned=!1,this.rollGroup.position.set(0,0,0),this.bodyGroup.position.set(0,0,0)),this.roll>.025&&!this.liftWarned&&(this.liftWarned=!0,this.emit("wheel_lift",{roll:this.roll}));let h=Math.atan2(n.dLat,n.hc);!this.tipping&&this.roll>h&&(this.tipping=!0,this.emit("tip",{side:this.tipSide,speed:Math.abs(this.v),aLat:this.latAcc,aLim:n.aLatLimit}))}}if(this.roll<=0){let o=-n.zc,c=[[this.forkY,Se.forkHeelZ+Se.forkLen]];this.carried&&c.push([Math.max(0,this.carried.baseY),this.carriedLocal.lz+this.loadSlide+vt.D/2]);let l=.6;for(let[u,d]of c)l=Math.min(l,Math.atan2(Math.max(0,u),d));let h=fa(this.pitch,o,n.hc,a);(this.pitch>0||h>0)&&(this.pitchVel+=h*e,this.pitch+=this.pitchVel*e,this.pitch>=l&&(this.pitchVel>.3&&this.emit("impact",{speed:this.pitchVel*1.5}),this.pitch=l,this.pitchVel=Math.min(0,this.pitchVel)),this.pitch<=0&&(this.pitchVel<-.4&&this.emit("impact",{speed:-this.pitchVel}),this.pitch=0,this.pitchVel=0,this.fwdWarned=!1),this.pitch>.03&&!this.fwdWarned&&(this.fwdWarned=!0,this.emit("forward_tip",{pitch:this.pitch})))}}get speedKmh(){return Math.abs(this.v)*3.6}get refPoint(){return Jt(this.x,this.z,this.h,0,-.7)}};var Hs={no_belt:{label:"Conduite sans ceinture de s\xE9curit\xE9",pts:15,once:!0,why:"RSST art. 256.1 : le dispositif de retenue doit \xEAtre utilis\xE9. En cas de renversement, la ceinture emp\xEAche d'\xEAtre \xE9cras\xE9 par le prot\xE8ge-conducteur."},speed:{label:"Exc\xE8s de vitesse (> 8 km/h)",pts:5,cd:6,why:"Respecter la vitesse prescrite par l'\xE9tablissement. La distance de freinage et le risque de renversement augmentent avec la vitesse."},ped_speed:{label:"Vitesse excessive pr\xE8s d'un pi\xE9ton",pts:8,cd:6,why:"Pr\xE8s des pi\xE9tons : rouler au pas (\u2248 4 km/h max), garder ses distances et \xE9tablir un contact visuel."},ped_hit:{label:"Pi\xE9ton heurt\xE9",pts:100,critical:!0,why:"Faute critique. Le m\xE2t et la charge cr\xE9ent des angles morts : ralentir, klaxonner, regarder dans le sens du d\xE9placement."},tip:{label:"Renversement du chariot",pts:100,critical:!0,why:"Faute critique. Virage trop rapide et/ou charge trop haute. Si le chariot bascule : ne pas sauter, rester attach\xE9, tenir le volant, se pencher du c\xF4t\xE9 oppos\xE9."},stability:{label:"Perte de stabilit\xE9 (roues soulev\xE9es / virage trop rapide)",pts:8,cd:6,why:"L'acc\xE9l\xE9ration lat\xE9rale (v\xB2/R) a d\xE9pass\xE9 la limite g\xB7d/h fix\xE9e par le triangle de stabilit\xE9 et la hauteur du centre de gravit\xE9. Ralentir AVANT le virage, garder la charge basse."},forward_tip:{label:"Basculement vers l'avant (roues arri\xE8re soulev\xE9es)",pts:100,critical:!0,why:"Faute critique. Le moment de la charge (masse \xD7 distance \xE0 l'essieu avant) et l'inertie au freinage ont d\xE9pass\xE9 le moment du contrepoids. Respecter la capacit\xE9, garder la charge basse, freiner progressivement."},load_fall:{label:"Chute de la charge",pts:100,critical:!0,why:"Faute critique. Au freinage, l'inertie a d\xE9pass\xE9 le frottement palette-fourches (\u2248 0,3\xB7g) : la charge a gliss\xE9 puis est tomb\xE9e. Transporter la charge basse, inclin\xE9e vers l'arri\xE8re, et freiner progressivement."},collision_rack:{label:"Choc contre le palettier",pts:10,cd:2,why:"Un montant ou une lisse endommag\xE9 peut provoquer l'effondrement du palettier. Tout choc doit \xEAtre signal\xE9."},collision_struct:{label:"Choc contre une structure",pts:10,cd:2,why:"Surveiller le balayage arri\xE8re (contrepoids) en virage et garder une distance avec les structures."},collision_truck:{label:"Choc contre le camion",pts:8,cd:2,why:"Approcher lentement, fourches \xE0 la bonne hauteur."},collision_pallet:{label:"Choc contre une charge / palette",pts:5,cd:2,why:"Aligner le chariot et ajuster la hauteur des fourches AVANT d'avancer dans la palette."},cone:{label:"C\xF4ne renvers\xE9",pts:3,why:"\xC9valuer le gabarit du chariot, y compris le balayage du contrepoids."},forks_high:{label:"Fourches / charge trop hautes en d\xE9placement",pts:4,cd:8,why:"En d\xE9placement, la charge doit \xEAtre juste assez haute pour d\xE9gager le sol (\u2248 10\u201315 cm)."},lift_moving:{label:"Lev\xE9e ou descente en roulant",pts:3,cd:6,why:"Immobiliser le chariot avant de lever ou de descendre une charge."},tilt:{label:"Charge non inclin\xE9e vers l'arri\xE8re en d\xE9placement",pts:2,cd:12,why:"Incliner le m\xE2t vers l'arri\xE8re stabilise la charge contre le dosseret."},horn:{label:"Intersection sans klaxonner",pts:5,cd:5,why:"Klaxonner aux intersections, aux angles morts et en sortant d'une all\xE9e."},intersection_speed:{label:"Vitesse excessive \xE0 une intersection (> 5 km/h)",pts:3,cd:6,why:"Ralentir \xE0 l'approche des intersections."},walkway:{label:"Circulation dans l'all\xE9e pi\xE9tonne",pts:5,cd:10,why:"Les all\xE9es pi\xE9tonnes ne se traversent qu'aux endroits pr\xE9vus, perpendiculairement et lentement."},overload:{label:"Levage au-del\xE0 de la capacit\xE9",pts:10,cd:8,why:"Consulter la plaque de capacit\xE9 : la capacit\xE9 diminue avec la hauteur de lev\xE9e."},bad_engage:{label:"Palette mal engag\xE9e",pts:5,cd:6,why:"Engager les fourches \xE0 fond (jusqu'au dosseret) avant de lever, pour garder le centre de charge pr\xE9vu."},inspection_missed:{label:"D\xE9fectuosit\xE9 non d\xE9tect\xE9e \xE0 l'inspection",pts:15,why:"Un chariot d\xE9fectueux ne doit pas \xEAtre utilis\xE9 : on le signale et on le retire du service."},inspection_false:{label:"Inspection : \xE9l\xE9ment conforme signal\xE9 \xE0 tort",pts:2,why:"V\xE9rifier attentivement chaque point."},parking:{label:"Proc\xE9dure de stationnement incompl\xE8te",pts:5,why:"Fourches au sol, m\xE2t inclin\xE9 vers l'avant, frein de stationnement, moteur arr\xEAt\xE9."}},ma=class{constructor(e,t,n){this.world=e,this.fl=t,this.notify=n,this.reset(),t.on((s,r)=>this.onEvent(s,r))}reset(){this.items=[],this.lastT={},this.time=0,this.failed=null,this.speedT=0,this.walkT=0,this.inHorn=[!1,!1],this.active=!1,this.warn=null}get score(){return Math.max(0,100-this.items.reduce((e,t)=>e+t.pts,0))}penalty(e,t=""){var r;let n=Hs[e];if(!n||!this.active||n.once&&this.items.some(a=>a.code===e)||n.cd&&this.time-((r=this.lastT[e])!=null?r:-999)<n.cd)return;this.lastT[e]=this.time;let s={code:e,label:n.label,pts:n.pts,t:this.time,detail:t,why:n.why,critical:!!n.critical};this.items.push(s),this.notify(`${n.label}${t?" \u2014 "+t:""}  (\u2212${n.pts})`,n.critical?"critical":"bad",n.why),n.critical&&!this.failed&&(this.failed=s)}onEvent(e,t){let n=this.fl;switch(e){case"collision":{let s=t.obs.kind;if(t.speed<.25&&!t.mast){this.notify(`Contact : ${t.obs.label}`,"info");return}let r=s==="rack"?"collision_rack":s==="pallet"?"collision_pallet":s==="truck"?"collision_truck":"collision_struct";this.penalty(r,`${t.obs.label} (${(t.speed*3.6).toFixed(1)} km/h)`);break}case"cone":this.penalty("cone");break;case"pedestrian_hit":this.world.knockPedestrian(t.ped),this.penalty("ped_hit");break;case"tip":this.penalty("tip",`${n.belt?"ceinture attach\xE9e":"SANS ceinture : blessures graves probables"} \u2014 ${t.aLat.toFixed(1)} m/s\xB2 pour une limite de ${t.aLim.toFixed(1)} m/s\xB2`);break;case"wheel_lift":this.penalty("stability","les roues se sont soulev\xE9es");break;case"forward_tip":this.penalty("forward_tip");break;case"load_fall":this.penalty("load_fall",`chute depuis ${Math.max(0,t.height).toFixed(2)} m`);break;case"load_slide":this.notify("La charge glisse sur les fourches !","bad");break;case"overload":this.penalty("overload"),this.notify(t.text,"info");break;case"bad_engage":this.penalty("bad_engage"),this.notify(t.text,"info");break;case"mast_blocked":case"hint":this.notify(t.text,"info");break;case"picked":this.notify(`Palette ${t.pallet.id} soulev\xE9e (${t.pallet.mass} kg)`,"good");break;case"placed":this.notify(`Palette ${t.pallet.id} d\xE9pos\xE9e`,"good");break}}update(e){if(!this.active)return;this.time+=e;let t=this.fl,n=this.world,s=Math.abs(t.v),r=s*3.6,a=s>.3;this.warn=null,a&&!t.belt&&this.penalty("no_belt"),r>8.5?(this.speedT+=e,this.speedT>1&&this.penalty("speed",`${r.toFixed(1)} km/h`)):this.speedT=0;let o=t.chassisOBB();for(let u of n.pedestrians){let d=la(o,u.x,u.z);d<3&&r>4.2&&this.penalty("ped_speed",`${d.toFixed(1)} m`),d<4&&(this.warn=this.warn||"Pi\xE9ton \xE0 proximit\xE9")}t.stability>.92&&this.penalty("stability"),t.stability>.6&&(this.warn="RISQUE DE RENVERSEMENT : ralentissez !");let c=t.carried?t.carried.baseY:t.forkY;s>.8&&c>.35&&this.penalty("forks_high",`${c.toFixed(2)} m`),t.lifting!==0&&s>.6&&this.penalty("lift_moving"),t.carried&&s>.8&&t.tilt<1.5*Math.PI/180&&this.penalty("tilt");let l=t.refPoint;dn.horn.forEach((u,d)=>{let p=n.inRect(u,l.x,l.z);p&&!this.inHorn[d]&&s>.2&&t.time-t.lastHorn>5&&this.penalty("horn"),p&&r>5.5&&this.penalty("intersection_speed",`${r.toFixed(1)} km/h`),this.inHorn[d]=p}),n.inRect(dn.walkway,l.x,l.z)&&Math.abs(Math.sin(t.h))>.8&&a?(this.walkT+=e,this.walkT>1.5&&this.penalty("walkway")):this.walkT=0}};var qh=Math.PI/180,Ri=[{text:"Attachez votre ceinture de s\xE9curit\xE9 (B)",check:({fl:i})=>i.belt},{text:"D\xE9marrez le moteur (E)",check:({fl:i})=>i.engineOn},{text:"Klaxonnez avant de d\xE9marrer (H)",check:({fl:i})=>i.time-i.lastHorn<.5},{text:"Desserrez le frein de stationnement (P)",check:({fl:i})=>!i.parkBrake}],gs=[{text:"Retournez au stationnement \xAB P \xBB",check:({world:i,fl:e})=>{let t=e.refPoint;return i.inRect(dn.parking,t.x,t.z)&&Math.abs(e.v)<.1}},{text:"Fourches au sol et m\xE2t inclin\xE9 vers l'avant (G)",check:({fl:i})=>i.forkY<.02&&i.tilt<-1*qh&&!i.carried},{text:"Serrez le frein de stationnement (P)",check:({fl:i})=>i.parkBrake},{text:"Arr\xEAtez le moteur (E)",check:({fl:i})=>!i.engineOn&&i.parkBrake}];function ql(i,e={}){return i.map((t,n)=>({text:e.text?e.text(n,i.length):`Passez par le point ${n+1} / ${i.length}`,onStart:({data:s,world:r})=>{s.cps.forEach((a,o)=>r.setCheckpointState(a,o<s.cpOffset+n?"done":o===s.cpOffset+n?"active":"idle"))},check:({data:s,fl:r})=>{let a=s.cps[s.cpOffset+n],o=r.refPoint,c=Math.hypot(o.x-a.x,o.z-a.z)<1.5&&(!e.reverse||r.v<-.05);return c&&e.reverse===void 0||c?!0:(e.reverse&&Math.hypot(o.x-a.x,o.z-a.z)<1.5&&r.v>.05&&(s.hint="Ce passage doit se faire en MARCHE ARRI\xC8RE"),!1)},onDone:({data:s,world:r})=>{r.setCheckpointState(s.cps[s.cpOffset+n],"done"),n===i.length-1&&(s.cpOffset+=i.length)}}))}function Gh(i,e){return i&&!i.carried&&!i.fallen&&!i.falling&&i.x>=e.minX&&i.x<=e.maxX&&i.z>=e.minZ&&i.z<=e.maxZ}function Wh(i,e){return i&&!i.carried&&!i.fallen&&!i.falling&&Math.abs(i.baseY-e.y)<.03&&i.x>e.minX+.3&&i.x<e.maxX-.3&&i.z>e.minZ-.15&&i.z<e.maxZ+.15}function ga(i,e){return!i.carried&&!i.engaged.has(e)&&Math.abs(i.v)<.5}var Vs=[{id:"prise-en-main",title:"1. Prise en main et circulation",level:"D\xE9butant",duration:"5\u20138 min",goals:["Proc\xE9dure de d\xE9marrage","Direction par les roues arri\xE8re","Klaxon aux intersections","Traverser l'all\xE9e pi\xE9tonne","Proc\xE9dure de stationnement"],brief:"Suivez le parcours balis\xE9 (points bleus \u2192 jaune = actif). Le chariot tourne par les roues ARRI\xC8RE : l'arri\xE8re balaie large dans les virages. Klaxonnez dans les zones jaunes \xAB KLAXON \xBB et ralentissez aux intersections.",pedestrians:!1,setup({world:i,data:e}){let t=[[-16,-7],[-4,-11],[8,-8],[13,-1],[13,5],[0,5],[-13,5],[-14,-1],[-22,-6]];e.cps=t.map((n,s)=>i.addCheckpoint(n[0],n[1],s+1)),e.cpOffset=0},steps(){return[...Ri,...ql(new Array(9).fill(0)),...gs]}},{id:"slalom",title:"2. Slalom avant et arri\xE8re",level:"D\xE9butant",duration:"5\u20138 min",goals:["Ma\xEEtriser le gabarit","Marche arri\xE8re en regardant dans le sens du d\xE9placement (V)","Ne renverser aucun c\xF4ne"],brief:"Slalomez entre les c\xF4nes en marche avant jusqu'au dernier point, puis revenez EN MARCHE ARRI\xC8RE par les points du retour. Maintenez V (ou le bouton \u{1F440}) pour regarder derri\xE8re vous.",pedestrians:!1,setup({world:i,data:e}){[-15,-10,-5,0,5].forEach(r=>i.addCone(r,-13));let n=[[-18,-13],[-12.5,-10.8],[-7.5,-15.2],[-2.5,-10.8],[2.5,-15.2],[9,-13]],s=[[2.5,-10.8],[-2.5,-15.2],[-7.5,-10.8],[-12.5,-15.2],[-18,-13]];e.cps=[...n,...s].map((r,a)=>i.addCheckpoint(r[0],r[1],a<n.length?a+1:`R${a-n.length+1}`)),e.cpOffset=0},steps(){return[...Ri,...ql(new Array(6).fill(0),{text:(i,e)=>`Slalom avant : point ${i+1} / ${e}`}),...ql(new Array(5).fill(0),{reverse:!0,text:(i,e)=>`Retour en MARCHE ARRI\xC8RE : point R${i+1} / ${e}`}),...gs]}},{id:"sol",title:"3. Manutention au sol",level:"D\xE9butant",duration:"6\u201310 min",goals:["Approche align\xE9e de la palette","Fourches \xE0 plat, engag\xE9es \xE0 fond","Transport charge basse inclin\xE9e vers l'arri\xE8re","D\xE9pose pr\xE9cise"],brief:"Prenez la palette P1 et d\xE9posez-la dans la zone verte. Approchez droit, fourches \xE0 plat au ras du sol, engagez \xE0 fond, levez d'environ 10\u201315 cm, inclinez vers l'arri\xE8re (T) puis circulez. Un pi\xE9ton circule dans l'all\xE9e pi\xE9tonne.",pedestrians:!0,setup({world:i,data:e}){e.p1=i.addPallet({id:"P1",x:-12,z:-10.5,h:0,mass:650}),e.zone=i.addTargetZone(1,3.2,-11.8,-9,"ZONE DE D\xC9P\xD4T")},steps(){return[...Ri,{text:"Engagez les fourches \xE0 fond sous la palette P1",check:({fl:i,data:e})=>i.engaged.has(e.p1)&&i.insertion(i,e.p1)>.9},{text:"Levez P1 de 10 \xE0 15 cm (R)",check:({fl:i,data:e})=>i.carried===e.p1&&e.p1.baseY>.06},{text:"Inclinez le m\xE2t vers l'arri\xE8re (T)",check:({fl:i})=>i.carried&&i.tilt>2*qh},{text:"Transportez P1 et d\xE9posez-la dans la zone verte",check:({data:i})=>Gh(i.p1,i.zone)&&i.p1.baseY<.01},{text:"Reculez pour d\xE9gager les fourches",check:({fl:i,data:e})=>ga(i,e.p1)},...gs]}},{id:"gerbage",title:"4. Gerbage en palettier (1,5 m)",level:"Interm\xE9diaire",duration:"8\u201312 min",goals:["Approche perpendiculaire au palettier","Lever seulement \xE0 l'arr\xEAt","D\xE9pose sur les lisses sans choc","Redescendre avant de circuler"],brief:"Prenez la palette P2 et rangez-la \xE0 l'emplacement A3, niveau 2 (lisses \xE0 1,5 m). Arr\xEAtez-vous devant l'emplacement, levez la charge au-dessus des lisses, avancez lentement, mettez \xE0 l'horizontale, descendez jusqu'\xE0 la d\xE9pose, puis reculez et redescendez les fourches AVANT de circuler. Utilisez la cam\xE9ra fourches (C).",pedestrians:!0,setup({world:i,data:e}){e.p2=i.addPallet({id:"P2",x:-4,z:-10.5,h:0,mass:820}),e.bay=i.addBayHighlight("A",2,1,"A3 \u2013 niv. 2")},steps(){return[...Ri,{text:"Prenez la palette P2",check:({fl:i,data:e})=>i.carried===e.p2},{text:"Rendez-vous devant l'emplacement A3 (all\xE9e entre les palettiers)",check:({fl:i,data:e})=>Math.abs(i.x-e.bay.x)<1.2&&i.z>2.5&&i.z<7},{text:"D\xE9posez P2 sur les lisses de l'emplacement A3 niveau 2",check:({data:i})=>Wh(i.p2,i.bay)},{text:"Reculez, puis redescendez les fourches pr\xE8s du sol",check:({fl:i,data:e})=>ga(i,e.p2)&&i.forkY<.3},...gs]}},{id:"camion",title:"5. D\xE9gerbage et chargement du camion",level:"Interm\xE9diaire",duration:"10\u201314 min",goals:["Retirer une palette d'un palettier","Redescendre la charge avant de circuler","Chargement lat\xE9ral d'un plateau"],brief:"Retirez la palette P3 de l'emplacement B4 niveau 2 (c\xF4t\xE9 sud de l'all\xE9e), redescendez-la \xE0 10\u201315 cm, puis chargez-la sur le plateau du camion (hauteur 1,3 m) \xE0 l'est. Le camion est immobilis\xE9 (cales de roue).",pedestrians:!0,setup({world:i,data:e}){let t=Vn("B",3,1);e.p3=i.addPallet({id:"P3",x:t.x,z:t.z,h:Math.PI,baseY:t.y,mass:740,load:"drums",loadH:.85}),e.bayB=i.addBayHighlight("B",3,1,"B4 \u2013 niv. 2"),e.zone={minX:18,maxX:20.5,minZ:-16,maxZ:-6.5},e.zoneVis=i.addTargetZone(18,20.5,-12.5,-9.5,"PLATEAU"),e.zoneVis.group.position.y=1.3},steps(){return[...Ri,{text:"Retirez P3 du palettier (emplacement B4, niveau 2)",check:({fl:i,data:e})=>i.carried===e.p3},{text:"Reculez et redescendez la charge \xE0 10\u201315 cm",check:({fl:i,data:e})=>i.carried===e.p3&&e.p3.baseY<.3&&i.z>1.5+1.2},{text:"D\xE9posez P3 sur le plateau du camion",check:({data:i})=>Gh(i.p3,i.zone)&&Math.abs(i.p3.baseY-1.3)<.03},{text:"Reculez et redescendez les fourches",check:({fl:i,data:e})=>ga(i,e.p3)&&i.forkY<.3},...gs]}},{id:"capacite",title:"6. Plaque de capacit\xE9 et charge lourde",level:"Avanc\xE9",duration:"8\u201312 min",goals:["Lire la plaque de capacit\xE9","Choisir la bonne charge","Gerbage \xE0 3,0 m"],brief:"Deux palettes : PA (1700 kg) et PB (800 kg). Une seule peut \xEAtre rang\xE9e au niveau 3 (lisses \xE0 3,0 m) de l'emplacement A2. Consultez la plaque de capacit\xE9 (panneau en haut \xE0 gauche) et choisissez la bonne. Attention : stabilit\xE9 r\xE9duite avec une charge haute.",pedestrians:!0,setup({world:i,data:e}){e.pa=i.addPallet({id:"PA",x:-10,z:-10.5,h:0,mass:1700,load:"blocks",loadH:.7}),e.pb=i.addPallet({id:"PB",x:-6.5,z:-10.5,h:0,mass:800}),e.bay=i.addBayHighlight("A",1,2,"A2 \u2013 niv. 3")},steps(){return[...Ri,{text:"Choisissez la palette admissible \xE0 3,0 m et prenez-la",check:({fl:i,data:e})=>(i.carried===e.pa&&(e.hint="PA : 1700 kg > 1200 kg au-del\xE0 de 3,0 m. Reposez-la et prenez l'autre."),i.carried===e.pb)},{text:"Rangez-la \xE0 l'emplacement A2, niveau 3 (3,0 m)",check:({data:i})=>Wh(i.pb,i.bay)},{text:"Reculez, puis redescendez les fourches pr\xE8s du sol",check:({fl:i,data:e})=>ga(i,e.pb)&&i.forkY<.3},...gs]}},{id:"libre",title:"7. Pratique libre",level:"Tous",duration:"Libre",goals:["Pratique sans consigne","Toutes les r\xE8gles sont surveill\xE9es"],brief:"Entra\xEEnez-vous librement : palettes au sol, palettier, camion, pi\xE9tons. Les infractions sont comptabilis\xE9es. Utilisez \xAB Terminer \xBB dans le menu pause (\xC9chap) pour obtenir votre rapport.",pedestrians:!0,free:!0,setup({world:i}){i.addPallet({id:"L1",x:-12,z:-10.5,mass:500}),i.addPallet({id:"L2",x:-9,z:-10.5,mass:900,load:"drums",loadH:.85,color:2600544}),i.addPallet({id:"L3",x:-6,z:-10.5,mass:1500,load:"blocks",loadH:.6});let e=Vn("A",4,1);i.addPallet({id:"L4",x:e.x,z:e.z,h:0,baseY:e.y,mass:700});let t=Vn("B",1,2);i.addPallet({id:"L5",x:t.x,z:t.z,h:Math.PI,baseY:t.y,mass:600}),[[-15,-15.5],[-10,-15.5],[-5,-15.5]].forEach(n=>i.addCone(n[0],n[1]))},steps(){return[...Ri]}}];function Xh(i){i.addPedestrian([[-26,-4],[14,-4]],1.05);let e=i.addPedestrian([[11.5,-1.5],[11.5,9.5],[14,9.5],[14,-1.5]],.9,15844367);e.pause=2}var Xl=Math.PI/180;function _n(i,e,t={}){var r;let{world:n,fl:s}=i;n.clearExercise(),s.reset(e),s.engineOn=!0,s.parkBrake=!1,s.belt=(r=t.belt)!=null?r:!0,s.noTip=!1,s.ignoreCapacity=!1}function ai(i,e,t,n,s){let r=e-i.x,a=t-i.z,o=Math.hypot(r,a);if(o<.05)return i.legs[0].rotation.x=i.legs[1].rotation.x=0,!0;let c=Math.min(o,n*s);i.x+=r/o*c,i.z+=a/o*c,i.h=Math.atan2(r,a),i.phase+=s*n*6;let l=Math.sin(i.phase)*.5;return i.legs[0].rotation.x=l,i.legs[1].rotation.x=-l,i.mesh.position.set(i.x,0,i.z),i.mesh.rotation.y=i.h,!1}function $h(i){for(let[e,t,n]of[["B",0,0],["B",0,1],["A",0,0],["A",0,1],["B",1,0],["A",1,0]]){let s=Vn(e,t,n);i.addPallet({id:"\u2014",x:s.x,z:s.z,h:e==="A"?0:Math.PI,baseY:s.y,mass:500,loadH:1.1})}}function rg(i){let{fl:e,scene:t}=i,n=e.driver,s=new A;n.getWorldPosition(s);let r=new Nt;n.getWorldQuaternion(r),t.add(n),n.position.copy(s),n.quaternion.copy(r);let a=Jt(0,0,e.h,e.tipSide>0?-1:1,0);i.state.eject={t:0,vx:a.x*2.2,vz:a.z*2.2,vy:1.5}}function ag(i,e){let t=i.state.eject;if(!t)return;let n=i.fl.driver;t.t+=e,n.position.y>.15&&(t.vy-=9.8*e,n.position.x+=t.vx*e,n.position.z+=t.vz*e,n.position.y=Math.max(.15,n.position.y+t.vy*e),n.rotation.z+=e*3*(i.fl.tipSide>0?1:-1))}function og(i,e){let t=i.state.fall;if(!t)return;let n=t.p.mesh;n.position.y>.001&&(t.vy-=9.8*e,n.position.x+=t.vx*e,n.position.z+=t.vz*e,n.position.y=Math.max(0,n.position.y+t.vy*e),t.rot=Math.min(1.45,t.rot+e*2.6),n.rotation.x=t.rot,t.p.x=n.position.x,t.p.z=n.position.z,t.p.baseY=n.position.y,n.position.y===0&&(t.vx=t.vz=0,i.sfx&&i.sfx.thud(1)))}var Gs=[{id:"renversement",title:"Renversement lat\xE9ral en virage",icon:"\u26A0\uFE0F",summary:"Virage rapide avec une charge lev\xE9e, cariste sans ceinture.",lesson:["La vitesse en virage et la hauteur de la charge r\xE9duisent fortement la stabilit\xE9 lat\xE9rale.","Le centre de gravit\xE9 sort du triangle de stabilit\xE9 : le chariot bascule en moins d'une seconde.","Sans ceinture, le cariste est projet\xE9 et peut \xEAtre \xE9cras\xE9 par le prot\xE8ge-conducteur \u2014 c'est la cause de nombreux d\xE9c\xE8s.","En cas de renversement : NE PAS SAUTER. Rester attach\xE9, tenir le volant, se pencher du c\xF4t\xE9 oppos\xE9 \xE0 la chute."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){_n(i,{x:-24,z:-12,h:Math.PI/2},{belt:!1});let e=i.world.addPallet({id:"D1",x:0,z:0,mass:800});i.fl.attach(e,2)},cam:{mode:"follow",offset:[-2,4.5,-9]},replayCam:{mode:"fixed",pos:[-12.5,3.2,-5.5],look:[-17.5,1,-12.5]},segments:[{d:4,intro:!0,in:{},cap:"Situation : le cariste n'a PAS attach\xE9 sa ceinture et circule avec une charge de 800 kg lev\xE9e \xE0 2 m.",cam:{mode:"orbit",r:8,h:3.8}},{d:2.8,in:{throttle:1},cap:"Charge lev\xE9e \xE0 2 m, vitesse \u2248 11 km/h, ceinture NON attach\xE9e\u2026"},{d:3,slow:.3,in:{throttle:.6,steer:1},cap:"Virage serr\xE9 sans ralentir : le centre de gravit\xE9 sort du triangle de stabilit\xE9.",every(i){i.fl.tipping&&!i.state.ejected&&(i.state.ejected=!0,rg(i),i.sfx&&i.sfx.thud(1))}},{d:4,in:{},cap:"Sans ceinture, le cariste est \xE9ject\xE9\u2026 et le prot\xE8ge-conducteur retombe sur lui.",cam:{mode:"orbit",r:7,h:3,speed:.2}}]},{kind:"good",label:"Bonne pratique",setup(i){_n(i,{x:-24,z:-12,h:Math.PI/2},{belt:!0});let e=i.world.addPallet({id:"D1",x:0,z:0,mass:800});i.fl.attach(e,.15),i.fl.tilt=5*Xl},cam:{mode:"follow",offset:[-2,4.5,-9]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation, bonnes pratiques : ceinture attach\xE9e, charge basse (\u2248 15 cm) inclin\xE9e vers l'arri\xE8re.",cam:{mode:"orbit",r:8,h:3.8}},{d:2.8,in:{speed:1.6},cap:"Ceinture attach\xE9e, charge basse (\u2248 15 cm) inclin\xE9e vers l'arri\xE8re.",cam:{mode:"follow",offset:[-2,4.5,-9]}},{d:1.2,in:{speed:.6},cap:"On ralentit AVANT le virage\u2026"},{d:4.5,in:{speed:.7,steer:1},cap:"\u2026 puis on tourne lentement : le chariot reste stable."}]}]},{id:"pieton",title:"Pi\xE9ton dans un angle mort \xE0 l'intersection",icon:"\u{1F6B6}",summary:"Sortie d'all\xE9e rapide sans klaxonner : un pi\xE9ton surgit derri\xE8re le palettier.",lesson:["Les bouts d'all\xE9es, les palettiers charg\xE9s et le m\xE2t cr\xE9ent des angles morts.","\xC0 chaque intersection : ralentir, klaxonner, regarder, et \xE9tablir un contact visuel avec le pi\xE9ton.","Le pi\xE9ton a la priorit\xE9. Utiliser les all\xE9es pi\xE9tonnes et les traverses pr\xE9vues.","Plusieurs accidents mortels au Qu\xE9bec impliquent un pi\xE9ton non vu par le cariste."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){_n(i,{x:4,z:5,h:-Math.PI/2}),$h(i.world);let e=i.world.addPedestrian([[-10.2,0],[-10.2,0]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[-15,8,-3.5],look:[-5,0,4.5]},replayCam:{mode:"fixed",pos:[-15.5,3.5,9.5],look:[-8,.8,4]},segments:[{d:4.5,intro:!0,in:{},cap:"Situation : le chariot (\xE0 droite) va sortir de l'all\xE9e. Un pi\xE9ton (\xE0 gauche, en orange) arrive derri\xE8re le palettier charg\xE9."},{d:2,in:{throttle:1},cap:"Vue du cariste : il sort de l'all\xE9e \xE0 \u2248 11 km/h sans klaxonner\u2026",cam:{mode:"cab"}},{d:4,in:{throttle:1},cap:"Le palettier charg\xE9 cache le pi\xE9ton qui arrive de c\xF4t\xE9.",slowIf:i=>i.fl.x<-3.5,every(i,e){let{fl:t,state:n}=i,s=n.ped;if(n.hit)return;let r=t.x-1.6,a=Math.max(.15,(r-s.x)/Math.max(.5,Math.abs(t.v))),o=Math.min(3,Math.max(.9,(5-s.z)/a));t.x<1.5&&ai(s,-10.2,8,o,e)}},{id:"impact",d:4.5,in:{brake:1},cap:"Collision : le cariste n'a vu le pi\xE9ton qu'au dernier moment.",cam:{mode:"fixed",pos:[-14,4,0],look:[-10,.8,5]}}],onEvent(i,e,t){e==="pedestrian_hit"&&!i.state.hit&&(i.state.hit=!0,i.world.knockPedestrian(t.ped),i.fl.frozen=!0,i.sfx&&i.sfx.thud(1),i.jump("impact"))}},{kind:"good",label:"Bonne pratique",setup(i){_n(i,{x:4,z:5,h:-Math.PI/2}),$h(i.world);let e=i.world.addPedestrian([[-10.2,0],[-10.2,0]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[-15,8,-3.5],look:[-5,0,4.5]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation : le chariot va sortir de l'all\xE9e, un pi\xE9ton arrive derri\xE8re le palettier."},{d:5.5,in:{speed:1.8},cap:"Approche de l'intersection \xE0 vitesse mod\xE9r\xE9e.",cam:{mode:"follow",offset:[1.5,3.5,-7]}},{d:2.5,in:{speed:.6},cap:"On ralentit fortement et on klaxonne avant la zone \xAB KLAXON \xBB.",at(i){i.horn(1)},every(i,e){ai(i.state.ped,-10.2,3,1.1,e)}},{d:4,in:{brake:1},cap:"Le pi\xE9ton entend le klaxon et s'arr\xEAte : contact visuel, on lui c\xE8de le passage.",cam:{mode:"fixed",pos:[-15.5,3.5,9.5],look:[-8,.8,4]},every(i,e){i.time>1.2&&ai(i.state.ped,-10.2,9.5,1.2,e)}},{d:3.5,in:{speed:1},cap:"Une fois la voie libre, on repart prudemment.",every(i,e){ai(i.state.ped,-10.2,11,1.2,e)}}]}]},{id:"charge-haute",title:"Freinage brusque avec charge haute",icon:"\u{1F4E6}",summary:"D\xE9placement avec la charge lev\xE9e et non inclin\xE9e, puis freinage d'urgence.",lesson:["Une charge haute \xE9l\xE8ve le centre de gravit\xE9 : au freinage, elle bascule vers l'avant.","Une charge non inclin\xE9e vers l'arri\xE8re n'est pas retenue par le dosseret.","Circuler charge basse (\u2248 10\u201315 cm), m\xE2t inclin\xE9 vers l'arri\xE8re, et anticiper les arr\xEAts."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){_n(i,{x:-24,z:-14.5,h:Math.PI/2});let e=i.world.addPallet({id:"D3",x:0,z:0,mass:600,loadH:1.1});i.fl.attach(e,2.6),i.fl.tilt=-4*Xl,i.state.p=e},cam:{mode:"fixed",pos:[-15,4,-7.5],look:[-19.5,1.2,-14.5]},replayCam:{mode:"fixed",pos:[-16.5,2.4,-9.5],look:[-18.5,1.4,-14.5]},segments:[{d:4,intro:!0,in:{},cap:"Situation : charge de 600 kg lev\xE9e \xE0 2,6 m, m\xE2t inclin\xE9 vers l'avant (charge non retenue par le dosseret).",cam:{mode:"orbit",r:8,h:3.8}},{d:3,in:{throttle:1},cap:"Le cariste roule vite avec la charge haute\u2026"},{d:3.2,slow:.35,in:{brake:1},cap:"Freinage brusque : l'inertie d\xE9passe le frottement, la charge glisse sur les fourches et tombe."}]},{kind:"good",label:"Bonne pratique",setup(i){_n(i,{x:-24,z:-14.5,h:Math.PI/2});let e=i.world.addPallet({id:"D3",x:0,z:0,mass:600,loadH:1.1});i.fl.attach(e,.15),i.fl.tilt=6*Xl},cam:{mode:"fixed",pos:[-15,4,-7.5],look:[-19.5,1.2,-14.5]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme charge, bonnes pratiques : charge basse (\u2248 15 cm) et m\xE2t inclin\xE9 vers l'arri\xE8re.",cam:{mode:"orbit",r:8,h:3.8}},{d:3,in:{speed:2},cam:{mode:"fixed",pos:[-15,4,-7.5],look:[-19.5,1.2,-14.5]},cap:"Charge basse, m\xE2t inclin\xE9 vers l'arri\xE8re : centre de gravit\xE9 bas."},{d:3,in:{brake:.5},cap:"Freinage progressif et anticip\xE9 : la charge reste en place."}]}]},{id:"surcharge",title:"Surcharge : basculement vers l'avant",icon:"\u{1F3CB}\uFE0F",summary:"Levage d'une charge qui d\xE9passe la capacit\xE9 nominale.",lesson:["La capacit\xE9 nominale (plaque de capacit\xE9) est donn\xE9e pour un centre de charge pr\xE9cis (ici 600 mm).","Au-del\xE0, le centre de gravit\xE9 passe devant l'essieu avant : les roues arri\xE8re d\xE9collent, plus de direction ni de freinage efficace.","Ne jamais ajouter de contrepoids ni de personnes \xE0 l'arri\xE8re pour \xAB compenser \xBB."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){_n(i,{x:-14,z:-12,h:Math.PI/2});let e=i.world.addPallet({id:"S1",x:0,z:0,mass:2900,load:"blocks",loadH:.9});i.fl.attach(e,.07),i.fl.ignoreCapacity=!0},cam:{mode:"fixed",pos:[-12,2.5,-5],look:[-13,1,-12]},replayCam:{mode:"fixed",pos:[-12.5,2.2,-18],look:[-13,1,-12]},segments:[{d:4,intro:!0,in:{},cap:"Situation : palette de 2900 kg sur les fourches ; capacit\xE9 du chariot : 2000 kg.",cam:{mode:"orbit",r:8,h:3.8}},{d:2,in:{},cap:"Palette de 2900 kg ; capacit\xE9 du chariot : 2000 kg."},{d:4,in:{lift:1},cap:"Le cariste l\xE8ve quand m\xEAme : le moment de la charge d\xE9passe celui du contrepoids\u2026",slowIf:i=>i.fl.pitch>.01},{d:2.5,slow:.35,in:{},cap:"Les roues arri\xE8re d\xE9collent : le chariot bascule vers l'avant."}]},{kind:"good",label:"Bonne pratique",setup(i){_n(i,{x:-14,z:-12,h:Math.PI/2});let e=i.world.addPallet({id:"S2",x:0,z:0,mass:900});i.fl.attach(e,.07)},cam:{mode:"fixed",pos:[-12,2.5,-5],look:[-13,1,-12]},segments:[{d:3,intro:!0,in:{},cap:"Bonne pratique : on choisit une charge dans la capacit\xE9 du chariot.",cam:{mode:"orbit",r:8,h:3.8}},{d:2,in:{},cam:{mode:"fixed",pos:[-12,2.5,-5],look:[-13,1,-12]},cap:"On v\xE9rifie la masse de la charge et la plaque de capacit\xE9 : 900 kg \u2264 2000 kg."},{d:3.5,in:{lift:.6},cap:"Lev\xE9e progressive, chariot immobile : aucun probl\xE8me de stabilit\xE9."}]}]},{id:"recul",title:"Marche arri\xE8re sans regarder",icon:"\u21A9\uFE0F",summary:"Recul rapide en regardant vers l'avant : un travailleur passe derri\xE8re.",lesson:["En marche arri\xE8re, toujours regarder dans le sens du d\xE9placement (tourner la t\xEAte et le torse).","L'alarme de recul et le point bleu aident, mais ne remplacent pas la vigilance.","Reculer lentement et s'arr\xEAter si un pi\xE9ton s'approche."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){_n(i,{x:0,z:-8,h:0});let e=i.world.addPedestrian([[-6,-14],[-6,-14]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[7,7,-5],look:[0,0,-11]},replayCam:{mode:"fixed",pos:[7,3,-16],look:[0,.6,-11.5]},segments:[{d:4,intro:!0,in:{},cap:"Situation : le chariot va reculer. Un travailleur (en orange) va passer derri\xE8re lui."},{d:1.5,in:{},cap:"Vue du cariste : il recule\u2026 en regardant vers l'avant.",cam:{mode:"cab"}},{d:4,in:{throttle:-1},cap:"Il ne voit pas le travailleur qui passe derri\xE8re le chariot.",slowIf:i=>i.fl.z<-9.3,cam:{mode:"fixed",pos:[7,7,-5],look:[0,0,-11]},every(i,e){let{fl:t,state:n}=i;if(n.hit)return;let s=t.z-2.15,r=Math.max(.15,(s- -12.5)/Math.max(.5,Math.abs(t.v))),a=Math.min(3,Math.max(.9,(0-n.ped.x)/r));ai(n.ped,6,-12.4,a,e)}},{id:"impact",d:4.5,in:{brake:1},cap:"Impact par l'arri\xE8re : le contrepoids p\xE8se plusieurs tonnes.",cam:{mode:"fixed",pos:[6,4,-17],look:[0,.5,-12]}}],onEvent(i,e,t){e==="pedestrian_hit"&&!i.state.hit&&(i.state.hit=!0,i.world.knockPedestrian(t.ped),i.fl.frozen=!0,i.sfx&&i.sfx.thud(1),i.jump("impact"))}},{kind:"good",label:"Bonne pratique",setup(i){_n(i,{x:0,z:-8,h:0});let e=i.world.addPedestrian([[-6,-14],[-6,-14]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[7,7,-5],look:[0,0,-11]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation : le chariot va reculer, un travailleur va passer derri\xE8re."},{d:2,in:{},cap:"Vue du cariste : il se retourne et regarde dans le sens du d\xE9placement.",cam:{mode:"cab",back:!0}},{d:2.2,in:{speed:-.7},cap:"Recul lent ; alarme de recul et point bleu actifs.",cam:{mode:"fixed",pos:[7,3,-16],look:[0,.6,-11.5]},every(i,e){ai(i.state.ped,-3,-13.2,1.1,e)}},{d:3.5,in:{brake:1},cap:"Un travailleur approche : arr\xEAt complet, on le laisse passer.",every(i,e){i.time>.8&&ai(i.state.ped,6,-13.2,1.4,e)}},{d:2.5,in:{speed:-.7},cap:"Voie libre : on reprend lentement.",every(i,e){ai(i.state.ped,8,-13.2,1.4,e)}}]}]}];function Yh(i,e){ag(i,e),og(i,e)}var Gn=[{id:"steer",label:"Volant (direction)",centered:!0},{id:"accel",label:"P\xE9dale d'acc\xE9l\xE9rateur"},{id:"brake",label:"P\xE9dale de frein"},{id:"inch",label:"P\xE9dale d'approche lente"},{id:"lift",label:"Levier de lev\xE9e",centered:!0},{id:"tilt",label:"Levier d'inclinaison",centered:!0}],Ws=[{id:"fwd",label:"Inverseur : marche AVANT"},{id:"rev",label:"Inverseur : marche ARRI\xC8RE"},{id:"horn",label:"Klaxon"},{id:"park",label:"Frein de stationnement (serr\xE9)"},{id:"belt",label:"Ceinture (boucl\xE9e)"},{id:"key",label:"Cl\xE9 de contact (moteur en marche)"},{id:"look",label:"Regarder derri\xE8re"},{id:"camera",label:"Changer de cam\xE9ra"},{id:"fine",label:"Mode pr\xE9cis (hydraulique)"},{id:"pause",label:"Pause / menu"},{id:"up",label:"Navigation : haut"},{id:"down",label:"Navigation : bas"},{id:"left",label:"Navigation : gauche"},{id:"right",label:"Navigation : droite"},{id:"ok",label:"Navigation : valider"},{id:"back",label:"Navigation : retour"}];function xa(){let i={};Gn.forEach((t,n)=>{i[t.id]={i:n,min:-1,max:1,center:0,inv:!1}}),i.steer.inv=!0;let e={};return Ws.forEach((t,n)=>{e[t.id]=n}),{enabled:!0,match:"",axes:i,buttons:e}}var Zh=(i,e,t)=>Math.max(e,Math.min(t,i)),va=class{constructor(e){this.store=e,this.cfg=Object.assign(xa(),e.get("pupitre",{})),this.prev={}}save(){this.store.set("pupitre",this.cfg)}reset(){this.cfg=xa(),this.save()}find(){if(!this.cfg.enabled)return null;let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e)if(!(!t||!t.connected)&&(this.cfg.match?t.id.toLowerCase().includes(this.cfg.match.toLowerCase()):t.mapping!=="standard"))return t;return null}axis(e,t){let n=this.cfg.axes[t],s=Gn.find(o=>o.id===t);if(!n||n.i==null||e.axes[n.i]==null)return 0;let r=e.axes[n.i],a;return s.centered?(a=r>=n.center?(r-n.center)/Math.max(.001,n.max-n.center):(r-n.center)/Math.max(.001,n.center-n.min),a=Zh(a,-1,1),Math.abs(a)<.06&&(a=0),n.inv&&(a=-a)):(a=Zh((r-n.min)/Math.max(.001,n.max-n.min),0,1),n.inv&&(a=1-a),a=a<.04?0:(a-.04)/.96),a}btn(e,t){let n=this.cfg.buttons[t];return n!=null&&!!(e.buttons[n]&&e.buttons[n].pressed)}read(e){let t={gp:e};for(let n of Gn)t[n.id]=this.axis(e,n.id);for(let n of Ws)t[n.id]=this.btn(e,n.id);return t.gear=t.fwd&&!t.rev?"AV":t.rev&&!t.fwd?"AR":"N",t}virtualPad(e){let t=this.read(e),n={0:t.ok,1:t.back,3:t.camera,9:t.pause,12:t.up,13:t.down,14:t.left,15:t.right},s=[];for(let r=0;r<17;r++)s.push({pressed:!!n[r],value:n[r]?1:0});return{id:e.id,connected:!0,mapping:"pupitre",axes:[0,0,0,0],buttons:s}}};var lg={get(i,e){try{let t=localStorage.getItem("chariot."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("chariot."+i,JSON.stringify(e))}catch{}}},Jh={Tab:"controls",KeyB:"belt",KeyE:"engine",KeyP:"park",KeyC:"camera",Escape:"pause",KeyM:"mute"},ya=class{constructor(){this.keys=new Set,this.hold={},this.joy={x:0,y:0,active:!1},this.handlers=[],this.padPrev=[],this.enabled=!0,this.pupitre=new va(lg),this.pupPrev={},window.addEventListener("keydown",e=>{e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","Tab"].includes(e.code)&&e.preventDefault(),!e.repeat&&Jh[e.code]&&this.fire(Jh[e.code]),this.keys.add(e.code))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.hold={}})}onAction(e){this.handlers.push(e)}fire(e){for(let t of this.handlers)t(e)}bindTouch(e){e.querySelectorAll("[data-hold]").forEach(s=>{let r=s.dataset.hold,a=c=>{c.preventDefault(),this.hold[r]=!0,s.classList.add("pressed")},o=()=>{this.hold[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",a),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("pointerleave",o),s.addEventListener("contextmenu",c=>c.preventDefault())}),e.querySelectorAll("[data-tap]").forEach(s=>{s.addEventListener("pointerdown",r=>{r.preventDefault(),this.fire(s.dataset.tap)})});let t=e.querySelector("#joy"),n=e.querySelector("#joy-knob");if(t){let s=null,r=o=>{let c=t.getBoundingClientRect(),l=c.left+c.width/2,h=c.top+c.height/2,u=(o.clientX-l)/(c.width/2),d=(o.clientY-h)/(c.height/2),p=Math.hypot(u,d);p>1&&(u/=p,d/=p),this.joy.x=u,this.joy.y=d,n.style.transform=`translate(${u*c.width*.32}px, ${d*c.height*.32}px)`};t.addEventListener("pointerdown",o=>{o.preventDefault(),s=o.pointerId,t.setPointerCapture(s),this.joy.active=!0,r(o)}),t.addEventListener("pointermove",o=>{o.pointerId===s&&r(o)});let a=o=>{o.pointerId===s&&(s=null,this.joy={x:0,y:0,active:!1},n.style.transform="")};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a)}}navPad(){let e=this.pupitre.find();if(e)return this.pupitre.virtualPad(e);let t=navigator.getGamepads?navigator.getGamepads():[];for(let n of t)if(n&&n.connected)return n;return null}pollPupitre(e){let t=this.pupitre.read(e),n=this.pupPrev;t.camera&&!n.camera&&this.fire("camera"),t.pause&&!n.pause&&this.fire("pause"),this.pupPrev=t;let s=t.gear==="AV"?1:t.gear==="AR"?-1:0,r=t.inch>.85?(t.inch-.85)/.15:0;return{pupitre:!0,gear:t.gear,accel:t.accel,steer:t.steer,throttle:s*t.accel*(1-.85*t.inch),brake:Math.max(t.brake,r),lift:t.lift,tilt:t.tilt,horn:t.horn,lookBack:t.look,fine:t.fine,abs:{park:t.park,belt:t.belt,engine:t.key}}}pollPad(){var n,s;let e=this.pupitre.find();if(e)return this.pollPupitre(e);let t=navigator.getGamepads?navigator.getGamepads():[];for(let r of t){if(!r||!r.connected)continue;let a=r.buttons.map(l=>l.pressed),o=(l,h)=>{a[l]&&!this.padPrev[l]&&this.fire(h)};o(2,"belt"),o(3,"camera"),o(5,"park"),o(8,"engine"),o(9,"pause"),this.padPrev=a,a[0]||(this.swallowA=!1);let c=l=>Math.abs(l)<.15?0:l;return{steer:-c(r.axes[0]||0),throttle:(((n=r.buttons[7])==null?void 0:n.value)||0)-(((s=r.buttons[6])==null?void 0:s.value)||0),lift:-c(r.axes[3]||0),tilt:-c(r.axes[2]||0),horn:a[0]&&!this.swallowA,brake:a[1]?1:0,lookBack:a[4]}}return null}get(){let e=this.keys,t=this.hold,n=(...S)=>S.some(E=>e.has(E)),s=(n("KeyW","ArrowUp")||t.fwd?1:0)-(n("KeyS","ArrowDown")||t.rev?1:0),r=(n("KeyA","ArrowLeft")?1:0)-(n("KeyD","ArrowRight")?1:0),a=(n("KeyR","PageUp")||t["lift+"]?1:0)-(n("KeyF","PageDown")||t["lift-"]?1:0),o=(n("KeyT")||t["tilt+"]?1:0)-(n("KeyG")||t["tilt-"]?1:0),c=n("Space")||t.brake?1:0,l=n("KeyH")||!!t.horn,h=n("KeyV")||!!t.look,u=n("ShiftLeft","ShiftRight")||!!t.fine,d=!1,p=!1;this.joy.active&&(r=-this.joy.x,s=Math.abs(this.joy.y)>.12?-this.joy.y:0,d=!0);let g=this.pollPad(),x=null,m=null,f=0;return g&&g.pupitre?(r=g.steer,d=!0,(Math.abs(s)<.01||Math.abs(g.throttle)>.01)&&(s=g.throttle),!a&&g.lift&&(a=g.lift,p=!0),o||(o=g.tilt),l=l||g.horn,c=Math.max(c,g.brake),h=h||g.lookBack,x=g.abs,m=g.gear,f=g.accel):g&&(g.steer&&(r=g.steer,d=!0),Math.abs(g.throttle)>.05&&(s=g.throttle),g.lift&&(a=g.lift,p=!0),g.tilt&&(o=g.tilt),l=l||g.horn,c=Math.max(c,g.brake),h=h||g.lookBack),this.enabled?{throttle:s,steer:r,lift:a,tilt:o,brake:c,horn:l,lookBack:h,fine:u||!!(g&&g.pupitre&&g.fine),analogSteer:d,analogLift:p,abs:x,gear:m,accelPedal:f}:{throttle:0,steer:0,lift:0,tilt:0,brake:0,horn:!1,lookBack:!1,fine:!1}}};var _a=class{constructor(){this.ctx=null,this.muted=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.6,this.master.connect(t.destination),this.engOsc=t.createOscillator(),this.engOsc.type="sawtooth",this.engOsc2=t.createOscillator(),this.engOsc2.type="square",this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=400,this.engGain=t.createGain(),this.engGain.gain.value=0,this.engOsc.connect(this.engFilter),this.engOsc2.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.master),this.engOsc.start(),this.engOsc2.start(),this.hornGain=t.createGain(),this.hornGain.gain.value=0;for(let s of[415,520]){let r=t.createOscillator();r.type="square",r.frequency.value=s,r.connect(this.hornGain),r.start()}let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2e3,this.hornGain.connect(n),n.connect(this.master),this.hydOsc=t.createOscillator(),this.hydOsc.type="triangle",this.hydOsc.frequency.value=160,this.hydGain=t.createGain(),this.hydGain.gain.value=0,this.hydOsc.connect(this.hydGain),this.hydGain.connect(this.master),this.hydOsc.start(),this.beepOsc=t.createOscillator(),this.beepOsc.type="sine",this.beepOsc.frequency.value=1100,this.beepGain=t.createGain(),this.beepGain.gain.value=0,this.beepOsc.connect(this.beepGain),this.beepGain.connect(this.master),this.beepOsc.start()}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.6)}update(e,t){if(!this.ctx)return;let n=this.ctx.currentTime,s=e.engineOn,r=.25+Math.min(1,Math.abs(e.v)/3.4)*.6+(e.lifting?.35:0);this.engOsc.frequency.setTargetAtTime(s?38+r*60:.01,n,.1),this.engOsc2.frequency.setTargetAtTime(s?19+r*30:.01,n,.1),this.engFilter.frequency.setTargetAtTime(250+r*500,n,.1),this.engGain.gain.setTargetAtTime(s?.12+r*.06:0,n,.15),this.hornGain.gain.setTargetAtTime(e.horn?.12:0,n,.01),this.hydGain.gain.setTargetAtTime(s&&e.lifting?.05:0,n,.05),this.hydOsc.frequency.setTargetAtTime(e.lifting>0?190:140,n,.1);let o=s&&e.v<-.05&&Math.floor(t*2.2)%2===0;this.beepGain.gain.setTargetAtTime(o?.08:0,n,.005)}tone(e,t,n="sine",s=.15){if(!this.ctx)return;let r=this.ctx,a=r.createOscillator(),o=r.createGain();a.type=n,a.frequency.value=e,o.gain.setValueAtTime(s,r.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+t),a.connect(o),o.connect(this.master),a.start(),a.stop(r.currentTime+t)}ding(){this.tone(880,.25),setTimeout(()=>this.tone(1320,.3),120)}buzz(){this.tone(140,.35,"square",.12)}alarm(){this.tone(1500,.12,"square",.06)}thud(e=.5){if(!this.ctx)return;let t=this.ctx,s=t.createBuffer(1,t.sampleRate*.35,t.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*Math.pow(1-l/r.length,3);let a=t.createBufferSource();a.buffer=s;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=500;let c=t.createGain();c.gain.value=.5*e,a.connect(o),o.connect(c),c.connect(this.master),a.start()}};var cg="button, input, select, [data-tab]",hg={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},ba=class{constructor(e){this.app=e,this.prev=[],this.dirHeld=null,this.dirT=0,this.current=null,this.active=!1,window.addEventListener("mousedown",()=>this.clearFocus(),!0),window.addEventListener("gamepadconnected",()=>this.app.onPadChange&&this.app.onPadChange()),window.addEventListener("gamepaddisconnected",()=>this.app.onPadChange&&this.app.onPadChange())}container(){let e=[...document.querySelectorAll(".screen")].filter(t=>!t.classList.contains("hidden"));return e.length?e[e.length-1]:this.app.mode==="demo"?document.querySelector("#demo-cap"):this.app.mode==="explore"?document.querySelector("#explore"):null}candidates(e){return[...e.querySelectorAll(cg)].filter(t=>{if(t.disabled||t.classList.contains("hidden"))return!1;let n=t.getBoundingClientRect();return n.width>0&&n.height>0&&t.offsetParent!==null})}setFocus(e){this.current&&this.current.classList.remove("padfocus"),this.current=e,e&&(e.classList.add("padfocus"),e.focus({preventScroll:!0}),e.scrollIntoView({block:"nearest",inline:"nearest"}))}clearFocus(){this.current&&this.current.classList.remove("padfocus"),this.current=null,this.active=!1}move(e){let t=this.container();if(!t)return;let n=this.candidates(t);if(!n.length)return;if(!this.current||!n.includes(this.current)){this.setFocus(this.defaultFocus(t,n));return}let[s,r]=hg[e],a=this.current.getBoundingClientRect(),o=a.left+a.width/2,c=a.top+a.height/2,l=null,h=1/0;for(let u of n){if(u===this.current)continue;let d=u.getBoundingClientRect(),p=d.left+d.width/2,g=d.top+d.height/2,x=(p-o)*s+(g-c)*r;if(x<=4)continue;let m=Math.abs((p-o)*r)+Math.abs((g-c)*s),f=x+m*2.5;f<h&&(h=f,l=u)}l&&this.setFocus(l)}defaultFocus(e,t){if(e.id==="inspection"){let n=e.querySelector(".insp-row button");if(n&&!e.querySelector("#insp-result:not(.hidden)"))return n}return t.find(n=>n.classList.contains("primary"))||t[0]}activate(){let e=this.container();if(!e)return;if(!this.current||!e.contains(this.current)||this.current.offsetParent===null){this.setFocus(this.defaultFocus(e,this.candidates(e)));return}let t=this.current;t.tagName==="SELECT"?(t.selectedIndex=(t.selectedIndex+1)%t.options.length,t.dispatchEvent(new Event("change",{bubbles:!0}))):t.tagName==="INPUT"&&t.type==="checkbox"?t.click():t.tagName==="INPUT"?t.focus():(t.click(),requestAnimationFrame(()=>{this.current&&this.current.offsetParent===null&&(this.current.classList.remove("padfocus"),this.current=null)}))}back(){let e=this.app,t=n=>{let s=document.querySelector(n);s&&s.offsetParent!==null&&s.click()};switch(e.mode){case"inspection":t("#insp-cancel");break;case"brief":t("#brief-back");break;case"pause":t('#pause [data-act="resume"]');break;case"report":t('#report [data-act="menu"]');break;case"quiz":t("#qz-quit"),t("#qz-close");break;case"demo-end":t('#demo-end [data-act="demo-menu"]');break;case"demo":t('#demo-cap [data-act="demo-quit"]');break;case"explore":t('#explore [data-act="xp-back"]');break}this.current&&this.current.classList.remove("padfocus"),this.current=null}tab(e){if(this.app.mode!=="menu")return;let t=[...document.querySelectorAll(".tabs button")],n=t.findIndex(r=>r.classList.contains("active")),s=t[(n+e+t.length)%t.length];s.click(),this.setFocus(s)}poll(e){let t=this.app.input.navPad();if(!t){this.prev=[];return}let n=t.buttons.map(h=>h.pressed),s=h=>n[h]&&!this.prev[h],r=this.app.mode,a=r!=="play",o=t.axes[0]||0,c=t.axes[1]||0,l=null;if(n[12]||c<-.6?l="up":n[13]||c>.6?l="down":n[14]||o<-.6?l="left":(n[15]||o>.6)&&(l="right"),n.some(Boolean)&&(this.active=!0),a&&this.active){let h=this.container();if(h&&(!this.current||!h.contains(this.current)||this.current.offsetParent===null)){let u=this.candidates(h);u.length&&this.setFocus(this.defaultFocus(h,u))}}a?(l&&l!==this.dirHeld?(this.move(l),this.dirT=.4,this.active=!0):l&&(this.dirT-=e,this.dirT<=0&&(this.move(l),this.dirT=.14)),s(0)&&(this.active=!0,this.activate()),s(1)&&this.back(),s(4)&&this.tab(-1),s(5)&&this.tab(1),s(9)&&r==="pause"&&this.app.resume(),this.app.mode==="play"&&(this.app.input.swallowA=!0)):this.current&&this.clearFocus(),this.dirHeld=l,this.prev=n}};var Kh=["Un chariot \xE9l\xE9vateur (aussi appel\xE9 \xAB lift \xBB, \xAB fork lift \xBB ou \xAB chariot \xE0 fourches \xBB) est un v\xE9hicule de manutention qui sert \xE0 soulever, transporter et empiler des charges, le plus souvent pos\xE9es sur des palettes.","Le mod\xE8le du simulateur est le plus r\xE9pandu : un chariot \xE0 contrepoids, conduit en position assise. La charge est port\xE9e \xC0 L'AVANT, sur deux fourches ; un lourd contrepoids \xC0 L'ARRI\xC8RE l'\xE9quilibre, comme une balance (bascule) dont l'essieu avant serait le pivot.","Particularit\xE9 qui surprend les d\xE9butants : il tourne avec les roues ARRI\xC8RE. L'arri\xE8re du chariot balaie donc largement de c\xF4t\xE9 dans les virages.","Il fonctionne ici au propane (bonbonne \xE0 l'arri\xE8re). D'autres mod\xE8les sont \xE9lectriques (batterie) ou au diesel ; les commandes restent semblables."],Ma=["Vue d'ensemble","M\xE2t et levage","Poste de conduite","P\xE9dales et commandes","Signalisation et s\xE9curit\xE9"],Rt=[{id:"chassis",cat:"Vue d'ensemble",name:"Ch\xE2ssis",view:[35,25,6],desc:"La structure principale du chariot, sur laquelle tout est fix\xE9 : roues, m\xE2t, moteur, poste de conduite.",safety:"Avant chaque quart, faire le tour du chariot pour rep\xE9rer les dommages et les fuites (inspection avant utilisation)."},{id:"contrepoids",cat:"Vue d'ensemble",name:"Contrepoids",view:[200,20,4],desc:"Tr\xE8s lourde masse de fonte \xE0 l'arri\xE8re (souvent 2 \xE0 3 tonnes). Elle \xE9quilibre la charge port\xE9e \xE0 l'avant, comme sur une balan\xE7oire \xE0 bascule.",safety:"Ne jamais ajouter de poids ni faire monter quelqu'un \xE0 l'arri\xE8re pour \xAB compenser \xBB une charge trop lourde. Attention : en virage, le contrepoids balaie de c\xF4t\xE9 et peut \xE9craser un pi\xE9ton."},{id:"capot",cat:"Vue d'ensemble",name:"Capot moteur",view:[160,35,3],desc:"Couvre le moteur (ici au propane) situ\xE9 sous le si\xE8ge et derri\xE8re. On l'ouvre pour v\xE9rifier les niveaux (huile moteur, liquide de refroidissement, huile hydraulique).",safety:"Moteur arr\xEAt\xE9 et refroidi avant d'ouvrir. Ne jamais faire le plein ou changer de bonbonne moteur en marche."},{id:"propane",cat:"Vue d'ensemble",name:"Bonbonne de propane",view:[200,28,2.4],desc:"R\xE9servoir de carburant du moteur. Elle est couch\xE9e \xE0 l'arri\xE8re, retenue par une sangle, et branch\xE9e par un raccord rapide.",safety:"Changer la bonbonne dans un endroit a\xE9r\xE9, moteur arr\xEAt\xE9, avec gants et lunettes. Une odeur de gaz = fuite : ne pas d\xE9marrer, signaler."},{id:"roues-av",cat:"Vue d'ensemble",name:"Roues avant (motrices)",view:[70,10,3],desc:"Les roues avant font AVANCER le chariot (roues motrices) et supportent presque tout le poids de la charge. Elles ne tournent pas pour diriger.",safety:"V\xE9rifier l'\xE9tat des pneus : entailles, morceaux manquants, usure. Un pneu endommag\xE9 r\xE9duit la stabilit\xE9."},{id:"roues-ar",cat:"Vue d'ensemble",name:"Roues arri\xE8re (directrices)",view:[125,4,3],anim:"steer",desc:"Les roues arri\xE8re servent \xE0 DIRIGER le chariot. Quand on tourne le volant, ce sont elles qui pivotent (regardez l'animation) : l'arri\xE8re du chariot se d\xE9place de c\xF4t\xE9, l'avant reste presque sur place.",sim:"Diriger : A / D ou \u2190 / \u2192 (manette : stick gauche).",safety:"Le chariot tourne tr\xE8s court et l'arri\xE8re balaie large : v\xE9rifier qu'il n'y a personne sur les c\xF4t\xE9s avant de tourner."},{id:"mat",cat:"M\xE2t et levage",name:"M\xE2t",view:[25,15,5],anim:"lift",desc:"La \xAB tour \xBB verticale \xE0 l'avant, form\xE9e de rails qui coulissent les uns dans les autres (ici 3 sections : m\xE2t triplex). Il guide la mont\xE9e des fourches jusqu'\xE0 4,5 m.",sim:"Lever / descendre : R / F (manette : stick droit \u2195).",safety:"Le m\xE2t cr\xE9e un ANGLE MORT devant le cariste : se pencher pour regarder autour, ou circuler en marche arri\xE8re si la charge cache la vue. Ne jamais passer la t\xEAte, les bras ou les mains dans le m\xE2t."},{id:"verin-levee",cat:"M\xE2t et levage",name:"V\xE9rin de lev\xE9e",view:[20,20,3],anim:"lift",desc:"Le gros cylindre hydraulique au centre du m\xE2t. L'huile sous pression le fait s'allonger pour pousser le m\xE2t et les fourches vers le haut.",safety:"Toute fuite d'huile sur le v\xE9rin doit \xEAtre signal\xE9e. Ne jamais se tenir sous des fourches lev\xE9es."},{id:"chaines",cat:"M\xE2t et levage",name:"Cha\xEEnes de levage",view:[15,15,2.8],anim:"lift",desc:"Elles relient le tablier au m\xE2t et transmettent la lev\xE9e : quand le v\xE9rin monte, les cha\xEEnes tirent le tablier et les fourches vers le haut.",safety:"\xC0 l'inspection : tension \xE9gale des deux c\xF4t\xE9s, maillons ni \xE9tir\xE9s ni tordus, lubrifi\xE9es."},{id:"verins-incl",cat:"M\xE2t et levage",name:"V\xE9rins d'inclinaison",view:[60,18,2.2],anim:"tilt",desc:"Deux v\xE9rins hydrauliques, un de chaque c\xF4t\xE9, fix\xE9s par une chape sur le ch\xE2ssis et par une autre chape sur le m\xE2t. Quand leur tige chrom\xE9e sort ou rentre, ils inclinent le m\xE2t vers l'arri\xE8re (pour retenir la charge contre le dosseret) ou vers l'avant (pour d\xE9poser).",sim:"Incliner arri\xE8re / avant : T / G (manette : stick droit \u2194).",safety:"Transporter la charge inclin\xE9e vers l'ARRI\xC8RE. Incliner vers l'avant seulement au-dessus du lieu de d\xE9pose, jamais avec une charge haute."},{id:"tablier",cat:"M\xE2t et levage",name:"Tablier (porte-fourches)",view:[10,15,2.6],anim:"lift",desc:"La plaque horizontale qui monte et descend le long du m\xE2t et sur laquelle les fourches sont accroch\xE9es. On peut y r\xE9gler l'\xE9cartement des fourches.",safety:"R\xE9gler l'\xE9cartement des fourches selon la palette, goupilles de blocage bien engag\xE9es."},{id:"dosseret",cat:"M\xE2t et levage",name:"Dosseret d'appui de charge",view:[15,20,3],desc:"La grille verticale au-dessus du tablier. Elle emp\xEAche la charge de tomber vers l'arri\xE8re, sur le cariste, quand le m\xE2t est inclin\xE9 ou que la charge est lev\xE9e.",safety:"Ne jamais retirer le dosseret. Une charge plus haute que le dosseret exige des pr\xE9cautions particuli\xE8res."},{id:"fourches",cat:"M\xE2t et levage",name:"Fourches",view:[30,20,2.6],anim:"lift",desc:"Les deux \xAB dents \xBB d'acier qui se glissent dans les ouvertures de la palette pour la soulever. Elles doivent \xEAtre engag\xE9es \xE0 fond, \xE0 plat, bien centr\xE9es.",sim:"Hauteur des fourches affich\xE9e dans le tableau de bord. En d\xE9placement : environ 10 \xE0 15 cm du sol.",safety:"Fourches au sol quand le chariot est stationn\xE9. Ne jamais lever une personne sur les fourches ni marcher dessous."},{id:"protege",cat:"Poste de conduite",name:"Prot\xE8ge-conducteur (toit)",view:[45,35,4.5],desc:"Le toit en grille et ses 4 montants au-dessus du cariste. Il le prot\xE8ge des objets qui pourraient tomber d'en haut (bo\xEEtes, palettes).",safety:"Il ne prot\xE8ge PAS en cas de renversement si le cariste n'est pas attach\xE9 : il peut au contraire l'\xE9craser. D'o\xF9 la ceinture obligatoire."},{id:"marchepied",cat:"Poste de conduite",name:"Marchepied et poign\xE9e",view:[95,12,2.4],desc:"La marche sur le c\xF4t\xE9 gauche et la poign\xE9e sur le montant avant servent \xE0 monter et descendre du chariot.",safety:"R\xE8gle des 3 points d'appui : toujours 2 mains + 1 pied ou 2 pieds + 1 main. Monter et descendre face au chariot, ne jamais sauter."},{id:"siege",cat:"Poste de conduite",name:"Si\xE8ge",view:[145,35,1.8],desc:"Le si\xE8ge du cariste. Il se r\xE8gle (avance / recul) pour atteindre confortablement les p\xE9dales et le volant. Il contient souvent un capteur de pr\xE9sence.",safety:"R\xE9gler le si\xE8ge avant de d\xE9marrer. Rester assis pendant toute la conduite."},{id:"ceinture",cat:"Poste de conduite",name:"Ceinture de s\xE9curit\xE9",view:[115,38,1.5],anim:"belt",desc:"Ceinture ventrale fix\xE9e au si\xE8ge. C'est le \xAB dispositif de retenue \xBB exig\xE9 au Qu\xE9bec (RSST, art. 256.1) : elle garde le cariste dans le poste en cas de renversement.",sim:"Attacher / d\xE9tacher : B (manette : X).",safety:"Toujours attach\xE9e, m\xEAme pour un court trajet. Dans plusieurs accidents mortels de renversement, le cariste ne la portait pas."},{id:"volant",cat:"Poste de conduite",name:"Volant et pommeau",view:[165,40,1.4],anim:"steer",desc:"Le volant dirige les roues ARRI\xC8RE. Il a un pommeau (bouton tournant) pour tourner d'une seule main, l'autre main restant libre pour les leviers.",sim:"A / D ou \u2190 / \u2192 (manette : stick gauche).",safety:"Ne jamais l\xE2cher le volant en roulant. Tourner lentement \xE0 basse vitesse."},{id:"klaxon",cat:"Poste de conduite",name:"Klaxon",view:[175,50,1],anim:"horn",desc:"Le bouton au centre du volant. Il avertit les pi\xE9tons et les autres caristes.",sim:"H (manette : A).",safety:"Klaxonner avant de d\xE9marrer, aux intersections, aux angles morts et en sortant d'une all\xE9e."},{id:"tableau",cat:"Poste de conduite",name:"Tableau de bord",view:[178,38,1.3],desc:"Il regroupe les voyants et indicateurs : niveau de carburant, temp\xE9rature, pression d'huile, compteur d'heures, voyants d'alerte.",safety:"Un voyant d'alerte allum\xE9 = arr\xEAter le chariot en s\xE9curit\xE9 et signaler."},{id:"plaque",cat:"Poste de conduite",name:"Plaque de capacit\xE9",view:[175,50,1],desc:"Plaque fix\xE9e au chariot qui indique la charge MAXIMALE selon la hauteur de lev\xE9e et le centre de charge (ici : 2000 kg jusqu'\xE0 3,0 m, 1200 kg au-del\xE0, centre de charge 600 mm).",sim:"Recopi\xE9e en haut \xE0 gauche de l'\xE9cran pendant la conduite.",safety:"Toujours la consulter. Plus on l\xE8ve haut, moins on peut lever lourd. Plaque illisible = chariot hors service."},{id:"cle",cat:"Poste de conduite",name:"Cl\xE9 de contact",view:[150,40,.9],anim:"key",desc:"D\xE9marre et arr\xEAte le moteur. Tourner la cl\xE9 : contact, puis d\xE9marrage.",sim:"D\xE9marrer / arr\xEAter le moteur : E (manette : Back).",safety:"En quittant le chariot : moteur arr\xEAt\xE9 et cl\xE9 retir\xE9e pour emp\xEAcher l'utilisation par une personne non form\xE9e."},{id:"pedale-acc",cat:"P\xE9dales et commandes",name:"P\xE9dale d'acc\xE9l\xE9rateur",view:[172,52,1.05],anim:"pedal-acc",desc:"La p\xE9dale de DROITE, actionn\xE9e avec le pied droit. Plus on l'enfonce, plus le chariot va vite (dans le sens choisi avec l'inverseur de marche). Sur ce chariot, elle acc\xE9l\xE8re aussi le moteur pour lever plus vite.",sim:"W / \u2191 = avancer, S / \u2193 = reculer : le simulateur combine l'inverseur et l'acc\xE9l\xE9rateur (manette : g\xE2chettes droite / gauche).",safety:"Acc\xE9l\xE9rer progressivement, jamais brusquement, surtout avec une charge."},{id:"pedale-frein",cat:"P\xE9dales et commandes",name:"P\xE9dale de frein",view:[172,52,1.05],anim:"pedal-brake",desc:"La p\xE9dale du CENTRE. Elle freine le chariot. On la man\u0153uvre avec le pied droit (on passe de l'acc\xE9l\xE9rateur au frein).",sim:"Espace (manette : B). Appuyer sur la direction oppos\xE9e freine aussi.",safety:"Freiner progressivement : un freinage brusque avec une charge haute peut la faire tomber ou faire basculer le chariot."},{id:"pedale-approche",cat:"P\xE9dales et commandes",name:"P\xE9dale d'approche lente",view:[172,52,1.05],anim:"pedal-inch",desc:"La p\xE9dale de GAUCHE (sur les chariots \xE0 transmission automatique). Elle d\xE9braye partiellement : le chariot avance tr\xE8s lentement pendant que le moteur reste haut en r\xE9gime pour lever vite. Utile pour s'approcher pr\xE9cis\xE9ment d'un palettier.",sim:"Le simulateur n'a pas d'approche lente : avancez par petites touches et utilisez Maj pour des mouvements hydrauliques pr\xE9cis.",safety:"Enfonc\xE9e \xE0 fond, elle agit aussi comme frein. Bien distinguer les p\xE9dales avant de rouler."},{id:"inverseur",cat:"P\xE9dales et commandes",name:"Inverseur de marche",view:[160,30,1],anim:"dir",desc:"Petit levier sur la colonne de direction : vers l'avant = marche AVANT, au centre = neutre (N), vers l'arri\xE8re = marche ARRI\xC8RE. On choisit le sens, puis on appuie sur l'acc\xE9l\xE9rateur.",sim:"Combin\xE9 avec l'acc\xE9l\xE9rateur dans le simulateur : W avance, S recule. Le sens (AV / N / AR) s'affiche dans le tableau de bord.",safety:"Changer de sens seulement \xE0 l'arr\xEAt complet. Au neutre avant de d\xE9marrer le moteur."},{id:"frein-park",cat:"P\xE9dales et commandes",name:"Frein de stationnement",view:[100,30,1.4],anim:"park",desc:"Levier \xE0 main qui bloque le chariot \xE0 l'arr\xEAt (comme le frein \xE0 main d'une voiture).",sim:"Serrer / desserrer : P (manette : RB).",safety:"Toujours serr\xE9 avant de quitter le si\xE8ge, m\xEAme pour un instant."},{id:"levier-levee",cat:"P\xE9dales et commandes",name:"Levier de lev\xE9e",view:[200,35,1.2],anim:"lever-lift",desc:"Premier levier hydraulique (\xE0 droite du cariste). Tir\xE9 vers soi = les fourches MONTENT ; pouss\xE9 = elles DESCENDENT. Plus on le bouge, plus \xE7a va vite.",sim:"R = lever, F = descendre ; Maj pour aller plus doucement (manette : stick droit \u2195).",safety:"Lever et descendre seulement chariot IMMOBILIS\xC9. Gestes doux pour ne pas secouer la charge."},{id:"levier-incl",cat:"P\xE9dales et commandes",name:"Levier d'inclinaison",view:[200,35,1.2],anim:"lever-tilt",desc:"Deuxi\xE8me levier hydraulique. Tir\xE9 = m\xE2t inclin\xE9 vers l'ARRI\xC8RE ; pouss\xE9 = vers l'AVANT.",sim:"T = vers l'arri\xE8re, G = vers l'avant (manette : stick droit \u2194).",safety:"Ne pas incliner vers l'avant une charge lev\xE9e haut : risque de basculement."},{id:"levier-aux",cat:"P\xE9dales et commandes",name:"Levier auxiliaire",view:[200,35,1.2],anim:"lever-aux",desc:"Troisi\xE8me levier, pour un \xE9quipement optionnel : d\xE9placement lat\xE9ral des fourches (\xAB side shift \xBB), pince, etc. Absent ou inutilis\xE9 selon les chariots.",sim:"Non utilis\xE9 dans le simulateur.",safety:"Formation sp\xE9cifique requise pour chaque accessoire, et la capacit\xE9 diminue avec un accessoire install\xE9."},{id:"gyrophare",cat:"Signalisation et s\xE9curit\xE9",name:"Gyrophare",view:[200,32,2.4],anim:"beacon",desc:"Lumi\xE8re orange clignotante sur le toit : elle signale aux pi\xE9tons que le chariot est en marche.",safety:"C'est une aide : elle ne remplace ni le klaxon ni la vigilance du cariste."},{id:"feux",cat:"Signalisation et s\xE9curit\xE9",name:"Phares et feux arri\xE8re",view:[25,22,4.2],desc:"Phares \xE0 l'avant (sur le toit) pour \xE9clairer, feux rouges \xE0 l'arri\xE8re pour \xEAtre vu.",safety:"V\xE9rifier leur fonctionnement \xE0 l'inspection."},{id:"alarme",cat:"Signalisation et s\xE9curit\xE9",name:"Alarme de recul",view:[180,18,1.8],anim:"alarm",desc:"Le \xAB bip-bip \xBB qui se d\xE9clenche en marche arri\xE8re pour avertir les personnes derri\xE8re le chariot.",safety:"Toujours regarder dans le sens du d\xE9placement en reculant : l'alarme n'emp\xEAche pas les accidents."},{id:"point-bleu",cat:"Signalisation et s\xE9curit\xE9",name:"Point bleu (\xAB blue spot \xBB)",view:[95,38,9],anim:"spot",desc:"Une lumi\xE8re projette un point bleu au sol \xE0 quelques m\xE8tres derri\xE8re (et parfois devant) le chariot. Les pi\xE9tons le voient arriver avant m\xEAme de le voir ou de l'entendre.",safety:"Pi\xE9tons : un point bleu au sol = un chariot approche. Cariste : ne pas s'y fier pour remplacer le regard."}];var ot=i=>document.querySelector(i),oi=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),$l=Math.PI/180,ug={x:-4,z:-11,h:.5};function dg(i){let e=i.material;i.userData.fadeOrig={opacity:e.opacity,transparent:e.transparent,depthWrite:e.depthWrite},e.transparent=!0,e.opacity=Math.min(e.opacity,.14),e.depthWrite=!1,e.needsUpdate=!0}function jh(i){let e=i.userData.fadeOrig;e&&(Object.assign(i.material,e),i.material.needsUpdate=!0,delete i.userData.fadeOrig)}var Sa=class{constructor(e){this.app=e,this.idx=0,this.t=0,this.cam={target:new A,yaw:0,pitch:.4,dist:5};let t=new Pt(1,1,1);this.box=new re(t,new zt({color:16765952,transparent:!0,opacity:.16,depthTest:!1,depthWrite:!1})),this.edges=new Si(new Ei(t),new ri({color:16765952,depthTest:!1,transparent:!0})),this.box.renderOrder=this.edges.renderOrder=999,this.box.visible=this.edges.visible=!1,e.scene.add(this.box,this.edges),this.buildList(),this.ray=new sa}buildList(){let e="";for(let t of Ma)e+=`<div class="xp-cat">${oi(t)}</div>`,Rt.forEach((n,s)=>{n.cat===t&&(e+=`<button class="xp-item" data-part="${s}">${oi(n.name)}</button>`)});ot("#xp-list").innerHTML=e,ot("#xp-list").addEventListener("click",t=>{let n=t.target.closest("[data-part]");n&&this.select(+n.dataset.part)})}start(e,t=!1){let n=this.app,s=n.fl;this.quiz=null,document.body.classList.toggle("xp-quiz",t),n.mode="explore",n.world.clearExercise(),s.reset(ug),s.controlsOverride=!0,n.showScreen(null),n.input.enabled=!1,ot("#hud").classList.add("hidden"),ot("#explore").classList.remove("hidden"),this.box.visible=this.edges.visible=!0,this.isolateMaterials(!0);let r=Math.max(0,Rt.findIndex(a=>a.id===e));this.snap=!0,this.select(r)}exit(){let e=this.app;document.body.classList.remove("xp-quiz"),this.quiz=null,ot("#xp-label").style.display="",ot("#explore").classList.add("hidden"),this.box.visible=this.edges.visible=!1,this.isolateMaterials(!1),e.camera.clearViewOffset(),e.camera.updateProjectionMatrix(),e.fl.controlsOverride=!1,e.mode="menu",e.resetIdle(),e.showScreen("#menu"),e.selectTab("discover")}isolateMaterials(e){this.app.fl.root.traverse(t=>{t.isMesh&&(e&&!t.userData.origMat?(t.userData.origMat=t.material,t.material=t.material.clone()):!e&&t.userData.origMat&&(t.material.dispose(),t.material=t.userData.origMat,delete t.userData.origMat))}),this.faded=new Set}updateOcclusion(){let e=this.app.fl,t=this.app.camera,n=Rt[this.idx].id,s=[],r=this.lastBox;if(!r)return;let a=r.getSize(new A);if(a.x*a.y*a.z>.9){for(let l of this.faded)jh(l);this.faded=new Set;return}let o=r.getCenter(new A);s.push(o);for(let l of[-.35,.35])for(let h of[-.35,.35])for(let u of[-.35,.35])s.push(new A(o.x+(r.max.x-r.min.x)*l,o.y+(r.max.y-r.min.y)*h,o.z+(r.max.z-r.min.z)*u));let c=new Set;for(let l of s){let h=l.clone().sub(t.position),u=h.length();this.ray.set(t.position,h.normalize()),this.ray.far=u-.02;for(let d of this.ray.intersectObject(e.root,!0)){let p=d.object;!p.isMesh||!p.visible||p.userData.part===n||c.add(p)}}this.ray.far=1/0;for(let l of this.faded)c.has(l)||jh(l);for(let l of c)this.faded.has(l)||dg(l);this.faded=c}restPose(){let e=this.app.fl;e.forkY=0,e.tilt=0,e.steer=0,e.engineOn=!1,e.horn=!1,e.belt=!1,e.showSpots=!1,e.lifting=0;for(let t of Object.values(e.pedals))t.rotation.x=0;for(let t of e.levers)t.rotation.x=-.3;e.dirLever.rotation.y=0,e.parkLever.rotation.x=-.5,e.key.rotation.z=0}select(e){let t=Rt.length;this.idx=(e+t)%t;let n=Rt[this.idx];this.restPose(),this.t=0,this.animOn=!!n.anim;let s=this.app.fl;this.app.orbit.yaw=s.h+n.view[0]*$l,this.app.orbit.pitch=n.view[1]*$l,this.app.orbit.dist=n.view[2],ot("#xp-cat").textContent=n.cat,ot("#xp-name").textContent=n.name,ot("#xp-desc").textContent=n.desc,ot("#xp-sim").innerHTML=n.sim?`<b>\u{1F3AE} Dans le simulateur :</b> ${oi(n.sim)}`:"",ot("#xp-sim").classList.toggle("hidden",!n.sim),ot("#xp-safety").innerHTML=`<b>\u26A0 S\xE9curit\xE9 :</b> ${oi(n.safety)}`,ot("#xp-count").textContent=`${this.idx+1} / ${t}`;let r=ot("#xp-anim");r.classList.toggle("hidden",!n.anim),r.textContent="\u23F8 Arr\xEAter l'animation",ot("#xp-label").textContent=n.name,document.querySelectorAll(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx));let a=document.querySelector(".xp-item.active");a&&a.scrollIntoView({block:"nearest"})}startQuiz(e=10){let t=Rt.map((n,s)=>s).sort(()=>Math.random()-.5).slice(0,e);this.start(Rt[t[0]].id,!0),this.quiz={pool:t,k:0,good:0,errors:[],t0:performance.now()},this.showQuestion()}showQuestion(){let e=this.quiz,t=e.pool[e.k];this.snap=!0,this.select(t),ot("#xp-label").textContent="?";let n=Rt[t],s=Rt.filter(o=>o!==n&&o.cat===n.cat).sort(()=>Math.random()-.5),r=Rt.filter(o=>o!==n&&o.cat!==n.cat).sort(()=>Math.random()-.5),a=[n,...[...s,...r].slice(0,3)].sort(()=>Math.random()-.5);e.answered=!1,ot("#xq-body").innerHTML=`<div class="xq-head">Activit\xE9 not\xE9e \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <h2>Quelle est la pi\xE8ce encadr\xE9e ?</h2>
      <p class="note">Tournez autour du chariot (glisser) et zoomez (molette) pour bien l'observer.</p>
      <div class="xq-opts">${a.map(o=>`<button data-xq="${Rt.indexOf(o)}">${oi(o.name)}</button>`).join("")}</div>
      <div id="xq-fb"></div>`,ot("#xq-body").querySelectorAll("[data-xq]").forEach(o=>o.addEventListener("click",()=>this.answer(+o.dataset.xq,o)))}answer(e,t){let n=this.quiz;if(!n||n.answered)return;n.answered=!0;let s=n.pool[n.k],r=Rt[s],a=e===s;a?n.good++:n.errors.push({label:`\xAB ${Rt[e].name} \xBB au lieu de \xAB ${r.name} \xBB`,pts:Math.round(100/n.pool.length),t:0,detail:""}),ot("#xq-body").querySelectorAll("[data-xq]").forEach(c=>{+c.dataset.xq===s&&c.classList.add("right"),c.disabled=!0}),a||t.classList.add("wrong"),ot("#xp-label").textContent=r.name;let o=n.k+1>=n.pool.length;ot("#xq-fb").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse !</b>':`<b class="bad">C'\xE9tait : ${oi(r.name)}.</b>`} ${oi(r.desc)}</div>
      <div class="xp-nav"><button class="primary" id="xq-next">${o?"Voir mon r\xE9sultat":"Question suivante \u25B6"}</button></div>`,ot("#xq-next").addEventListener("click",()=>{n.k++,n.k>=n.pool.length?this.finishQuiz():this.showQuestion()}),ot("#xq-next").focus()}finishQuiz(){let e=this.quiz,t=this.app,n=Math.round(e.good/e.pool.length*100),s=n>=t.settings.pass;t.saveResult({type:"identification",activityId:"identification",name:t.settings.name||"(sans nom)",activity:"Identification des pi\xE8ces",date:new Date().toISOString(),duration:Math.round((performance.now()-e.t0)/1e3),score:n,passed:s,steps:`${e.good}/${e.pool.length}`,infractions:e.errors}),this.box.visible=this.edges.visible=!1,ot("#xq-body").innerHTML=`<div class="xq-head">Activit\xE9 not\xE9e \xB7 Identification des pi\xE8ces</div>
      <h2>R\xE9sultat</h2>
      <div class="rep-score">${n}<small style="font-size:18px">/100</small></div>
      <div class="verdict ${s?"pass":"fail"}">${s?"R\xC9USSI":"\xC0 REPRENDRE"}</div>
      <p>${e.good} bonne(s) r\xE9ponse(s) sur ${e.pool.length}.</p>
      ${e.errors.length?`<p class="note">Erreurs : ${e.errors.map(r=>oi(r.label)).join(" \xB7 ")}</p>`:""}
      ${t.saveReminderHtml()}
      <div class="xp-nav"><button id="xq-again">\u21BB Recommencer</button><button class="primary" data-act="xp-back">Retour au menu</button></div>`,ot("#xq-again").addEventListener("click",()=>this.startQuiz()),this.quiz=null}toggleAnim(){this.animOn=!this.animOn,this.animOn||this.restPose(),this.t=0,ot("#xp-anim").textContent=this.animOn?"\u23F8 Arr\xEAter l'animation":"\u25B6 Voir en action"}animate(e){let t=this.app.fl,n=Rt[this.idx];if(!this.animOn||!n.anim)return;let s=this.t+=e,r=.5-.5*Math.cos(s*2);switch(n.anim){case"lift":t.forkY=1.25*(1-Math.cos(s*.8));break;case"tilt":t.tilt=Math.sin(s*1.1)>0?Math.sin(s*1.1)*Se.tiltMax:Math.sin(s*1.1)*-Se.tiltMin;break;case"steer":t.steer=Math.sin(s*1)*Se.maxSteer;break;case"horn":t.horn=s%1.8<.5;break;case"belt":t.belt=s%3<1.5;break;case"key":t.key.rotation.z=s%3<1.5?-1.2:0,t.engineOn=s%3<1.5;break;case"pedal-acc":t.pedals["pedale-acc"].rotation.x=.3*r;break;case"pedal-brake":t.pedals["pedale-frein"].rotation.x=.3*r;break;case"pedal-inch":t.pedals["pedale-approche"].rotation.x=.3*r;break;case"dir":t.dirLever.rotation.y=[-.35,0,.35,0][Math.floor(s/1.2)%4];break;case"park":t.parkLever.rotation.x=s%3<1.5?-.5:.3;break;case"lever-lift":t.levers[0].rotation.x=-.3-.35*Math.sin(s*.8),t.forkY=1*(1-Math.cos(s*.8));break;case"lever-tilt":t.levers[1].rotation.x=-.3-.35*Math.cos(s*1.1),t.tilt=Math.sin(s*1.1)*6*$l;break;case"lever-aux":t.levers[2].rotation.x=-.3-.3*Math.sin(s*1.5);break;case"beacon":t.engineOn=!0;break;case"spot":t.showSpots=!0;break;case"alarm":Math.floor(s/.45)!==this.beepN&&(this.beepN=Math.floor(s/.45),this.beepN%2===0&&this.app.sfx.tone(1100,.25,"sine",.08));break}}update(e){let t=this.app.fl;t.time+=e,this.animate(e),t.syncMesh(),t.driver.visible=!1;let n=t.partObjs[Rt[this.idx].id]||[],s=new Fn;t.root.updateMatrixWorld(!0);for(let h of n)s.expandByObject(h);if(s.isEmpty())return;this.lastBox=s.clone();let r=s.getSize(new A).addScalar(.06),a=s.getCenter(new A);this.box.position.copy(a),this.box.scale.copy(r),this.edges.position.copy(a),this.edges.scale.copy(r);let o=.12+.08*Math.sin(performance.now()/250);if(this.box.material.opacity=o,this.snap?(this.cam.target.copy(a),this.snap=!1,this.cam.yaw=this.app.orbit.yaw,this.cam.pitch=this.app.orbit.pitch,this.cam.dist=this.app.orbit.dist):this.cam.target.lerp(a,Math.min(1,e*4)),!this.box.visible){ot("#xp-label").style.display="none";return}let c=new A(a.x,s.max.y+.05,a.z).project(this.app.camera),l=ot("#xp-label");l.style.left=`${(c.x*.5+.5)*window.innerWidth}px`,l.style.top=`${(-c.y*.5+.5)*window.innerHeight}px`,l.style.display=c.z<1?"block":"none"}updateCamera(e){let t=this.app.orbit,n=this.cam,s=this.app.camera,r=Math.min(1,e*4),a=t.yaw-n.yaw;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;n.yaw+=a*r,n.pitch=Fs(n.pitch,t.pitch,r),n.dist=Fs(n.dist,t.dist,r);let o=n.target;s.position.set(o.x+Math.sin(n.yaw)*Math.cos(n.pitch)*n.dist,Math.max(.15,o.y+Math.sin(n.pitch)*n.dist),o.z+Math.cos(n.yaw)*Math.cos(n.pitch)*n.dist),s.lookAt(o),s.fov=50;let c=window.innerWidth,l=window.innerHeight,h=document.querySelector("#xp-side").getBoundingClientRect(),u=document.querySelector("#xp-card").getBoundingClientRect();if(c>800&&u.left>h.right){let d=(h.right+u.left)/2;s.setViewOffset(c,l,c/2-d,0,c,l)}else s.clearViewOffset();s.updateProjectionMatrix(),s.updateMatrixWorld(),this.updateOcclusion()}pick(e,t){if(document.body.classList.contains("xp-quiz"))return;let n=new Fe(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);this.ray.setFromCamera(n,this.app.camera);let s=this.ray.intersectObject(this.app.fl.root,!0);for(let r of s){let a=r.object;if(!a.visible||this.faded&&this.faded.has(a))continue;let o=a.userData.part;if(o){let c=Rt.findIndex(l=>l.id===o);if(c>=0){this.select(c);return}}}}};function Yl(i){i.pitch=ht(i.pitch,-.2,1.5),i.dist=ht(i.dist,.8,12)}var bn="1.8.0";var Qh="simulateur-chariot-dossier",eu="chariot-cfp-v1",li={get(i,e){try{let t=localStorage.getItem("chariot."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{return localStorage.setItem("chariot."+i,JSON.stringify(e)),!0}catch{return!1}}};function tu(i){let e=2166136261,t=16777619;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);e=Math.imul(e^s,16777619)>>>0,t=Math.imul(t^s+n,2246822519)>>>0}return e.toString(16).padStart(8,"0")+t.toString(16).padStart(8,"0")}var nu=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),Kt=i=>String(i||"").trim().replace(/\s+/g," "),iu=(i,e)=>Kt(i).toLowerCase()===Kt(e).toLowerCase(),Ea=class i{constructor(){this.list=li.get("history",[]);let e=!1;for(let t of this.list)t.id||(t.id=nu(),e=!0);e&&li.set("history",this.list),this.exported=new Set(li.get("exported",[])),this.cls=li.get("classe",[])}save(){return li.set("history",this.list.slice(0,2e3))?(li.set("exported",[...this.exported]),!0):!1}add(e){return e.id=e.id||nu(),e.version=e.version||bn,this.list.unshift(e),this.save(),e}forStudent(e){return this.list.filter(t=>iu(t.name,e))}unexported(e){return this.forStudent(e).filter(t=>!this.exported.has(t.id))}summary(e,t){return t.map(n=>{let s=e.filter(o=>o.activityId===n.id||o.activity===n.title),r=s.filter(o=>typeof o.score=="number"),a=s.slice().sort((o,c)=>o.date<c.date?1:-1)[0];return{...n,tries:s.length,best:r.length?Math.max(...r.map(o=>o.score)):null,last:a?a.score:null,lastDate:a?a.date:null,passed:s.some(o=>o.passed)}})}buildFile(e){let t=this.forStudent(e).slice().sort((s,r)=>s.date<r.date?-1:1),n={student:Kt(e),attempts:t};return{format:Qh,formatVersion:1,appVersion:bn,exportedAt:new Date().toISOString(),...n,checksum:tu(JSON.stringify(n)+eu)}}markExported(e){for(let t of this.forStudent(e))this.exported.add(t.id);this.save()}static verify(e){if(!e||e.format!==Qh||!Array.isArray(e.attempts))return"invalid";let t={student:e.student,attempts:e.attempts};return tu(JSON.stringify(t)+eu)===e.checksum?"ok":"modified"}importStudent(e){let t=i.verify(e);if(t==="invalid")throw new Error("Ce fichier n'est pas un dossier de suivi du simulateur.");let n=new Set(this.list.map(r=>r.id)),s=0;for(let r of e.attempts){if(!r.id||n.has(r.id)){r.id&&this.exported.add(r.id);continue}this.list.push({...r,name:e.student}),this.exported.add(r.id),n.add(r.id),s++}return this.list.sort((r,a)=>r.date<a.date?1:-1),this.save(),{added:s,total:e.attempts.length,status:t,student:e.student}}importClass(e){let t=i.verify(e);if(t==="invalid")throw new Error("fichier non reconnu");let n=this.cls.findIndex(r=>iu(r.student,e.student)),s={student:Kt(e.student),exportedAt:e.exportedAt,appVersion:e.appVersion,status:t,attempts:e.attempts};if(n>=0){let r=new Set(this.cls[n].attempts.map(a=>a.id));s.attempts=[...this.cls[n].attempts,...e.attempts.filter(a=>!r.has(a.id))],this.cls[n].status==="modified"&&(s.status="modified"),this.cls[n]=s}else this.cls.push(s);return this.cls.sort((r,a)=>r.student.localeCompare(a.student,"fr")),li.set("classe",this.cls),s}clearClass(){this.cls=[],li.set("classe",[])}clearLocal(){this.list=[],this.exported=new Set,this.save()}};function qs(i,e,t){let n=new Blob([e],{type:t}),s=document.createElement("a");s.href=URL.createObjectURL(n),s.download=i,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)}function Xs(i){return Promise.all([...i].map(e=>e.text().then(t=>{try{return{name:e.name,data:JSON.parse(t)}}catch{return{name:e.name,error:"JSON illisible"}}})))}function su(i){return Kt(i).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase()||"eleve"}function $s(i){return i.map(e=>`"${String(e!=null?e:"").replace(/"/g,'""')}"`).join(";")}var St=i=>document.querySelector(i),wa=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ta=class{constructor(e){this.app=e,this.p=e.input.pupitre,this.assigning=null,this.calib=null,this.build()}build(){let e=St("#pup-panel"),t=[...Gn.map(n=>`<tr data-k="axis" data-id="${n.id}"><td>${wa(n.label)}</td><td class="pup-src"></td><td><div class="pup-bar ${n.centered?"c":""}"><i></i></div></td>
        <td class="pup-val"></td><td><button class="mini" data-pup="assign">Assigner</button> <button class="mini" data-pup="inv" title="Inverser le sens">\u21C4</button></td></tr>`),...Ws.map(n=>`<tr data-k="btn" data-id="${n.id}"><td>${wa(n.label)}</td><td class="pup-src"></td><td><span class="pup-led"></span></td><td class="pup-val"></td>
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
      <table class="hist-table pup-table"><tr><th>Fonction</th><th>Entr\xE9e</th><th>Valeur en direct</th><th></th><th></th></tr>${t}</table>`,St("#pup-enabled").checked=this.p.cfg.enabled,St("#pup-match").value=this.p.cfg.match||"",St("#pup-enabled").addEventListener("change",n=>{this.p.cfg.enabled=n.target.checked,this.p.save()}),St("#pup-match").addEventListener("input",n=>{this.p.cfg.match=n.target.value.trim(),this.p.save()}),St("#pup-calib").addEventListener("click",()=>this.toggleCalib()),St("#pup-file").addEventListener("change",async n=>{let[s]=await Xs(n.target.files);if(n.target.value="",!s||s.error||!s.data.axes||!s.data.buttons){alert("Fichier de configuration invalide.");return}this.p.cfg=Object.assign(xa(),s.data),this.p.save(),St("#pup-enabled").checked=this.p.cfg.enabled,St("#pup-match").value=this.p.cfg.match||"",alert("Configuration du pupitre import\xE9e.")}),e.addEventListener("click",n=>{let s=n.target.closest("[data-pup]");if(!s)return;let r=s.closest("tr");switch(s.dataset.pup){case"assign":this.startAssign(r.dataset.k,r.dataset.id);break;case"inv":{let a=this.p.cfg.axes[r.dataset.id];a.inv=!a.inv,this.p.save();break}case"preset":confirm("R\xE9tablir le pr\xE9r\xE9glage du micrologiciel fourni ? Les assignations et la calibration actuelles seront remplac\xE9es.")&&(this.p.reset(),St("#pup-enabled").checked=!0,St("#pup-match").value="");break;case"export":qs("configuration-pupitre-chariot.json",JSON.stringify(this.p.cfg,null,2),"application/json");break;case"import":St("#pup-file").click();break}})}gp(){let e=navigator.getGamepads?navigator.getGamepads():[];return this.p.find()||[...e].find(t=>t&&t.connected&&t.mapping!=="standard")||null}startAssign(e,t){let n=this.gp();if(!n){alert("Aucun pupitre d\xE9tect\xE9. Branchez-le, puis appuyez sur un de ses boutons.");return}this.calib=null,this.assigning={kind:e,id:t,axes:[...n.axes],buttons:n.buttons.map(r=>r.pressed),t:performance.now()};let s=(e==="axis"?Gn:Ws).find(r=>r.id===t).label;St("#pup-help").innerHTML=`<b class="warn">Assignation : \xAB ${wa(s)} \xBB</b> \u2014 ${e==="axis"?"bougez cette commande \xE0 fond":"appuyez sur ce bouton / basculez cet interrupteur"} (10 s)\u2026`}toggleCalib(){let e=this.gp();if(this.calib){for(let[t,n]of Object.entries(this.calib)){let s=this.p.cfg.axes[t];if(n.max-n.min<.2)continue;s.min=n.min,s.max=n.max,s.center=n.rest,Gn.find(a=>a.id===t).centered||(s.inv=Math.abs(n.rest-n.max)<Math.abs(n.rest-n.min))}this.p.save(),this.calib=null,St("#pup-calib").textContent="\u{1F3AF} Calibrer les axes",St("#pup-help").innerHTML='<b class="good">Calibration enregistr\xE9e.</b> V\xE9rifiez dans le tableau : p\xE9dales rel\xE2ch\xE9es = 0 %, enfonc\xE9es = 100 % ; volant et leviers au centre = 0.'}else{if(!e){alert("Aucun pupitre d\xE9tect\xE9. Branchez-le, puis appuyez sur un de ses boutons.");return}this.assigning=null,this.calib={};for(let t of Gn){let n=this.p.cfg.axes[t.id];if(n.i==null||e.axes[n.i]==null)continue;let s=e.axes[n.i];this.calib[t.id]={min:s,max:s,rest:s}}St("#pup-calib").textContent="\u2714 Terminer la calibration",St("#pup-help").innerHTML='<b class="warn">Calibration en cours.</b> Les commandes \xE9taient au repos au moment du clic (p\xE9dales rel\xE2ch\xE9es, leviers au centre, volant droit). Maintenant, <b>bougez chaque p\xE9dale, chaque levier et le volant \xE0 fond dans tous les sens</b>, puis cliquez sur \xAB Terminer la calibration \xBB.'}}update(){let e=this.gp(),t=St("#pup-status");if(t.innerHTML=e?`\u2714 Pupitre d\xE9tect\xE9 : <b>${wa(e.id)}</b> (${e.axes.length} axes, ${e.buttons.length} boutons)`:"\u2716 Aucun pupitre d\xE9tect\xE9. Branchez-le en USB puis appuyez sur un de ses boutons (exigence du navigateur).",t.className="pup-status "+(e?"good":"bad"),!e)return;let n=this.assigning;if(n)if(performance.now()-n.t>1e4)this.assigning=null,St("#pup-help").textContent="Assignation annul\xE9e (aucun mouvement d\xE9tect\xE9).";else if(n.kind==="axis"){let r=e.axes.findIndex((a,o)=>Math.abs(a-n.axes[o])>.5);r>=0&&(this.p.cfg.axes[n.id].i=r,this.p.save(),this.assigning=null,St("#pup-help").innerHTML=`<b class="good">Axe ${r} assign\xE9.</b> Pensez \xE0 calibrer.`)}else{let r=e.buttons.findIndex((a,o)=>a.pressed!==n.buttons[o]);r>=0&&(this.p.cfg.buttons[n.id]=r,this.p.save(),this.assigning=null,St("#pup-help").innerHTML=`<b class="good">Bouton ${r} assign\xE9.</b>`)}if(this.calib)for(let[r,a]of Object.entries(this.calib)){let o=e.axes[this.p.cfg.axes[r].i];a.min=Math.min(a.min,o),a.max=Math.max(a.max,o)}let s=this.p.read(e);for(let r of document.querySelectorAll(".pup-table tr[data-id]")){let a=r.dataset.id;if(r.dataset.k==="axis"){let o=this.p.cfg.axes[a];r.querySelector(".pup-src").textContent=o.i==null?"\u2014":`Axe ${o.i}${o.inv?" (invers\xE9)":""}`;let c=s[a],l=Gn.find(u=>u.id===a),h=r.querySelector(".pup-bar i");l.centered?(h.style.left=`${50+Math.min(0,c)*50}%`,h.style.width=`${Math.abs(c)*50}%`):(h.style.left="0",h.style.width=`${c*100}%`),r.querySelector(".pup-val").textContent=l.centered?c.toFixed(2):`${Math.round(c*100)} %`}else{let o=this.p.cfg.buttons[a];r.querySelector(".pup-src").textContent=o==null?"\u2014":`Bouton ${o}`,r.querySelector(".pup-led").classList.toggle("on",s[a]),r.querySelector(".pup-val").textContent=s[a]?"ACTIF":""}r.classList.toggle("assigning",!!(this.assigning&&this.assigning.id===a))}}};var Ci=[{id:"fuites",cat:"Tour visuel",label:"Sol sous le chariot et raccords hydrauliques",ok:"Aucune trace d'huile, de liquide de frein ou de liquide de refroidissement sous le chariot.",bad:"Une flaque d'huile s'est form\xE9e sous le m\xE2t ; un boyau hydraulique suinte."},{id:"fourches",cat:"Tour visuel",label:"Fourches et goupilles de blocage",ok:"Fourches droites, sans fissure ni usure excessive au talon ; goupilles de blocage en place.",bad:"Fissure visible au talon de la fourche gauche."},{id:"chaines",cat:"Tour visuel",label:"M\xE2t, tablier et cha\xEEnes de levage",ok:"Cha\xEEnes lubrifi\xE9es, tension \xE9gale des deux c\xF4t\xE9s, maillons non \xE9tir\xE9s ni tordus.",bad:"Une cha\xEEne est nettement plus l\xE2che que l'autre et un maillon est tordu."},{id:"pneus",cat:"Tour visuel",label:"Roues et pneus",ok:"Pneus en bon \xE9tat, \xE9crous de roue en place, aucun corps \xE9tranger.",bad:"Entaille profonde et morceau de caoutchouc manquant sur le pneu arri\xE8re droit."},{id:"protege",cat:"Tour visuel",label:"Prot\xE8ge-conducteur, dosseret et si\xE8ge",ok:"Toit protecteur et dosseret d'appui de charge intacts ; si\xE8ge bien fix\xE9.",bad:"Un montant du prot\xE8ge-conducteur est fissur\xE9 \xE0 la soudure."},{id:"propane",cat:"Tour visuel",label:"Bonbonne de propane et raccord",ok:"Bonbonne bien retenue par sa sangle, raccord serr\xE9, aucune odeur de gaz.",bad:"Odeur de propane pr\xE8s du raccord ; la sangle de retenue est d\xE9croch\xE9e."},{id:"plaque",cat:"Tour visuel",label:"Plaque de capacit\xE9 (plaque de charge)",ok:"Plaque pr\xE9sente et lisible : capacit\xE9, centre de charge et hauteur de lev\xE9e.",bad:"La plaque de capacit\xE9 est arrach\xE9e : capacit\xE9 inconnue."},{id:"ceinture",cat:"Essais au poste de conduite",label:"Ceinture de s\xE9curit\xE9 (dispositif de retenue)",ok:"La ceinture se boucle et se d\xE9verrouille correctement ; sangle non effiloch\xE9e.",bad:"La boucle de la ceinture ne se verrouille plus."},{id:"klaxon",cat:"Essais au poste de conduite",label:"Klaxon",ok:"Le klaxon fonctionne et s'entend clairement.",bad:"Le klaxon ne fonctionne pas."},{id:"freins",cat:"Essais au poste de conduite",label:"Frein de service et frein de stationnement",ok:"P\xE9dale ferme ; le frein de stationnement retient le chariot.",bad:"La p\xE9dale de frein s'enfonce presque jusqu'au plancher."},{id:"direction",cat:"Essais au poste de conduite",label:"Direction",ok:"Direction souple, sans jeu excessif.",bad:"Jeu excessif dans le volant : le chariot r\xE9agit avec retard."},{id:"hydraulique",cat:"Essais au poste de conduite",label:"Commandes hydrauliques (lev\xE9e, inclinaison)",ok:"Lev\xE9e, descente et inclinaison fonctionnent sans \xE0-coups ; leviers reviennent au neutre.",bad:"Le m\xE2t descend tout seul lentement lorsque le levier est au neutre."},{id:"feux",cat:"Essais au poste de conduite",label:"Feux, gyrophare et alarme de recul",ok:"Phares, gyrophare, point bleu et alarme de recul fonctionnent.",bad:"L'alarme de recul ne fonctionne pas."}],ru=[{q:"Au Qu\xE9bec, quel article du RSST exige qu'un cariste ait re\xE7u une formation avant de conduire un chariot \xE9l\xE9vateur ?",a:["Article 256.3","Article 12","Article 313","Aucun, la formation est facultative"],c:0,e:"L'article 256.3 du RSST exige une formation th\xE9orique et pratique (pratique supervis\xE9e, d'abord hors des op\xE9rations courantes, puis dans la zone habituelle de travail)."},{q:"Quel est le principal dispositif qui prot\xE8ge le cariste en cas de renversement lat\xE9ral ?",a:["Le klaxon","La ceinture de s\xE9curit\xE9 (dispositif de retenue)","Le gyrophare","Le dosseret d'appui de charge"],c:1,e:"Le RSST (art. 256.1) exige un dispositif de retenue sur les chariots en porte-\xE0-faux \xE0 cariste assis. Dans de nombreux renversements mortels, le cariste ne portait pas sa ceinture."},{q:"Le chariot commence \xE0 se renverser sur le c\xF4t\xE9. Que devez-vous faire ?",a:["Sauter du c\xF4t\xE9 oppos\xE9 au renversement","Rester dans le poste, ceinture attach\xE9e, tenir fermement le volant et se pencher du c\xF4t\xE9 oppos\xE9 \xE0 la chute","Freiner puis sauter vers l'arri\xE8re","Lever la charge pour r\xE9\xE9quilibrer"],c:1,e:"Ne jamais sauter : le cariste risque d'\xEAtre \xE9cras\xE9 par le prot\xE8ge-conducteur. On reste attach\xE9, on s'agrippe et on s'appuie du c\xF4t\xE9 oppos\xE9."},{q:"Le triangle de stabilit\xE9 d'un chariot \xE0 contrepoids est form\xE9 par\u2026",a:["Les 4 roues","Les deux roues avant et le pivot de l'essieu arri\xE8re","Le m\xE2t, le contrepoids et le si\xE8ge","Les fourches et les roues avant"],c:1,e:"Si le centre de gravit\xE9 combin\xE9 (chariot + charge) sort du triangle, le chariot bascule : sur le c\xF4t\xE9 (virage) ou vers l'avant (surcharge, charge trop loin ou trop haute)."},{q:"Que signifie un \xAB centre de charge de 600 mm \xBB sur la plaque de capacit\xE9 ?",a:["La charge doit mesurer 600 mm de haut","La capacit\xE9 est garantie si le centre de gravit\xE9 de la charge est \xE0 600 mm ou moins de la face des fourches","Il faut lever la charge \xE0 600 mm pour rouler","Les fourches mesurent 600 mm"],c:1,e:"Plus le centre de la charge est \xE9loign\xE9 de la face des fourches, ou plus la charge est haute, plus la capacit\xE9 r\xE9elle diminue."},{q:"Votre chariot a une capacit\xE9 de 2000 kg jusqu'\xE0 3,0 m et de 1200 kg au-del\xE0. Pouvez-vous d\xE9poser une palette de 1700 kg au niveau situ\xE9 \xE0 3,0 m ?",a:["Oui, 1700 kg < 2000 kg","Non : pour d\xE9poser \xE0 3,0 m les fourches d\xE9passent 3,0 m, la capacit\xE9 tombe \xE0 1200 kg","Oui, en roulant lentement","Oui, si on incline le m\xE2t vers l'avant"],c:1,e:"On consulte toujours la plaque de capacit\xE9 en fonction de la hauteur de lev\xE9e r\xE9elle."},{q:"\xC0 quelle hauteur doit-on transporter une charge en d\xE9placement ?",a:["Le plus haut possible pour bien voir","Juste assez pour d\xE9gager le sol (environ 10 \xE0 15 cm), m\xE2t inclin\xE9 vers l'arri\xE8re","\xC0 hauteur des yeux","Fourches touchant le sol"],c:1,e:"Charge basse et inclin\xE9e vers l'arri\xE8re : centre de gravit\xE9 bas, meilleure stabilit\xE9. (Pratique courante ; suivre la politique de l'\xE9tablissement.)"},{q:"La charge transport\xE9e vous bloque la vue vers l'avant. Que faites-vous ?",a:["Je roule lentement en marche avant","Je circule en marche arri\xE8re en regardant dans le sens du d\xE9placement","Je l\xE8ve la charge pour voir dessous","Je demande \xE0 un coll\xE8gue de monter sur le chariot"],c:1,e:"Si la charge obstrue la vue, on circule en marche arri\xE8re (ou on se fait guider par un signaleur)."},{q:"Dans une pente, avec une charge, comment circulez-vous ?",a:["Toujours en marche avant","La charge toujours du c\xF4t\xE9 amont (en haut de la pente)","La charge du c\xF4t\xE9 aval","En diagonale"],c:1,e:"Charge en amont : en mont\xE9e on avance, en descente on recule. On ne tourne jamais dans une pente."},{q:"En arrivant \xE0 une intersection ou \xE0 un angle mort\u2026",a:["J'acc\xE9l\xE8re pour la traverser vite","Je ralentis, je klaxonne, je m'assure que la voie est libre","Je fais confiance au gyrophare","Les pi\xE9tons doivent me c\xE9der le passage"],c:1,e:"Ralentir, klaxonner, regarder. \xC9tablir un contact visuel avec les pi\xE9tons. Le m\xE2t cr\xE9e un angle mort important."},{q:"Vous d\xE9couvrez une d\xE9fectuosit\xE9 (ex. : freins) lors de l'inspection avant utilisation. Que faites-vous ?",a:["J'utilise le chariot en faisant attention","Je le signale, le chariot est retir\xE9 du service (\xE9tiquet\xE9) jusqu'\xE0 sa r\xE9paration","Je le r\xE9pare moi-m\xEAme","Je finis mon quart puis je le signale"],c:1,e:"Un chariot d\xE9fectueux ne doit pas \xEAtre utilis\xE9 : il est mis hors service et signal\xE9 jusqu'\xE0 sa r\xE9paration."},{q:"Proc\xE9dure de stationnement : laquelle est compl\xE8te ?",a:["Arr\xEAter le moteur, laisser les fourches lev\xE9es","Fourches au sol, m\xE2t l\xE9g\xE8rement inclin\xE9 vers l'avant, frein de stationnement serr\xE9, moteur arr\xEAt\xE9, cl\xE9 retir\xE9e","Frein serr\xE9 seulement","Fourches \xE0 1 m pour qu'on les voie"],c:1,e:"Des fourches lev\xE9es sont un risque de chute et de tr\xE9buchement pour les pi\xE9tons ; le chariot doit \xEAtre immobilis\xE9 et ne pas \xEAtre utilis\xE9 par une personne non autoris\xE9e."},{q:"Peut-on transporter un passager ou lever une personne sur les fourches ?",a:["Oui si c'est rapide","Non, jamais (sauf plate-forme de travail con\xE7ue et approuv\xE9e \xE0 cet effet)","Oui sur une palette","Oui si la personne tient le m\xE2t"],c:1,e:"Aucun passager. Lever une personne exige une plate-forme con\xE7ue pour cela et des conditions pr\xE9cises."},{q:"Avant de charger un camion au quai, il faut\u2026",a:["Rien, le chauffeur s'en occupe","S'assurer que la remorque est immobilis\xE9e (cales, syst\xE8me de retenue) et que la plaque de quai est en place","Klaxonner deux fois","Monter la charge \xE0 2 m"],c:1,e:"Des accidents graves surviennent quand la remorque se d\xE9place pendant le chargement et que le chariot tombe entre le quai et la remorque."},{q:"Selon le RSST, quel est l'\xE2ge minimal pour conduire un chariot \xE9l\xE9vateur ?",a:["14 ans","16 ans","21 ans","Aucun \xE2ge minimal"],c:1,e:"L'article 256.2 du RSST fixe l'\xE2ge minimal \xE0 16 ans (des r\xE8gles plus strictes peuvent s'appliquer, p. ex. sur un chantier de construction). \xC0 valider avec l'instructeur."}],au=[{t:"Cadre l\xE9gal (Qu\xE9bec)",p:["RSST art. 256.3 : seul un cariste ayant re\xE7u une formation (th\xE9orique et pratique supervis\xE9e) peut conduire un chariot \xE9l\xE9vateur.","RSST art. 256.1 : dispositif de retenue (ceinture) obligatoire sur les chariots en porte-\xE0-faux \xE0 cariste assis ; il doit \xEAtre utilis\xE9.","Norme CSA B335-15 : r\xE9f\xE9rence pour la formation, l'inspection et l'utilisation s\xE9curitaire. Recyclage g\xE9n\xE9ralement recommand\xE9 aux 3 ans ou apr\xE8s un incident, un nouveau mod\xE8le ou un comportement dangereux.","L'employeur \xE9tablit une politique d'utilisation (vitesses, circulation, pi\xE9tons) connue de tous."]},{t:"Stabilit\xE9",p:["Triangle de stabilit\xE9 : roues avant + pivot de l'essieu arri\xE8re.","La stabilit\xE9 diminue avec : la hauteur de la charge, la vitesse en virage, l'inclinaison avant du m\xE2t, une charge excentr\xE9e ou trop lourde, un sol in\xE9gal ou en pente.","Direction par les roues arri\xE8re : l'arri\xE8re du chariot balaie large en virage. Attention aux pi\xE9tons et aux montants."]},{t:"Physique de la stabilit\xE9 (ce que calcule le simulateur)",p:["Centre de gravit\xE9 combin\xE9 : moyenne des positions du chariot et de la charge, pond\xE9r\xE9e par leurs masses. Lever la charge le fait monter ; une charge lourde l'avance vers l'essieu avant.","Renversement lat\xE9ral : en virage, l'acc\xE9l\xE9ration centrifuge vaut v\xB2 \xF7 R (vitesse au carr\xE9 divis\xE9e par le rayon). Les roues d\xE9collent quand elle d\xE9passe g \xD7 d \xF7 h, o\xF9 d est la distance du centre de gravit\xE9 au c\xF4t\xE9 du triangle de stabilit\xE9 et h sa hauteur. Doubler la vitesse multiplie l'acc\xE9l\xE9ration par 4.","Point de non-retour : une fois le chariot inclin\xE9 d'un angle dont la tangente vaut d \xF7 h, la gravit\xE9 ne le ram\xE8ne plus : il tombe, de plus en plus vite (inertie de rotation).","Basculement vers l'avant : il survient quand le moment de la charge (masse \xD7 distance devant l'essieu avant), augment\xE9 de l'effet du freinage (masse \xD7 d\xE9c\xE9l\xE9ration \xD7 hauteur), d\xE9passe le moment du contrepoids.","Glissement de la charge : la palette tient sur les fourches par frottement (environ 0,3 \xD7 g). Si le freinage d\xE9passe cette valeur, la charge glisse vers l'avant ; incliner le m\xE2t vers l'arri\xE8re augmente la retenue.","Charge qui tombe : elle conserve la vitesse et la rotation qu'elle avait au moment de quitter les fourches, puis rebondit et glisse au sol avant de s'immobiliser."]},{t:"Circulation",p:["Charge basse (\u2248 10\u201315 cm) et inclin\xE9e vers l'arri\xE8re en d\xE9placement.","Respect des limites de vitesse de l'\xE9tablissement (dans ce simulateur : 8 km/h).","Ralentir et klaxonner aux intersections ; c\xE9der le passage aux pi\xE9tons ; garder une distance de s\xE9curit\xE9.","Charge qui bloque la vue : circuler en marche arri\xE8re.","Ne jamais lever ou descendre une charge en roulant."]}];var X=i=>document.querySelector(i),Mn=i=>[...document.querySelectorAll(i)],Oe=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Aa=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Ra={get(i,e){try{let t=localStorage.getItem("chariot."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("chariot."+i,JSON.stringify(e))}catch{}}},Ys=[{id:"cab",label:"Cabine"},{id:"chase",label:"Ext\xE9rieure"},{id:"fork",label:"Fourches"},{id:"top",label:"Dessus"}],Zl=class{constructor(){this.settings=Object.assign({inspection:!0,sound:!0,quality:"high",touch:!1,pass:75,name:""},Ra.get("settings",{})),this.mode="menu",this.camIdx=0,this.camYaw=0,this.camPitch=-.12,this.orbit={yaw:.6,pitch:.9,dist:16},this.elapsed=0,this.lastHud=0,this.initRenderer(),this.world=new ha(this.scene),this.fl=new pa(this.scene),this.fl.reset(zs),this.sfx=new _a,this.sfx.setMuted(!this.settings.sound),this.input=new ya,this.safety=new ma(this.world,this.fl,(e,t,n)=>this.toast(e,t,n)),this.fl.on((e,t)=>this.onFlEvent(e,t)),this.input.onAction(e=>this.action(e)),this.input.bindTouch(X("#hud")),this.padnav=new ba(this),this.explorer=new Sa(this),this.world.onImpact=e=>this.sfx.thud(Math.min(1,.25+e/5)),this.records=new Ea,this.pupUI=new Ta(this),window.addEventListener("beforeunload",e=>{this.settings.name&&this.records.unexported(this.settings.name).length&&(e.preventDefault(),e.returnValue="")}),this.bindUI(),this.applyTouch(),this.buildMenu(),this.clock=new ia,X("#loading").classList.add("hidden"),this.loop()}initRenderer(){let e=this.renderer=new qr({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,this.settings.quality==="low"?1:2)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=Cl,e.outputColorSpace=Ut,e.toneMapping=Pl,e.toneMappingExposure=1.05,X("#app").appendChild(e.domElement);let t=this.scene=new $r;t.background=new qe(11187908),t.fog=new Xr(11187908,45,110),t.add(new ta(16777215,5922662,1.1));let n=new na(16777215,1.7);n.position.set(14,30,8),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);let s=n.shadow.camera;s.left=-34,s.right=34,s.top=24,s.bottom=-24,s.near=1,s.far=80,n.shadow.bias=-5e-4,t.add(n),this.camera=new Ft(65,window.innerWidth/window.innerHeight,.05,200),this.camera.position.set(-10,14,-24),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)});let r=e.domElement,a=null,o=null;r.addEventListener("pointerdown",c=>{a={x:c.clientX,y:c.clientY},o={x:c.clientX,y:c.clientY}}),window.addEventListener("pointerup",c=>{o&&this.mode==="explore"&&c.target===r&&Math.hypot(c.clientX-o.x,c.clientY-o.y)<6&&this.explorer.pick(c.clientX,c.clientY),a=null,o=null}),r.addEventListener("pointermove",c=>{if(!a)return;let l=c.clientX-a.x,h=c.clientY-a.y;a={x:c.clientX,y:c.clientY};let u=Ys[this.camIdx].id;this.mode==="explore"?(this.orbit.yaw-=l*.006,this.orbit.pitch+=h*.004,Yl(this.orbit)):u==="top"||u==="chase"?(this.orbit.yaw-=l*.006,this.orbit.pitch=ht(this.orbit.pitch+h*.004,.15,1.45)):(this.camYaw=ht(this.camYaw-l*.005,-2.6,2.6),this.camPitch=ht(this.camPitch-h*.004,-1,.8))}),r.addEventListener("dblclick",()=>{this.camYaw=0,this.camPitch=-.12}),r.addEventListener("wheel",c=>{this.orbit.dist=this.orbit.dist*(c.deltaY>0?1.1:.9),this.mode==="explore"?Yl(this.orbit):this.orbit.dist=ht(this.orbit.dist,5,45)},{passive:!0}),window.addEventListener("keydown",c=>{this.mode==="explore"&&((c.code==="ArrowRight"||c.code==="KeyD")&&this.explorer.select(this.explorer.idx+1),(c.code==="ArrowLeft"||c.code==="KeyA")&&this.explorer.select(this.explorer.idx-1),c.code==="Escape"&&this.explorer.exit(),c.code==="Space"&&(c.preventDefault(),this.explorer.toggleAnim()))})}updateCamera(e,t){var o,c;let n=this.camera,s=this.fl;if(this.mode==="explore"){this.explorer.updateCamera(e);return}let r=Ys[this.camIdx].id,a=t;if(this.mode==="menu"||this.mode==="inspection"||this.mode==="brief"){let l=performance.now()/1e3*.05;n.position.set(Math.cos(l)*30,16,-3+Math.sin(l)*22),n.lookAt(0,0,-2),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0;return}if(this.mode==="demo"&&this.demoCam){let l=this.demoCam,h=this.camSnap?1:Math.min(1,e*3);if(l.mode==="cab"&&(this.camSnap=!1),l.mode==="orbit"){this.orbitBase===void 0&&(this.orbitBase=Math.atan2(0-s.x,-3-s.z));let u=this.orbitBase+Math.sin(this.demoT*((o=l.speed)!=null?o:.3))*.8,d=l.r||8,p=ht(s.x+Math.sin(u)*d,-29,29),g=ht(s.z+Math.cos(u)*d,-19.3,13.3);n.position.lerp(new A(p,l.h||4,g),h),n.lookAt(s.x,1.1,s.z),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0,this.camSnap=!1;return}if(l.mode==="fixed"){n.position.lerp(new A(...l.pos),h),this.camSnap=!1,n.lookAt(...l.look),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0;return}if(l.mode==="follow"){let u=Jt(s.x,s.z,this.demoHeading,l.offset[0],l.offset[2]);n.position.lerp(new A(u.x,l.offset[1],u.z),this.camSnap?1:Math.min(1,e*2.5)),this.camSnap=!1,n.lookAt(s.x,1.2,s.z),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0;return}r="cab",a=!!l.back}if(s.driver.visible=r!=="cab",r==="cab"){let l=new A;s.cabAnchor.getWorldPosition(l);let h=a?Math.PI*.92:this.camYaw;this.curYaw=Fs((c=this.curYaw)!=null?c:0,h,Math.min(1,e*8));let u=s.h+this.curYaw,d=a?-.15:this.camPitch;n.position.copy(l);let p=new A(Math.sin(u)*Math.cos(d),Math.sin(d),Math.cos(u)*Math.cos(d));s.tipping&&(n.position.y=Math.max(.6,l.y)),n.lookAt(l.clone().add(p)),n.fov=75}else if(r==="chase"){let l=s.h+Math.PI+(a?Math.PI:0)+(this.orbit.yaw-.6)*.5,h=7.5,u=3.6,d=new A(s.x+Math.sin(l)*h,u,s.z+Math.cos(l)*h);n.position.lerp(d,Math.min(1,e*4));let p=Jt(s.x,s.z,s.h,0,1);n.lookAt(p.x,1.2+s.forkY*.3,p.z),n.fov=60}else if(r==="fork"){let l=new A;s.forkCamAnchor.getWorldPosition(l),n.position.copy(l);let h=s.h+this.camYaw*.3,u=-.08+this.camPitch*.3;n.lookAt(l.x+Math.sin(h)*Math.cos(u),l.y+Math.sin(u),l.z+Math.cos(h)*Math.cos(u)),n.fov=70}else{let l=this.orbit;n.position.set(s.x+Math.sin(l.yaw)*Math.cos(l.pitch)*l.dist,Math.sin(l.pitch)*l.dist,s.z+Math.cos(l.yaw)*Math.cos(l.pitch)*l.dist),n.lookAt(s.x,.8,s.z),n.fov=55}n.updateProjectionMatrix()}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=!1;if(this.padnav.poll(e),this.mode==="play"){let n=this.input.get();t=n.lookBack,this.applyPupitreStates(n),this.fl.horn=n.horn;let s=Math.max(1,Math.ceil(e/(1/120)));for(let r=0;r<s;r++)n.horn&&(this.fl.lastHorn=this.fl.time),this.fl.update(e/s,n,this.world);this.world.update(e,this.fl),this.safety.update(e),this.elapsed+=e,this.updateSteps(),this.safety.failed&&!this.failT&&(this.failT=this.elapsed),this.failT&&this.elapsed-this.failT>3.5&&this.finish(),this.safety.warn&&this.fl.stability>.6&&Math.floor(this.elapsed*4)%2===0&&(!this.alarmT||this.elapsed-this.alarmT>.5)&&(this.alarmT=this.elapsed,this.sfx.alarm())}else this.mode==="demo"?this.updateDemo(e):this.mode==="explore"?this.explorer.update(e):this.mode==="menu"&&(this.world.update(e,null),X("#tab-help").classList.contains("active")&&this.pupUI.update());this.sfx.update({engineOn:this.fl.engineOn&&(this.mode==="play"||this.mode==="demo"),v:this.fl.v,lifting:this.fl.lifting,horn:this.fl.horn&&(this.mode==="play"||this.mode==="demo"||this.mode==="explore")},performance.now()/1e3),this.updateCamera(e,t),(this.mode==="play"||this.mode==="demo")&&this.updateHud(),this.renderer.render(this.scene,this.camera)}action(e){this.sfx.init();let t=this.fl;if(e==="mute"){this.settings.sound=!this.settings.sound,this.sfx.setMuted(!this.settings.sound),this.saveSettings(),this.syncSettingsUI();return}if(this.mode==="pause"&&e==="pause"){this.resume();return}if(e==="controls"){this.mode==="play"&&this.toggleControls();return}if(this.mode==="play")switch(e){case"belt":t.belt=!t.belt,this.toast(t.belt?"Ceinture attach\xE9e":"Ceinture d\xE9tach\xE9e",t.belt?"good":"info");break;case"engine":!t.engineOn&&!t.parkBrake&&this.toast("Conseil : serrez le frein de stationnement avant de d\xE9marrer.","info"),t.engineOn=!t.engineOn,t.engineOn||(t.v=Math.sign(t.v)*Math.min(Math.abs(t.v),.5));break;case"park":if(!t.parkBrake&&Math.abs(t.v)>.5){this.toast("Immobilisez le chariot avant de serrer le frein de stationnement.","info");break}t.parkBrake=!t.parkBrake;break;case"camera":this.camIdx=(this.camIdx+1)%Ys.length,this.camYaw=0,this.camPitch=-.12,X("#cam-label").textContent=Ys[this.camIdx].label;break;case"pause":this.pause();break}}applyPupitreStates(e){let t=this.fl;if(!e.abs){this.pupAbs=null;return}let n=this.pupAbs||{},s=e.abs;s.belt!==n.belt&&(t.belt=s.belt,n.belt!==void 0&&this.toast(s.belt?"Ceinture attach\xE9e":"Ceinture d\xE9tach\xE9e",s.belt?"good":"info")),s.engine!==n.engine&&(s.engine&&!t.engineOn&&!t.parkBrake&&n.engine!==void 0&&this.toast("Conseil : serrez le frein de stationnement avant de d\xE9marrer.","info"),t.engineOn=s.engine),s.park!==n.park&&(s.park&&Math.abs(t.v)>.5&&this.toast("Frein de stationnement serr\xE9 en roulant !","bad"),t.parkBrake=s.park),e.gear==="N"&&e.accelPedal>.3&&t.engineOn&&!this.gearHintT&&(this.toast("Inverseur au neutre : choisissez marche avant ou arri\xE8re.","info"),this.gearHintT=setTimeout(()=>{this.gearHintT=null},4e3)),this.gear=e.gear,this.pupAbs={...s}}onFlEvent(e,t){if(e==="impact"&&this.sfx.thud(Math.min(1,.3+t.speed/4)),this.mode==="demo"){let n=this.demoPhase;n&&n.onEvent&&n.onEvent(this.demoCtx,e,t);return}this.mode==="play"&&((e==="collision"||e==="cone"||e==="pedestrian_hit")&&this.sfx.thud(Math.min(1,(t.speed||.4)/2+.3)),e==="tip"&&this.sfx.thud(1))}toast(e,t="info",n){if(this.mode!=="play")return;(t==="bad"||t==="critical")&&this.sfx.buzz();let s=X("#toasts"),r=document.createElement("div");for(r.className="toast "+t,r.innerHTML=Oe(e)+(n?`<small>${Oe(n)}</small>`:""),s.prepend(r);s.children.length>5;)s.lastChild.remove();setTimeout(()=>r.remove(),t==="info"?3500:7e3)}prepareExercise(e){this.ex=e,this.settings.inspection?this.showInspection():this.showBrief()}showInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.55?Ci[Math.floor(Math.random()*Ci.length)].id:null;this.insp={defect:e,answers:{}};let t="",n="";for(let s of Ci)s.cat!==n&&(n=s.cat,t+=`<div class="insp-cat">${Oe(n)}</div>`),t+=`<div class="insp-row" data-id="${s.id}"><div><b>${Oe(s.label)}</b><div class="obs">Observation : ${Oe(s.id===e?s.bad:s.ok)}</div></div>
        <div class="choice"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 Non conforme</button></div></div>`;X("#insp-list").innerHTML=t,X("#insp-result").classList.add("hidden"),X("#insp-submit").textContent="Valider l'inspection",X("#insp-submit").disabled=!1,this.insp.done=!1,Mn("#insp-list .insp-row").forEach(s=>{s.querySelectorAll("button").forEach(r=>r.addEventListener("click",()=>{this.insp.done||(this.insp.answers[s.dataset.id]=r.dataset.v,s.querySelectorAll("button").forEach(a=>a.classList.remove("sel-ok","sel-bad")),r.classList.add(r.dataset.v==="ok"?"sel-ok":"sel-bad"))}))})}submitInspection(){let e=this.insp;if(e.done){this.showBrief();return}let t=Ci.filter(o=>!e.answers[o.id]);if(t.length){let o=X("#insp-result");o.classList.remove("hidden"),o.innerHTML=`<b class="bad">Inspection incompl\xE8te :</b> ${t.length} point(s) non v\xE9rifi\xE9(s).`;return}e.done=!0,e.penalties=[];let n="";for(let o of Ci){let c=X(`.insp-row[data-id="${o.id}"]`),l=o.id===e.defect,h=e.answers[o.id];l&&h==="ok"?(c.classList.add("wrong"),e.penalties.push({code:"inspection_missed",detail:o.label})):!l&&h==="bad"?(c.classList.add("wrong"),e.penalties.push({code:"inspection_false",detail:o.label})):l&&c.classList.add("right")}let s=Ci.find(o=>o.id===e.defect);s&&e.answers[s.id]==="bad"?n=`<b class="good">\u2714 Bonne d\xE9tection :</b> \xAB ${Oe(s.bad)} \xBB<br>Le chariot est <b>retir\xE9 du service</b>, \xE9tiquet\xE9 \xAB HORS SERVICE \xBB et la d\xE9fectuosit\xE9 est signal\xE9e au superviseur. Un autre chariot, conforme, vous est attribu\xE9 pour l'exercice.`:s?n=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e :</b> \xAB ${Oe(s.bad)} \xBB<br>Ce chariot n'aurait pas d\xFB \xEAtre utilis\xE9. P\xE9nalit\xE9 de ${Hs.inspection_missed.pts} points. Pour l'exercice, un chariot conforme vous est attribu\xE9.`:n='<b class="good">\u2714 Aucune d\xE9fectuosit\xE9 ce jour.</b> Le chariot peut \xEAtre utilis\xE9.';let r=e.penalties.filter(o=>o.code==="inspection_false").length;r&&(n+=`<br><span class="note">${r} \xE9l\xE9ment(s) conforme(s) signal\xE9(s) \xE0 tort (\u2212${r*Hs.inspection_false.pts}).</span>`);let a=X("#insp-result");a.classList.remove("hidden"),a.innerHTML=n,X("#insp-submit").textContent="Continuer \u25B6"}showBrief(){let e=this.ex;this.mode="brief",this.showScreen("#brief"),X("#brief-title").textContent=e.title,X("#brief-meta").textContent=`Niveau : ${e.level} \xB7 Dur\xE9e : ${e.duration}`,X("#brief-text").textContent=e.brief,X("#brief-goals").innerHTML=e.goals.map(t=>`<li>${Oe(t)}</li>`).join("")}startExercise(){let e=this.ex;if(this.sfx.init(),this.world.clearExercise(),this.fl.reset(zs),this.data={hint:""},this.fx={state:{},sfx:this.sfx},this.pupAbs=null,e.setup({world:this.world,fl:this.fl,data:this.data}),e.pedestrians&&Xh(this.world),this.steps=e.steps(),this.stepIdx=0,this.stepStartT=0,this.safety.reset(),this.safety.active=!0,this.insp&&this.insp.penalties)for(let t of this.insp.penalties)this.safety.penalty(t.code,t.detail);X("#toasts").innerHTML="",this.elapsed=0,this.failT=0,this.camIdx=0,this.camYaw=0,this.camPitch=-.12,this.curYaw=0,X("#cam-label").textContent=Ys[0].label,this.mode="play",document.body.classList.remove("demo"),this.showScreen(null),X("#hud").classList.remove("hidden"),this.runStepStart(),this.renderControls(),this.setControlsVisible(Ra.get("ctrlCard",!document.body.classList.contains("touch")))}padConnected(){return this.input.pupitre.find()?"pupitre":[...navigator.getGamepads?navigator.getGamepads():[]].some(t=>t&&t.connected)}renderControls(){let e=this.padConnected();this.ctrlPad=e;let t=(...s)=>s.map(r=>`<kbd>${r}</kbd>`).join(" "),n;e==="pupitre"?n='<div class="ctrl-start">Pour d\xE9marrer : boucler la ceinture \u2192 cl\xE9 sur MARCHE \u2192 klaxon \u2192 desserrer le frein \xE0 main \u2192 inverseur sur AVANT \u2192 acc\xE9l\xE9rateur</div>'+[["Avancer \xB7 Reculer","Inverseur + acc\xE9l\xE9rateur"],["Diriger","Volant"],["Freiner","P\xE9dale de frein"],["Approche lente","P\xE9dale de gauche"],["Lever \xB7 Descendre","Levier rouge"],["Incliner","Levier bleu"],["Klaxon","Bouton du volant"],["Regarder derri\xE8re","Bouton \xAB Arri\xE8re \xBB"],["Cam\xE9ra \xB7 Pr\xE9cis \xB7 Pause","Boutons du tableau"]].map(([s,r])=>`<div class="crow"><span>${s}</span><span class="pad">${r}</span></div>`).join(""):e?n='<div class="ctrl-start">Pour d\xE9marrer : X ceinture \u2192 Back moteur \u2192 A klaxon \u2192 RB frein \u2192 g\xE2chette D</div>'+[["Avancer \xB7 Reculer","G\xE2chette D \xB7 G"],["Diriger","Stick gauche"],["Frein","B (Rond)"],["Lever \xB7 Descendre","Stick droit \u2195"],["Incliner arr. \xB7 av.","Stick droit \u2194"],["Klaxon","A (Croix)"],["Regarder derri\xE8re","LB (L1)"],["Ceinture","X (Carr\xE9)"],["Moteur","Back (Share)"],["Frein de stationnement","RB (R1)"],["Cam\xE9ra","Y (Triangle)"],["Pause","Start (Options)"]].map(([s,r])=>`<div class="crow"><span>${s}</span><span class="pad">${r}</span></div>`).join(""):n=`<div class="ctrl-start">Pour d\xE9marrer : ${t("B")} ceinture \u2192 ${t("E")} moteur \u2192 ${t("H")} klaxon \u2192 ${t("P")} frein \u2192 ${t("W")}</div>`+[["Avancer",t("W","\u2191"),"KeyW ArrowUp"],["Reculer",t("S","\u2193"),"KeyS ArrowDown"],["Diriger",t("A","D")+" "+t("\u2190","\u2192"),"KeyA KeyD ArrowLeft ArrowRight"],["Frein",t("Espace"),"Space"],["Lever \xB7 Descendre",t("R","F"),"KeyR KeyF PageUp PageDown"],["Incliner arr. \xB7 av.",t("T","G"),"KeyT KeyG"],["Mode pr\xE9cis",t("Maj"),"ShiftLeft ShiftRight"],["Klaxon",t("H"),"KeyH"],["Regarder derri\xE8re",t("V"),"KeyV"],["Ceinture",t("B"),"KeyB"],["Moteur",t("E"),"KeyE"],["Frein de stationnement",t("P"),"KeyP"],["Cam\xE9ra",t("C"),"KeyC"],["Pause",t("\xC9chap"),"Escape"]].map(([s,r,a])=>`<div class="crow" data-codes="${a}"><span>${s}</span><span>${r}</span></div>`).join(""),X("#ctrl-body").innerHTML=n,X("#ctrl-mode").textContent=e==="pupitre"?"Pupitre":e?"Manette":"Clavier",this.ctrlRows=Mn("#ctrl-body .crow[data-codes]").map(s=>({el:s,codes:s.dataset.codes.split(" ")}))}onPadChange(){let e=this.padConnected();document.body.classList.toggle("pad",e),this.mode==="play"&&this.renderControls()}setControlsVisible(e){this.ctrlVisible=e,X("#ctrl-card").classList.toggle("hidden",!e),X("#ctrl-btn").classList.toggle("active",e)}toggleControls(){this.setControlsVisible(!this.ctrlVisible),Ra.set("ctrlCard",this.ctrlVisible)}ctx(){return{world:this.world,fl:this.fl,data:this.data}}runStepStart(){let e=this.steps[this.stepIdx];e&&e.onStart&&e.onStart(this.ctx())}updateSteps(){if(!this.steps||this.safety.failed)return;let e=this.steps[this.stepIdx];if(e&&(this.data.hint="",e.check(this.ctx()))){if(e.onDone&&e.onDone(this.ctx()),this.stepIdx++,this.sfx.ding(),this.stepIdx>=this.steps.length){if(this.ex.free){this.data.hint="Pratique libre : \xC9chap \u2192 Terminer pour le rapport.";return}this.completed=!0,setTimeout(()=>this.mode==="play"&&this.finish(),900);return}this.runStepStart()}}pause(){this.mode==="play"&&(this.mode="pause",this.showScreen("#pause"))}resume(){this.mode="play",this.showScreen(null),this.clock.getDelta()}finish(){let e=this.ex,t=this.steps.length,n=Math.min(this.stepIdx,t),s=n>=t,r=this.safety.score,a=!!this.safety.failed,o=!a&&(s||e.free)&&r>=this.settings.pass,c={type:"exercice",version:bn,name:this.settings.name||"(sans nom)",activityId:e.id,activity:e.title,date:new Date().toISOString(),duration:Math.round(this.elapsed),score:r,passed:o,steps:`${n}/${t}`,infractions:this.safety.items.map(u=>({label:u.label,pts:u.pts,t:Math.round(u.t),detail:u.detail}))};this.saveResult(c),this.mode="report",this.fl.engineOn=!1,this.safety.active=!1,this.showScreen("#report");let l=this.safety.items.map(u=>`<tr><td>${Aa(u.t)}</td><td><b>${Oe(u.label)}</b>${u.detail?" \u2014 "+Oe(u.detail):""}<div class="rep-why">${Oe(u.why)}</div></td><td>\u2212${u.pts}</td></tr>`).join(""),h=a?`Faute critique : ${Oe(this.safety.failed.label)}`:!s&&!e.free?"Exercice non compl\xE9t\xE9":r<this.settings.pass?`Score inf\xE9rieur au seuil (${this.settings.pass})`:"";X("#report-body").innerHTML=`
      <div class="rep-head">
        <div>
          <h2 style="margin:0">Rapport d'exercice</h2>
          <div>${Oe(e.title)}</div>
          <div class="note">\xC9l\xE8ve : <b>${Oe(c.name)}</b> \xB7 ${new Date().toLocaleString("fr-CA")} \xB7 Dur\xE9e : ${Aa(this.elapsed)} \xB7 \xC9tapes : ${c.steps}</div>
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
      <p class="note">Outil d'apprentissage compl\xE9mentaire \u2014 ne remplace pas l'\xE9valuation pratique supervis\xE9e (RSST art. 256.3). Simulateur v${bn}.</p>
      ${this.saveReminderHtml()}`,X('#report [data-act="restart"]').classList.remove("hidden")}saveReminderHtml(){let e=this.settings.name,t=e?this.records.unexported(e).length:0;return e?`<div class="save-box noprint"><b>\u{1F4BE} Ce r\xE9sultat est enregistr\xE9 seulement dans ce navigateur, sur ce poste.</b>
      ${t} r\xE9sultat(s) pas encore export\xE9(s). Exporte ton dossier de suivi avant de partir : \xE0 la prochaine s\xE9ance, tu l'importeras pour continuer et ajouter de nouveaux essais.
      <div class="save-actions"><button class="primary" data-act="export-dossier">\u{1F4BE} Exporter mon dossier de suivi</button></div></div>`:`<div class="save-box noprint"><b>\u26A0 Aucun nom d'\xE9l\xE8ve.</b> Ce r\xE9sultat est enregistr\xE9 sous \xAB (sans nom) \xBB. Inscris ton nom dans le menu principal avant ta prochaine activit\xE9 pour pouvoir exporter ton dossier de suivi.</div>`}saveResult(e){this.records.add(e),this.renderTracking(),this.buildExerciseCards()}activities(){return[...Vs.map(e=>({id:e.id,title:e.title,kind:"Exercice"})),{id:"identification",title:"Identification des pi\xE8ces",kind:"Activit\xE9"},{id:"quiz",title:"Quiz th\xE9orique",kind:"Quiz"},...Gs.map(e=>({id:"demo-"+e.id,title:"D\xE9mo : "+e.title,kind:"D\xE9monstration"}))]}needName(){return Kt(this.settings.name)?!1:(alert("Inscris d'abord ton nom (pr\xE9nom et nom) dans le champ \xAB Nom de l'\xE9l\xE8ve \xBB en haut du menu."),this.mode="menu",this.showScreen("#menu"),X("#student").focus(),!0)}exportDossier(){if(this.needName())return;let e=Kt(this.settings.name),t=this.records.buildFile(e);if(!t.attempts.length){alert("Aucun r\xE9sultat \xE0 exporter pour \xAB "+e+" \xBB.");return}qs(`dossier-chariot-${su(e)}-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(t,null,1),"application/json"),this.records.markExported(e),this.renderTracking(),this.toastMenu(`Dossier export\xE9 (${t.attempts.length} r\xE9sultat(s)). Garde ce fichier : tu l'importeras \xE0 la prochaine s\xE9ance.`)}async importDossier(e){let t=[];for(let n of await Xs(e)){if(n.error){t.push(`\u2716 ${n.name} : ${n.error}`);continue}try{let s=Kt(this.settings.name);if(s&&n.data.student&&Kt(n.data.student).toLowerCase()!==s.toLowerCase()&&!confirm(`Ce dossier appartient \xE0 \xAB ${n.data.student} \xBB. Continuer en tant que \xAB ${n.data.student} \xBB ?`))continue;let r=this.records.importStudent(n.data);this.settings.name=r.student,X("#student").value=r.student,this.saveSettings(),t.push(`\u2714 ${n.name} : ${r.added} nouveau(x) r\xE9sultat(s) ajout\xE9(s) sur ${r.total}${r.status==="modified"?" \u2014 \u26A0 le fichier semble avoir \xE9t\xE9 modifi\xE9 \xE0 la main":""}`)}catch(s){t.push(`\u2716 ${n.name} : ${s.message}`)}}this.renderTracking(),this.buildExerciseCards(),alert(t.join(`
`)||"Aucun fichier import\xE9.")}async importClass(e){let t=[];for(let n of await Xs(e)){if(n.error){t.push(`\u2716 ${n.name} : ${n.error}`);continue}try{let s=this.records.importClass(n.data);t.push(`\u2714 ${s.student} (${s.attempts.length} r\xE9sultat(s))${s.status==="modified"?" \u26A0 modifi\xE9":""}`)}catch(s){t.push(`\u2716 ${n.name} : ${s.message}`)}}this.renderTracking(),alert(t.join(`
`)||"Aucun fichier import\xE9.")}toastMenu(e){let t=X("#menu-toast");t.textContent=e,t.classList.remove("hidden"),clearTimeout(this.menuToastT),this.menuToastT=setTimeout(()=>t.classList.add("hidden"),6e3)}statusLabel(e){return e.passed?'<span class="good">\u2714 R\xE9ussi</span>':e.tries?'<span class="warn">En cours</span>':'<span class="note">Pas commenc\xE9</span>'}summaryTable(e){return`<table class="hist-table"><tr><th>Activit\xE9</th><th>Essais</th><th>Meilleur score</th><th>Dernier score</th><th>Statut</th></tr>${this.records.summary(e,this.activities()).map(n=>{var s,r;return`<tr><td>${Oe(n.title)}</td><td>${n.tries}</td>
      <td>${(s=n.best)!=null?s:"\u2014"}</td><td>${(r=n.last)!=null?r:"\u2014"}</td><td>${n.kind==="D\xE9monstration"?n.tries?'<span class="good">\u2714 Vue</span>':'<span class="note">Pas vue</span>':this.statusLabel(n)}</td></tr>`}).join("")}</table>`}attemptsTable(e,t=!1){return e.length?`<table class="hist-table"><tr><th>Date</th>${t?"<th>\xC9l\xE8ve</th>":""}<th>Activit\xE9</th><th>Score</th><th>R\xE9sultat</th><th>Dur\xE9e</th><th>Erreurs</th></tr>
      ${e.map(n=>{var s;return`<tr><td>${new Date(n.date).toLocaleString("fr-CA")}</td>${t?`<td>${Oe(n.name)}</td>`:""}<td>${Oe(n.activity)}</td><td>${(s=n.score)!=null?s:"\u2014"}</td>
      <td class="${n.passed?"good":"bad"}">${n.type==="demo"?"Vue":n.passed?"R\xE9ussi":"\xC0 reprendre"}</td><td>${n.duration?Aa(n.duration):"\u2014"}</td>
      <td>${(n.infractions||[]).length?`<details><summary>${n.infractions.length}</summary>${n.infractions.map(r=>`${Oe(r.label)} (\u2212${r.pts})`).join("<br>")}</details>`:"0"}</td></tr>`}).join("")}</table>`:'<p class="note">Aucun r\xE9sultat.</p>'}renderTracking(){let e=Kt(this.settings.name),t=X("#name-status");t&&(t.innerHTML=e?`\u2714 Nom inscrit : <b>${Oe(e)}</b>. Pense \xE0 exporter ton dossier \xE0 la fin de la s\xE9ance (onglet \xAB Mes r\xE9sultats et suivi \xBB).`:"\u26A0 Aucun nom inscrit pour l'instant.",t.className="name-status "+(e?"good":"bad"),X("#name-box").classList.toggle("done",!!e));let n=e?this.records.forStudent(e):[],s=e?this.records.unexported(e).length:0,r=X("#save-badge");r.classList.toggle("hidden",!s),r.innerHTML=`\u{1F4BE} ${s} r\xE9sultat(s) non export\xE9(s) \u2014 <u>Exporter mon dossier</u>`,X("#trk-status").innerHTML=e?`\xC9l\xE8ve : <b>${Oe(e)}</b> \xB7 ${n.length} r\xE9sultat(s) sur ce poste \xB7 ${s?`<b class="bad">${s} non export\xE9(s)</b>`:'<span class="good">tout est export\xE9 \u2714</span>'}`:'<b class="bad">Inscris ton nom en haut du menu pour activer ton dossier de suivi.</b>',X("#trk-summary").innerHTML=e?this.summaryTable(n):"",X("#trk-attempts").innerHTML=e?this.attemptsTable(n):"";let a=this.records.list.filter(l=>!e||Kt(l.name).toLowerCase()!==e.toLowerCase());X("#trk-others").innerHTML=a.length?`<details><summary>Autres r\xE9sultats enregistr\xE9s sur ce poste (${a.length})</summary>${this.attemptsTable(a,!0)}</details>`:"";let o=this.records.cls,c=Vs.filter(l=>!l.free).map(l=>l.id);X("#cls-table").innerHTML=o.length?`<table class="hist-table"><tr><th>\xC9l\xE8ve</th><th>Exercices r\xE9ussis</th><th>Quiz (meilleur)</th><th>D\xE9mos vues</th><th>Essais</th><th>Derni\xE8re activit\xE9</th><th>Fichier</th><th></th></tr>
      ${o.map((l,h)=>{var m;let u=this.records.summary(l.attempts,this.activities()),d=u.filter(f=>c.includes(f.id)&&f.passed).length,p=u.find(f=>f.id==="quiz"),g=u.filter(f=>f.kind==="D\xE9monstration"&&f.tries).length,x=l.attempts.reduce((f,S)=>S.date>f?S.date:f,"");return`<tr><td><b>${Oe(l.student)}</b></td><td>${d} / ${c.length}</td><td>${(m=p.best)!=null?m:"\u2014"}</td><td>${g} / ${Gs.length}</td><td>${l.attempts.length}</td>
          <td>${x?new Date(x).toLocaleDateString("fr-CA"):"\u2014"}</td><td>${l.status==="ok"?'<span class="good">\u2714 intact</span>':'<span class="bad" title="Le contenu ne correspond plus \xE0 son empreinte : il a peut-\xEAtre \xE9t\xE9 modifi\xE9 \xE0 la main.">\u26A0 modifi\xE9</span>'}</td>
          <td><button class="mini" data-act="cls-report" data-i="${h}">Rapport</button></td></tr>`}).join("")}</table>`:'<p class="note">Aucun dossier import\xE9.</p>'}progressReportHtml(e,t,n){return`<div class="rep-head"><div><h2 style="margin:0">Rapport de progression</h2><div>Simulateur de chariot \xE9l\xE9vateur</div>
        <div class="note">\xC9l\xE8ve : <b>${Oe(e)}</b> \xB7 Imprim\xE9 le ${new Date().toLocaleString("fr-CA")} \xB7 ${t.length} r\xE9sultat(s) \xB7 v${bn}
        ${n==="modified"?' \xB7 <b class="bad">\u26A0 dossier possiblement modifi\xE9 \xE0 la main</b>':""}</div></div></div>
      <h3>Synth\xE8se par activit\xE9</h3>${this.summaryTable(t)}
      <h3>D\xE9tail des essais</h3>${this.attemptsTable(t.slice().sort((s,r)=>s.date<r.date?1:-1))}
      <div class="sign"><div>Signature de l'\xE9l\xE8ve</div><div>Signature de l'instructeur</div></div>
      <p class="note">Outil d'apprentissage compl\xE9mentaire \u2014 ne remplace pas l'\xE9valuation pratique supervis\xE9e (RSST art. 256.3).</p>`}showPrintable(e){this.mode="report",this.showScreen("#report"),X("#report-body").innerHTML=e,X('#report [data-act="restart"]').classList.add("hidden"),Mn("#report-body details").forEach(t=>{t.open=!0})}classCsv(e){let t=this.records.cls;if(!t.length){alert("Importez d'abord les dossiers des \xE9l\xE8ves.");return}let n;if(e){n=[$s(["\xC9l\xE8ve","Date","Activit\xE9","Score","R\xE9sultat","Dur\xE9e (s)","\xC9tapes","Erreurs","Version","Fichier"])];for(let s of t)for(let r of s.attempts)n.push($s([s.student,r.date,r.activity,r.score,r.type==="demo"?"Vue":r.passed?"R\xE9ussi":"\xC0 reprendre",r.duration,r.steps,(r.infractions||[]).map(a=>`${a.label} (-${a.pts})`).join(" | "),r.version,s.status==="ok"?"intact":"modifi\xE9"]))}else{let s=this.activities();n=[$s(["\xC9l\xE8ve",...s.map(r=>r.title+" (meilleur)"),...s.map(r=>r.title+" (essais)"),"Fichier"])];for(let r of t){let a=this.records.summary(r.attempts,s);n.push($s([r.student,...a.map(o=>{var c;return o.kind==="D\xE9monstration"?o.tries?"vue":"":(c=o.best)!=null?c:""}),...a.map(o=>o.tries),r.status==="ok"?"intact":"modifi\xE9"]))}}qs(`classe-chariot-${e?"detail":"synthese"}-${new Date().toISOString().slice(0,10)}.csv`,"\uFEFF"+n.join(`
`),"text/csv;charset=utf-8")}startDemo(e){this.sfx.init(),this.demo=e,this.demoPhaseIdx=0,this.mode="demo",document.body.classList.add("demo"),this.showScreen(null),X("#hud").classList.remove("hidden"),X("#demo-cap").classList.remove("hidden"),this.safety.active=!1,this.demoRuns=[],e.phases.forEach((t,n)=>{this.demoRuns.push({i:n,replay:!1}),t.kind==="bad"&&this.demoRuns.push({i:n,replay:!0})}),this.runIdx=0,this.startRun(0)}startRun(e){this.runIdx=e;let t=this.demoRuns[e];this.startDemoPhase(t.i,t.replay)}nextRun(){this.runIdx+1<this.demoRuns.length?this.startRun(this.runIdx+1):this.endDemo()}startDemoPhase(e,t=!1){let n=this.demoPhase=this.demo.phases[e];this.demoPhaseIdx=e,this.demoReplay=t,this.demoScale=t?.4:1,this.demoWaitText=null;let s=this.demoCtx={world:this.world,fl:this.fl,scene:this.scene,sfx:this.sfx,state:{},time:0,jump:a=>{this.segIdx=typeof a=="string"?n.segments.findIndex(o=>o.id===a):a,this.segT=0,this.enterSeg()},horn:a=>{this.hornUntil=this.demoT+a}};this.demoT=0,this.hornUntil=0,n.setup(s),this.demoHeading=this.fl.h,this.demoCam=t&&n.replayCam?n.replayCam:n.cam,this.curYaw=0,this.camSnap=!0,this.orbitBase=void 0,this.segIdx=0,this.segT=0;let r=X("#demo-badge");r.textContent=t?"\u{1F501} Reprise au ralenti":n.label,r.className="badge "+n.kind,this.enterSeg(),this.updateCamera(.016,!1)}enterSeg(){let e=this.demoPhase;for(;this.demoReplay&&e.segments[this.segIdx]&&e.segments[this.segIdx].intro;)this.segIdx++;let t=e.segments[this.segIdx];t&&(this.demoCtx.time=0,this.demoReplay&&e.replayCam?t.id==="impact"&&t.cam&&(this.demoCam=t.cam,this.camSnap=!0):t.cam&&t.cam!==this.demoCam&&(this.demoCam=t.cam,this.camSnap=!0),X("#demo-text").textContent=(this.demoReplay?"\u{1F501} ":"")+(t.cap||""),t.at&&t.at(this.demoCtx))}updateDemo(e){let t=this.demoPhase;if(!t)return;let n=t.segments[this.segIdx],s=this.demoScale;n&&n.slow&&(s=Math.min(s,n.slow)),n&&n.slowIf&&n.slowIf(this.demoCtx)&&(s=Math.min(s,n.slowScale||.3)),n||(s=1);let r=e*s,a=X("#demo-slow");if(a.classList.toggle("hidden",s>.99),s<.99&&(a.textContent=`\u23F1 Ralenti \xD7${String(s).replace(".",",")}`),this.demoT+=r,n){let o=n.in||{},c=this.fl,l=o.throttle||0;o.speed!==void 0&&(l=ht((o.speed-c.v)*1.5,-1,1));let h={throttle:l,steer:o.steer||0,brake:o.brake||0,lift:o.lift||0,tilt:o.tilt||0,analogSteer:!1,analogLift:!0};c.horn=this.demoT<this.hornUntil,c.horn&&(c.lastHorn=c.time);let u=Math.max(1,Math.ceil(r/(1/120)));for(let d=0;d<u;d++)c.update(r/u,h,this.world);this.demoCtx.time+=r,n.every&&n.every(this.demoCtx,r),this.segT+=r,this.segT>=n.d&&this.demoPhase===t&&t.segments[this.segIdx]===n&&(this.segIdx++,this.segT=0,this.segIdx<t.segments.length&&this.enterSeg())}else{if(this.segT+=r,!this.demoWaitText){let o=this.demoRuns[this.runIdx+1];this.demoWaitText=o?o.replay?"Revoyons la sc\xE8ne AU RALENTI, sous un autre angle, pour bien observer l'erreur\u2026":"Voyons maintenant la BONNE PRATIQUE\u2026":"Fin de la d\xE9monstration.",X("#demo-text").textContent=this.demoWaitText}this.segT>2.2&&this.nextRun()}this.world.update(r,this.fl),Yh(this.demoCtx,r)}endDemo(){this.mode="demo-end",this.fl.engineOn=!1,this.fl.horn=!1,X("#demo-cap").classList.add("hidden"),X("#hud").classList.add("hidden");let e=this.demo;this.saveResult({type:"demo",version:bn,activityId:"demo-"+e.id,name:this.settings.name||"(sans nom)",activity:"D\xE9mo : "+e.title,date:new Date().toISOString(),duration:0,score:null,passed:!0,steps:"vue",infractions:[]}),X("#demo-end-body").innerHTML=`<h2>${e.icon} ${Oe(e.title)}</h2><h4>\xC0 retenir</h4><ul>${e.lesson.map(t=>`<li>${Oe(t)}</li>`).join("")}</ul>
      <p class="note">Discutez de ce sc\xE9nario en groupe : quels gestes auraient \xE9vit\xE9 l'accident ? Quelles mesures l'employeur peut-il prendre (am\xE9nagement, signalisation, politique) ?</p>`,this.showScreen("#demo-end")}quitDemo(){this.mode="menu",document.body.classList.remove("demo"),X("#demo-cap").classList.add("hidden"),X("#hud").classList.add("hidden"),this.resetIdle(),this.showScreen("#menu"),this.selectTab("demo")}resetIdle(){this.world.clearExercise(),this.fl.reset(zs),this.fl.driver.visible=!0}startQuiz(){this.mode="quiz";let e=[...ru].sort(()=>Math.random()-.5).slice(0,10).map(t=>{let n=t.a.map((s,r)=>r).sort(()=>Math.random()-.5);return{...t,order:n}});this.quiz={qs:e,i:0,good:0,answers:[]},this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=X("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=this.settings.pass;this.saveResult({type:"quiz",version:bn,activityId:"quiz",name:this.settings.name||"(sans nom)",activity:"Quiz th\xE9orique",date:new Date().toISOString(),duration:0,score:s,passed:r,steps:`${e.good}/${e.qs.length}`,infractions:[]}),t.innerHTML=`<h2>R\xE9sultat du quiz</h2><div class="rep-score">${s}<small style="font-size:18px">%</small></div>
        <div class="verdict ${r?"pass":"fail"}">${r?"R\xC9USSI":"\xC0 REPRENDRE"}</div>
        <p>${e.good} bonne(s) r\xE9ponse(s) sur ${e.qs.length}.</p>
        ${this.saveReminderHtml()}
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Menu</button></div>`,X("#qz-again").onclick=()=>this.startQuiz(),X("#qz-close").onclick=()=>{this.mode="menu",this.showScreen("#menu")};return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} / ${e.qs.length}</div><div class="quiz-q">${Oe(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${Oe(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,X("#qz-quit").onclick=()=>{this.mode="menu",this.showScreen("#menu")},t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let a=+s.dataset.k===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),X("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">Mauvaise r\xE9ponse.</b> '}${Oe(n.e)}</div>`,X("#qz-next").classList.remove("hidden")})),X("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}updateHud(){let e=this.fl,t=performance.now();X("#g-stab").style.width=`${Math.min(100,e.stability*100)}%`,X("#g-stab").style.background=e.stability>.85?"var(--bad)":e.stability>.6?"var(--accent)":"var(--good)",X("#g-stab-txt").textContent=`\xB7 lat. ${e.latAcc.toFixed(1)}/${e.aLatLimit.toFixed(1)} m/s\xB2 \xB7 avant ${Math.round((e.fwdRatio||0)*100)} %`;let n=X("#warn"),s=this.mode==="play"?this.safety.warn:null;if(n.classList.toggle("hidden",!s),s&&(n.textContent="\u26A0 "+s),t-this.lastHud<90){this.drawMinimap();return}this.lastHud=t,X("#g-speed").textContent=e.speedKmh.toFixed(1);let r=X("#g-dir"),a=this.pupAbs&&this.gear?this.gear:e.v>.05?"AV":e.v<-.05?"AR":"N";r.textContent=a,r.className="dir "+(a==="AV"?"f":a==="AR"?"r":""),X("#g-fork").textContent=`${e.forkY.toFixed(2)} m`,X("#g-tilt").textContent=`${(e.tilt*180/Math.PI).toFixed(1)}\xB0 ${e.tilt>.005?"\u21B6":e.tilt<-.005?"\u21B7":"\u2014"}`;let o=ms(e.forkY);if(X("#g-load").innerHTML=e.carried?`<span class="${e.carried.mass>o?"bad":""}">${e.carried.mass} kg</span>`:"\u2014",X("#g-forkbar").style.height=`${Math.max(2,e.forkY/4.5*100)}%`,X("#st-belt").classList.toggle("on",e.belt),X("#st-engine").classList.toggle("on",e.engineOn),X("#st-park").classList.toggle("on",!e.parkBrake),X("#st-park").textContent=e.parkBrake?"\u{1F17F}\uFE0F Frein serr\xE9":"\u{1F17F}\uFE0F Frein libre",this.mode==="play"){X("#score").textContent=this.safety.score,X("#timer").textContent=Aa(this.elapsed);let c=this.steps[this.stepIdx];X("#ex-title").textContent=this.ex.title,X("#step-count").textContent=this.ex.free?"":`\xC9tape ${Math.min(this.stepIdx+1,this.steps.length)} / ${this.steps.length}`,X("#step-text").textContent=c?c.text:this.ex.free?"Pratique libre":"Exercice termin\xE9 !",X("#step-hint").textContent=this.data.hint||"",X("#step-bar").style.width=`${this.stepIdx/this.steps.length*100}%`}if(this.drawMinimap(),this.ctrlVisible&&this.mode==="play"){this.padConnected()!==this.ctrlPad&&this.renderControls();for(let c of this.ctrlRows||[])c.el.classList.toggle("on",c.codes.some(l=>this.input.keys.has(l)))}}drawMinimap(){let e=X("#minimap");if(!e||e.offsetParent===null)return;let t=e.getContext("2d"),n=e.width,s=e.height,r=n/240,a=n/62,o=s/36,c=d=>(d+31)*a,l=d=>(15-d)*o;t.clearRect(0,0,n,s),t.fillStyle="#2a333d",t.fillRect(c(-30),l(14),60*a,34*o);let h=(d,p)=>{t.fillStyle=p,t.fillRect(c(d.minX),l(d.maxZ),(d.maxX-d.minX)*a,(d.maxZ-d.minZ)*o)};h(dn.walkway,"#2e9e4f"),dn.horn.forEach(d=>h(d,"rgba(242,194,0,.5)")),h(dn.parking,"rgba(242,194,0,.25)");for(let d of Object.values(Ye.rows))h({minX:Ye.x0,maxX:Ye.x0+Ye.bays*Ye.bayW,minZ:Math.min(d.zFront,d.zBack),maxZ:Math.max(d.zFront,d.zBack)},"#1f4fa8");if(h({minX:18,maxX:20.5,minZ:-16,maxZ:-4.6},"#777"),this.data&&this.data.zone&&this.data.zone.minX!==void 0&&h(this.data.zone,"rgba(46,204,113,.6)"),this.data&&this.data.bay&&h(this.data.bay,"rgba(46,204,113,.8)"),this.data&&this.data.cps){let d=this.steps&&this.steps[this.stepIdx];for(let p of this.data.cps)t.fillStyle=p.ring.material.color.getStyle(),t.beginPath(),t.arc(c(p.x),l(p.z),(p.ring.material.color.getHex()===15844367?4.5:2.5)*r,0,Math.PI*2),t.fill()}for(let d of this.world.pallets)t.fillStyle="#c49a63",t.fillRect(c(d.x)-2*r,l(d.z)-2*r,4*r,4*r);for(let d of this.world.pedestrians)t.fillStyle="#ff7a00",t.beginPath(),t.arc(c(d.x),l(d.z),2.8*r,0,Math.PI*2),t.fill();let u=this.fl;t.save(),t.translate(c(u.x),l(u.z)),t.rotate(u.h),t.fillStyle="#f5b800",t.scale(r,r),t.strokeStyle="#111",t.lineWidth=1,t.beginPath(),t.moveTo(0,-7),t.lineTo(4.5,5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.stroke(),t.restore()}showScreen(e){Mn(".screen").forEach(t=>t.classList.add("hidden")),e&&X(e).classList.remove("hidden"),e&&e!=="#pause"&&X("#hud").classList.add("hidden"),this.input.enabled=!e}selectTab(e){Mn(".tabs button").forEach(t=>t.classList.toggle("active",t.dataset.tab===e)),Mn(".tab").forEach(t=>t.classList.toggle("active",t.id==="tab-"+e))}bindUI(){Mn(".tabs button").forEach(t=>t.addEventListener("click",()=>this.selectTab(t.dataset.tab))),document.body.addEventListener("click",t=>{let n=t.target.closest("[data-act]");if(!n)return;this.sfx.init();let s=n.dataset.act;switch(s){case"camera":case"mute":case"pause":case"controls":this.action(s);break;case"resume":this.resume();break;case"restart":this.startExercise();break;case"finish":this.finish();break;case"menu":this.mode="menu",this.resetIdle(),this.showScreen("#menu");break;case"print":window.print();break;case"demo-skip":this.nextRun();break;case"demo-quit":this.quitDemo();break;case"xp-start":this.explorer.start(n.dataset.part);break;case"xq-start":this.explorer.startQuiz(10);break;case"export-dossier":this.exportDossier();break;case"import-dossier":X("#file-student").click();break;case"progress-report":this.needName()||this.showPrintable(this.progressReportHtml(Kt(this.settings.name),this.records.forStudent(this.settings.name)));break;case"import-class":X("#file-class").click();break;case"cls-report":{let r=this.records.cls[+n.dataset.i];this.showPrintable(this.progressReportHtml(r.student,r.attempts,r.status));break}case"cls-csv":this.classCsv(!1);break;case"cls-csv-detail":this.classCsv(!0);break;case"cls-print":this.showPrintable(this.records.cls.map(r=>this.progressReportHtml(r.student,r.attempts,r.status)).join('<div class="page-break"></div>')||"<p>Aucun dossier import\xE9.</p>");break;case"cls-clear":confirm("Retirer tous les dossiers import\xE9s de l'espace enseignant (les fichiers des \xE9l\xE8ves ne sont pas touch\xE9s) ?")&&(this.records.clearClass(),this.renderTracking());break;case"goto-hist":this.selectTab("hist");break;case"focus-name":{let r=X("#student");r.scrollIntoView({block:"center"}),r.focus(),r.classList.add("flash"),setTimeout(()=>r.classList.remove("flash"),1500);break}case"xp-back":this.explorer.exit();break;case"xp-prev":this.explorer.select(this.explorer.idx-1);break;case"xp-next":this.explorer.select(this.explorer.idx+1);break;case"xp-anim":this.explorer.toggleAnim();break;case"demo-replay":this.startDemo(this.demo);break;case"demo-menu":this.quitDemo();break}}),X("#insp-submit").addEventListener("click",()=>this.submitInspection()),X("#insp-cancel").addEventListener("click",()=>{this.mode="menu",this.showScreen("#menu")}),X("#brief-go").addEventListener("click",()=>this.startExercise()),X("#brief-back").addEventListener("click",()=>{this.mode="menu",this.showScreen("#menu")}),X("#quiz-start").addEventListener("click",()=>this.startQuiz());let e=X("#student");e.value=this.settings.name,e.addEventListener("input",()=>{this.settings.name=e.value.trim(),this.saveSettings(),this.renderTracking(),this.buildExerciseCards()}),X("#opt-inspection").addEventListener("change",t=>{this.settings.inspection=t.target.checked,this.saveSettings()}),X("#opt-sound").addEventListener("change",t=>{this.settings.sound=t.target.checked,this.sfx.setMuted(!t.target.checked),this.saveSettings(),this.syncSettingsUI()}),X("#opt-touch").addEventListener("change",t=>{this.settings.touch=t.target.checked,this.saveSettings(),this.applyTouch()}),X("#opt-quality").addEventListener("change",t=>{this.settings.quality=t.target.value,this.saveSettings(),this.applyQuality()}),X("#opt-pass").addEventListener("change",t=>{this.settings.pass=ht(+t.target.value||75,0,100),this.saveSettings()}),X("#hist-csv").addEventListener("click",()=>this.exportCsv()),X("#hist-clear").addEventListener("click",()=>{let t=this.records.list.filter(n=>!this.records.exported.has(n.id)).length;confirm(`Effacer TOUS les r\xE9sultats enregistr\xE9s sur ce poste ?${t?`

\u26A0 ${t} r\xE9sultat(s) n'ont jamais \xE9t\xE9 export\xE9s et seront perdus.`:""}`)&&(this.records.clearLocal(),this.renderTracking(),this.buildExerciseCards())}),X("#file-student").addEventListener("change",t=>{this.importDossier(t.target.files),t.target.value=""}),X("#file-class").addEventListener("change",t=>{this.importClass(t.target.files),t.target.value=""}),X("#save-badge").addEventListener("click",()=>this.exportDossier()),this.syncSettingsUI()}syncSettingsUI(){X("#opt-inspection").checked=this.settings.inspection,X("#opt-sound").checked=this.settings.sound,X("#opt-touch").checked=this.settings.touch,X("#opt-quality").value=this.settings.quality,X("#opt-pass").value=this.settings.pass,X("#mute-btn").textContent=this.settings.sound?"\u{1F50A}":"\u{1F507}"}saveSettings(){Ra.set("settings",this.settings)}applyTouch(){let e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",this.settings.touch||e)}applyQuality(){let e=this.settings.quality==="low";this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,e?1:2)),this.renderer.shadowMap.enabled=!e,this.scene.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})}buildDiscover(){let e=`<div class="disc-intro"><h2>Qu'est-ce qu'un chariot \xE9l\xE9vateur ?</h2>${Kh.map(t=>`<p>${Oe(t)}</p>`).join("")}
      <div class="disc-actions">
        <button class="primary big" data-act="xp-start" data-part="chassis">\u{1F50D} Explorer le chariot en 3D, pi\xE8ce par pi\xE8ce</button>
        <button class="big" data-act="xq-start">\u{1F3AF} Activit\xE9 not\xE9e : identifier 10 pi\xE8ces</button>
      </div>
      <p class="note">Dans l'exploration : cliquez sur une pi\xE8ce ou choisissez-la dans la liste \xB7 glisser = tourner autour \xB7 molette = zoom \xB7 \u2190 \u2192 = pi\xE8ce pr\xE9c\xE9dente / suivante.</p></div>
      <h2>Nomenclature des pi\xE8ces</h2>`;for(let t of Ma){e+=`<h3 class="disc-cat">${Oe(t)}</h3><div class="disc-grid">`;for(let n of Rt.filter(s=>s.cat===t))e+=`<div class="disc-item"><div class="disc-head"><b>${Oe(n.name)}</b><button class="mini" data-act="xp-start" data-part="${n.id}">Voir en 3D</button></div><p>${Oe(n.desc)}</p>${n.sim?`<p class="disc-sim">\u{1F3AE} ${Oe(n.sim)}</p>`:""}</div>`;e+="</div>"}X("#discover").innerHTML=e}buildMenu(){this.buildDiscover(),Mn(".app-version").forEach(e=>{e.textContent=`v${bn}`}),this.buildExerciseCards(),X("#demo-list").innerHTML=Gs.map((e,t)=>`<div class="card"><h3>${e.icon} ${Oe(e.title)}</h3><div class="meta">${Oe(e.summary)}</div>
      <ul>${e.lesson.slice(0,2).map(n=>`<li>${Oe(n)}</li>`).join("")}</ul><button class="primary" data-demo="${t}">\u25B6 Voir la d\xE9monstration</button></div>`).join(""),Mn("[data-demo]").forEach(e=>e.addEventListener("click",()=>this.startDemo(Gs[+e.dataset.demo]))),X("#theory").innerHTML=au.map(e=>`<h3>${Oe(e.t)}</h3><ul>${e.p.map(t=>`<li>${Oe(t)}</li>`).join("")}</ul>`).join("")+`<h3>Bar\xE8me du simulateur</h3><table class="rules-table">${Object.values(Hs).map(e=>`<tr><td><b>${Oe(e.label)}</b><div class="rep-why">${Oe(e.why)}</div></td><td>${e.critical?'<b class="bad">\xC9chec</b>':"\u2212"+e.pts}</td></tr>`).join("")}</table>`,this.renderTracking(),this.buildStabilityCalc()}buildStabilityCalc(){let e=document.createElement("div");e.className="calc",e.innerHTML=`<h3>Calculateur de stabilit\xE9</h3>
      <p class="note">M\xEAmes \xE9quations que le simulateur. Chariot de 3 900 kg (dont tablier 300 kg), centre de gravit\xE9 \xE0 vide \xE0 0,70 m de haut et 0,85 m derri\xE8re l'essieu avant ; charge au centre de charge de 600 mm (0,6 m devant le talon des fourches).</p>
      <div class="calc-in">
        <label>Masse de la charge (kg)<input type="number" id="c-m" value="800" min="0" max="3500" step="50"></label>
        <label>Hauteur des fourches (m)<input type="number" id="c-h" value="0.15" min="0" max="4.5" step="0.05"></label>
        <label>Vitesse (km/h)<input type="number" id="c-v" value="8" min="0" max="15" step="0.5"></label>
        <label>Rayon du virage (m)<input type="number" id="c-r" value="3" min="0.5" max="30" step="0.5"></label>
        <label>Freinage (m/s\xB2)<input type="number" id="c-a" value="2" min="0" max="6" step="0.5"></label>
      </div>
      <div id="c-out"></div>`,X("#theory").appendChild(e);let t=()=>{let n=+X("#c-m").value||0,s=+X("#c-h").value||0,r=+X("#c-v").value||0,a=Math.max(.5,+X("#c-r").value||1),o=+X("#c-a").value||0,c=n>0?{m:n,h:s-.07+.15+.45,z:.5+.6}:null,l=da(s,c),h=r/3.6,u=h*h/a,d=u/l.aLatLimit,p=Math.sqrt(l.aLatLimit*a)*3.6,g=Bs(l,0),x=Bs(l,o),m=S=>`${Math.round(S*100)} %`,f=S=>S>=1?'<b class="bad">BASCULEMENT</b>':S>.8?'<b class="warn">Limite</b>':'<b class="good">Stable</b>';X("#c-out").innerHTML=`<table class="rules-table">
        <tr><td>Masse totale (chariot + charge)</td><td>${Math.round(l.m)} kg</td></tr>
        <tr><td>Hauteur du centre de gravit\xE9 combin\xE9</td><td>${l.hc.toFixed(2)} m</td></tr>
        <tr><td>Distance du centre de gravit\xE9 au c\xF4t\xE9 du triangle de stabilit\xE9</td><td>${(l.dLat*100).toFixed(0)} cm</td></tr>
        <tr><td><b>Lat\xE9ral</b> \u2014 acc\xE9l\xE9ration limite a = g \xD7 d \xF7 h</td><td>${l.aLatLimit.toFixed(2)} m/s\xB2</td></tr>
        <tr><td>Acc\xE9l\xE9ration centrifuge dans ce virage a = v\xB2 \xF7 R</td><td>${u.toFixed(2)} m/s\xB2 (${m(d)}) ${f(d)}</td></tr>
        <tr><td>Vitesse maximale dans ce virage avant renversement</td><td><b>${p.toFixed(1)} km/h</b></td></tr>
        <tr><td><b>Vers l'avant</b> \u2014 moment de la charge \xF7 moment du contrepoids, \xE0 l'arr\xEAt</td><td>${m(g)} ${f(g)}</td></tr>
        <tr><td>M\xEAme rapport pendant un freinage de ${o} m/s\xB2</td><td>${m(x)} ${f(x)}</td></tr>
      </table>
      <p class="note">Essayez : levez la charge \xE0 3 m (la vitesse maximale en virage chute), ou mettez 2 900 kg (le chariot bascule vers l'avant m\xEAme \xE0 l'arr\xEAt). Valeurs p\xE9dagogiques : la vraie stabilit\xE9 d\xE9pend du mod\xE8le de chariot, des pneus et du sol.</p>`};e.querySelectorAll("input").forEach(n=>n.addEventListener("input",t)),t()}buildExerciseCards(){let e=this.settings.name?this.records.forStudent(this.settings.name):[];X("#ex-list").innerHTML=Vs.map((t,n)=>{let s=e.filter(a=>a.activityId===t.id||a.activity===t.title),r=s.reduce((a,o)=>{var c;return Math.max(a,(c=o.score)!=null?c:-1)},-1);return`<div class="card"><h3>${Oe(t.title)}</h3><div class="meta"><span class="tag">${Oe(t.level)}</span><span class="tag">${Oe(t.duration)}</span>${t.pedestrians?'<span class="tag">pi\xE9tons</span>':""}</div>
        <ul>${t.goals.map(a=>`<li>${Oe(a)}</li>`).join("")}</ul>${r>=0?`<div class="best">${s.some(a=>a.passed)?"\u2714 R\xE9ussi \xB7 ":""}Meilleur score : ${r}/100 \xB7 ${s.length} essai(s)</div>`:""}
        <button class="primary" data-ex="${n}">Commencer</button></div>`}).join(""),Mn("[data-ex]").forEach(t=>t.addEventListener("click",()=>{this.sfx.init(),this.prepareExercise(Vs[+t.dataset.ex])}))}exportCsv(){var a;let e=this.records.list,t=o=>`"${String(o).replace(/"/g,'""')}"`,n=[["Date","\xC9l\xE8ve","Activit\xE9","Score","R\xE9sultat","Dur\xE9e (s)","\xC9tapes","Infractions"].map(t).join(";")];for(let o of e)n.push([o.date,o.name,o.activity,(a=o.score)!=null?a:"",o.type==="demo"?"Vue":o.passed?"R\xE9ussi":"\xC0 reprendre",o.duration,o.steps,(o.infractions||[]).map(c=>`${c.label} (-${c.pts})`).join(" | ")].map(t).join(";"));let s=new Blob(["\uFEFF"+n.join(`
`)],{type:"text/csv;charset=utf-8"}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=`resultats-chariot-${new Date().toISOString().slice(0,10)}.csv`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3)}};window.addEventListener("DOMContentLoaded",()=>{try{window.app=new Zl}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer le simulateur (WebGL requis). "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
