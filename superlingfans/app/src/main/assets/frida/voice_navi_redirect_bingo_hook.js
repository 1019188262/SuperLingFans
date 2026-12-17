"use strict";(()=>{var ps=Object.defineProperty;var fs=(t,e)=>{for(var n in e)ps(t,n,{get:e[n],enumerable:!0})};var Ce=[],we=[],gn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=gn.length;t<e;++t)Ce[t]=gn[t],we[gn.charCodeAt(t)]=t;we[45]=62;we[95]=63;function hs(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function _s(t,e,n){return(e+n)*3/4-n}function _o(t){let e=hs(t),n=e[0],r=e[1],o=new Uint8Array(_s(t,n,r)),i=0,s=r>0?n-4:n,c;for(c=0;c<s;c+=4){let a=we[t.charCodeAt(c)]<<18|we[t.charCodeAt(c+1)]<<12|we[t.charCodeAt(c+2)]<<6|we[t.charCodeAt(c+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=we[t.charCodeAt(c)]<<2|we[t.charCodeAt(c+1)]>>4;o[i++]=a&255}if(r===1){let a=we[t.charCodeAt(c)]<<10|we[t.charCodeAt(c+1)]<<4|we[t.charCodeAt(c+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function ms(t){return Ce[t>>18&63]+Ce[t>>12&63]+Ce[t>>6&63]+Ce[t&63]}function gs(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(ms(i))}return r.join("")}function yn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(gs(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Ce[i>>2]+Ce[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Ce[i>>10]+Ce[i>>4&63]+Ce[i<<2&63]+"=")}return r.join("")}function pt(t,e,n,r,o){let i,s,c=o*8-r-1,a=(1<<c)-1,l=a>>1,d=-7,p=n?o-1:0,f=n?-1:1,u=t[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=c;d>0;)i=i*256+t[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+p],p+=f,d-=8;if(i===0)i=1-l;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-l}return(u?-1:1)*s*Math.pow(2,i-r)}function bn(t,e,n,r,o,i){let s,c,a,l=i*8-o-1,d=(1<<l)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(c=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+p>=1?e+=f/a:e+=f*Math.pow(2,1-p),e*a>=2&&(s++,a/=2),s+p>=d?(c=0,s=d):s+p>=1?(c=(e*a-1)*Math.pow(2,o),s=s+p):(c=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=c&255,u+=_,c/=256,o-=8;for(s=s<<o|c,l+=o;l>0;)t[n+u]=s&255,u+=_,s/=256,l-=8;t[n+u-_]|=h*128}var vs={INSPECT_MAX_BYTES:50},vn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Oe(t){if(t>vn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return In(t)}return bo(t,e,n)}g.poolSize=8192;function bo(t,e,n){if(typeof t=="string")return Ss(t,e);if(ArrayBuffer.isView(t))return ws(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Sn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=Is(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return bo(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function vo(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Es(t,e,n){return vo(t),t<=0?Oe(t):e!==void 0?typeof n=="string"?Oe(t).fill(e,n):Oe(t).fill(e):Oe(t)}g.alloc=function(t,e,n){return Es(t,e,n)};function In(t){return vo(t),Oe(t<0?0:An(t)|0)}g.allocUnsafe=function(t){return In(t)};g.allocUnsafeSlow=function(t){return In(t)};function Ss(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Eo(t,e)|0,r=Oe(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function En(t){let e=t.length<0?0:An(t.length)|0,n=Oe(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function ws(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Sn(e.buffer,e.byteOffset,e.byteLength)}return En(t)}function Sn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function Is(t){if(g.isBuffer(t)){let e=An(t.length)|0,n=Oe(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Oe(0):En(t);if(t.type==="Buffer"&&Array.isArray(t.data))return En(t.data)}function An(t){if(t>=vn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+vn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Eo(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return wn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return xo(t).length;default:if(o)return r?-1:wn(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=Eo;function As(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Ps(this,e,n);case"utf8":case"utf-8":return wo(this,e,n);case"ascii":return Os(this,e,n);case"latin1":case"binary":return js(this,e,n);case"base64":return Ls(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Rs(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function Ge(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)Ge(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)Ge(this,n,n+3),Ge(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)Ge(this,n,n+7),Ge(this,n+1,n+6),Ge(this,n+2,n+5),Ge(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?wo(this,0,e):As.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=vs.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,c=r-n,a=Math.min(s,c),l=this.slice(o,i),d=e.slice(n,r);for(let p=0;p<a;++p)if(l[p]!==d[p]){s=l[p],c=d[p];break}return s<c?-1:c<s?1:0};function So(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:mo(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):mo(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function mo(t,e,n,r,o){let i=1,s=t.length,c=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,c/=2,n/=2}function a(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let l;if(o){let d=-1;for(l=n;l<s;l++)if(a(t,l)===a(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===c)return d*i}else d!==-1&&(l-=l-d),d=-1}else for(n+c>s&&(n=s-c),l=n;l>=0;l--){let d=!0;for(let p=0;p<c;p++)if(a(t,l+p)!==a(e,p)){d=!1;break}if(d)return l}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return So(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return So(this,e,n,r,!1)};function Ns(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let c=parseInt(e.substr(s*2,2),16);if(Number.isNaN(c))return s;t[n+s]=c}return s}function Ts(t,e,n,r){return Ft(wn(e,t.length-n),t,n,r)}function Cs(t,e,n,r){return Ft(Bs(e),t,n,r)}function ks(t,e,n,r){return Ft(xo(e),t,n,r)}function xs(t,e,n,r){return Ft(zs(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Ns(this,e,n,r);case"utf8":case"utf-8":return Ts(this,e,n,r);case"ascii":case"latin1":case"binary":return Cs(this,e,n,r);case"base64":return ks(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return xs(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Ls(t,e,n){return e===0&&n===t.length?yn(t):yn(t.slice(e,n))}function wo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,c=i>239?4:i>223?3:i>191?2:1;if(o+c<=n){let a,l,d,p;switch(c){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(p=(i&31)<<6|a&63,p>127&&(s=p));break;case 3:a=t[o+1],l=t[o+2],(a&192)===128&&(l&192)===128&&(p=(i&15)<<12|(a&63)<<6|l&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:a=t[o+1],l=t[o+2],d=t[o+3],(a&192)===128&&(l&192)===128&&(d&192)===128&&(p=(i&15)<<18|(a&63)<<12|(l&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,c=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=c}return Ms(r)}var go=4096;function Ms(t){let e=t.length;if(e<=go)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=go));return n}function Os(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function js(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Ps(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Js[t[i]];return o}function Rs(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function ue(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ft(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ft(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ft(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ft(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),pt(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),pt(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),pt(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),pt(this,e,!1,52,8)};function ge(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;ge(this,e,n,r,c,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;ge(this,e,n,r,c,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Io(t,e,n,r,o){ko(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Ao(t,e,n,r,o){ko(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return Io(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return Ao(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ge(this,e,n,r,a-1,-a)}let i=0,s=1,c=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&c===0&&this[n+i-1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ge(this,e,n,r,a-1,-a)}let i=r-1,s=1,c=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&c===0&&this[n+i+1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ge(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return Io(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return Ao(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function No(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function To(t,e,n,r,o){return e=+e,n=n>>>0,o||No(t,e,n,4,34028234663852886e22,-34028234663852886e22),bn(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return To(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return To(this,e,n,!1,r)};function Co(t,e,n,r,o){return e=+e,n=n>>>0,o||No(t,e,n,8,17976931348623157e292,-17976931348623157e292),bn(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return Co(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return Co(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),c=s.length;if(c===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%c]}return this};var Xe={};function Nn(t,e,n){Xe[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Nn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Nn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Nn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=yo(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=yo(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function yo(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Fs(t,e,n){et(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&ft(e,t.length-(n+1))}function ko(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",c;throw i>3?e===0||e===BigInt(0)?c=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:c=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:c=`>= ${e}${s} and <= ${n}${s}`,new Xe.ERR_OUT_OF_RANGE("value",c,t)}Fs(r,o,i)}function et(t,e){if(typeof t!="number")throw new Xe.ERR_INVALID_ARG_TYPE(e,"number",t)}function ft(t,e,n){throw Math.floor(t)!==t?(et(t,n),new Xe.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new Xe.ERR_BUFFER_OUT_OF_BOUNDS:new Xe.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Ds=/[^+/0-9A-Za-z-_]/g;function Us(t){if(t=t.split("=")[0],t=t.trim().replace(Ds,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function wn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Bs(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function zs(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function xo(t){return _o(Us(t))}function Ft(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Js=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var nn={};fs(nn,{ArtMethod:()=>qt,ArtStackVisitor:()=>ir,DVM_JNI_ENV_OFFSET_SELF:()=>Yo,HandleVector:()=>vt,VariableSizedHandleScope:()=>Et,backtrace:()=>vr,deoptimizeBootImage:()=>Ar,deoptimizeEverything:()=>Ir,deoptimizeMethod:()=>wr,ensureClassInitialized:()=>ul,getAndroidApiLevel:()=>oe,getAndroidVersion:()=>St,getApi:()=>$,getArtApexVersion:()=>fr,getArtClassSpec:()=>_r,getArtFieldSpec:()=>en,getArtMethodSpec:()=>ve,getArtThreadFromEnv:()=>tn,getArtThreadSpec:()=>rt,makeArtClassLoaderVisitor:()=>br,makeArtClassVisitor:()=>yr,makeMethodMangler:()=>od,makeObjectVisitorPredicate:()=>Tr,revertGlobalPatches:()=>Er,translateMethod:()=>id,withAllArtThreadsSuspended:()=>gr,withRunnableArtThread:()=>Ie});var{pageSize:Tn,pointerSize:Vs}=Process,Cn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Tn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Tn){let{free:i}=this,s=i.length,c=o?null:ptr(n-1);for(let a=0;a!==s;a++){let l=i[a],d=r||this._isSliceNear(l,e),p=o||l.and(c).isNull();if(d&&p)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Tn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Lo(o.sub(e)),c=Lo(o.sub(r));return s.compare(i)<=0&&c.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Lo(t){let e=Vs===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function kn(t){return new Cn(t)}function _e(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Dt={v1_0:805371904,v1_2:805372416},Ut={canTagObjects:1},{pointerSize:Gs}=Process,$s={exceptions:"propagate"};function je(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}je.prototype.deallocate=ht(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});je.prototype.getLoadedClasses=ht(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);_e("EnvJvmti::getLoadedClasses",r)});je.prototype.iterateOverInstancesOfClass=ht(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);_e("EnvJvmti::iterateOverInstancesOfClass",i)});je.prototype.getObjectsWithTags=ht(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);_e("EnvJvmti::getObjectsWithTags",s)});je.prototype.addCapabilities=ht(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function ht(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Gs).readPointer(),e,n,$s));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Pe(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),c=e(s,o);if(c!==null)return c;r=s.next,o=s}return null}function he(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function b(t,e){this.handle=t,this.vm=e}var Bt=Process.pointerSize,Be=2,Hs=28,Zs=34,qs=37,Ws=40,Ks=43,Qs=46,Ys=49,Xs=52,ea=55,ta=58,na=61,ra=64,oa=67,ia=70,sa=73,aa=76,ca=79,la=82,da=85,ua=88,pa=91,fa=114,ha=117,_a=120,ma=123,ga=126,ya=129,ba=132,va=135,Ea=138,Sa=141,wa=95,Ia=96,Aa=97,Na=98,Ta=99,Ca=100,ka=101,xa=102,La=103,Ma=104,Oa=105,ja=106,Pa=107,Ra=108,Fa=109,Da=110,Ua=111,Ba=112,za=145,Ja=146,Va=147,Ga=148,$a=149,Ha=150,Za=151,qa=152,Wa=153,Ka=154,Qa=155,Ya=156,Xa=157,ec=158,tc=159,nc=160,rc=161,oc=162,ic={pointer:Zs,uint8:qs,int8:Ws,uint16:Ks,int16:Qs,int32:Ys,int64:Xs,float:ea,double:ta,void:na},sc={pointer:ra,uint8:oa,int8:ia,uint16:sa,int16:aa,int32:ca,int64:la,float:da,double:ua,void:pa},ac={pointer:fa,uint8:ha,int8:_a,uint16:ma,int16:ga,int32:ya,int64:ba,float:va,double:Ea,void:Sa},cc={pointer:wa,uint8:Ia,int8:Aa,uint16:Na,int16:Ta,int32:Ca,int64:ka,float:xa,double:La},lc={pointer:Ma,uint8:Oa,int8:ja,uint16:Pa,int16:Ra,int32:Fa,int64:Da,float:Ua,double:Ba},dc={pointer:za,uint8:Ja,int8:Va,uint16:Ga,int16:$a,int32:Ha,int64:Za,float:qa,double:Wa},uc={pointer:Ka,uint8:Qa,int8:Ya,uint16:Xa,int16:ec,int32:tc,int64:nc,float:rc,double:oc},Oo={exceptions:"propagate"},xn=null,zn=[];b.dispose=function(t){zn.forEach(t.deleteGlobalRef,t),zn=[]};function $e(t){return zn.push(t),t}function zt(t){return xn===null&&(xn=t.handle.readPointer()),xn}function x(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(zt(this).add(t*Bt).readPointer(),e,n,Oo));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}b.prototype.getVersion=x(4,"int32",["pointer"],function(t){return t(this.handle)});b.prototype.findClass=x(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});b.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,pc(this.vm,e)),o};function pc(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}b.prototype.fromReflectedMethod=x(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.fromReflectedField=x(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.toReflectedMethod=x(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.getSuperclass=x(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.isAssignableFrom=x(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.toReflectedField=x(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.throw=x(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.exceptionOccurred=x(15,"pointer",["pointer"],function(t){return t(this.handle)});b.prototype.exceptionDescribe=x(16,"void",["pointer"],function(t){t(this.handle)});b.prototype.exceptionClear=x(17,"void",["pointer"],function(t){t(this.handle)});b.prototype.pushLocalFrame=x(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.popLocalFrame=x(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.newGlobalRef=x(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.deleteGlobalRef=x(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});b.prototype.deleteLocalRef=x(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});b.prototype.isSameObject=x(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.newLocalRef=x(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.allocObject=x(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getObjectClass=x(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.isInstanceOf=x(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.getMethodId=x(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getFieldId=x(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getIntField=x(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});b.prototype.getStaticMethodId=x(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getStaticFieldId=x(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getStaticIntField=x(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});b.prototype.getStringLength=x(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getStringChars=x(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseStringChars=x(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});b.prototype.newStringUtf=x(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});b.prototype.getStringUtfChars=x(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseStringUtfChars=x(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});b.prototype.getArrayLength=x(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.newObjectArray=x(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.getObjectArrayElement=x(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});b.prototype.setObjectArrayElement=x(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});b.prototype.newBooleanArray=x(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newByteArray=x(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newCharArray=x(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newShortArray=x(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newIntArray=x(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newLongArray=x(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newFloatArray=x(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newDoubleArray=x(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.getBooleanArrayElements=x(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getByteArrayElements=x(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getCharArrayElements=x(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getShortArrayElements=x(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getIntArrayElements=x(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getLongArrayElements=x(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getFloatArrayElements=x(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getDoubleArrayElements=x(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseBooleanArrayElements=x(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseByteArrayElements=x(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseCharArrayElements=x(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseShortArrayElements=x(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseIntArrayElements=x(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseLongArrayElements=x(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseFloatArrayElements=x(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.releaseDoubleArrayElements=x(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Be)});b.prototype.getByteArrayRegion=x(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setBooleanArrayRegion=x(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setByteArrayRegion=x(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setCharArrayRegion=x(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setShortArrayRegion=x(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setIntArrayRegion=x(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setLongArrayRegion=x(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setFloatArrayRegion=x(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setDoubleArrayRegion=x(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.registerNatives=x(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.monitorEnter=x(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.monitorExit=x(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getDirectBufferAddress=x(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getObjectRefType=x(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Mo=new Map;function Jt(t,e,n,r){return Vn(this,"p",hc,t,e,n,r)}function Jn(t,e,n,r){return Vn(this,"v",_c,t,e,n,r)}function fc(t,e,n,r){return Vn(this,"n",mc,t,e,n,r)}function Vn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let c=[r,e,o].concat(i).join("|"),a=Mo.get(c);return a===void 0&&(a=n(t,r,o,i,Oo),Mo.set(c,a)),a}function hc(t,e,n,r,o){return new NativeFunction(zt(t).add(e*Bt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function _c(t,e,n,r,o){return new NativeFunction(zt(t).add(e*Bt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function mc(t,e,n,r,o){return new NativeFunction(zt(t).add(e*Bt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}b.prototype.constructor=function(t,e){return Jn.call(this,Hs,"pointer",t,e)};b.prototype.vaMethod=function(t,e,n){let r=ic[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Jn.call(this,r,t,e,n)};b.prototype.nonvirtualVaMethod=function(t,e,n){let r=sc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return fc.call(this,r,t,e,n)};b.prototype.staticVaMethod=function(t,e,n){let r=ac[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Jn.call(this,r,t,e,n)};b.prototype.getField=function(t){let e=cc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Jt.call(this,e,t,[])};b.prototype.getStaticField=function(t){let e=dc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Jt.call(this,e,t,[])};b.prototype.setField=function(t){let e=lc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Jt.call(this,e,"void",[t])};b.prototype.setStaticField=function(t){let e=uc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Jt.call(this,e,"void",[t])};var Ln=null;b.prototype.javaLangClass=function(){if(Ln===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Ln={handle:$e(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Ln};var Mn=null;b.prototype.javaLangObject=function(){if(Mn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Mn={handle:$e(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Mn};var On=null;b.prototype.javaLangReflectConstructor=function(){if(On===null){let t=this.findClass("java/lang/reflect/Constructor");try{On={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return On};var jn=null;b.prototype.javaLangReflectMethod=function(){if(jn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);jn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return jn};var Pn=null;b.prototype.javaLangReflectField=function(){if(Pn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Pn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Pn};var Rn=null;b.prototype.javaLangReflectTypeVariable=function(){if(Rn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Rn={handle:$e(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Rn};var Fn=null;b.prototype.javaLangReflectWildcardType=function(){if(Fn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Fn={handle:$e(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Fn};var Dn=null;b.prototype.javaLangReflectGenericArrayType=function(){if(Dn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Dn={handle:$e(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Dn};var Un=null;b.prototype.javaLangReflectParameterizedType=function(){if(Un===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Un={handle:$e(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Un};var Bn=null;b.prototype.javaLangString=function(){if(Bn===null){let t=this.findClass("java/lang/String");try{Bn={handle:$e(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Bn};b.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};b.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};b.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};b.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};b.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};b.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};b.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var jo=65542,tt=Process.pointerSize,Gn=Process.getCurrentThreadId(),He=new Map,_t=new Map;function ke(t){let e=t.vm,n=null,r=null,o=null;function i(){let c=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(c.add(4*tt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(c.add(5*tt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(c.add(6*tt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(c){let a=Process.getCurrentThreadId(),l=s(a);if(l!==null)return c(l);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),He.set(a,!0)),this.link(a,d);try{return c(d)}finally{let f=a===Gn;if(f||this.unlink(a),!p&&!f){let u=He.get(a);He.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let c=Memory.alloc(tt);return _e("VM::AttachCurrentThread",n(e,c,NULL)),new b(c.readPointer(),this)},this.detachCurrentThread=function(){_e("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let c=Process.getCurrentThreadId();He.has(c)&&He.set(c,!1)},this.getEnv=function(){let c=s(Process.getCurrentThreadId());if(c!==null)return c;let a=Memory.alloc(tt),l=o(e,a,jo);if(l===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return _e("VM::GetEnv",l),new b(a.readPointer(),this)},this.tryGetEnv=function(){let c=s(Process.getCurrentThreadId());return c!==null?c:this._tryGetEnv()},this._tryGetEnv=function(){let c=this.tryGetEnvHandle(jo);return c===null?null:new b(c,this)},this.tryGetEnvHandle=function(c){let a=Memory.alloc(tt);return o(e,a,c)!==0?null:a.readPointer()},this.makeHandleDestructor=function(c){return()=>{this.perform(a=>{a.deleteGlobalRef(c)})}},this.link=function(c,a){let l=_t.get(c);l===void 0?_t.set(c,[a,1]):l[1]++},this.unlink=function(c){let a=_t.get(c);a[1]===1?_t.delete(c):a[1]--};function s(c){let a=_t.get(c);return a===void 0?null:a[0]}i.call(this)}ke.dispose=function(t){He.get(Gn)===!0&&(He.delete(Gn),t.detachCurrentThread())};var gc=4,E=Process.pointerSize,{readU32:yc,readPointer:bc,writeU32:vc,writePointer:Ec}=NativePointer.prototype,Sc=1,wc=8,Ic=16,Ht=256,Ac=524288,Nc=2097152,Qo=1073741824,Tc=524288,Cc=134217728,Po=1048576,kc=2097152,xc=268435456,Lc=268435456,Mc=0,tr=3,nr=5,pr=ptr(1).not(),Oc=2147467263,jc=4294963200,Xt=17*E,Pc=18*E,Yo=12,Rc=112,Fc=116,Dc=0,Hn=56,Ro=4,Uc=8,Bc=10,zc=12,Jc=14,Vc=28,Gc=36,$c=0,Hc=1,Zc=2,qc=3,Wc=4,Kc=5,Qc=6,Yc=7,Fo=2147483648,Xc=28,bt=3*E,el=3*E,tl=1,nl=1,Xo=he(fl),rl=he(Nl),ve=he(Cl),rt=he(kl),ol=he(xl),il=he(Ul),St=he(jl),ei=he(Pl),oe=he(Rl),fr=he(Fl),sl=he(Vl),al=Process.arch==="ia32"?kd:Cd,Y={exceptions:"propagate"},mt={},Zn=null,qn=null,ti=null,ce=null,hr=[],Zt=new Map,ni=[],Wn=null,Do=0,Uo=!1,Bo=!1,gt=null,cl=[],Kn=null,Vt=null;function $(){return Zn===null&&(Zn=ll()),Zn}function ll(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Y)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Y)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;oe()>=26?_=al(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],Y),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],Y);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],Y);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],Y);this["art::gc::Heap::GetInstances"]=function(h,m,y,v,N){_(h,m,y,0,v,N)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=$t(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Jl(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=$t(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=$t(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=$t(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],Y)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],Y);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],Y);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],Y);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:c={},optionals:a=new Set}=i,l=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],Y):a.has(u)||l.push(u)}for(let[u,_]of Object.entries(c)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||l.push(u)}if(l.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+l.join(", "));let d=Memory.alloc(E),p=Memory.alloc(gc);if(_e("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=oe(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(E).readPointer();o.artRuntime=h;let m=Xo(o),y=m.offset,v=y.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,fr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let C=h.add(y.classLinker).readPointer(),O=Tl(h,m).offset,R=C.add(O.quickResolutionTrampoline).readPointer(),M=C.add(O.quickImtConflictTrampoline).readPointer(),L=C.add(O.quickGenericJniTrampoline).readPointer(),S=C.add(O.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:C,quickResolutionTrampoline:R,quickImtConflictTrampoline:M,quickGenericJniTrampoline:L,quickToInterpreterBridgeTrampoline:S};let k=new ke(o);o.artQuickGenericJniTrampoline=Qn(L,k),o.artQuickToInterpreterBridge=Qn(S,k),o.artQuickResolutionTrampoline=Qn(R,k),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Sd(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=wd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ce=Hl(o,k),Td(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[dl(k,this.artRuntime)]),j[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],Y),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],Y),ti=r?cr:lr,o}function dl(t,e){let n=null;return t.perform(()=>{let r=$().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(E);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let c=Dt.v1_2|1073741824,a=t.tryGetEnvHandle(c);if(a===null)return;n=new je(a,t);let l=Memory.alloc(8);l.writeU64(Ut.canTagObjects),n.addCapabilities(l)!==0&&(n=null)}),n}function ul(t,e){$().flavor==="art"&&t.getClassName(e)}function pl(t){return{offset:E===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function fl(t){let e=t.vm,n=t.artRuntime,r=E===4?200:384,o=r+100*E,i=oe(),s=ei(),{isApiLevel34OrApexEquivalent:c}=t,a=null;for(let d=r;d!==o;d+=E)if(n.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||c?(f=[d-4*E],u=d-E):i>=30||s==="R"?(f=[d-3*E,d-4*E],u=d-E):i>=29?f=[d-2*E]:i>=27?f=[d-bt-3*E]:f=[d-bt-2*E];for(let _ of f){let h=_-E,m=h-E,y;c?y=m-9*E:i>=24?y=m-8*E:i>=23?y=m-7*E:y=m-4*E;let v={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(ri(n,v)!==null){a=v;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let l=fr()>=36e7;return a.offset.instrumentation=l?bl(t):_l(t),a.offset.jniIdsIndirection=wl(t),a}var hl={ia32:zo,x64:zo,arm:ml,arm64:gl};function _l(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Pe(e,hl[Process.arch],{limit:30})}function zo(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function ml(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function gl(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var yl={ia32:Jo,x64:Jo,arm:vl,arm64:El};function bl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Pe(e,yl[Process.arch],{limit:30})}function Jo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function vl(t){return null}function El(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Sl={ia32:Vo,x64:Vo,arm:Il,arm64:Al};function wl(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Pe(e,Sl[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Vo(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Il(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Al(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Nl(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${E}-${oe()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Tl(t,e){let n=ri(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function ri(t,e){if(qn!==null)return qn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=E===4?100:200,c=s+100*E,a=oe(),l=null;for(let d=s;d!==c;d+=E)if(o.add(d).readPointer().equals(i)){let f;a>=30||ei()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let u=d+f*E,_;a>=23?_=u-2*E:_=u-3*E,l={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-E,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+E}};break}return l!==null&&(qn=l),l}function _r(t){let n=null;return t.perform(r=>{let o=en(t),i=ve(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},c={artArrayLengthSize:E,artArrayEntrySize:i.size,artArrayMax:100},a=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},l=(f,u,_,h)=>{try{let m=a(f,u,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let v=0;v!==y;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;Ie(t,r,L=>{f=$()["art::JavaVMExt::DecodeGlobal"](t,L,p)});let u=Ho(r.getFieldId(p,"name","Ljava/lang/String;")),_=Ho(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,m=-1;for(let L=0;L!==256;L+=4)h===-1&&l(f,L,_,s)&&(h=L),m===-1&&l(f,L,u,s)&&(m=L);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,v=m,N=-1,C=Sr(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let L=0;L!==256;L+=4)N===-1&&l(f,L,C,c)&&(N=L);if(N===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let O=-1,M=a(f,N,c.artArrayLengthSize).length;for(let L=N;L!==256;L+=4)if(f.add(L).readU16()===M){O=L;break}if(O===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:N,sfields:y,copiedMethodsOffset:O}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),n}function Cl(t){let e=$(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Sr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),c=s.base,a=c.add(s.size),l=oe(),d=l<=21?8:E,p=Sc|wc|Ic|Ht,f=~(Qo|xc|kc)>>>0,u=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let N=i.add(v);if(u===null){let C=N.readPointer();C.compare(c)>=0&&C.compare(a)<0&&(u=v,h--)}_===null&&(N.readU32()&f)===p&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:l<=21?m+32:m+E,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function en(t){let e=oe();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function kl(t){let e=oe(),n;return t.perform(r=>{let o=tn(r),i=r.handle,s=null,c=null,a=null,l=null,d=null,p=null;for(let f=144;f!==256;f+=E)if(o.add(f).readPointer().equals(i)){c=f-6*E,d=f-4*E,p=f+2*E,e<=22&&(c-=E,s=c-E-9*8-3*4,a=f+6*E,d-=E,p-=E),l=f+9*E,e<=22&&(l+=2*E+4,E===8&&(l+=4)),e>=23&&(l+=E);break}if(l===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:c,throwLocation:a,topHandleScope:l,managedStack:d,self:p}}}),n}function xl(){return oe()>=23?{offset:{topQuickFrame:0,link:E}}:{offset:{topQuickFrame:2*E,link:0}}}var Ll={ia32:Go,x64:Go,arm:Ml,arm64:Ol};function Qn(t,e){let n;return e.perform(r=>{let o=tn(r),i=Ll[Process.arch],s=Instruction.parse(t),c=i(s);c!==null?n=o.add(c).readPointer():n=t}),n}function Go(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function Ml(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Ol(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function tn(t){return t.handle.add(E).readPointer()}function jl(){return mr("ro.build.version.release")}function Pl(){return mr("ro.build.version.codename")}function Rl(){return parseInt(mr("ro.build.version.sdk"),10)}function Fl(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let c=i[10];s.includes("@")?n.set(c,s.split("@")[1]):e=c}let r=n.get(e);return r!==void 0?parseInt(r):$o()}catch{return $o()}}function $o(){return oe()*1e7}var Yn=null,Dl=92;function mr(t){Yn===null&&(Yn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],Y));let e=Memory.alloc(Dl);return Yn(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ie(t,e,n){let r=il(t,e),o=tn(e).toString();if(mt[o]=n,r(e.handle),mt[o]!==void 0)throw delete mt[o],new Error("Unable to perform state transition; please file a bug")}function Ul(t,e){let n=new NativeCallback(Bl,"void",["pointer"]);return si(t,e,n)}function Bl(t){let e=t.toString(),n=mt[e];delete mt[e],n(t)}function gr(t){let e=$(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var rr=class{constructor(e){let n=Memory.alloc(4*E),r=n.add(E);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*E).writePointer(o),this.handle=n,this._onVisit=o}};function yr(t){return $()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new rr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var or=class{constructor(e){let n=Memory.alloc(4*E),r=n.add(E);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*E).writePointer(o),this.handle=n,this._onVisit=o}};function br(t){return new or(t)}var zl={"include-inlined-frames":0,"skip-inlined-frames":1},ir=class{constructor(e,n,r,o=0,i=!0){let s=$(),c=512,a=3*E,l=Memory.alloc(c+a);s["art::StackVisitor::StackVisitor"](l,e,n,zl[r],o,i?1:0);let d=l.add(c);l.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*E).writePointer(p),this.handle=l,this._onVisitFrame=p;let f=l.add(E===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(E),this._curQuickFramePc=f.add(2*E),this._curOatQuickMethodHeader=f.add(3*E),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){$()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new qt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Qt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},qt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Qt;return $()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Jl(t){return function(e){let n=Memory.alloc(12);return sl(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Vl(t){let e=NULL;switch(Process.arch){case"ia32":e=nt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=nt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=nt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=nt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],Y)}var Gl={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},sr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function nt(t,e){Wn===null&&(Wn=Memory.alloc(Process.pageSize));let n=Wn.add(Do),r=Process.arch,o=sr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Do+=t,r==="arm"?n.or(1):n}function $l(t,e){Zl(e),Yl(e)}function Hl(t,e){let n=rt(e).offset,r=ol().offset,o=`
#include <gum/guminterceptor.h>

extern GMutex lock;
extern GHashTable * methods;
extern GHashTable * replacements;
extern gpointer last_seen_art_method;

extern gpointer get_oat_quick_method_header_impl (gpointer method, gpointer pc);

void
init (void)
{
  g_mutex_init (&lock);
  methods = g_hash_table_new_full (NULL, NULL, NULL, NULL);
  replacements = g_hash_table_new_full (NULL, NULL, NULL, NULL);
}

void
finalize (void)
{
  g_hash_table_unref (replacements);
  g_hash_table_unref (methods);
  g_mutex_clear (&lock);
}

gboolean
is_replacement_method (gpointer method)
{
  gboolean is_replacement;

  g_mutex_lock (&lock);

  is_replacement = g_hash_table_contains (replacements, method);

  g_mutex_unlock (&lock);

  return is_replacement;
}

gpointer
get_replacement_method (gpointer original_method)
{
  gpointer replacement_method;

  g_mutex_lock (&lock);

  replacement_method = g_hash_table_lookup (methods, original_method);

  g_mutex_unlock (&lock);

  return replacement_method;
}

void
set_replacement_method (gpointer original_method,
                        gpointer replacement_method)
{
  g_mutex_lock (&lock);

  g_hash_table_insert (methods, original_method, replacement_method);
  g_hash_table_insert (replacements, replacement_method, original_method);

  g_mutex_unlock (&lock);
}

void
synchronize_replacement_methods (guint quick_code_offset,
                                 void * nterp_entrypoint,
                                 void * quick_to_interpreter_bridge)
{
  GHashTableIter iter;
  gpointer hooked_method, replacement_method;

  g_mutex_lock (&lock);

  g_hash_table_iter_init (&iter, methods);
  while (g_hash_table_iter_next (&iter, &hooked_method, &replacement_method))
  {
    void ** quick_code;

    *((uint32_t *) replacement_method) = *((uint32_t *) hooked_method);

    quick_code = hooked_method + quick_code_offset;
    if (*quick_code == nterp_entrypoint)
      *quick_code = quick_to_interpreter_bridge;
  }

  g_mutex_unlock (&lock);
}

void
delete_replacement_method (gpointer original_method)
{
  gpointer replacement_method;

  g_mutex_lock (&lock);

  replacement_method = g_hash_table_lookup (methods, original_method);
  if (replacement_method != NULL)
  {
    g_hash_table_remove (methods, original_method);
    g_hash_table_remove (replacements, replacement_method);
  }

  g_mutex_unlock (&lock);
}

gpointer
translate_method (gpointer method)
{
  gpointer translated_method;

  g_mutex_lock (&lock);

  translated_method = g_hash_table_lookup (replacements, method);

  g_mutex_unlock (&lock);

  return (translated_method != NULL) ? translated_method : method;
}

gpointer
find_replacement_method_from_quick_code (gpointer method,
                                         gpointer thread)
{
  gpointer replacement_method;
  gpointer managed_stack;
  gpointer top_quick_frame;
  gpointer link_managed_stack;
  gpointer * link_top_quick_frame;

  replacement_method = get_replacement_method (method);
  if (replacement_method == NULL)
    return NULL;

  /*
   * Stack check.
   *
   * Return NULL to indicate that the original method should be invoked, otherwise
   * return a pointer to the replacement ArtMethod.
   *
   * If the caller is our own JNI replacement stub, then a stack transition must
   * have been pushed onto the current thread's linked list.
   *
   * Therefore, we invoke the original method if the following conditions are met:
   *   1- The current managed stack is empty.
   *   2- The ArtMethod * inside the linked managed stack's top quick frame is the
   *      same as our replacement.
   */
  managed_stack = thread + ${n.managedStack};
  top_quick_frame = *((gpointer *) (managed_stack + ${r.topQuickFrame}));
  if (top_quick_frame != NULL)
    return replacement_method;

  link_managed_stack = *((gpointer *) (managed_stack + ${r.link}));
  if (link_managed_stack == NULL)
    return replacement_method;

  link_top_quick_frame = GSIZE_TO_POINTER (*((gsize *) (link_managed_stack + ${r.topQuickFrame})) & ~((gsize) 1));
  if (link_top_quick_frame == NULL || *link_top_quick_frame != replacement_method)
    return replacement_method;

  return NULL;
}

void
on_interpreter_do_call (GumInvocationContext * ic)
{
  gpointer method, replacement_method;

  method = gum_invocation_context_get_nth_argument (ic, 0);

  replacement_method = get_replacement_method (method);
  if (replacement_method != NULL)
    gum_invocation_context_replace_nth_argument (ic, 0, replacement_method);
}

gpointer
on_art_method_get_oat_quick_method_header (gpointer method,
                                           gpointer pc)
{
  if (is_replacement_method (method))
    return NULL;

  return get_oat_quick_method_header_impl (method, pc);
}

void
on_art_method_pretty_method (GumInvocationContext * ic)
{
  const guint this_arg_index = ${Process.arch==="arm64"?0:1};
  gpointer method;

  method = gum_invocation_context_get_nth_argument (ic, this_arg_index);
  if (method == NULL)
    gum_invocation_context_replace_nth_argument (ic, this_arg_index, last_seen_art_method);
  else
    last_seen_art_method = method;
}

void
on_leave_gc_concurrent_copying_copying_phase (GumInvocationContext * ic)
{
  GHashTableIter iter;
  gpointer hooked_method, replacement_method;

  g_mutex_lock (&lock);

  g_hash_table_iter_init (&iter, methods);
  while (g_hash_table_iter_next (&iter, &hooked_method, &replacement_method))
    *((uint32_t *) replacement_method) = *((uint32_t *) hooked_method);

  g_mutex_unlock (&lock);
}
`,i=8,s=E,c=E,a=E,d=Memory.alloc(i+s+c+a),p=d.add(i),f=p.add(s),u=f.add(c),_=t.find(E===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Zl(t){Bo||(Bo=!0,ql(t),Wl(),Kl(),Ql())}function ql(t){let e=$();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Kt(r);o.activate(t),ni.push(o)})}function Wl(){let t=$(),e=oe(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ce.hooks.Interpreter.doCall)}function Kl(){let t=$(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=ve(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ce.replacedMethods.synchronize(i,r,o)}})}function Ql(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=$(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:c,artQuickToInterpreterBridge:a}=e,l=ve(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ce.replacedMethods.synchronize(l,c,a)});return}}function Yl(t){if(Uo)return;if(Uo=!0,!ed()){let{getOatQuickMethodHeaderImpl:i}=ce;if(i===null)return;try{Interceptor.replace(i,ce.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=oe(),n=null,r=$();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ce.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ce.hooks.Gc.runFlip)}var Xl={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Xn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Xn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Xn}],instrument:nd},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:er},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:er},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:er}],instrument:rd}};function Xn({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,c=Instruction.parse(n.next.add(2)),a=ptr(c.operands[0].value),l=c.address.add(c.size),d,p;return c.mnemonic==="beq"?(d=l,p=a):(d=a,p=l),Pe(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function er({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),c=ptr(s.operands[0].value),a=t.add(12),l,d;return s.mnemonic==="b.eq"?(l=a,d=c):(l=c,d=a),Pe(l,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:c,whenRegularMethod:l,whenRuntimeMethod:d}}:null}}function ed(){if(oe()<31)return!1;let t=Xl[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=td})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of $().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:c}of e){let a=Memory.scanSync(r,o,i).map(({address:l,size:d})=>({address:l.sub(s),size:d+s})).filter(l=>{let d=c(l);return d===null?!1:(l.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function td(){return{}}var Wt=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function nd({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,c=>{let a=new ThumbWriter(c,{pc:i}),l=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let p=["r0","r1","r2","r3"];a.putPushRegs(p),a.putCallAddressWithArguments(ce.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(p);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let u=l.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne();s<10;){let _=l.readOne();if(_===0){s=10;break}s=_}l.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),hr.push(new Wt(t,s,i)),Memory.patchCode(t,s,c=>{let a=new ThumbWriter(c,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function rd({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,c=>{let a=new Arm64Writer(c,{pc:s}),l=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ce.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let f=l.input,u=f.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne(),a.putBranchAddress(f.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),hr.push(new Wt(t,e,s)),Memory.patchCode(t,e,c=>{let a=new Arm64Writer(c,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function od(t){return new ti(t)}function id(t){return ce.replacedMethods.translate(t)}function vr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return gt===null&&(gt=sd(t,r)),gt.backtrace(r,n)}function sd(t,e){let n=$(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
#include <glib.h>
#include <stdbool.h>
#include <string.h>
#include <gum/gumtls.h>
#include <json-glib/json-glib.h>

typedef struct _ArtBacktrace ArtBacktrace;
typedef struct _ArtStackFrame ArtStackFrame;

typedef struct _ArtStackVisitor ArtStackVisitor;
typedef struct _ArtStackVisitorVTable ArtStackVisitorVTable;

typedef struct _ArtClass ArtClass;
typedef struct _ArtMethod ArtMethod;
typedef struct _ArtThread ArtThread;
typedef struct _ArtContext ArtContext;

typedef struct _JNIEnv JNIEnv;

typedef struct _StdString StdString;
typedef struct _StdTinyString StdTinyString;
typedef struct _StdLargeString StdLargeString;

typedef enum {
  STACK_WALK_INCLUDE_INLINED_FRAMES,
  STACK_WALK_SKIP_INLINED_FRAMES,
} StackWalkKind;

struct _StdTinyString
{
  guint8 unused;
  gchar data[(3 * sizeof (gpointer)) - 1];
};

struct _StdLargeString
{
  gsize capacity;
  gsize size;
  gchar * data;
};

struct _StdString
{
  union
  {
    guint8 flags;
    StdTinyString tiny;
    StdLargeString large;
  };
};

struct _ArtBacktrace
{
  GChecksum * id;
  GArray * frames;
  gchar * frames_json;
};

struct _ArtStackFrame
{
  ArtMethod * method;
  gsize dexpc;
  StdString description;
};

struct _ArtStackVisitorVTable
{
  void (* unused1) (void);
  void (* unused2) (void);
  bool (* visit) (ArtStackVisitor * visitor);
};

struct _ArtStackVisitor
{
  ArtStackVisitorVTable * vtable;

  guint8 padding[512];

  ArtStackVisitorVTable vtable_storage;

  ArtBacktrace * backtrace;
};

struct _ArtMethod
{
  guint32 declaring_class;
  guint32 access_flags;
};

extern GumTlsKey current_backtrace;

extern void (* perform_art_thread_state_transition) (JNIEnv * env);

extern ArtContext * art_make_context (ArtThread * thread);

extern void art_stack_visitor_init (ArtStackVisitor * visitor, ArtThread * thread, void * context, StackWalkKind walk_kind,
    size_t num_frames, bool check_suspended);
extern void art_stack_visitor_walk_stack (ArtStackVisitor * visitor, bool include_transitions);
extern ArtMethod * art_stack_visitor_get_method (ArtStackVisitor * visitor);
extern void art_stack_visitor_describe_location (StdString * description, ArtStackVisitor * visitor);
extern ArtMethod * translate_method (ArtMethod * method);
extern void translate_location (ArtMethod * method, guint32 pc, const gchar ** source_file, gint32 * line_number);
extern void get_class_location (StdString * result, ArtClass * klass);
extern void cxx_delete (void * mem);
extern unsigned long strtoul (const char * str, char ** endptr, int base);

static bool visit_frame (ArtStackVisitor * visitor);
static void art_stack_frame_destroy (ArtStackFrame * frame);

static void append_jni_type_name (GString * s, const gchar * name, gsize length);

static void std_string_destroy (StdString * str);
static gchar * std_string_get_data (StdString * str);

void
init (void)
{
  current_backtrace = gum_tls_key_new ();
}

void
finalize (void)
{
  gum_tls_key_free (current_backtrace);
}

ArtBacktrace *
_create (JNIEnv * env,
         guint limit)
{
  ArtBacktrace * bt;

  bt = g_new (ArtBacktrace, 1);
  bt->id = g_checksum_new (G_CHECKSUM_SHA1);
  bt->frames = (limit != 0)
      ? g_array_sized_new (FALSE, FALSE, sizeof (ArtStackFrame), limit)
      : g_array_new (FALSE, FALSE, sizeof (ArtStackFrame));
  g_array_set_clear_func (bt->frames, (GDestroyNotify) art_stack_frame_destroy);
  bt->frames_json = NULL;

  gum_tls_key_set_value (current_backtrace, bt);

  perform_art_thread_state_transition (env);

  gum_tls_key_set_value (current_backtrace, NULL);

  return bt;
}

void
_on_thread_state_transition_complete (ArtThread * thread)
{
  ArtContext * context;
  ArtStackVisitor visitor = {
    .vtable_storage = {
      .visit = visit_frame,
    },
  };

  context = art_make_context (thread);

  art_stack_visitor_init (&visitor, thread, context, STACK_WALK_SKIP_INLINED_FRAMES, 0, true);
  visitor.vtable = &visitor.vtable_storage;
  visitor.backtrace = gum_tls_key_get_value (current_backtrace);

  art_stack_visitor_walk_stack (&visitor, false);

  cxx_delete (context);
}

static bool
visit_frame (ArtStackVisitor * visitor)
{
  ArtBacktrace * bt = visitor->backtrace;
  ArtStackFrame frame;
  const gchar * description, * dexpc_part;

  frame.method = art_stack_visitor_get_method (visitor);

  art_stack_visitor_describe_location (&frame.description, visitor);

  description = std_string_get_data (&frame.description);
  if (strstr (description, " '<") != NULL)
    goto skip;

  dexpc_part = strstr (description, " at dex PC 0x");
  if (dexpc_part == NULL)
    goto skip;
  frame.dexpc = strtoul (dexpc_part + 13, NULL, 16);

  g_array_append_val (bt->frames, frame);

  g_checksum_update (bt->id, (guchar *) &frame.method, sizeof (frame.method));
  g_checksum_update (bt->id, (guchar *) &frame.dexpc, sizeof (frame.dexpc));

  return true;

skip:
  std_string_destroy (&frame.description);
  return true;
}

static void
art_stack_frame_destroy (ArtStackFrame * frame)
{
  std_string_destroy (&frame->description);
}

void
_destroy (ArtBacktrace * backtrace)
{
  g_free (backtrace->frames_json);
  g_array_free (backtrace->frames, TRUE);
  g_checksum_free (backtrace->id);
  g_free (backtrace);
}

const gchar *
_get_id (ArtBacktrace * backtrace)
{
  return g_checksum_get_string (backtrace->id);
}

const gchar *
_get_frames (ArtBacktrace * backtrace)
{
  GArray * frames = backtrace->frames;
  JsonBuilder * b;
  guint i;
  JsonNode * root;

  if (backtrace->frames_json != NULL)
    return backtrace->frames_json;

  b = json_builder_new_immutable ();

  json_builder_begin_array (b);

  for (i = 0; i != frames->len; i++)
  {
    ArtStackFrame * frame = &g_array_index (frames, ArtStackFrame, i);
    gchar * description, * ret_type, * paren_open, * paren_close, * arg_types, * token, * method_name, * class_name;
    GString * signature;
    gchar * cursor;
    ArtMethod * translated_method;
    StdString location;
    gsize dexpc;
    const gchar * source_file;
    gint32 line_number;

    description = std_string_get_data (&frame->description);

    ret_type = strchr (description, '\\'') + 1;

    paren_open = strchr (ret_type, '(');
    paren_close = strchr (paren_open, ')');
    *paren_open = '\\0';
    *paren_close = '\\0';

    arg_types = paren_open + 1;

    token = strrchr (ret_type, '.');
    *token = '\\0';

    method_name = token + 1;

    token = strrchr (ret_type, ' ');
    *token = '\\0';

    class_name = token + 1;

    signature = g_string_sized_new (128);

    append_jni_type_name (signature, class_name, method_name - class_name - 1);
    g_string_append_c (signature, ',');
    g_string_append (signature, method_name);
    g_string_append (signature, ",(");

    if (arg_types != paren_close)
    {
      for (cursor = arg_types; cursor != NULL;)
      {
        gsize length;
        gchar * next;

        token = strstr (cursor, ", ");
        if (token != NULL)
        {
          length = token - cursor;
          next = token + 2;
        }
        else
        {
          length = paren_close - cursor;
          next = NULL;
        }

        append_jni_type_name (signature, cursor, length);

        cursor = next;
      }
    }

    g_string_append_c (signature, ')');

    append_jni_type_name (signature, ret_type, class_name - ret_type - 1);

    translated_method = translate_method (frame->method);
    dexpc = (translated_method == frame->method) ? frame->dexpc : 0;

    get_class_location (&location, GSIZE_TO_POINTER (translated_method->declaring_class));

    translate_location (translated_method, dexpc, &source_file, &line_number);

    json_builder_begin_object (b);

    json_builder_set_member_name (b, "signature");
    json_builder_add_string_value (b, signature->str);

    json_builder_set_member_name (b, "origin");
    json_builder_add_string_value (b, std_string_get_data (&location));

    json_builder_set_member_name (b, "className");
    json_builder_add_string_value (b, class_name);

    json_builder_set_member_name (b, "methodName");
    json_builder_add_string_value (b, method_name);

    json_builder_set_member_name (b, "methodFlags");
    json_builder_add_int_value (b, translated_method->access_flags);

    json_builder_set_member_name (b, "fileName");
    json_builder_add_string_value (b, source_file);

    json_builder_set_member_name (b, "lineNumber");
    json_builder_add_int_value (b, line_number);

    json_builder_end_object (b);

    std_string_destroy (&location);
    g_string_free (signature, TRUE);
  }

  json_builder_end_array (b);

  root = json_builder_get_root (b);
  backtrace->frames_json = json_to_string (root, FALSE);
  json_node_unref (root);

  return backtrace->frames_json;
}

static void
append_jni_type_name (GString * s,
                      const gchar * name,
                      gsize length)
{
  gchar shorty = '\\0';
  gsize i;

  switch (name[0])
  {
    case 'b':
      if (strncmp (name, "boolean", length) == 0)
        shorty = 'Z';
      else if (strncmp (name, "byte", length) == 0)
        shorty = 'B';
      break;
    case 'c':
      if (strncmp (name, "char", length) == 0)
        shorty = 'C';
      break;
    case 'd':
      if (strncmp (name, "double", length) == 0)
        shorty = 'D';
      break;
    case 'f':
      if (strncmp (name, "float", length) == 0)
        shorty = 'F';
      break;
    case 'i':
      if (strncmp (name, "int", length) == 0)
        shorty = 'I';
      break;
    case 'l':
      if (strncmp (name, "long", length) == 0)
        shorty = 'J';
      break;
    case 's':
      if (strncmp (name, "short", length) == 0)
        shorty = 'S';
      break;
    case 'v':
      if (strncmp (name, "void", length) == 0)
        shorty = 'V';
      break;
  }

  if (shorty != '\\0')
  {
    g_string_append_c (s, shorty);

    return;
  }

  if (length > 2 && name[length - 2] == '[' && name[length - 1] == ']')
  {
    g_string_append_c (s, '[');
    append_jni_type_name (s, name, length - 2);

    return;
  }

  g_string_append_c (s, 'L');

  for (i = 0; i != length; i++)
  {
    gchar ch = name[i];
    if (ch != '.')
      g_string_append_c (s, ch);
    else
      g_string_append_c (s, '/');
  }

  g_string_append_c (s, ';');
}

static void
std_string_destroy (StdString * str)
{
  bool is_large = (str->flags & 1) != 0;
  if (is_large)
    cxx_delete (str->large.data);
}

static gchar *
std_string_get_data (StdString * str)
{
  bool is_large = (str->flags & 1) != 0;
  return is_large ? str->large.data : str->tiny.data;
}
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ce.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],Y),s=new NativeFunction(o._destroy,"void",["pointer"],Y),c={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],c),l=new NativeFunction(o._get_frames,"pointer",["pointer"],c),d=si(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new ar(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(l(f).readUtf8String()),o}var ar=class{constructor(e){this.handle=e}get id(){return gt.getId(this.handle)}get frames(){return gt.getFrames(this.handle)}};function Er(){Zt.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Zt.clear();for(let t of ni.splice(0))t.deactivate();for(let t of hr.splice(0))t.revert()}function Sr(t){return oi(t,"art::jni::JniIdManager::DecodeMethodId")}function Ho(t){return oi(t,"art::jni::JniIdManager::DecodeFieldId")}function oi(t,e){let n=$(),r=Xo(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==Mc){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var ad={ia32:cd,x64:ld,arm:dd,arm64:ud};function cd(t,e,n,r,o){let i=rt(o).offset,s=ve(o).offset,c;return Memory.patchCode(t,128,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),p=[15,174,4,36],f=[15,174,12,36];l.putPushax(),l.putMovRegReg("ebp","esp"),l.putAndRegU32("esp",4294967280),l.putSubRegImm("esp",512),l.putBytes(p),l.putMovRegFsU32Ptr("ebx",i.self),l.putCallAddressWithAlignedArguments(ce.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),l.putTestRegReg("eax","eax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("ebp",7*4,"eax"),l.putLabel("restore_registers"),l.putBytes(f),l.putMovRegReg("esp","ebp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("eax",s.quickCode),l.flush()}),c}function ld(t,e,n,r,o){let i=rt(o).offset,s=ve(o).offset,c;return Memory.patchCode(t,256,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),p=[15,174,4,36],f=[15,174,12,36];l.putPushax(),l.putMovRegReg("rbp","rsp"),l.putAndRegU32("rsp",4294967280),l.putSubRegImm("rsp",512),l.putBytes(p),l.putMovRegGsU32Ptr("rbx",i.self),l.putCallAddressWithAlignedArguments(ce.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),l.putTestRegReg("rax","rax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("rbp",8*8,"rax"),l.putLabel("restore_registers"),l.putBytes(f),l.putMovRegReg("rsp","rbp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("rdi",s.quickCode),l.flush()}),c}function dd(t,e,n,r,o){let i=ve(o).offset,s=e.and(pr),c;return Memory.patchCode(t,128,a=>{let l=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,l),p=[45,237,16,10],f=[189,236,16,10];l.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),l.putBytes(p),l.putSubRegRegImm("sp","sp",8),l.putStrRegRegOffset("r0","sp",0),l.putCallAddressWithArguments(ce.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),l.putCmpRegImm("r0",0),l.putBCondLabel("eq","restore_registers"),l.putStrRegRegOffset("r0","sp",0),l.putLabel("restore_registers"),l.putLdrRegRegOffset("r0","sp",0),l.putAddRegRegImm("sp","sp",8),l.putBytes(f),l.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),l.putBCondLabel("ne","invoke_replacement");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putLdrRegAddress("pc",e.add(c)),l.putLabel("invoke_replacement"),l.putLdrRegRegOffset("pc","r0",i.quickCode),l.flush()}),c}function ud(t,e,n,{availableScratchRegs:r},o){let i=ve(o).offset,s;return Memory.patchCode(t,256,c=>{let a=new Arm64Writer(c,{pc:t}),l=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ce.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=l.readOne();while(s<n&&!l.eoi);if(l.writeAll(),!l.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var pd={ia32:Zo,x64:Zo,arm:fd,arm64:hd};function Zo(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function fd(t,e,n){let r=t.and(pr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function hd(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var _d={ia32:5,x64:16,arm:8,arm64:16},Kt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(pr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=sr[Process.arch],o=Gl[Process.arch],{quickCodeAddress:i}=this,s=new r(i),c=new o(i,s),a;if(Process.arch==="arm64"){let l=new Set(["x16","x17"]);do{let d=c.readOne(),p=new Set(l),{read:f,written:u}=c.input.regsAccessed;for(let _ of[f,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,p.delete(m)}if(p.size===0)break;a=d,l=p}while(a<e&&!c.eoi);n.availableScratchRegs=l}else do a=c.readOne();while(a<e&&!c.eoi);return a>=e}_allocateTrampoline(){Vt===null&&(Vt=kn(E===4?128:256));let e=_d[Process.arch],n,r,o=1,i={};if(E===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Oc):Process.arch==="arm64"&&(n=8,s=jc,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=Vt.allocateSlice(r,o),i}_destroyTrampoline(){Vt.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=ad[Process.arch],c=s(r,o,i,n,e);this.overwrittenPrologueLength=c,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,c);let a=pd[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=sr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function md(t){let e=$(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var cr=class{constructor(e){let n=Sr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:c}=i;this.originalMethod=qo(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Lc)!==0&&gd()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*E).readPointer(),this.originalMethod=qo(this.hookedMethodId,o)}let{hookedMethodId:l}=this,d=bd(l,o);this.replacementMethodId=d,Gt(d,{jniCode:e,accessFlags:(a&~(Nc|Ac|Po)|Ht|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=Qo|Cc|Po;(a&Ht)===0&&(p|=Tc),Gt(l,{accessFlags:(a&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(c!==null&&f.equals(c)&&Gt(l,{quickCode:i.artQuickToInterpreterBridge},o),!md(f)){let u=new Kt(f);u.activate(o),this.interceptor=u}ce.replacedMethods.set(l,d),$l(l,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Gt(n,this.originalMethod,e),ce.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function gd(){return oe()<28}function qo(t,e){let r=ve(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let c=t.add(s),a=i==="accessFlags"?yc:bc;return o[i]=a.call(c),o},{})}function Gt(t,e,n){let o=ve(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let c=t.add(s);(i==="accessFlags"?vc:Ec).call(c,e[i])})}var lr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Hn);let c=r.reduce((f,u)=>f+u.size,0);n&&c++;let a=(s.add(Ro).readU32()|Ht)>>>0,l=c,d=0,p=c;s.add(Ro).writeU32(a),s.add(Bc).writeU16(l),s.add(zc).writeU16(d),s.add(Jc).writeU16(p),s.add(Gc).writeU32(yd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Hn)}resolveTarget(e,n,r,o){let i=r.handle.add(Yo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let c;n?c=s.add(Dc).readPointer():c=s;let a=c.toString(16),l=Zt.get(a);if(l===void 0){let f=c.add(Fc),u=c.add(Rc),_=f.readPointer(),h=u.readS32(),m=h*E,y=Memory.alloc(2*m);Memory.copy(y,_,m),f.writePointer(y),l={classObject:c,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},Zt.set(a,l)}let d=this.methodId.toString(16),p=l.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,Hn);let f=l.shadowVtableCount++;l.shadowVtable.add(f*E).writePointer(p),p.add(Uc).writeU16(f),l.vtableCountPtr.writeS32(l.shadowVtableCount),l.targetMethods.set(d,p)}return p}};function yd(t){if(Process.arch!=="ia32")return Fo;let e=t.add(Vc).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Fo;let n;switch(e[0]){case"V":n=$c;break;case"F":n=Hc;break;case"D":n=Zc;break;case"J":n=qc;break;case"Z":case"B":n=Yc;break;case"C":n=Qc;break;case"S":n=Kc;break;default:n=Wc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Xc|r}function bd(t,e){let n=$();if(oe()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,ve(e).size)}function wr(t,e,n){ii(t,e,nr,n)}function Ir(t,e){ii(t,e,tr)}function Ar(t,e){let n=$();if(oe()<26)throw new Error("This API is only available on Android >= 8.0");Ie(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function ii(t,e,n,r){let o=$();if(oe()<24)throw new Error("This API is only available on Android >= 7.0");Ie(t,e,i=>{if(oe()<30){if(!o.isJdwpStarted()){let c=vd(o);cl.push(c)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+E);switch(s.writeU32(n),n){case tr:break;case nr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let c=o["art::Instrumentation::EnableDeoptimization"];switch(c!==void 0&&(s.add(rl().offset.deoptimizationEnabled).readU8()||c(s)),n){case tr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case nr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var dr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Wo(),i=Wo();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(c){let a=c[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(c){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function vd(t){let e=new dr;t["art::Dbg::SetJdwpAllowed"](1);let n=Ed();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Ed(){let t=oe()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+bt+2,c=Memory.alloc(s);return c.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(bt).writeU16(i),c}function Wo(){Kn===null&&(Kn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Kn(tl,nl,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Sd(t){let e=pl().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],c=0;return function(a,l,d){i(n,l);try{return o(r,c,d)}finally{s(n,l)}}}function wd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Id={ia32:Ko,x64:Ko,arm:Ad,arm64:Nd};function si(t,e,n){let r=$(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Xt).readPointer();let c,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?c=a:c=o.add(Pc).readPointer();let l=Id[Process.arch];if(l===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=rt(t).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+E),u.add(h+2*E));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,v=>{d=l(v,y,i,c,f,u,n)}),d._code=y,d._callback=n,d}function Ko(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let h=l.shift();if(Object.values(c).some(({begin:O,end:R})=>h.compare(O)>=0&&h.compare(R)<0))continue;let y=h.toString(),v={begin:h},N=null,C=!1;do{if(h.equals(r)){C=!0;break}let O=Instruction.parse(h);N=O;let R=c[O.address.toString()];if(R!==void 0){delete c[R.begin.toString()],c[y]=R,R.begin=v.begin,v=null;break}let M=null;switch(O.mnemonic){case"jmp":M=ptr(O.operands[0].value),C=!0;break;case"je":case"jg":case"jle":case"jne":case"js":M=ptr(O.operands[0].value);break;case"ret":C=!0;break}M!==null&&(a.add(M.toString()),l.push(M),l.sort((L,S)=>L.compare(S))),h=O.next}while(!C);v!==null&&(v.end=N.address.add(N.size),c[y]=v)}let d=Object.keys(c).map(h=>c[h]);d.sort((h,m)=>h.begin.compare(m.begin));let p=c[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,f),v;for(;(v=y.readOne())!==0;){let N=y.input,{mnemonic:C}=N,O=N.address.toString();a.has(O)&&f.putLabel(O);let R=!0;switch(C){case"jmp":f.putJmpNearLabel(ye(N.operands[0])),R=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(C,ye(N.operands[0]),"no-hint"),R=!1;break;case"mov":{let[M,L]=N.operands;if(M.type==="mem"&&L.type==="imm"){let S=M.value,k=S.disp;if(k===o&&L.value.valueOf()===0){if(_=S.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),E===4)f.putAndRegU32("esp",4294967280);else{let j=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(j,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",j)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,R=!1}else i.has(k)&&S.base===_&&(R=!1)}break}case"call":{let M=N.operands[0];M.type==="mem"&&M.value.disp===Xt&&(E===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,R=!1);break}}if(R?y.writeAll():y.skipOne(),v===m)break}y.dispose()}),f.dispose(),u||Nr(),new NativeFunction(e,"void",["pointer"],Y)}function Ad(t,e,n,r,o,i,s){let c={},a=new Set,l=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(c).some(({begin:k,end:j})=>y.compare(k)>=0&&y.compare(j)<0))continue;let N=y.and(l),C=N.toString(),O=y.and(1),R={begin:N},M=null,L=!1,S=0;do{if(y.equals(r)){L=!0;break}let k=Instruction.parse(y),{mnemonic:j}=k;M=k;let F=y.and(l).toString(),B=c[F];if(B!==void 0){delete c[B.begin.toString()],c[C]=B,B.begin=R.begin,R=null;break}let z=S===0,U=null;switch(j){case"b":U=ptr(k.operands[0].value),L=z;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":U=ptr(k.operands[0].value);break;case"cbz":case"cbnz":U=ptr(k.operands[1].value);break;case"pop.w":z&&(L=k.operands.filter(V=>V.value==="pc").length===1);break}switch(j){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}U!==null&&(a.add(U.toString()),d.push(U.or(O)),d.sort((V,re)=>V.compare(re))),y=k.next}while(!L);R!==null&&(R.end=M.address.add(M.size),c[C]=R)}let p=Object.keys(c).map(y=>c[y]);p.sort((y,v)=>y.begin.compare(v.begin));let f=c[n.and(l).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return p.forEach(y=>{let v=new ThumbRelocator(y.begin,u),N=y.begin,C=y.end,O=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let M=v.input;N=M.address,O=M.size;let{mnemonic:L}=M,S=N.toString();a.has(S)&&u.putLabel(S);let k=!0;switch(L){case"b":u.putBLabel(ye(M.operands[0])),k=!1;break;case"beq.w":u.putBCondLabelWide("eq",ye(M.operands[0])),k=!1;break;case"bne.w":u.putBCondLabelWide("ne",ye(M.operands[0])),k=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(L.substr(1),ye(M.operands[0])),k=!1;break;case"cbz":{let j=M.operands;u.putCbzRegLabel(j[0].value,ye(j[1])),k=!1;break}case"cbnz":{let j=M.operands;u.putCbnzRegLabel(j[0].value,ye(j[1])),k=!1;break}case"str":case"str.w":{let j=M.operands[1].value,w=j.disp;if(w===o){h=j.base;let F=h!=="r4"?"r4":"r5",B=["r0","r1","r2","r3",F,"r9","r12","lr"];u.putPushRegs(B),u.putMrsRegReg(F,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",F),u.putPopRegs(B),_=!0,k=!1}else i.has(w)&&j.base===h&&(k=!1);break}case"ldr":{let[j,w]=M.operands;if(w.type==="mem"){let F=w.value;F.base[0]==="r"&&F.disp===Xt&&(m=j.value)}break}case"blx":M.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,k=!1);break}k?v.writeAll():v.skipOne()}while(!N.add(O).equals(C));v.dispose()}),u.dispose(),_||Nr(),new NativeFunction(e.or(1),"void",["pointer"],Y)}function Nd(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let y=l.shift();if(Object.values(c).some(({begin:M,end:L})=>y.compare(M)>=0&&y.compare(L)<0))continue;let N=y.toString(),C={begin:y},O=null,R=!1;do{if(y.equals(r)){R=!0;break}let M;try{M=Instruction.parse(y)}catch(k){if(y.readU32()===0){R=!0;break}else throw k}O=M;let L=c[M.address.toString()];if(L!==void 0){delete c[L.begin.toString()],c[N]=L,L.begin=C.begin,C=null;break}let S=null;switch(M.mnemonic){case"b":S=ptr(M.operands[0].value),R=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(M.operands[0].value);break;case"cbz":case"cbnz":S=ptr(M.operands[1].value);break;case"tbz":case"tbnz":S=ptr(M.operands[2].value);break;case"ret":R=!0;break}S!==null&&(a.add(S.toString()),l.push(S),l.sort((k,j)=>k.compare(j))),y=M.next}while(!R);C!==null&&(C.end=O.address.add(O.size),c[N]=C)}let d=Object.keys(c).map(y=>c[y]);d.sort((y,v)=>y.begin.compare(v.begin));let p=c[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let v=y.end.sub(y.begin).toInt32(),N=new Arm64Relocator(y.begin,f),C;for(;(C=N.readOne())!==0;){let O=N.input,{mnemonic:R}=O,M=O.address.toString();a.has(M)&&f.putLabel(M);let L=!0;switch(R){case"b":f.putBLabel(ye(O.operands[0])),L=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(R.substr(2),ye(O.operands[0])),L=!1;break;case"cbz":{let S=O.operands;f.putCbzRegLabel(S[0].value,ye(S[1])),L=!1;break}case"cbnz":{let S=O.operands;f.putCbnzRegLabel(S[0].value,ye(S[1])),L=!1;break}case"tbz":{let S=O.operands;f.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),ye(S[2])),L=!1;break}case"tbnz":{let S=O.operands;f.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),ye(S[2])),L=!1;break}case"str":{let S=O.operands,k=S[0].value,j=S[1].value,w=j.disp;k==="xzr"&&w===o?(h=j.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,L=!1):i.has(w)&&j.base===h&&(L=!1);break}case"ldr":{let S=O.operands,k=S[1].value;k.base[0]==="x"&&k.disp===Xt&&(m=S[0].value);break}case"blr":O.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,L=!1);break}if(L?N.writeAll():N.skipOne(),C===v)break}N.dispose()}),f.dispose(),_||Nr(),new NativeFunction(e,"void",["pointer"],Y)}function Nr(){throw new Error("Unable to parse ART internals; please file a bug")}function Td(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ce.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ye(t){return ptr(t.value).toString()}function Cd(t,e){return new NativeFunction(t,"pointer",e,Y)}function kd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),Y);return function(){let r=Memory.alloc(E);return n(r,...arguments),r.readPointer()}}function $t(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=nt(64,s=>{let c=1+e.length,a=c*4;s.putSubRegImm("esp",a);for(let l=0;l!==c;l++){let d=l*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=nt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((c,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),Y),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),Y);return r.impl=t,r}}}var Qt=class{constructor(){this.handle=Memory.alloc(bt)}dispose(){let[e,n]=this._getData();n||$().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*E).readPointer(),n]}},ur=class{$delete(){this.dispose(),$().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(E),this._storage=e.add(2*E),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){$().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},vt=class t extends ur{static $new(){let e=new t($().$new(el));return e.init(),e}constructor(e){super(e,E)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(E);return e}},xd=0,ai=E,ci=ai+4,Ld=-1,Yt=class t{$delete(){this.dispose(),$().$delete(this)}constructor(e){this.handle=e,this._link=e.add(xd),this._numberOfReferences=e.add(ai)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},li=Pd(ci),di=li+E,Md=di+E,Et=class t extends Yt{static $new(e,n){let r=new t($().$new(Md));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(li),this._currentScope=e.add(di);let o=(64-E-4-4)/4;this._scopeLayout=yt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(rt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Ld),this.self=e,this.currentScope=yt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new yt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},yt=class t extends Yt{static $new(e){let n=new t($().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=ci,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Od={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,c=s+4,a=c+4;return Memory.patchCode(r,a,function(l){i.forEach((d,p)=>{l.add(p*2).writeU16(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,c=s+4,a=c+8;return Memory.patchCode(r,a,function(l){i.forEach((d,p)=>{l.add(p*4).writeU32(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r}};function Tr(t,e){return(Od[Process.arch]||jd)(t,e)}function jd(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Pd(t){let e=t%E;return e!==0?t+E-e:t}var Rd=4,{pointerSize:G}=Process,Fd=256,Dd=65536,Ud=131072,Bd=33554432,zd=67108864,Jd=134217728,Ze={exceptions:"propagate"},hi=he(tu),Vd=he(ru),Gd=he(Yd),Cr=null,kr=!1,rn=new Map,wt=new Map;function xe(){return Cr===null&&(Cr=$d()),Cr}function $d(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let l=new NativeFunction(a,"void",["pointer"],Ze);this["Method::clear_code"]=function(d){l(d)}},_ZN6Method10clear_codeEb:function(a){let l=new NativeFunction(a,"void",["pointer","int"],Ze),d=0;this["Method::clear_code"]=function(p){l(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer"],Ze);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){l(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ze);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){l(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ze)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let l=a.module,d=a.functions||{},p=a.variables||{},f=new Set(a.optionals||[]),u=l.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=l.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],Ze)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let m=_[h];m!==void 0?p[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(G),s=Memory.alloc(Rd);if(_e("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let c=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[l,d,p]]of Object.entries(c)){let f=Module.findGlobalExportByName(l);if(f===null&&(f=DebugSymbol.fromName(l).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${l}'`);n[a]=new NativeFunction(f,d,p,Ze)}return n.jvmti=Hd(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=qd(n)),n}function Hd(t){let e=new ke(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Dt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new je(r,e);let o=Memory.alloc(8);o.writeU64(Ut.canTagObjects);let i=n.addCapabilities(o);_e("getEnvJvmti::AddCapabilities",i)}),n}var Zd={x64:Wd};function qd(t){let e=null,n=Zd[Process.arch];if(n!==void 0){let o=new ke(t).perform(i=>i.handle.readPointer().add(6*G).readPointer());e=Pe(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Wd(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function _i(t,e){}var xr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,c=wt.get(s);c!==void 0&&(wt.delete(s),this.method=c.method,this.originalMethod=c.originalMethod,this.newMethod=c.newMethod,this.resolved=c.resolved),this.impl=e,rn.set(s,this),ui(o)}revert(e){let{key:n}=this;rn.delete(n),wt.set(n,this),ui(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:c}=this;if(i!==null)return i;if(s===null)return c;s.oldMethod.vtableIndexPtr.writeS32(-2);let l=Memory.alloc(G);return l.writePointer(this.method),this.resolved=l,l}};function ui(t){kr||(kr=!0,Script.nextTick(Kd,t))}function Kd(t){let e=new Map(rn),n=new Map(wt);rn.clear(),wt.clear(),kr=!1,t.perform(r=>{let o=xe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;mi(()=>{e.forEach(c=>{let{method:a,originalMethod:l,impl:d,methodId:p,newMethod:f}=c;l===null?(c.originalMethod=yi(a),c.newMethod=Xd(a,d,i),pi(c.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(c=>{let{originalMethod:a,methodId:l,newMethod:d}=c;if(a!==null){eu(a);let p=a.oldMethod;p.oldMethod=d,pi(p,l,i),s=!0}})}),s&&Qd(r.handle)})}function Qd(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:c}=xe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),l=a+2;for(;l>a;)e.writeS32(1),c(t,NULL,50),i()||mi(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function mi(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:c,epilogueOffset:a}=Gd(),l=Memory.dup(o,i),d=Memory.alloc(G*25);d.writePointer(l);let p=new NativeCallback(t,"void",["pointer"]);l.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),l.add(c).writePointer(f));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),l.add(a).writePointer(u)),r(d)}function Yd(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:c,"VMThread::execute":a}=xe(),l=t.add(2*G),d=15*G,p=Memory.dup(l,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=G){let y=p.add(m),v=y.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||c!==void 0&&v.equals(c)?y.writePointer(f):v.equals(e)?u=m:v.equals(n)?(_=m,y.writePointer(i)):v.equals(r)&&(h=m,y.writePointer(f))}return{execute:a,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function gi(t){return new xr(t)}function pi(t,e,n){let{method:r,oldMethod:o}=t,i=xe();t.methodsArray.add(t.methodIndex*G).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*G).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Dd|Ud)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let c=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];c!==void 0?(c(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let l=Memory.alloc(1);l.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,l);let d=Memory.alloc(3*G),p=Memory.alloc(G);p.writePointer(i.doKlass),d.writePointer(p),d.add(G).writePointer(n),d.add(2*G).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(l);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,l)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Xd(t,e,n){let r=xe(),o=yi(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Fd|Bd|zd|Jd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*G);s.writePointer(o.method),s.add(G).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function yi(t){let e=hi(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*G,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=fi(i,o,r),c=fi(t,n,r);return s.oldMethod=c,s}function fi(t,e,n){let r=xe(),o=hi(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),c=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),l=a.readU32(),d=o.getAdapterPointer(t,e),p=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),y=Vd(),v=h.add(y.methodsOffset).readPointer(),N=v.readS32(),C=v.add(G),O=e.add(o.constMethod.methodIdnumOffset).readU16(),R=t.add(o.method.vtableIndexOffset),M=R.readS32(),L=h.add(y.vtableOffset),S=h.add(y.oopMapCacheOffset).readPointer(),k=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:c,stackmapPtr:_,instanceKlass:h,methodsArray:C,methodsCount:N,methodIndex:O,vtableIndex:M,vtableIndexPtr:R,vtable:L,accessFlags:l,accessFlagsPtr:a,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:k,cache:m,oopMapCache:S}}function eu(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function tu(){let t=xe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*G,i=G,s=2*G,c=3*G,a=4*G,l=n==="method:early"?G:0,d=a+l,p=d+4,f=p+4+8,u=f+G,_=l!==0?a:u,h=o-2*G,m=o-G,y=8,v=y+G,N=v+G,C=n==="const-method"?G:0,O=N+C,R=O+14,M=2*G,L=3*G;return{getAdapterPointer:C!==0?function(k,j){return j.add(N)}:function(k,j){return k.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:c,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:v,sizeOffset:O,methodIdnumOffset:R},constantPool:{cacheOffset:M,instanceKlassOffset:L}}}var nu={x64:ou};function ru(){let{version:t,createNewDefaultVtableIndices:e}=xe(),n=nu[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Pe(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*G,s=r-17*G,c=r-o*G;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:c}}function ou(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var bi=$;try{St()}catch{bi=xe}var It=bi;var iu=`#include <json-glib/json-glib.h>
#include <string.h>

#define kAccStatic 0x0008
#define kAccConstructor 0x00010000

typedef struct _Model Model;
typedef struct _EnumerateMethodsContext EnumerateMethodsContext;

typedef struct _JavaApi JavaApi;
typedef struct _JavaClassApi JavaClassApi;
typedef struct _JavaMethodApi JavaMethodApi;
typedef struct _JavaFieldApi JavaFieldApi;

typedef struct _JNIEnv JNIEnv;
typedef guint8 jboolean;
typedef gint32 jint;
typedef jint jsize;
typedef gpointer jobject;
typedef jobject jclass;
typedef jobject jstring;
typedef jobject jarray;
typedef jarray jobjectArray;
typedef gpointer jfieldID;
typedef gpointer jmethodID;

typedef struct _jvmtiEnv jvmtiEnv;
typedef enum
{
  JVMTI_ERROR_NONE = 0
} jvmtiError;

typedef struct _ArtApi ArtApi;
typedef guint32 ArtHeapReference;
typedef struct _ArtObject ArtObject;
typedef struct _ArtClass ArtClass;
typedef struct _ArtClassLinker ArtClassLinker;
typedef struct _ArtClassVisitor ArtClassVisitor;
typedef struct _ArtClassVisitorVTable ArtClassVisitorVTable;
typedef struct _ArtMethod ArtMethod;
typedef struct _ArtString ArtString;

typedef union _StdString StdString;
typedef struct _StdStringShort StdStringShort;
typedef struct _StdStringLong StdStringLong;

typedef void (* ArtVisitClassesFunc) (ArtClassLinker * linker, ArtClassVisitor * visitor);
typedef const char * (* ArtGetClassDescriptorFunc) (ArtClass * klass, StdString * storage);
typedef void (* ArtPrettyMethodFunc) (StdString * result, ArtMethod * method, jboolean with_signature);

struct _Model
{
  GHashTable * members;
};

struct _EnumerateMethodsContext
{
  GPatternSpec * class_query;
  GPatternSpec * method_query;
  jboolean include_signature;
  jboolean ignore_case;
  jboolean skip_system_classes;
  GHashTable * groups;
};

struct _JavaClassApi
{
  jmethodID get_declared_methods;
  jmethodID get_declared_fields;
};

struct _JavaMethodApi
{
  jmethodID get_name;
  jmethodID get_modifiers;
};

struct _JavaFieldApi
{
  jmethodID get_name;
  jmethodID get_modifiers;
};

struct _JavaApi
{
  jvmtiEnv * jvmti;
  JavaClassApi clazz;
  JavaMethodApi method;
  JavaFieldApi field;
};

struct _JNIEnv
{
  gpointer * functions;
};

struct _jvmtiEnv
{
  gpointer * functions;
};

struct _ArtApi
{
  gboolean available;

  guint class_offset_ifields;
  guint class_offset_methods;
  guint class_offset_sfields;
  guint class_offset_copied_methods_offset;

  guint method_size;
  guint method_offset_access_flags;

  guint field_size;
  guint field_offset_access_flags;

  guint alignment_padding;

  ArtClassLinker * linker;
  ArtVisitClassesFunc visit_classes;
  ArtGetClassDescriptorFunc get_class_descriptor;
  ArtPrettyMethodFunc pretty_method;

  void (* free) (gpointer mem);
};

struct _ArtObject
{
  ArtHeapReference klass;
  ArtHeapReference monitor;
};

struct _ArtClass
{
  ArtObject parent;

  ArtHeapReference class_loader;
};

struct _ArtClassVisitor
{
  ArtClassVisitorVTable * vtable;
  gpointer user_data;
};

struct _ArtClassVisitorVTable
{
  void (* reserved1) (ArtClassVisitor * self);
  void (* reserved2) (ArtClassVisitor * self);
  jboolean (* visit) (ArtClassVisitor * self, ArtClass * klass);
};

struct _ArtString
{
  ArtObject parent;

  gint32 count;
  guint32 hash_code;

  union
  {
    guint16 value[0];
    guint8 value_compressed[0];
  };
};

struct _StdStringShort
{
  guint8 size;
  gchar data[(3 * sizeof (gpointer)) - sizeof (guint8)];
};

struct _StdStringLong
{
  gsize capacity;
  gsize size;
  gchar * data;
};

union _StdString
{
  StdStringShort s;
  StdStringLong l;
};

static void model_add_method (Model * self, const gchar * name, jmethodID id, jint modifiers);
static void model_add_field (Model * self, const gchar * name, jfieldID id, jint modifiers);
static void model_free (Model * model);

static jboolean collect_matching_class_methods (ArtClassVisitor * self, ArtClass * klass);
static gchar * finalize_method_groups_to_json (GHashTable * groups);
static GPatternSpec * make_pattern_spec (const gchar * pattern, jboolean ignore_case);
static gchar * class_name_from_signature (const gchar * signature);
static gchar * format_method_signature (const gchar * name, const gchar * signature);
static void append_type (GString * output, const gchar ** type);

static gpointer read_art_array (gpointer object_base, guint field_offset, guint length_size, guint * length);

static void std_string_destroy (StdString * str);
static gchar * std_string_c_str (StdString * self);

extern GMutex lock;
extern GArray * models;
extern JavaApi java_api;
extern ArtApi art_api;

void
init (void)
{
  g_mutex_init (&lock);
  models = g_array_new (FALSE, FALSE, sizeof (Model *));
}

void
finalize (void)
{
  guint n, i;

  n = models->len;
  for (i = 0; i != n; i++)
  {
    Model * model = g_array_index (models, Model *, i);
    model_free (model);
  }

  g_array_unref (models);
  g_mutex_clear (&lock);
}

Model *
model_new (jclass class_handle,
           gpointer class_object,
           JNIEnv * env)
{
  Model * model;
  GHashTable * members;
  jvmtiEnv * jvmti = java_api.jvmti;
  gpointer * funcs = env->functions;
  jmethodID (* from_reflected_method) (JNIEnv *, jobject) = funcs[7];
  jfieldID (* from_reflected_field) (JNIEnv *, jobject) = funcs[8];
  jobject (* to_reflected_method) (JNIEnv *, jclass, jmethodID, jboolean) = funcs[9];
  jobject (* to_reflected_field) (JNIEnv *, jclass, jfieldID, jboolean) = funcs[12];
  void (* delete_local_ref) (JNIEnv *, jobject) = funcs[23];
  jobject (* call_object_method) (JNIEnv *, jobject, jmethodID, ...) = funcs[34];
  jint (* call_int_method) (JNIEnv *, jobject, jmethodID, ...) = funcs[49];
  const char * (* get_string_utf_chars) (JNIEnv *, jstring, jboolean *) = funcs[169];
  void (* release_string_utf_chars) (JNIEnv *, jstring, const char *) = funcs[170];
  jsize (* get_array_length) (JNIEnv *, jarray) = funcs[171];
  jobject (* get_object_array_element) (JNIEnv *, jobjectArray, jsize) = funcs[173];
  jsize n, i;

  model = g_new (Model, 1);

  members = g_hash_table_new_full (g_str_hash, g_str_equal, g_free, g_free);
  model->members = members;

  if (jvmti != NULL)
  {
    gpointer * jf = jvmti->functions - 1;
    jvmtiError (* deallocate) (jvmtiEnv *, void * mem) = jf[47];
    jvmtiError (* get_class_methods) (jvmtiEnv *, jclass, jint *, jmethodID **) = jf[52];
    jvmtiError (* get_class_fields) (jvmtiEnv *, jclass, jint *, jfieldID **) = jf[53];
    jvmtiError (* get_field_name) (jvmtiEnv *, jclass, jfieldID, char **, char **, char **) = jf[60];
    jvmtiError (* get_field_modifiers) (jvmtiEnv *, jclass, jfieldID, jint *) = jf[62];
    jvmtiError (* get_method_name) (jvmtiEnv *, jmethodID, char **, char **, char **) = jf[64];
    jvmtiError (* get_method_modifiers) (jvmtiEnv *, jmethodID, jint *) = jf[66];
    jint method_count;
    jmethodID * methods;
    jint field_count;
    jfieldID * fields;
    char * name;
    jint modifiers;

    get_class_methods (jvmti, class_handle, &method_count, &methods);
    for (i = 0; i != method_count; i++)
    {
      jmethodID method = methods[i];

      get_method_name (jvmti, method, &name, NULL, NULL);
      get_method_modifiers (jvmti, method, &modifiers);

      model_add_method (model, name, method, modifiers);

      deallocate (jvmti, name);
    }
    deallocate (jvmti, methods);

    get_class_fields (jvmti, class_handle, &field_count, &fields);
    for (i = 0; i != field_count; i++)
    {
      jfieldID field = fields[i];

      get_field_name (jvmti, class_handle, field, &name, NULL, NULL);
      get_field_modifiers (jvmti, class_handle, field, &modifiers);

      model_add_field (model, name, field, modifiers);

      deallocate (jvmti, name);
    }
    deallocate (jvmti, fields);
  }
  else if (art_api.available)
  {
    gpointer elements;
    guint n, i;
    const guint field_arrays[] = {
      art_api.class_offset_ifields,
      art_api.class_offset_sfields
    };
    guint field_array_cursor;
    gboolean merged_fields = art_api.class_offset_sfields == 0;

    elements = read_art_array (class_object, art_api.class_offset_methods, sizeof (gsize), NULL);
    n = *(guint16 *) (class_object + art_api.class_offset_copied_methods_offset);
    for (i = 0; i != n; i++)
    {
      jmethodID id;
      guint32 access_flags;
      jboolean is_static;
      jobject method, name;
      const char * name_str;
      jint modifiers;

      id = elements + (i * art_api.method_size);

      access_flags = *(guint32 *) (id + art_api.method_offset_access_flags);
      if ((access_flags & kAccConstructor) != 0)
        continue;
      is_static = (access_flags & kAccStatic) != 0;
      method = to_reflected_method (env, class_handle, id, is_static);
      name = call_object_method (env, method, java_api.method.get_name);
      name_str = get_string_utf_chars (env, name, NULL);
      modifiers = access_flags & 0xffff;

      model_add_method (model, name_str, id, modifiers);

      release_string_utf_chars (env, name, name_str);
      delete_local_ref (env, name);
      delete_local_ref (env, method);
    }

    for (field_array_cursor = 0; field_array_cursor != G_N_ELEMENTS (field_arrays); field_array_cursor++)
    {
      jboolean is_static;

      if (field_arrays[field_array_cursor] == 0)
        continue;

      if (!merged_fields)
        is_static = field_array_cursor == 1;

      elements = read_art_array (class_object, field_arrays[field_array_cursor], sizeof (guint32), &n);
      for (i = 0; i != n; i++)
      {
        jfieldID id;
        guint32 access_flags;
        jobject field, name;
        const char * name_str;
        jint modifiers;

        id = elements + (i * art_api.field_size);

        access_flags = *(guint32 *) (id + art_api.field_offset_access_flags);
        if (merged_fields)
          is_static = (access_flags & kAccStatic) != 0;
        field = to_reflected_field (env, class_handle, id, is_static);
        name = call_object_method (env, field, java_api.field.get_name);
        name_str = get_string_utf_chars (env, name, NULL);
        modifiers = access_flags & 0xffff;

        model_add_field (model, name_str, id, modifiers);

        release_string_utf_chars (env, name, name_str);
        delete_local_ref (env, name);
        delete_local_ref (env, field);
      }
    }
  }
  else
  {
    jobject elements;

    elements = call_object_method (env, class_handle, java_api.clazz.get_declared_methods);
    n = get_array_length (env, elements);
    for (i = 0; i != n; i++)
    {
      jobject method, name;
      const char * name_str;
      jmethodID id;
      jint modifiers;

      method = get_object_array_element (env, elements, i);
      name = call_object_method (env, method, java_api.method.get_name);
      name_str = get_string_utf_chars (env, name, NULL);
      id = from_reflected_method (env, method);
      modifiers = call_int_method (env, method, java_api.method.get_modifiers);

      model_add_method (model, name_str, id, modifiers);

      release_string_utf_chars (env, name, name_str);
      delete_local_ref (env, name);
      delete_local_ref (env, method);
    }
    delete_local_ref (env, elements);

    elements = call_object_method (env, class_handle, java_api.clazz.get_declared_fields);
    n = get_array_length (env, elements);
    for (i = 0; i != n; i++)
    {
      jobject field, name;
      const char * name_str;
      jfieldID id;
      jint modifiers;

      field = get_object_array_element (env, elements, i);
      name = call_object_method (env, field, java_api.field.get_name);
      name_str = get_string_utf_chars (env, name, NULL);
      id = from_reflected_field (env, field);
      modifiers = call_int_method (env, field, java_api.field.get_modifiers);

      model_add_field (model, name_str, id, modifiers);

      release_string_utf_chars (env, name, name_str);
      delete_local_ref (env, name);
      delete_local_ref (env, field);
    }
    delete_local_ref (env, elements);
  }

  g_mutex_lock (&lock);
  g_array_append_val (models, model);
  g_mutex_unlock (&lock);

  return model;
}

static void
model_add_method (Model * self,
                  const gchar * name,
                  jmethodID id,
                  jint modifiers)
{
  GHashTable * members = self->members;
  gchar * key, type;
  const gchar * value;

  if (name[0] == '$')
    key = g_strdup_printf ("_%s", name);
  else
    key = g_strdup (name);

  type = (modifiers & kAccStatic) != 0 ? 's' : 'i';

  value = g_hash_table_lookup (members, key);
  if (value == NULL)
    g_hash_table_insert (members, key, g_strdup_printf ("m:%c0x%zx", type, id));
  else
    g_hash_table_insert (members, key, g_strdup_printf ("%s:%c0x%zx", value, type, id));
}

static void
model_add_field (Model * self,
                 const gchar * name,
                 jfieldID id,
                 jint modifiers)
{
  GHashTable * members = self->members;
  gchar * key, type;

  if (name[0] == '$')
    key = g_strdup_printf ("_%s", name);
  else
    key = g_strdup (name);
  while (g_hash_table_contains (members, key))
  {
    gchar * new_key = g_strdup_printf ("_%s", key);
    g_free (key);
    key = new_key;
  }

  type = (modifiers & kAccStatic) != 0 ? 's' : 'i';

  g_hash_table_insert (members, key, g_strdup_printf ("f:%c0x%zx", type, id));
}

static void
model_free (Model * model)
{
  g_hash_table_unref (model->members);

  g_free (model);
}

gboolean
model_has (Model * self,
           const gchar * member)
{
  return g_hash_table_contains (self->members, member);
}

const gchar *
model_find (Model * self,
            const gchar * member)
{
  return g_hash_table_lookup (self->members, member);
}

gchar *
model_list (Model * self)
{
  GString * result;
  GHashTableIter iter;
  guint i;
  const gchar * name;

  result = g_string_sized_new (128);

  g_string_append_c (result, '[');

  g_hash_table_iter_init (&iter, self->members);
  for (i = 0; g_hash_table_iter_next (&iter, (gpointer *) &name, NULL); i++)
  {
    if (i > 0)
      g_string_append_c (result, ',');

    g_string_append_c (result, '"');
    g_string_append (result, name);
    g_string_append_c (result, '"');
  }

  g_string_append_c (result, ']');

  return g_string_free (result, FALSE);
}

gchar *
enumerate_methods_art (const gchar * class_query,
                       const gchar * method_query,
                       jboolean include_signature,
                       jboolean ignore_case,
                       jboolean skip_system_classes)
{
  gchar * result;
  EnumerateMethodsContext ctx;
  ArtClassVisitor visitor;
  ArtClassVisitorVTable visitor_vtable = { NULL, };

  ctx.class_query = make_pattern_spec (class_query, ignore_case);
  ctx.method_query = make_pattern_spec (method_query, ignore_case);
  ctx.include_signature = include_signature;
  ctx.ignore_case = ignore_case;
  ctx.skip_system_classes = skip_system_classes;
  ctx.groups = g_hash_table_new_full (NULL, NULL, NULL, NULL);

  visitor.vtable = &visitor_vtable;
  visitor.user_data = &ctx;

  visitor_vtable.visit = collect_matching_class_methods;

  art_api.visit_classes (art_api.linker, &visitor);

  result = finalize_method_groups_to_json (ctx.groups);

  g_hash_table_unref (ctx.groups);
  g_pattern_spec_free (ctx.method_query);
  g_pattern_spec_free (ctx.class_query);

  return result;
}

static jboolean
collect_matching_class_methods (ArtClassVisitor * self,
                                ArtClass * klass)
{
  EnumerateMethodsContext * ctx = self->user_data;
  const char * descriptor;
  StdString descriptor_storage = { 0, };
  gchar * class_name = NULL;
  gchar * class_name_copy = NULL;
  const gchar * normalized_class_name;
  JsonBuilder * group;
  size_t class_name_length;
  GHashTable * seen_method_names;
  gpointer elements;
  guint n, i;

  if (ctx->skip_system_classes && klass->class_loader == 0)
    goto skip_class;

  descriptor = art_api.get_class_descriptor (klass, &descriptor_storage);
  if (descriptor[0] != 'L')
    goto skip_class;

  class_name = class_name_from_signature (descriptor);

  if (ctx->ignore_case)
  {
    class_name_copy = g_utf8_strdown (class_name, -1);
    normalized_class_name = class_name_copy;
  }
  else
  {
    normalized_class_name = class_name;
  }

  if (!g_pattern_match_string (ctx->class_query, normalized_class_name))
    goto skip_class;

  group = NULL;
  class_name_length = strlen (class_name);
  seen_method_names = ctx->include_signature ? NULL : g_hash_table_new_full (g_str_hash, g_str_equal, g_free, NULL);

  elements = read_art_array (klass, art_api.class_offset_methods, sizeof (gsize), NULL);
  n = *(guint16 *) ((gpointer) klass + art_api.class_offset_copied_methods_offset);
  for (i = 0; i != n; i++)
  {
    ArtMethod * method;
    guint32 access_flags;
    jboolean is_constructor;
    StdString method_name = { 0, };
    const gchar * bare_method_name;
    gchar * bare_method_name_copy = NULL;
    const gchar * normalized_method_name;
    gchar * normalized_method_name_copy = NULL;

    method = elements + (i * art_api.method_size);

    access_flags = *(guint32 *) ((gpointer) method + art_api.method_offset_access_flags);
    is_constructor = (access_flags & kAccConstructor) != 0;

    art_api.pretty_method (&method_name, method, ctx->include_signature);
    bare_method_name = std_string_c_str (&method_name);
    if (ctx->include_signature)
    {
      const gchar * return_type_end, * name_begin;
      GString * name;

      return_type_end = strchr (bare_method_name, ' ');
      name_begin = return_type_end + 1 + class_name_length + 1;
      if (is_constructor && g_str_has_prefix (name_begin, "<clinit>"))
        goto skip_method;

      name = g_string_sized_new (64);

      if (is_constructor)
      {
        g_string_append (name, "$init");
        g_string_append (name, strchr (name_begin, '>') + 1);
      }
      else
      {
        g_string_append (name, name_begin);
      }
      g_string_append (name, ": ");
      g_string_append_len (name, bare_method_name, return_type_end - bare_method_name);

      bare_method_name_copy = g_string_free (name, FALSE);
      bare_method_name = bare_method_name_copy;
    }
    else
    {
      const gchar * name_begin;

      name_begin = bare_method_name + class_name_length + 1;
      if (is_constructor && strcmp (name_begin, "<clinit>") == 0)
        goto skip_method;

      if (is_constructor)
        bare_method_name = "$init";
      else
        bare_method_name += class_name_length + 1;
    }

    if (seen_method_names != NULL && g_hash_table_contains (seen_method_names, bare_method_name))
      goto skip_method;

    if (ctx->ignore_case)
    {
      normalized_method_name_copy = g_utf8_strdown (bare_method_name, -1);
      normalized_method_name = normalized_method_name_copy;
    }
    else
    {
      normalized_method_name = bare_method_name;
    }

    if (!g_pattern_match_string (ctx->method_query, normalized_method_name))
      goto skip_method;

    if (group == NULL)
    {
      group = g_hash_table_lookup (ctx->groups, GUINT_TO_POINTER (klass->class_loader));
      if (group == NULL)
      {
        group = json_builder_new_immutable ();
        g_hash_table_insert (ctx->groups, GUINT_TO_POINTER (klass->class_loader), group);

        json_builder_begin_object (group);

        json_builder_set_member_name (group, "loader");
        json_builder_add_int_value (group, klass->class_loader);

        json_builder_set_member_name (group, "classes");
        json_builder_begin_array (group);
      }

      json_builder_begin_object (group);

      json_builder_set_member_name (group, "name");
      json_builder_add_string_value (group, class_name);

      json_builder_set_member_name (group, "methods");
      json_builder_begin_array (group);
    }

    json_builder_add_string_value (group, bare_method_name);

    if (seen_method_names != NULL)
      g_hash_table_add (seen_method_names, g_strdup (bare_method_name));

skip_method:
    g_free (normalized_method_name_copy);
    g_free (bare_method_name_copy);
    std_string_destroy (&method_name);
  }

  if (seen_method_names != NULL)
    g_hash_table_unref (seen_method_names);

  if (group == NULL)
    goto skip_class;

  json_builder_end_array (group);
  json_builder_end_object (group);

skip_class:
  g_free (class_name_copy);
  g_free (class_name);
  std_string_destroy (&descriptor_storage);

  return TRUE;
}

gchar *
enumerate_methods_jvm (const gchar * class_query,
                       const gchar * method_query,
                       jboolean include_signature,
                       jboolean ignore_case,
                       jboolean skip_system_classes,
                       JNIEnv * env)
{
  gchar * result;
  GPatternSpec * class_pattern, * method_pattern;
  GHashTable * groups;
  gpointer * ef = env->functions;
  jobject (* new_global_ref) (JNIEnv *, jobject) = ef[21];
  void (* delete_local_ref) (JNIEnv *, jobject) = ef[23];
  jboolean (* is_same_object) (JNIEnv *, jobject, jobject) = ef[24];
  jvmtiEnv * jvmti = java_api.jvmti;
  gpointer * jf = jvmti->functions - 1;
  jvmtiError (* deallocate) (jvmtiEnv *, void * mem) = jf[47];
  jvmtiError (* get_class_signature) (jvmtiEnv *, jclass, char **, char **) = jf[48];
  jvmtiError (* get_class_methods) (jvmtiEnv *, jclass, jint *, jmethodID **) = jf[52];
  jvmtiError (* get_class_loader) (jvmtiEnv *, jclass, jobject *) = jf[57];
  jvmtiError (* get_method_name) (jvmtiEnv *, jmethodID, char **, char **, char **) = jf[64];
  jvmtiError (* get_loaded_classes) (jvmtiEnv *, jint *, jclass **) = jf[78];
  jint class_count, class_index;
  jclass * classes;

  class_pattern = make_pattern_spec (class_query, ignore_case);
  method_pattern = make_pattern_spec (method_query, ignore_case);
  groups = g_hash_table_new_full (NULL, NULL, NULL, NULL);

  if (get_loaded_classes (jvmti, &class_count, &classes) != JVMTI_ERROR_NONE)
    goto emit_results;

  for (class_index = 0; class_index != class_count; class_index++)
  {
    jclass klass = classes[class_index];
    jobject loader = NULL;
    gboolean have_loader = FALSE;
    char * signature = NULL;
    gchar * class_name = NULL;
    gchar * class_name_copy = NULL;
    const gchar * normalized_class_name;
    jint method_count, method_index;
    jmethodID * methods = NULL;
    JsonBuilder * group = NULL;
    GHashTable * seen_method_names = NULL;

    if (skip_system_classes)
    {
      if (get_class_loader (jvmti, klass, &loader) != JVMTI_ERROR_NONE)
        goto skip_class;
      have_loader = TRUE;

      if (loader == NULL)
        goto skip_class;
    }

    if (get_class_signature (jvmti, klass, &signature, NULL) != JVMTI_ERROR_NONE)
      goto skip_class;

    class_name = class_name_from_signature (signature);

    if (ignore_case)
    {
      class_name_copy = g_utf8_strdown (class_name, -1);
      normalized_class_name = class_name_copy;
    }
    else
    {
      normalized_class_name = class_name;
    }

    if (!g_pattern_match_string (class_pattern, normalized_class_name))
      goto skip_class;

    if (get_class_methods (jvmti, klass, &method_count, &methods) != JVMTI_ERROR_NONE)
      goto skip_class;

    if (!include_signature)
      seen_method_names = g_hash_table_new_full (g_str_hash, g_str_equal, g_free, NULL);

    for (method_index = 0; method_index != method_count; method_index++)
    {
      jmethodID method = methods[method_index];
      const gchar * method_name;
      char * method_name_value = NULL;
      char * method_signature_value = NULL;
      gchar * method_name_copy = NULL;
      const gchar * normalized_method_name;
      gchar * normalized_method_name_copy = NULL;

      if (get_method_name (jvmti, method, &method_name_value, include_signature ? &method_signature_value : NULL, NULL) != JVMTI_ERROR_NONE)
        goto skip_method;
      method_name = method_name_value;

      if (method_name[0] == '<')
      {
        if (strcmp (method_name, "<init>") == 0)
          method_name = "$init";
        else if (strcmp (method_name, "<clinit>") == 0)
          goto skip_method;
      }

      if (include_signature)
      {
        method_name_copy = format_method_signature (method_name, method_signature_value);
        method_name = method_name_copy;
      }

      if (seen_method_names != NULL && g_hash_table_contains (seen_method_names, method_name))
        goto skip_method;

      if (ignore_case)
      {
        normalized_method_name_copy = g_utf8_strdown (method_name, -1);
        normalized_method_name = normalized_method_name_copy;
      }
      else
      {
        normalized_method_name = method_name;
      }

      if (!g_pattern_match_string (method_pattern, normalized_method_name))
        goto skip_method;

      if (group == NULL)
      {
        if (!have_loader && get_class_loader (jvmti, klass, &loader) != JVMTI_ERROR_NONE)
          goto skip_method;

        if (loader == NULL)
        {
          group = g_hash_table_lookup (groups, NULL);
        }
        else
        {
          GHashTableIter iter;
          jobject cur_loader;
          JsonBuilder * cur_group;

          g_hash_table_iter_init (&iter, groups);
          while (g_hash_table_iter_next (&iter, (gpointer *) &cur_loader, (gpointer *) &cur_group))
          {
            if (cur_loader != NULL && is_same_object (env, cur_loader, loader))
            {
              group = cur_group;
              break;
            }
          }
        }

        if (group == NULL)
        {
          jobject l;
          gchar * str;

          l = (loader != NULL) ? new_global_ref (env, loader) : NULL;

          group = json_builder_new_immutable ();
          g_hash_table_insert (groups, l, group);

          json_builder_begin_object (group);

          json_builder_set_member_name (group, "loader");
          str = g_strdup_printf ("0x%" G_GSIZE_MODIFIER "x", GPOINTER_TO_SIZE (l));
          json_builder_add_string_value (group, str);
          g_free (str);

          json_builder_set_member_name (group, "classes");
          json_builder_begin_array (group);
        }

        json_builder_begin_object (group);

        json_builder_set_member_name (group, "name");
        json_builder_add_string_value (group, class_name);

        json_builder_set_member_name (group, "methods");
        json_builder_begin_array (group);
      }

      json_builder_add_string_value (group, method_name);

      if (seen_method_names != NULL)
        g_hash_table_add (seen_method_names, g_strdup (method_name));

skip_method:
      g_free (normalized_method_name_copy);
      g_free (method_name_copy);
      deallocate (jvmti, method_signature_value);
      deallocate (jvmti, method_name_value);
    }

skip_class:
    if (group != NULL)
    {
      json_builder_end_array (group);
      json_builder_end_object (group);
    }

    if (seen_method_names != NULL)
      g_hash_table_unref (seen_method_names);

    deallocate (jvmti, methods);

    g_free (class_name_copy);
    g_free (class_name);
    deallocate (jvmti, signature);

    if (loader != NULL)
      delete_local_ref (env, loader);

    delete_local_ref (env, klass);
  }

  deallocate (jvmti, classes);

emit_results:
  result = finalize_method_groups_to_json (groups);

  g_hash_table_unref (groups);
  g_pattern_spec_free (method_pattern);
  g_pattern_spec_free (class_pattern);

  return result;
}

static gchar *
finalize_method_groups_to_json (GHashTable * groups)
{
  GString * result;
  GHashTableIter iter;
  guint i;
  JsonBuilder * group;

  result = g_string_sized_new (1024);

  g_string_append_c (result, '[');

  g_hash_table_iter_init (&iter, groups);
  for (i = 0; g_hash_table_iter_next (&iter, NULL, (gpointer *) &group); i++)
  {
    JsonNode * root;
    gchar * json;

    if (i > 0)
      g_string_append_c (result, ',');

    json_builder_end_array (group);
    json_builder_end_object (group);

    root = json_builder_get_root (group);
    json = json_to_string (root, FALSE);
    g_string_append (result, json);
    g_free (json);
    json_node_unref (root);

    g_object_unref (group);
  }

  g_string_append_c (result, ']');

  return g_string_free (result, FALSE);
}

static GPatternSpec *
make_pattern_spec (const gchar * pattern,
                   jboolean ignore_case)
{
  GPatternSpec * spec;

  if (ignore_case)
  {
    gchar * str = g_utf8_strdown (pattern, -1);
    spec = g_pattern_spec_new (str);
    g_free (str);
  }
  else
  {
    spec = g_pattern_spec_new (pattern);
  }

  return spec;
}

static gchar *
class_name_from_signature (const gchar * descriptor)
{
  gchar * result, * c;

  result = g_strdup (descriptor + 1);

  for (c = result; *c != '\\0'; c++)
  {
    if (*c == '/')
      *c = '.';
  }

  c[-1] = '\\0';

  return result;
}

static gchar *
format_method_signature (const gchar * name,
                         const gchar * signature)
{
  GString * sig;
  const gchar * cursor;
  gint arg_index;

  sig = g_string_sized_new (128);

  g_string_append (sig, name);

  cursor = signature;
  arg_index = -1;
  while (TRUE)
  {
    const gchar c = *cursor;

    if (c == '(')
    {
      g_string_append_c (sig, c);
      cursor++;
      arg_index = 0;
    }
    else if (c == ')')
    {
      g_string_append_c (sig, c);
      cursor++;
      break;
    }
    else
    {
      if (arg_index >= 1)
        g_string_append (sig, ", ");

      append_type (sig, &cursor);

      if (arg_index != -1)
        arg_index++;
    }
  }

  g_string_append (sig, ": ");
  append_type (sig, &cursor);

  return g_string_free (sig, FALSE);
}

static void
append_type (GString * output,
             const gchar ** type)
{
  const gchar * cursor = *type;

  switch (*cursor)
  {
    case 'Z':
      g_string_append (output, "boolean");
      cursor++;
      break;
    case 'B':
      g_string_append (output, "byte");
      cursor++;
      break;
    case 'C':
      g_string_append (output, "char");
      cursor++;
      break;
    case 'S':
      g_string_append (output, "short");
      cursor++;
      break;
    case 'I':
      g_string_append (output, "int");
      cursor++;
      break;
    case 'J':
      g_string_append (output, "long");
      cursor++;
      break;
    case 'F':
      g_string_append (output, "float");
      cursor++;
      break;
    case 'D':
      g_string_append (output, "double");
      cursor++;
      break;
    case 'V':
      g_string_append (output, "void");
      cursor++;
      break;
    case 'L':
    {
      gchar ch;

      cursor++;
      for (; (ch = *cursor) != ';'; cursor++)
      {
        g_string_append_c (output, (ch != '/') ? ch : '.');
      }
      cursor++;

      break;
    }
    case '[':
      *type = cursor + 1;
      append_type (output, type);
      g_string_append (output, "[]");
      return;
    default:
      g_string_append (output, "BUG");
      cursor++;
  }

  *type = cursor;
}

void
dealloc (gpointer mem)
{
  g_free (mem);
}

static gpointer
read_art_array (gpointer object_base,
                guint field_offset,
                guint length_size,
                guint * length)
{
  gpointer result, header;
  guint n;

  header = GSIZE_TO_POINTER (*(guint64 *) (object_base + field_offset));
  if (header != NULL)
  {
    result = header + length_size;
    if (length_size == sizeof (guint32))
      n = *(guint32 *) header;
    else
      n = *(guint64 *) header;
  }
  else
  {
    result = NULL;
    n = 0;
  }

  if (length != NULL)
    *length = n;

  return result;
}

static void
std_string_destroy (StdString * str)
{
  if ((str->l.capacity & 1) != 0)
    art_api.free (str->l.data);
}

static gchar *
std_string_c_str (StdString * self)
{
  if ((self->l.capacity & 1) != 0)
    return self->l.data;

  return self->s.data;
}
`,su=/(.+)!([^/]+)\/?([isu]+)?/,Ae=null,Ei=null,qe=class t{static build(e,n){return vi(n),Ei(e,n,r=>new t(Ae.new(e,r,n)))}static enumerateMethods(e,n,r){vi(r);let o=e.match(su);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),c=!1,a=!1,l=!1,d=o[3];d!==void 0&&(c=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,l=d.indexOf("u")!==-1);let p;if(n.jvmti!==null){let f=Ae.enumerateMethodsJvm(i,s,ot(c),ot(a),ot(l),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ae.dealloc(f)}}else Ie(r.vm,r,f=>{let u=Ae.enumerateMethodsArt(i,s,ot(c),ot(a),ot(l));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;p=JSON.parse(u.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,f,ptr(y)):null,m})}finally{Ae.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return Ae.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ae.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ae.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ae.dealloc(e)}}};function vi(t){Ae===null&&(Ae=au(t),Ei=cu(Ae,t.vm))}function au(t){let e=It(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,c=10*4+5*r,a=o+i+s+c,d=Memory.alloc(a),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=f;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(M=>{y=y.writePointer(M).add(r)});let v=f.add(s),{vm:N}=t;if(e.flavor==="art"){let M;if(n!==null)M=[0,0,0,0];else{let j=_r(N).offset;M=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let L=ve(N),S=en(N),k=v;[1,...M,L.size,L.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(j=>{k=k.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,w)=>{j===void 0&&(j=NULL),k=k.writePointer(j).add(r)})}let C=new CModule(iu,{lock:d,models:p,java_api:f,art_api:v}),O={exceptions:"propagate"},R={exceptions:"propagate",scheduling:"exclusive"};return{handle:C,new:new NativeFunction(C.model_new,"pointer",["pointer","pointer","pointer"],O),has:new NativeFunction(C.model_has,"bool",["pointer","pointer"],R),find:new NativeFunction(C.model_find,"pointer",["pointer","pointer"],R),list:new NativeFunction(C.model_list,"pointer",["pointer"],R),enumerateMethodsArt:new NativeFunction(C.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],O),enumerateMethodsJvm:new NativeFunction(C.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],O),dealloc:new NativeFunction(C.dealloc,"void",["pointer"],R)}}function cu(t,e){let n=It();if(n.flavor!=="art")return lu;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let c;return Ie(e,i,a=>{let l=r(e,a,o);c=s(l)}),c}}function lu(t,e,n){return n(NULL)}function ot(t){return t?1:0}var At=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,c=o.get(s);o.delete(s),this.destroy(c,r)}o.set(e,n)}};var Nt=1,Or=256,Si=65536,du=305419896,wi=32,Ii=12,Ai=8,Ni=8,Ti=4,Ci=4,ki=12,uu=0,pu=1,fu=2,hu=3,_u=4,mu=5,gu=6,yu=4096,bu=4097,vu=4099,Eu=8192,Su=8193,wu=8194,Iu=8195,Au=8196,Nu=8198,Tu=24,Cu=28,ku=2,xu=24,xi=g.from([3,0,7,14,0]),Lr="Ldalvik/annotation/Throws;",Lu=g.from([0]);function Mu(t){let e=new jr,n=Object.assign({},t);return e.addClass(n),e.build()}var jr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Pu(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:c,annotationDirectories:a,annotationSets:l,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,m=12,y=20,v=112;u+=v;let N=u,C=f.length*Ci;u+=C;let O=u,R=p.length*Ti;u+=R;let M=u,L=s.length*Ii;u+=L;let S=u,k=o.length*Ai;u+=k;let j=u,w=i.length*Ni;u+=w;let F=u,B=n.length*wi;u+=B;let z=u,U=l.map(T=>{let D=u;return T.offset=D,u+=4+T.items.length*4,D}),V=n.reduce((T,D)=>(D.classData.constructorMethods.forEach(q=>{let[,K,W]=q;(K&Or)===0&&W>=0&&(q.push(u),T.push({offset:u,superConstructor:W}),u+=xu)}),T),[]);a.forEach(T=>{T.offset=u,u+=16+T.methods.length*8});let re=r.map(T=>{u=Mr(u,4);let D=u;return T.offset=D,u+=4+2*T.types.length,D}),ie=c.map(T=>{u=Mr(u,4);let D=u;return T.offset=D,u+=4+2*T.types.length,D}),pe=[],ee=f.map(T=>{let D=u,J=g.from(Ee(T.length)),q=g.from(T,"utf8"),K=g.concat([J,q,Lu]);return pe.push(K),u+=K.length,D}),de=V.map(T=>{let D=u;return u+=xi.length,D}),te=d.map(T=>{let D=ju(T);return T.offset=u,u+=D.length,D}),se=n.map((T,D)=>{T.classData.offset=u;let J=Ou(T);return u+=J.length,J}),Te=0,dt=0;u=Mr(u,4);let Z=u,be=r.length+c.length,Me=4+(o.length>0?1:0)+2+l.length+V.length+a.length+(be>0?1:0)+1+de.length+d.length+n.length+1,Ve=4+Me*ki;u+=Ve;let Ue=u-z,Ye=u,I=g.alloc(Ye);I.write(`dex
035`),I.writeUInt32LE(Ye,32),I.writeUInt32LE(v,36),I.writeUInt32LE(du,40),I.writeUInt32LE(Te,44),I.writeUInt32LE(dt,48),I.writeUInt32LE(Z,52),I.writeUInt32LE(f.length,56),I.writeUInt32LE(N,60),I.writeUInt32LE(p.length,64),I.writeUInt32LE(O,68),I.writeUInt32LE(s.length,72),I.writeUInt32LE(M,76),I.writeUInt32LE(o.length,80),I.writeUInt32LE(o.length>0?S:0,84),I.writeUInt32LE(i.length,88),I.writeUInt32LE(j,92),I.writeUInt32LE(n.length,96),I.writeUInt32LE(F,100),I.writeUInt32LE(Ue,104),I.writeUInt32LE(z,108),ee.forEach((T,D)=>{I.writeUInt32LE(T,N+D*Ci)}),p.forEach((T,D)=>{I.writeUInt32LE(T,O+D*Ti)}),s.forEach((T,D)=>{let[J,q,K]=T,W=M+D*Ii;I.writeUInt32LE(J,W),I.writeUInt32LE(q,W+4),I.writeUInt32LE(K!==null?K.offset:0,W+8)}),o.forEach((T,D)=>{let[J,q,K]=T,W=S+D*Ai;I.writeUInt16LE(J,W),I.writeUInt16LE(q,W+2),I.writeUInt32LE(K,W+4)}),i.forEach((T,D)=>{let[J,q,K]=T,W=j+D*Ni;I.writeUInt16LE(J,W),I.writeUInt16LE(q,W+2),I.writeUInt32LE(K,W+4)}),n.forEach((T,D)=>{let{interfaces:J,annotationsDirectory:q}=T,K=J!==null?J.offset:0,W=q!==null?q.offset:0,ut=0,Se=F+D*wi;I.writeUInt32LE(T.index,Se),I.writeUInt32LE(T.accessFlags,Se+4),I.writeUInt32LE(T.superClassIndex,Se+8),I.writeUInt32LE(K,Se+12),I.writeUInt32LE(T.sourceFileIndex,Se+16),I.writeUInt32LE(W,Se+20),I.writeUInt32LE(T.classData.offset,Se+24),I.writeUInt32LE(ut,Se+28)}),l.forEach((T,D)=>{let{items:J}=T,q=U[D];I.writeUInt32LE(J.length,q),J.forEach((K,W)=>{I.writeUInt32LE(K.offset,q+4+W*4)})}),V.forEach((T,D)=>{let{offset:J,superConstructor:q}=T,K=1,W=1,ut=1,Se=0,Rt=4;I.writeUInt16LE(K,J),I.writeUInt16LE(W,J+2),I.writeUInt16LE(ut,J+4),I.writeUInt16LE(Se,J+6),I.writeUInt32LE(de[D],J+8),I.writeUInt32LE(Rt,J+12),I.writeUInt16LE(4208,J+16),I.writeUInt16LE(q,J+18),I.writeUInt16LE(0,J+20),I.writeUInt16LE(14,J+22)}),a.forEach(T=>{let D=T.offset,J=0,q=0,K=T.methods.length,W=0;I.writeUInt32LE(J,D),I.writeUInt32LE(q,D+4),I.writeUInt32LE(K,D+8),I.writeUInt32LE(W,D+12),T.methods.forEach((ut,Se)=>{let Rt=D+16+Se*8,[ds,us]=ut;I.writeUInt32LE(ds,Rt),I.writeUInt32LE(us.offset,Rt+4)})}),r.forEach((T,D)=>{let J=re[D];I.writeUInt32LE(T.types.length,J),T.types.forEach((q,K)=>{I.writeUInt16LE(q,J+4+K*2)})}),c.forEach((T,D)=>{let J=ie[D];I.writeUInt32LE(T.types.length,J),T.types.forEach((q,K)=>{I.writeUInt16LE(q,J+4+K*2)})}),pe.forEach((T,D)=>{T.copy(I,ee[D])}),de.forEach(T=>{xi.copy(I,T)}),te.forEach((T,D)=>{T.copy(I,d[D].offset)}),se.forEach((T,D)=>{T.copy(I,n[D].classData.offset)}),I.writeUInt32LE(Me,Z);let fe=[[uu,1,_],[pu,f.length,N],[fu,p.length,O],[hu,s.length,M]];o.length>0&&fe.push([_u,o.length,S]),fe.push([mu,i.length,j]),fe.push([gu,n.length,F]),l.forEach((T,D)=>{fe.push([vu,T.items.length,U[D]])}),V.forEach(T=>{fe.push([Su,1,T.offset])}),a.forEach(T=>{fe.push([Nu,1,T.offset])}),be>0&&fe.push([bu,be,re.concat(ie)[0]]),fe.push([wu,f.length,ee[0]]),de.forEach(T=>{fe.push([Iu,1,T])}),d.forEach(T=>{fe.push([Au,1,T.offset])}),n.forEach(T=>{fe.push([Eu,1,T.classData.offset])}),fe.push([yu,1,Z]),fe.forEach((T,D)=>{let[J,q,K]=T,W=Z+4+D*ki;I.writeUInt16LE(J,W),I.writeUInt32LE(q,W+4),I.writeUInt32LE(K,W+8)});let ho=new Checksum("sha1");return ho.update(I.slice(m+y)),g.from(ho.getDigest()).copy(I,m),I.writeUInt32LE(zu(I,m),h),I}};function Ou(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Ee(e.length)).concat(Ee(n.length)).concat(Ee(r.length)).concat(e.reduce((i,[s,c])=>i.concat(Ee(s)).concat(Ee(c)),[])).concat(n.reduce((i,[s,c,,a])=>i.concat(Ee(s)).concat(Ee(c)).concat(Ee(a||0)),[])).concat(r.reduce((i,[s,c])=>i.concat(Ee(s)).concat(Ee(c)).concat([0]),[])))}function ju(t){let{thrownTypes:e}=t;return g.from([ku].concat(Ee(t.type)).concat([1]).concat(Ee(t.value)).concat([Cu,e.length]).concat(e.reduce((n,r)=>(n.push(Tu,r),n),[])))}function Pu(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},c=new Set,a=new Set;t.forEach(w=>{let{name:F,superClass:B,sourceFileName:z}=w;e.add("this"),e.add(F),n.add(F),e.add(B),n.add(B),e.add(z),w.interfaces.forEach(U=>{e.add(U),n.add(U)}),w.fields.forEach(U=>{let[V,re]=U;e.add(V),e.add(re),n.add(re),o.push([w.name,re,V])}),w.methods.some(([U])=>U==="<init>")||(w.methods.unshift(["<init>","V",[]]),c.add(F)),w.methods.forEach(U=>{let[V,re,ie,pe=[],ee]=U;e.add(V);let de=l(re,ie),te=null;if(pe.length>0){let se=pe.slice();se.sort(),te=se.join("|");let Te=s[te];Te===void 0&&(Te={id:te,types:se},s[te]=Te),e.add(Lr),n.add(Lr),pe.forEach(dt=>{e.add(dt),n.add(dt)}),e.add("value")}if(i.push([w.name,de,V,te,ee]),V==="<init>"){a.add(F+"|"+de);let se=B+"|"+de;c.has(F)&&!a.has(se)&&(i.push([B,de,V,null,0]),a.add(se))}})});function l(w,F){let B=[w].concat(F),z=B.join("|");if(r[z]!==void 0)return z;e.add(w),n.add(w),F.forEach(V=>{e.add(V),n.add(V)});let U=B.map(Bu).join("");return e.add(U),r[z]=[z,U,w,F],z}let d=Array.from(e);d.sort();let p=d.reduce((w,F,B)=>(w[F]=B,w),{}),f=Array.from(n).map(w=>p[w]);f.sort(Li);let u=f.reduce((w,F,B)=>(w[d[F]]=B,w),{}),_=Object.keys(r).map(w=>r[w]);_.sort(Fu);let h={},m=_.map(w=>{let[,F,B,z]=w,U;if(z.length>0){let V=z.join("|");U=h[V],U===void 0&&(U={types:z.map(re=>u[re]),offset:-1},h[V]=U)}else U=null;return[p[F],u[B],U]}),y=_.reduce((w,F,B)=>{let[z]=F;return w[z]=B,w},{}),v=Object.keys(h).map(w=>h[w]),N=o.map(w=>{let[F,B,z]=w;return[u[F],u[B],p[z]]});N.sort(Du);let C=i.map(w=>{let[F,B,z,U,V]=w;return[u[F],y[B],p[z],U,V]});C.sort(Uu);let O=Object.keys(s).map(w=>s[w]).map(w=>({id:w.id,type:u[Lr],value:p.value,thrownTypes:w.types.map(F=>u[F]),offset:-1})),R=O.map(w=>({id:w.id,items:[w],offset:-1})),M=R.reduce((w,F,B)=>(w[F.id]=B,w),{}),L={},S=[],k=t.map(w=>{let F=u[w.name],B=Nt,z=u[w.superClass],U,V=w.interfaces.map(Z=>u[Z]);if(V.length>0){V.sort(Li);let Z=V.join("|");U=L[Z],U===void 0&&(U={types:V,offset:-1},L[Z]=U)}else U=null;let re=p[w.sourceFileName],ie=C.reduce((Z,be,Me)=>{let[Ve,Ue,Ye,I,fe]=be;return Ve===F&&Z.push([Me,Ye,I,Ue,fe]),Z},[]),pe=null,ee=ie.filter(([,,Z])=>Z!==null).map(([Z,,be])=>[Z,R[M[be]]]);ee.length>0&&(pe={methods:ee,offset:-1},S.push(pe));let de=N.reduce((Z,be,Me)=>{let[Ve]=be;return Ve===F&&Z.push([Me>0?1:0,Nt]),Z},[]),te=p["<init>"],se=ie.filter(([,Z])=>Z===te).map(([Z,,,be])=>{if(c.has(w.name)){let Me=-1,Ve=C.length;for(let Ue=0;Ue!==Ve;Ue++){let[Ye,I,fe]=C[Ue];if(Ye===z&&fe===te&&I===be){Me=Ue;break}}return[Z,Nt|Si,Me]}else return[Z,Nt|Si|Or,-1]}),Te=Ru(ie.filter(([,Z])=>Z!==te).map(([Z,,,,be])=>[Z,be|Nt|Or]));return{index:F,accessFlags:B,superClassIndex:z,interfaces:U,sourceFileIndex:re,annotationsDirectory:pe,classData:{instanceFields:de,constructorMethods:se,virtualMethods:Te,offset:-1}}}),j=Object.keys(L).map(w=>L[w]);return{classes:k,interfaces:j,fields:N,methods:C,protos:m,parameters:v,annotationDirectories:S,annotationSets:R,throwsAnnotations:O,types:f,strings:d}}function Ru(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Li(t,e){return t-e}function Fu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),c=i.join("|");return s<c?-1:s>c?1:0}function Du(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Uu(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Bu(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ee(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Mr(t,e){let n=t%e;return n===0?t:t+e-n}function zu(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Mi=Mu;var Ju=1,Pr=null,Oi=null;function ji(t){Pr=t}function Rr(t,e,n){let r=it(t);return r===null&&(t.indexOf("[")===0?r=Fr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=Gu(t,e,n))),Object.assign({className:t},r)}var Pi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ne,toJni:Ne,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ne,toJni:Ne,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ne,toJni:Ne,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ne,toJni:Ne,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Vu=new Set(Object.values(Pi).map(t=>t.name));function it(t){let e=Pi[t];return e!==void 0?e:null}function Gu(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=$u(n):o=Hu(t,e,n),r[t]=o),o}function $u(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Hu(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function c(l){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,l)}function a(){if(i===null){let l=s();i=n.use("java.lang.String").class.isAssignableFrom(l)}return i}return{name:We(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(l){return l===null?!0:l===void 0?!1:l.$h instanceof NativePointer?c(l):typeof l=="string"&&a()},fromJni(l,d,p){return l.isNull()?null:a()&&e?d.stringFromJni(l):n.cast(l,n.use(t),p)},toJni(l,d){return l===null?NULL:typeof l=="string"?d.newStringUtf(l):l.$h},toString(){return this.name}}}var Zu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=qu("["+e,n),t),{});function qu(t,e){let n=b.prototype,r=Xu(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Yu(i,e)},fromJni(i,s,c){return Ku(i,o,s,c)},toJni(i,s){return Qu(i,o,s)}}}function Fr(t,e,n){let r=Zu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Rr(o,e,n),s=0,c=o.length;for(;s!==c&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Vu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let l="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let m=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,p))}finally{p.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(l),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(l),f)}return u.$dispose=Wu,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=n.use(o).$borrowClassHandle(p);try{let m=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let y=0;y!==u;y++){let v=i.toJni(d[y],p);try{p.setObjectArrayElement(m,y,v)}finally{i.type==="pointer"&&p.getObjectRefType(v)===Ju&&p.deleteLocalRef(v)}p.throwIfExceptionPending()}return m}finally{h.unref(p)}}}}function Wu(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Ku(t,e,n,r){if(t.isNull())return null;let o=it(e.typeName),i=n.getArrayLength(t);return new on(t,e,o,i,n,r)}function Qu(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=it(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let c=i.byteSize,a=i.write,l=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)a(d.add(p*c),l(t[p]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Yu(t,e){if(t===null)return!0;if(t instanceof on)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=it(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function on(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Oi)}Oi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(on.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new on(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Pr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Pr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let c=0;c!==t;c++){let a=r(o(i.add(c*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function We(t){return"L"+t.replace(/\./g,"/")+";"}function Xu(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ne(t){return t}var ep=4,{ensureClassInitialized:Ri,makeMethodMangler:Ji}=nn,tp=8,Br=1,Ct=2,Re=3,Dr=1,zr=2,sn=1,Vi=2,Fi=Symbol("PENDING_USE"),Di="/data/local/tmp",{getCurrentThreadId:cn,pointerSize:Tt}=Process,me={state:"empty",factories:[],loaders:null,Integer:null},H=null,X=null,Gi=null,$i=null,Hi=null,Zi=null,qi=null,Ui=null,Ur=null,at=new Map,ze=class t{static _initialize(e,n){H=e,X=n,Gi=n.flavor==="art",n.flavor==="jvm"&&(Ri=_i,Ji=gi)}static _disposeAll(e){me.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Ep(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Gr(i,e),i}constructor(){this.cacheDir=Di,this.codeCacheDir=Di+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new At(10,rp),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],me.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Er(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&me.state==="ready"&&this===me.factories[0]&&Gr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=H.getEnv(),{_loader:s}=this,c=s!==null?ip(e,s,i):op(e);o=this._make(e,c,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Fi;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Fi),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=np(),i=Object.create(Hr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let c=s.$borrowClassHandle(r);try{let a=c.value;Ri(r,a),i.$l=qe.build(a,r)}finally{c.unref(r)}return s}retain(e){let n=H.getEnv();return e.$clone(n)}cast(e,n,r){let o=H.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let c=n.$C;return new c(i,sn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,sn,r,!1);return i.$r=Script.bindWeak(i,H.makeHandleDestructor(e)),i}array(e,n){let r=H.getEnv(),o=it(e);o!==null&&(e=o.name);let i=Fr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=H.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),c=e.name,a=e.implements||[],l=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:We(c),sourceFileName:wp(c),superClass:We(l.$n),interfaces:a.map(S=>We(S.$n)),fields:d,methods:p},u=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(k=>{let j=this.cast(k,o).getCanonicalName();u.push(this.use(j))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(S=>{let k=this._getType(_[S]);d.push([S,k.name])});let h={},m={};u.forEach(S=>{let k=S.$borrowClassHandle(n);r.push(k);let j=k.value;S.$ownMembers.filter(w=>S[w].overloads!==void 0).forEach(w=>{let F=S[w],B=F.overloads,z=B.map(U=>Bi(w,U.returnType,U.argumentTypes));h[w]=[F,z,j],B.forEach((U,V)=>{let re=z[V];m[re]=[U,j]})})});let y=e.methods||{},N=Object.keys(y).reduce((S,k)=>{let j=y[k],w=k==="$init"?"<init>":k;return j instanceof Array?S.push(...j.map(F=>[w,F])):S.push([w,j]),S},[]),C=[];N.forEach(([S,k])=>{let j=Re,w,F,B=[],z;if(typeof k=="function"){let ie=h[S];if(ie!==void 0&&Array.isArray(ie)){let[pe,ee,de]=ie;if(ee.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete m[ee[0]];let te=pe.overloads[0];j=te.type,w=te.returnType,F=te.argumentTypes,z=k;let se=n.toReflectedMethod(de,te.handle,0),Te=s(n.handle,se,i.getGenericExceptionTypes);B=$r(n,Te).map(We),n.deleteLocalRef(Te),n.deleteLocalRef(se)}else w=this._getType("void"),F=[],z=k}else{if(k.isStatic&&(j=Ct),w=this._getType(k.returnType||"void"),F=(k.argumentTypes||[]).map(ee=>this._getType(ee)),z=k.implementation,typeof z!="function")throw new Error("Expected a function implementation for method: "+S);let ie=Bi(S,w,F),pe=m[ie];if(pe!==void 0){let[ee,de]=pe;delete m[ie],j=ee.type,w=ee.returnType,F=ee.argumentTypes;let te=n.toReflectedMethod(de,ee.handle,0),se=s(n.handle,te,i.getGenericExceptionTypes);B=$r(n,se).map(We),n.deleteLocalRef(se),n.deleteLocalRef(te)}}let U=w.name,V=F.map(ie=>ie.name),re="("+V.join("")+")"+U;p.push([S,U,V,B,j===Ct?tp:0]),C.push([S,re,j,w,F,z])});let O=Object.keys(m);if(O.length>0)throw new Error("Missing implementation for: "+O.join(", "));let R=an.fromBuffer(Mi(f),this);try{R.load()}finally{R.file.delete()}let M=this.use(e.name),L=N.length;if(L>0){let S=3*Tt,k=Memory.alloc(L*S),j=[],w=[];C.forEach(([z,U,V,re,ie,pe],ee)=>{let de=Memory.allocUtf8String(z),te=Memory.allocUtf8String(U),se=Wi(z,M,V,re,ie,pe);k.add(ee*S).writePointer(de),k.add(ee*S+Tt).writePointer(te),k.add(ee*S+2*Tt).writePointer(se),w.push(de,te),j.push(se)});let F=M.$borrowClassHandle(n);r.push(F);let B=F.value;n.registerNatives(B,k,L),n.throwIfExceptionPending(),M.$nativeMethods=j}return M}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=H.getEnv(),{flavor:o}=X;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=X["art::gc::Heap::VisitObjects"]===void 0;if(i&&X["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ie(H,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=X,s=1,c=3,a=o.$borrowClassHandle(n),l=int64(a.value.toString());try{let d=new NativeCallback((y,v,N,C)=>(N.writeS64(l),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,c,d,a.value);let p=Memory.alloc(8);p.writeS64(l);let f=Memory.alloc(ep),u=Memory.alloc(Tt);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*Tt).readPointer());i.deallocate(h);try{for(let y of m){let v=this.cast(y,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Et.$new(r,H),c,a=i.$borrowClassHandle(n);try{let f=X["art::JavaVMExt::DecodeGlobal"](X.vm,r,a.value);c=s.newHandle(f)}finally{a.unref(n)}let l=0,d=vt.$new();X["art::gc::Heap::GetInstances"](X.artHeap,s,c,l,d);let p=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],c=X["art::JavaVMExt::AddGlobalRef"],a=X.vm,l,d=i.$borrowClassHandle(n);try{l=X["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let p=Tr(l,f=>{s.push(c(a,r,f))});X["art::gc::Heap::VisitObjects"](X.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(X.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),c;switch(Process.arch){case"arm":c="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":c="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,c,{onMatch:(a,l)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return X.addLocalReference=d,H.perform(p=>{i(this,p)}),"stop"},onError(a){},onComplete(){X.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,c){let{DVM_JNI_ENV_OFFSET_SELF:a}=nn,l=c.handle.add(a).readPointer(),d,p=o.$borrowClassHandle(c);try{d=X.dvmDecodeIndirectRef(l,p.value)}finally{p.unref(c)}let f=d.toMatchPattern(),u=X.dvmHeapSourceGetBase(),h=X.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(m,y)=>{X.dvmIsValidObject(m)&&H.perform(v=>{let N=v.handle.add(a).readPointer(),C,O=X.addLocalReference(N,m);try{C=s.cast(O,o)}finally{v.deleteLocalRef(O)}if(r.onMatch(C)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new an(e,null,this)}_getType(e,n=!0){return Rr(e,n,this)}};function np(){return function(t,e,n,r){return Hr.call(this,t,e,n,r)}}function Hr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,H.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,$i)}$i={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Hr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=H.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=H.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:H.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=H.getEnv(),e=this.$s.$C;return new e(this.$h,Vi,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=H.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let c=sp(this);e=s._make(i,c,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return H.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=H.getEnv(),o=this.$borrowClassHandle(r);try{n=ap(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Zr(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=H.getEnv(),c=this.$borrowClassHandle(s);try{n=cp(t,o,c.value,this.$w,s)}finally{c.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Zr(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Zr.prototype.ref=function(){return this.refs++,this};Zr.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function rp(t,e){t.unref(e)}function op(t){let e=t.replace(/\./g,"/");return function(n){let r=cn();Qi(r);try{return n.findClass(e)}finally{Yi(r)}}}function ip(t,e,n){return Ur===null&&(Ui=n.vaMethod("pointer",["pointer"]),Ur=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=cn();Qi(i);try{let s=Ui(r.handle,e.$h,Ur,o);return r.throwIfExceptionPending(),s}finally{Yi(i),r.deleteLocalRef(o)}}}function sp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function ap(t,e,n){let{$n:r,$f:o}=e,i=Sp(r),s=n.javaLangClass(),c=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),l=n.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,v,N=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(N),v=a(n.handle,N,c.getGenericParameterTypes)}finally{n.deleteLocalRef(N)}let C;try{C=$r(n,v).map(O=>o._getType(O))}finally{n.deleteLocalRef(v)}d.push(st(i,e,Br,y,f,C,n)),p.push(st(i,e,Re,y,u,C,n))}else{if(l(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),v=n.getMethodId(y,"<init>","()V");d.push(st(i,e,Br,v,f,[],n)),p.push(st(i,e,Re,v,u,[],n))}}finally{n.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:Jr(d),initOnly:Jr(p)}}function cp(t,e,n,r,o){return e.startsWith("m")?lp(t,e,n,r,o):yp(t,e,n,r,o)}function lp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),c=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),l=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?Ct:Re,_=ptr(f.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,u===Ct?1:0);try{let v=!!l(o.handle,y,c.isVarArgs),N=a(o.handle,y,c.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(N))}finally{o.deleteLocalRef(N)}let C=a(o.handle,y,c.getParameterTypes);try{let O=o.getArrayLength(C);for(let R=0;R!==O;R++){let M=o.getObjectArrayElement(C,R),L;try{L=v&&R===O-1?o.getArrayTypeName(M):o.getTypeName(M)}finally{o.deleteLocalRef(M)}let S=i._getType(L);m.push(S)}}finally{o.deleteLocalRef(C)}}catch{return null}finally{o.deleteLocalRef(y)}return st(t,r,u,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&_p(d);let p=Jr(d);return function(f){return p}}function Jr(t){let e=dp();return Object.setPrototypeOf(e,Hi),e._o=t,e}function dp(){let t=function(){return t.invoke(this,arguments)};return t}Hi=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Vr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Ke(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Ke(this),this._o[0].implementation},set(t){Ke(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Ke(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Ke(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Ke(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Ke(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Re&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Vr(this.methodName,this.overloads,"argument types do not match any of:")}}});function Bi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Ke(t){let e=t._o;e.length>1&&Vr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Vr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(c=>c.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function st(t,e,n,r,o,i,s,c){let a=o.type,l=i.map(f=>f.type);s===null&&(s=H.getEnv());let d,p;return n===Re?(d=s.vaMethod(a,l,c),p=s.nonvirtualVaMethod(a,l,c)):n===Ct?(d=s.staticVaMethod(a,l,c),p=d):(d=s.constructor(l,c),p=d),up([t,e,n,r,o,i,d,p])}function up(t){let e=pp();return Object.setPrototypeOf(e,Zi),e._p=t,e}function pp(){let t=function(){return t.invoke(this,arguments)};return t}Zi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Br)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(H),this._r=void 0),t!==null){let[i,s,c,a,l,d]=e,p=Wi(i,s,c,l,d,t,this),f=Ji(a);p._m=f,this._r=p,f.replace(p,c===Re,d,H,X),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return st(...e,null,t)}},invoke:{value(t,e){let n=H.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],c=this._r,a=o===Re,l=e.length,d=2+l;n.pushLocalFrame(d);let p=null;try{let f;a?f=t.$getHandle():(p=t.$borrowClassHandle(n),f=p.value);let u,_=t.$t;c===void 0?u=r[3]:(u=c._m.resolveTarget(t,a,n,X),Gi&&c._c.has(cn())&&(_=Vi));let h=[n.handle,f,u];for(let v=0;v!==l;v++)h.push(s[v].toJni(e[v],n));let m;_===sn?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{p!==null&&p.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Wi(t,e,n,r,o,i,s=null){let c=new Set,a=fp([t,e,n,r,o,i,s,c]),l=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return l._c=c,l}function fp(t){return function(){return hp(arguments,t)}}function hp(t,e){let n=new b(t[0],H),[r,o,i,s,c,a,l,d]=e,p=[],f;if(i===Re){let h=o.$C;f=new h(t[1],sn,n,!1)}else f=o;let u=cn();n.pushLocalFrame(3);let _=!0;H.link(u,n);try{d.add(u);let h;l===null||!at.has(u)?h=a:h=l;let m=[],y=t.length-2;for(let C=0;C!==y;C++){let R=c[C].fromJni(t[2+C],n,!1);m.push(R),p.push(R)}let v=h.apply(f,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let N=s.toJni(v,n);return s.type==="pointer"&&(N=n.popLocalFrame(N),_=!1,p.push(v)),N}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{H.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function _p(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(mp([e,n]))}function mp(t){let e=gp();return Object.setPrototypeOf(e,qi),e._p=t,e}function gp(){return function(){return this}}qi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function yp(t,e,n,r,o){let i=e[2]==="s"?Dr:zr,s=ptr(e.substr(3)),{$f:c}=r,a,l=o.toReflectedField(n,s,i===Dr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,l,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(l)}let d;try{d=c._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let p,f,u=d.type;return i===Dr?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),bp([i,d,s,p,f])}function bp(t){return function(e){return new Ki([e].concat(t))}}function Ki(t){this._p=t}Object.defineProperties(Ki.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=H.getEnv();i.pushLocalFrame(4);let s=null;try{let c;if(e===zr){if(c=t.$getHandle(),c===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),c=s.value;let a=o(i.handle,c,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=H.getEnv();s.pushLocalFrame(4);let c=null;try{let a;if(n===zr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else c=e.$borrowClassHandle(s),a=c.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let l=r.toJni(t,s);i(s.handle,a,o,l),s.throwIfExceptionPending()}finally{c!==null&&c.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var an=class t{static fromBuffer(e,n){let r=zi(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),vp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),H.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=zi(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function zi(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function vp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Ep(){switch(me.state){case"empty":{me.state="pending";let t=me.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");me.loaders=e.$new(),me.Integer=n;let r=t.loader;return r!==null&&Gr(t,r),me.state="ready",me}case"pending":do Thread.sleep(.05);while(me.state==="pending");return me;case"ready":return me}}function Gr(t,e){let{factories:n,loaders:r,Integer:o}=me,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Qi(t){let e=at.get(t);e===void 0&&(e=0),e++,at.set(t,e)}function Yi(t){let e=at.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?at.delete(t):at.set(t,e)}function Sp(t){return t.slice(t.lastIndexOf(".")+1)}function $r(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function wp(t){let e=t.split(".");return e[e.length-1]+".java"}var Ip=4,Xi=Process.pointerSize,qr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=ze,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=It(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new ke(e);return this.vm=n,ji(n),ze._initialize(n,e),this.classFactory=new ze,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{ze._disposeAll(n),b.dispose(n)}),Script.nextTick(()=>{ke.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return St()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();_e("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Ip),c=Memory.alloc(Xi);o.getLoadedClasses(s,c);let a=s.readS32(),l=c.readPointer(),d=[];for(let p=0;p!==a;p++)d.push(l.add(p*Xi).readPointer());o.deallocate(l);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ie(n,o,c=>{let a=yr(l=>{let d=i(s,c,l);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let c=n.use("java.lang.ClassLoader"),a=[],l=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ie(r,i,p=>{let f=br(u=>(a.push(l(d,p,u)),!0));gr(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(p=>{let f=n.cast(p,c);e.onMatch(f)})}finally{a.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,c=n.gDvm.add(o).readPointer(),a=c.readS32(),d=c.add(12).readPointer(),p=a*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return qe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&es(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){es(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",c=n.handleBindApplication;c.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,ts(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}c.apply(this,arguments)};let l=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];l.implementation=function(...d){let p=l.call(this,...d);return!i&&s==="early"&&(i=!0,ts(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return vr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Ir(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Ar(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return wr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let c=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(c)}else e=!0;this._cachedIsAppProcess=e}return e}};function es(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function ts(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var Wr=new qr;Script.bindWeak(Wr,()=>{Wr._dispose()});var P=Wr;var ns="LF_VOICE_NAVI_BINGO",un="opensource-voice_navi_redirect_bingo_hook@4127c722e4f54dd8",rs="__lf_voice_navi_redirect_bingo_installed__",Le="debug.lf.voice_navi_bingo_",Xr=Le+"enabled",Ap=Le+"state",Np=Le+"pid",Tp=Le+"version",Cp=Le+"mode",kp="debug.lf.voice_navi_caps",xp="debug.lf.voice_navi_profile",Lp="debug.lf.voice_navi_mode",io=Le+"redirect_count",so=Le+"last_dest",Ot=Le+"last_error",eo=Le+"suppress_until",os=12e3,Mp=90,is="com.autonavi.amapauto",Op=Le+"amap_package",jp=/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;var ao=268435456,Pp="com.sgmw.voice_engine.scenehandle.FrontDisplayManager",Rp="com.sgmw.voice_engine.msg.DispatchManager",Fp="com.sgmw.voice_engine.scenehandle.aispeech.AiSpeechDispatchNavi",Kr="com.sgmw.voice_engine.vradapter.VrNaviManager",to="com.aispeech.lyra.adapter.navi.DeSayNaviProxy",Dp="com.sgmw.voice_engine.impl.VoiceEngineImpl",Up="com.sgmw.voice_engine.impl.TtsEngineImpl",Bp=new Set(["dsv.focus.navi.start.route","dsv.focus.navi.start.dest","dsv.focus.navi.start.dest.strategy","dsv.focus.navi.start.destpass.search.latlon","sgmw.focus.navi.start.route","sgmw.focus.navi.start.dest","sgmw.focus.navi.start.dest.strategy","sgmw.focus.navi.start.destpass.search.latlon"]),cs=0,zp=new Set(["dsv.focus.navi.open","sgmw.focus.navi.open"]),Jp=new Set(["dsv.focus.navi.query.dest","sgmw.focus.navi.query.dest","dsv.focus.navi.query.near.cur","dsv.focus.navi.query.near.location","dsv.focus.navi.query.search.along"]),kt={vr_navi:!1,desay_proxy:!1,front_display:!1,dispatch_hmi:!1,nlu_json:!1,voice_engine_impl:!1,tts_impl:!1},ln=null,Je=0,xt="",ct=0,Lt=0;function A(t){console.log(ns+" "+t);try{P.use("android.util.Log").i(ns,t)}catch{}}function jt(t,e){try{return String(P.use("android.os.SystemProperties").get(t,e))}catch{return e}}function Vp(t,e=Mp){let n=0,r="";for(let o=0;o<t.length;o+=1){let i=t.charCodeAt(o),s=1,c=1;if(i>=55296&&i<=56319&&o+1<t.length){let a=t.charCodeAt(o+1);a>=56320&&a<=57343?(s=4,c=2):s=3}else i>2047?s=3:i>127&&(s=2);if(n+s>e)break;n+=s,r+=c===2?t.slice(o,o+2):t.charAt(o),c===2&&(o+=1)}return r}function ne(t,e){let n=Vp(String(e??""));try{P.use("android.os.SystemProperties").set(t,n)}catch(r){A("property_write_failed key="+t+" error="+fn(r))}}function fn(t,e=120){return String(t??"").replace(/[\r\n]+/g," ").slice(0,e)}function Q(t){let e=fn(t);ne(Ot,e),A("error: "+e)}function Qe(t){try{return P.use(t),!0}catch{return!1}}function Qr(t,e,n){try{let o=P.use(t)[e];return o.overload.apply(o,n),!0}catch{return!1}}function Gp(){let t={vr_navi:!1,desay_proxy:!1,front_display:!1,dispatch_hmi:!1,nlu_json:!1,voice_engine_impl:!1,tts_impl:!1};try{t.front_display=Qe(Pp)}catch{}try{t.dispatch_hmi=Qe(Rp)}catch{}try{t.nlu_json=Qe(Fp)}catch{}try{t.vr_navi=Qe(Kr)&&Qr(Kr,"voiceNaviUiConnect",["java.lang.String","java.lang.String"])&&Qr(Kr,"startNaviRoute",["java.lang.String","double","double","double","double"])}catch{}try{t.desay_proxy=Qe(to)&&Qr(to,"startNavigation",["java.lang.String"])}catch{}try{t.voice_engine_impl=Qe(Dp)}catch{}try{t.tts_impl=Qe(Up)}catch{}return t}function ss(t){return"vr_navi="+(t.vr_navi?"1":"0")+",desay_proxy="+(t.desay_proxy?"1":"0")+",front_display="+(t.front_display?"1":"0")+",dispatch_hmi="+(t.dispatch_hmi?"1":"0")+",nlu_json="+(t.nlu_json?"1":"0")+",voice_engine_impl="+(t.voice_engine_impl?"1":"0")+",tts_impl="+(t.tts_impl?"1":"0")}function $p(t){return t.desay_proxy?"lyra4":t.nlu_json||t.dispatch_hmi?"legacy":"unknown"}function Mt(){return jt(Lp,"direct").trim().toLowerCase()==="list"?"list":"direct"}function le(){return jt(Xr,"1")!=="0"}function as(){ne(Ap,"installed"),ne(Np,String(Process.id)),ne(Tp,un),ne(Cp,"bingo")}function hn(t,e){setTimeout(()=>{P.perform(()=>{le()&&e()})},t)}function Fe(){try{let e=P.use("android.app.ActivityThread").currentApplication();if(e!==null)return e}catch(t){A("current_application_failed: "+t)}try{let e=P.use("android.app.ActivityThread").currentActivityThread();if(e!==null){let n=e.getSystemContext();if(n!==null)return n}}catch(t){A("system_context_failed: "+t)}throw new Error("context_unavailable")}function _n(){try{P.use("com.sgmw.voice_engine.impl.TtsEngineImpl").getInstance().playTtsForVoice("\u597D\u7684"),A("tts_ok")}catch(t){A("tts_failed: "+t)}}function lt(){let t=jt(Op,is).trim();return jp.test(t)?t:is}function dn(t){if(t!=null)try{t.close()}catch{}}function co(t){let e=lt();try{let o=P.use("android.app.ActivityManager"),i=P.use("android.app.ActivityManager$RunningAppProcessInfo"),c=P.cast(t.getSystemService("activity"),o).getRunningAppProcesses();if(c!==null){for(let a=0;a<c.size();a+=1){let l=P.cast(c.get(a),i);if(String(l.processName.value)===e)return!0}return!1}}catch(o){A("amap_running_api_failed: "+o)}let n=null,r=null;try{n=P.use("java.lang.Runtime").getRuntime().exec(["sh","-c","pidof "+e]);let i=P.use("java.io.BufferedReader"),s=P.use("java.io.InputStreamReader");r=i.$new(s.$new(n.getInputStream()));let c=r.readLine();return c!==null&&String(c).trim().length>0}catch(o){return A("amap_running_pidof_failed: "+o),!1}finally{if(dn(r),n!==null){try{dn(n.getInputStream())}catch{}try{dn(n.getErrorStream())}catch{}try{dn(n.getOutputStream())}catch{}try{n.destroy()}catch{}}}}function Hp(){let t=null;try{let e=P.use("java.lang.Runtime"),n=P.array("java.lang.String",["sh","-c","dumpsys activity activities"]),r=e.getRuntime().exec(n);t=r.getInputStream();let i=P.use("java.io.ByteArrayOutputStream").$new(),s=P.array("byte",new Array(8192).fill(0)),c=0;for(;(c=Number(t.read(s)))>0;)i.write(s,0,c);let a=String(P.use("java.lang.String").$new(i.toByteArray(),"UTF-8"));i.close(),r.waitFor();let l={},d=[],p=-1;for(let f of a.split(`
`)){let u=/^Display #(\d+)/.exec(f);if(u!==null){p=Number(u[1]),l[p]=[],d[p]=!0;continue}if(p<0)continue;let _=/TaskRecord\{[^}]*A=([\w.]+)/.exec(f);if(_!==null){let h=_[1];l[p].indexOf(h)<0&&l[p].push(h),d[p]=!1}}return{tasks:l,empty:d}}catch(e){return A("dumpsys_failed: "+e),null}finally{try{t!==null&&t.close()}catch{}}}function Zp(t){let e=Number(jt("debug.lf.voice_navi_pip_override","0"));if(isFinite(e)&&e>0)return A("pip_choice=override display="+e),e;let n=[];try{let i=Fe(),s=P.use("android.hardware.display.DisplayManager"),a=P.cast(i.getSystemService("display"),s).getDisplays();for(let l=0;l<a.length;l+=1){let d=a[l];String(d.getName()).indexOf("LegacyActivityView")>=0&&n.push(Number(d.getDisplayId()))}}catch(i){A("pip_display_probe_failed: "+i)}if(n.length===0)return A("pip_choice=none"),-1;n.sort((i,s)=>i-s);let r=Hp();if(r!==null){for(let i of n)if((r.tasks[i]||[]).indexOf(t)>=0)return A("pip_choice=app display="+i),i;for(let i of n)if(r.empty[i]===!0)return A("pip_choice=empty display="+i),i}let o=n[n.length-1];return A("pip_choice=fallback display="+o),o}function lo(t,e){let n=Zp(lt());if(n>0)try{let o=P.use("android.app.ActivityOptions").makeBasic();o.setLaunchDisplayId(n),t.startActivity(e,o.toBundle()),A("start_activity_with_display display="+n);return}catch(r){A("start_with_options_failed: "+r+" fallback=plain")}t.startActivity(e),A("start_activity_plain")}function uo(t){try{let e=t.getPackageManager().getLaunchIntentForPackage(lt());return e===null?(Q("amap_launch_intent_missing"),!1):(e.addFlags(ao),lo(t,e),A("amap_launch_requested"),!0)}catch(e){return Q("amap_launch_failed: "+e),!1}}function qp(t,e){ls(t,e)}function no(t,e){try{let n=P.use("android.content.Intent"),o=P.use("android.net.Uri$Builder").$new().scheme("androidauto").authority("keywordNavi").appendQueryParameter("sourceApplication","\u5C0F\u83F1").appendQueryParameter("keywords",e).appendQueryParameter("style","-1").appendQueryParameter("dev","0").build(),i=n.$new("android.intent.action.VIEW",o);return i.setPackage(lt()),i.addFlags(ao),lo(t,i),A("amap_keyword_list_sent name="+e),!0}catch(n){return Q("amap_keyword_list_failed: "+n),!1}}function Pt(t,e,n){return t.length===0||!Number.isFinite(e)||e<-90||e>90||!Number.isFinite(n)||n<-180||n>180?!1:!(Math.abs(e)<1e-6&&Math.abs(n)<1e-6)}function po(){try{let t=P.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager");t.getInstance().addActionEvent(!0,!0),t.getInstance().sessionEndCleanUI(),A("front_display_closed")}catch(t){A("front_display_close_failed: "+t)}hn(1500,()=>{try{P.use("com.sgmw.voice_engine.impl.VoiceEngineImpl").getInstance().stopSrForVoiceSkill(),A("stop_sr_for_voice_skill")}catch(t){A("stop_sr_failed: "+t)}})}function De(t,e,n=!0){try{let r=t.name+"|"+t.lat+"|"+t.lon;if(r===xt&&Date.now()-Je<1e4)return A("duplicate_redirect_skipped source="+e),!0;let o=Fe(),i=co(o),s=Mt();s==="list"&&t.name.trim().length===0&&(A("list_mode_no_name_fallback_direct lat="+t.lat+" lon="+t.lon),s="direct");let c=a=>{s==="list"?no(a,t.name):qp(a,t)};if(A("amap_running="+i+" mode="+s),i)c(o);else{if(!uo(o))return!1;hn(3e3,()=>{try{c(Fe())}catch(a){Q("delayed_broadcast_failed: "+a)}})}return xt=r,Je=Date.now(),Lt=Je+8e3,ct+=1,ne(io,String(ct)),ne(so,e+"|"+t.name+"|"+t.lat+"|"+t.lon),ne(Ot,""),A("redirected source="+e+" mode="+s+" name="+t.name+" lat="+t.lat+" lon="+t.lon),n&&_n(),po(),!0}catch(r){return Q("redirect_failed: "+r),!1}}function mn(t){try{let e=String(t.optString("naviPoiName","")).trim(),n=Number(t.optDouble("naviLatitude",Number.NaN)),r=Number(t.optDouble("naviLongitude",Number.NaN));return Pt(e,n,r)?{name:e,lat:n,lon:r}:null}catch(e){return Q("parse_poi_failed: "+e),null}}function fo(t){try{let e=P.use("org.json.JSONArray"),o=P.use("org.json.JSONTokener").$new(t).nextValue(),i=P.cast(o,e);for(let s=0;s<i.length();s+=1){let c=i.optJSONObject(s);if(c===null)continue;let a=mn(c);if(a!==null)return a}return null}catch(e){return Q("parse_poi_list_failed: "+e),null}}function Wp(t){try{let r=P.use("org.json.JSONObject").$new(t).optString("e_query_name","");return String(r??"").trim()}catch(e){return A("parse_query_failed: "+e),""}}function ro(t,e,n,r){ct+=1,ne(io,String(ct)),ne(so,t+"|"+e+"|"+n+"|"+r),ne(Ot,""),xt=e+"|"+n+"|"+r,Je=Date.now()}function Kp(t){try{let n=P.use("org.json.JSONObject").$new(t),r=String(n.optString("e_dest_name","")).trim(),o=Number(n.optDouble("e_dest_latitude",Number.NaN)),i=Number(n.optDouble("e_dest_longitude",Number.NaN));return Pt(r,o,i)?{name:r,lat:o,lon:i}:null}catch(e){return Q("parse_dest_failed: "+e),null}}function oo(t){if(t==null)return"";try{return ln===null&&(ln=P.use("com.google.gson.Gson").$new()),String(ln.toJson.overload("java.lang.Object").call(ln,t))}catch(e){return Q("gson_failed: "+e),""}}function pn(t,e){if(!t)return!1;let n=t.trim();if(n.startsWith("[")){let r=fo(n);return r!==null?(A("poi_list source="+e+" name="+r.name),De(r,e)):!1}if(n.startsWith("{"))try{let r=P.use("org.json.JSONObject"),o=mn(r.$new(n));if(o!==null)return A("poi_select source="+e+" name="+o.name),De(o,e)}catch(r){Q("handle_poi_payload_failed: "+r)}return!1}var Qp="com.autonavi.amapauto.AUTO_WIDGET_GO_HOME",Yp="com.autonavi.amapauto.AUTO_WIDGET_GO_COMPANY",Xp="com.autonavi.amapauto.widget.framework.AutoWidgetReceiver";function ef(t,e,n){try{let r=P.use("android.content.Intent"),o=P.use("android.content.pm.ResolveInfo"),i=r.$new(n);i.setPackage(e);let s=t.getPackageManager().queryBroadcastReceivers(i,0);if(s!==null&&s.size()>0){let a=P.cast(s.get(0),o).activityInfo.value;if(a!==null){let l=String(a.name.value);if(l.length>0)return l}}}catch(r){A("amap_widget_query_failed: "+r)}return Xp}function Yr(t,e){try{let n="home_company|"+t;if(n===xt&&Date.now()-Je<1e4)return A("duplicate_home_company_skipped source="+e+" kind="+t),!0;let r=Fe(),o=lt(),i=t==="\u5BB6"?Qp:Yp,s=ef(r,o,i),c=co(r);if(A("amap_home_company_action source="+e+" kind="+t+" pkg="+o+" receiver="+s+" running="+c),!c&&!uo(r))return!1;let a=()=>{try{let l=Fe(),d=P.use("android.content.Intent"),p=P.use("android.content.ComponentName"),f=d.$new(i);f.setPackage(o),f.setComponent(p.$new(o,s)),l.sendBroadcast(f),A("amap_home_company_sent kind="+t+" pkg="+o)}catch(l){Q("amap_home_company_send_failed: "+l)}};return c?a():hn(2500,a),xt=n,Je=Date.now(),Lt=Je+8e3,ct+=1,ne(io,String(ct)),ne(so,"home_company|"+t),ne(Ot,""),_n(),po(),!0}catch(n){return Q("amap_home_company_failed: "+n),!1}}function tf(){let t=!1;try{let n=P.use("com.sgmw.voice_engine.scenehandle.aispeech.AiSpeechDispatchNavi").nluJson.overload("boolean","boolean","boolean","java.lang.String","java.lang.String");n.implementation=function(r,o,i,s,c){if(le()&&s&&(s.indexOf("\u5BB6")>=0||s.indexOf("\u516C\u53F8")>=0))try{let d=P.use("org.json.JSONObject").$new(s).optJSONObject("dm");if(d!==null){let p="",f=d.optJSONObject("command");if(f!==null){let u=f.optJSONObject("param");u!==null&&(p=String(u.optString("address_type","")).trim())}if(p.length===0){let u=d.optJSONObject("param");u!==null&&(p=String(u.optString("addr_type","")).trim())}if((p==="\u5BB6"||p==="\u516C\u53F8")&&Yr(p,"nlu"))return}}catch(a){A("home_company_nlu_parse_failed: "+a)}return n.call(this,r,o,i,s,c)},A("hooked AiSpeechDispatchNavi.nluJson"),t=!0}catch(e){Q("home_company_hook_failed: "+e)}try{let e=P.use("com.sgmw.voice_engine.vradapter.VrNaviManager"),n=e.naviToHome.overload();n.implementation=function(){if(!(le()&&Yr("\u5BB6","vr_home")))return n.call(this)};let r=e.naviToWork.overload();r.implementation=function(){if(!(le()&&Yr("\u516C\u53F8","vr_work")))return r.call(this)},A("hooked VrNaviManager.naviToHome/naviToWork"),t=!0}catch(e){Q("home_company_vr_hook_failed: "+e)}return t}function nf(){try{let e=P.use("com.sgmw.voice_engine.impl.VoiceEngineImpl").startSrForNavi.overload();e.implementation=function(){if(le()&&Date.now()<Lt){A("suppress_startSrForNavi");return}return e.call(this)},A("hooked VoiceEngineImpl.startSrForNavi")}catch(t){Q("start_sr_hook_failed: "+t)}try{let e=P.use("com.sgmw.voice_engine.scenehandle.SceneDispatch").updateUiListeningStatus.overload();e.implementation=function(){if(le()&&Date.now()<Lt){A("suppress_updateUiListeningStatus");return}return e.call(this)},A("hooked SceneDispatch.updateUiListeningStatus")}catch(t){Q("listening_ui_hook_failed: "+t)}}function rf(){try{let e=P.use("com.sgmw.voice_engine.impl.TtsEngineImpl").playTtsForVoice.overload("java.lang.String");e.implementation=function(n){let r=String(n??"");return le()&&Date.now()<Lt&&(r.indexOf("\u7B2C\u51E0\u4E2A")>=0||r.indexOf("\u7B2C\u51E0")>=0||r.indexOf("\u6761\u8DEF\u7EBF")>=0&&r.indexOf("\u8BF7\u9009\u62E9")>=0)?(A("suppress_choice_prompt text="+r),0):e.call(this,n)},A("hooked TtsEngineImpl.playTtsForVoice")}catch(t){Q("tts_hook_failed: "+t)}}function of(){let t=!1;try{let e=P.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager"),n=e.updateDataToUI.overload("int","java.lang.Object");n.implementation=function(r,o){if(!le())return n.call(this,r,o);if(r===107||r===112){let i=oo(o);if(pn(i,"fdm_"+r))return}return n.call(this,r,o)},A("hooked FrontDisplayManager.updateDataToUI(int,Object)"),t=!0;try{let r=e.updateDataToUI.overload("int","java.lang.String");r.implementation=function(o,i){if(le()&&(o===107||o===112)){let s=String(i??"");if(pn(s,"fdm_str_"+o))return}return r.call(this,o,i)},A("hooked FrontDisplayManager.updateDataToUI(int,String)")}catch(r){A("fdm_string_overload_missing: "+r)}}catch(e){Q("fdm_hook_failed: "+e)}return t}function sf(){let t=!1;try{let e=P.use("com.sgmw.voice_engine.msg.DispatchManager"),n=e.dispatchMsgToHMI.overload("int","java.lang.Object");n.implementation=function(o,i){if(!le())return n.call(this,o,i);if(o===107||o===112){let s=oo(i);if(pn(s,"dispatch_"+o))return}return n.call(this,o,i)},A("hooked DispatchManager.dispatchMsgToHMI(int,Object)"),t=!0;let r=e.dispatchMsgToHMI.overload("boolean","int","boolean","int","long","double","java.lang.String","java.lang.Object");r.implementation=function(o,i,s,c,a,l,d,p){if(!le())return r.call(this,o,i,s,c,a,l,d,p);if(i===107||i===112){let f=oo(p);if((!f||f==="null"||f==='""')&&(f=String(d??"")),pn(f,"dispatch_full_"+i))return}return r.call(this,o,i,s,c,a,l,d,p)},A("hooked DispatchManager.dispatchMsgToHMI(full)")}catch(e){Q("dispatch_hook_failed: "+e)}return t}function af(){try{let e=P.use("com.sgmw.voice_engine.vradapter.VrNaviManager").voiceNaviUiConnect.overload("java.lang.String","java.lang.String");return e.implementation=function(n,r){if(!le())return e.call(this,n,r);let o=String(n??""),i=String(r??"");if(o==="MSG_NAVI_POI_AMAP"){let s=fo(i);if(s!==null){if(A("poi_list size_parsed=1 name="+s.name),De(s,"poi_list"))return}else A("poi_list_no_valid_dest");return e.call(this,n,r)}if(o==="MSG_NAVI_POI_AMAP_SELECT"){try{let s=P.use("org.json.JSONObject"),c=mn(s.$new(i));if(c!==null&&(A("poi_select name="+c.name),De(c,"poi_select")))return}catch(s){A("poi_select_parse_failed: "+s)}return e.call(this,n,r)}return e.call(this,n,r)},A("hooked VrNaviManager.voiceNaviUiConnect"),!0}catch(t){return Q("voice_ui_hook_failed: "+t),!1}}function cf(){try{let e=P.use("com.sgmw.voice_engine.vradapter.VrNaviManager").startNaviRoute.overload("java.lang.String","double","double","double","double");return e.implementation=function(n,r,o,i,s){if(!le())return e.call(this,n,r,o,i,s);let c=String(n??"").trim();if(!Pt(c,s,i))return e.call(this,n,r,o,i,s);if(!De({name:c,lat:s,lon:i},"startNaviRoute"))return e.call(this,n,r,o,i,s)},A("hooked VrNaviManager.startNaviRoute"),!0}catch(t){return Q("route_hook_failed: "+t),!1}}function lf(t){try{let r=P.use("org.json.JSONObject").$new(t).optJSONArray("list");if(r===null||r.length()===0)return null;let o=r.getJSONObject(0),i=String(o.optString("e_navi_poiName","")).trim(),s=Number(o.optDouble("e_navi_longitude",Number.NaN)),c=Number(o.optDouble("e_navi_latitude",Number.NaN));return Pt(i.length>0?i:"\u76EE\u7684\u5730",c,s)?{name:i,lat:c,lon:s}:null}catch(e){return A("parse_first_poi_failed: "+e),null}}function ls(t,e){try{let n=P.use("android.content.Intent"),o=P.use("android.net.Uri$Builder").$new().scheme("androidauto").authority("navi").appendQueryParameter("poiname",e.name).appendQueryParameter("lat",String(e.lat)).appendQueryParameter("lon",String(e.lon)).appendQueryParameter("style","2").appendQueryParameter("dev","0").appendQueryParameter("sourceApplication","\u5C0F\u83F1").build(),i=n.$new("android.intent.action.VIEW",o);return i.setPackage(lt()),i.addFlags(ao),lo(t,i),A("amap_navi_uri_sent name="+e.name+" lat="+e.lat+" lon="+e.lon),!0}catch(n){return Q("amap_navi_uri_failed: "+n),!1}}function df(){try{let e=P.use("com.aispeech.lyra.adapter.navi.DeSayNaviCallBack").onDesayNaviAPIAction.overload("java.lang.String","java.lang.String");return e.implementation=function(n,r){let o=String(n??""),i=String(r??"");if(le()&&Mt()==="direct"&&o.indexOf("poi.search.update")>=0){let s=lf(i);if(s!==null&&ls(Fe(),s)){cs=Date.now(),ro("poi_first",s.name,s.lat,s.lon),A("poi_first_navi name="+s.name+" lat="+s.lat+" lon="+s.lon),_n();return}}return e.call(this,n,r)},A("hooked DeSayNaviCallBack.onDesayNaviAPIAction"),!0}catch(t){return A("poi_result_hook_failed: "+t),!1}}function uf(){try{let e=P.use("com.sgmw.voice_engine.StartUpService").callBackVRFunc.overload("java.lang.String","java.lang.String");return e.implementation=function(n,r){let o=String(n??""),i=String(r??"");if(!le())return e.call(this,n,r);if(zp.has(o)){if(uo(Fe())){A("navi_open_redirected type="+o),ro("open","amap",0,0);return}return e.call(this,n,r)}if(Jp.has(o)){let s=Wp(i);if(s.length>0){let c=Fe();if(Mt()==="direct"){ne(eo,String(Date.now()+os)),A("query_passthrough_direct query="+s),e.call(this,n,r);let d=n,p=r,f=this,u=Date.now(),_=h=>{setTimeout(()=>{P.perform(()=>{if(!(!le()||Mt()!=="direct")&&!(cs>=u)){A("query_retry_direct remaining="+h);try{e.call(f,d,p)}catch(m){A("query_retry_failed: "+m)}h>1&&_(h-1)}})},2500)};_(2);return}let l=co(c);if(no(c,s)){ro("search",s,0,0),A("search_redirected type="+o+" query="+s+" amap_running="+l),l||hn(4500,()=>{try{no(Fe(),s),A("amap_keyword_list_resent name="+s)}catch(d){Q("keyword_resent_failed: "+d)}}),_n(),po();return}}return ne(eo,String(Date.now()+os)),A("query_passthrough type="+o+" data="+fn(i,160)),e.call(this,n,r)}if(Bp.has(o)){if(Date.now()-Je<3e3){A("callback_after_route_blocked type="+o);return}let s=Kp(i);return s!==null&&De(s,"callback")?void 0:e.call(this,n,r)}if(o==="dsv.focus.navi.voice.ui")try{let s=P.use("org.json.JSONObject"),c=s.$new(i),a=String(c.optString("e_ui_msg_id","")),l=String(c.optString("e_ui_msg_content",""));if(a==="MSG_NAVI_POI_AMAP"){let d=fo(l);if(d!==null&&De(d,"ui_list_callback"))return}if(a==="MSG_NAVI_POI_AMAP_SELECT"){let d=mn(s.$new(l));if(d!==null&&De(d,"ui_select_callback"))return}}catch(s){A("voice_ui_callback_parse_failed: "+s)}return e.call(this,n,r)},A("hooked StartUpService.callBackVRFunc"),!0}catch(t){return Q("callback_hook_failed: "+t),!1}}function pf(t){try{let r=P.use("org.json.JSONObject").$new(t).optJSONObject("data");if(r===null)return null;let o=String(r.optString("destName","")).trim(),i=Number(r.optDouble("destLat",Number.NaN)),s=Number(r.optDouble("destLon",Number.NaN));return Pt(o,i,s)?{name:o,lat:i,lon:s}:null}catch(e){return A("desay_parse_failed: "+fn(e)),null}}function ff(t){if(!t.desay_proxy)return A("desay_proxy_hook_skipped cap=0"),!1;try{let n=P.use(to).startNavigation.overload("java.lang.String");return n.implementation=function(r){if(!le())return n.call(this,r);let o=String(r??""),i=pf(o);if(!(i!==null&&(A("desay_start_navigation name="+i.name),De(i,"desay_proxy"))))return n.call(this,r)},A("hooked DeSayNaviProxy.startNavigation"),!0}catch(e){return Q("desay_proxy_hook_failed: "+e),!1}}P.perform(()=>{A("java_available android="+P.androidVersion+" version="+un+" pid="+Process.id),jt(Xr,"")===""&&ne(Xr,"1"),kt=Gp();let t=$p(kt);if(ne(kp,ss(kt)),ne(xp,t),A("caps "+ss(kt)+" profile="+t+" navi_mode="+Mt()),globalThis[rs]===!0){as(),A("hooks_installed version="+un+" mode=bingo enabled="+le()+" reused=true profile="+t);return}nf(),tf(),rf();let e=0;if(of()&&(e+=1),sf()&&(e+=1),af()&&(e+=1),cf()&&(e+=1),df(),uf()&&(e+=1),ff(kt),e===0)throw A("fatal error=no_core_hook_installed"),new Error("no_core_hook_installed");globalThis[rs]=!0,ne(eo,"0"),ne(Ot,""),as(),A("hooks_installed version="+un+" mode=bingo enabled="+le()+" profile="+t+" core_hooks="+e)});})();
/* LINGFANS_SCRIPT_ID: voice_navi_redirect_bingo_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-voice_navi_redirect_bingo_hook@4127c722e4f54dd8 */
/* LINGFANS_PLAN_BINDING: plan.voice_navi_bingo|runtime.voice_navi_bingo.4264fed0c09a31ea */
