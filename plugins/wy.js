// @baka-provider 2
"use strict";
// {{REQUEST_HANDLER}}
/*! MIT License

Copyright (c) 2026 Michael Brasington

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


MIT License

Copyright (c) 2021 MichaelXF

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
const _recognitionPrepare=(function(real){var sandbox=Object.create(real);sandbox.globalThis=sandbox;return (function(globalThis){var module,_unusedNodeBinary;var performance={now:function(){return 0;}};function atob(s){var chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',bits=0,count=0,out='';for(var i=0;i<s.length;i++){var n=chars.indexOf(s[i]);if(n<0)continue;bits=(bits<<6)|n;count+=6;if(count>=8){count-=8;out+=String.fromCharCode((bits>>count)&255);}}return out;}globalThis.atob=atob;globalThis.performance=performance;
var d={};function f(a){return typeof _unusedNodeBinary!=="undefined"?_unusedNodeBinary.from(a,"base64"):Uint8Array.from(atob(a),function(b){return b.charCodeAt(0)})}var h=new WeakMap;function p(a,b){this.h=a;this.A=b;this.B=!1;this.D=void 0}function q(a){return a.B?a.D:a.h[a.A]}function r(a){this.S=a;this.l=[];this.prototype={}}function t(a,b,c){this.m=a;this.J=b;this.i=c;this.C=null;this.h=[];this.j=10;this.g=0}function w(a){return a.m[a.h[a.g+1]++]}
function x(a,b,c,e,g){for(var k=b.S,l=a.h,m=a.j,v=12+k.u,u=m+v;l.length<u;)l.push(void 0);for(var n=m;n<u;n++)l[n]=void 0;n=m+12;l[m+1]=k.F;l[m+4]=a.g;l[m+6]=g;l[m+2]=e;l[m+7]=b;l[m+10]=v;l[m+9]=n;typeof d.N==="number"&&(l[m+d.N]=u);typeof d.O==="number"&&(l[m+d.O]=k.o);typeof d.M==="number"&&(l[m+d.M]=c);l[m+0]=k.F;typeof d.v==="number"&&(l[m+d.v]=0);a.j=u;if(c){if(k.U){b=k.o-1;for(e=0;e<b;e++)l[n+e]=e<c.length?c[e]:void 0;l[n+b]=c.slice(b)}else for(b=0;b<c.length&&b<k.u;b++)l[n+b]=c[b];k.o<k.u&&
(l[n+k.o]=c)}a.g=m}function y(a,b,c){b=a.h[b+9]+c;c=a.C||(a.C=[]);return c[b]||(c[b]=new p(a.h,b))}function A(a,b,c){b=b??w(a);c=c??w(a);a=a.J[b];if(!c)return a;if(typeof a==="number")return a^c;if(typeof a!=="string")return a;a=f(a);b="";for(var e=0;e<a.length/2;e++)c=c+2654435769|0,b+=String.fromCharCode((a[e*2]|a[e*2+1]<<8)^(c^c>>>13)&65535);return b}function B(a,b){var c=a.C;if(c){var e=a.h;a=b+e[b+10];for(b=e[b+9];b<a;b++)if(e=c[b])e.D=e.h[e.A],e.B=!0,c[b]=void 0}}
function C(a,b,c,e){for(x(a,b,e,c,0);;){c=a.g;b=a.h;e=a.m;var g=b[c+1];if(g>=e.length)break;b[c+1]=g+1;var k=a.m[g];b[c+0]=(b[c+0]+1)%e.length;typeof d.v==="number"&&b[c+d.v]++;b[c+8]=k;typeof d.G==="number"&&(b[c+d.G]=b[c+d.G]^g|0);try{a[k]()}catch(l){c=0;for(e=a.g;e;){if((g=b[e+5])&&g.length>0){c=e;break}B(a,e);a.j=e;e=b[e+4];a.g=e}if(!c)throw l;e=b[c+5].pop();g=b[c+9];e.K!==void 0?(b[g+e.K]=l,b[c+1]=e.T):(b[g+e.P]=e.X,b[g+e.W]=l,b[c+1]=e.R);a.j=c+b[c+10];a.g=c}if(!a.g)return a.h[0]}}var D=t.prototype;
D[27877]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[9611]=function(){var a=this.h,b=a[this.g+9];a[b+16]=a[b+18]<<a[b+15]};D[39546]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[11296]=function(){var a=this.h,b=a[this.g+9];a[b+52]=!a[b+55]};D[53076]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};D[9162]=function(){var a=this.h,b=a[this.g+9],c=A(this,5,2825951471);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+54]=this.i[c]};
D[28281]=function(){var a=this.g,b=this.h,c=b[b[a+9]+w(this)];B(this,a);var e=b[a+4],g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};D[14350]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);e=Object.prototype.hasOwnProperty.call(this.i,e)?this.i[e]:void 0;a[b+c]=typeof e};D[26784]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};
D[19210]=function(){var a=this.h,b=a[this.g+9];a[b+11]-=a[b+6]};D[46264]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this),g=w(this);b[c+e]||(b[a+1]=g)};D[44682]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[42469]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[39872]=function(){this.h[this.g+1]=1043};D[41047]=function(){var a=this.g,b=this.h;b[a+1]=b[b[a+9]+9]};
D[48376]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[35920]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[27729]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=a[b+c[1]]};D[36297]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[12844]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[57888]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[41830]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[54024]=function(){var a=this.g,b=this.h;b[b[a+9]+5]=b[a+2]};
D[40698]=function(){var a=this.h,b=a[this.g+9];a[b+54]=a[b+1]};D[47339]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};D[27356]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[22018]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};D[45076]=function(){var a=this.h,b=a[this.g+9];a[b+6]=a[b+54]};D[65384]=function(){var a=this.h,b=a[this.g+9];a[b+52]=+a[b+52]};
D[27453]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[49313]=function(){var a=this.g,b=this.h,c=b[b[a+9]+54];B(this,a);var e=b[a+4],g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};
D[18027]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=b[a+2]};D[44965]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[41668]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[28944]=function(){var a=this.h;a[a[this.g+9]+10]=A(this,8,0)};D[53694]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);for(var e=w(this),g=Array(e),k=0;k<e;k++)g[k]=a[b+w(this)];a[b+c]=g};
D[9945]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[1346]=function(){var a=this.h;a[a[this.g+9]+46]=4};D[26779]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[14436]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[43202]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e&a[b+w(this)]};D[40580]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[18698]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[4773]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[3992]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[16620]=function(){for(var a=this.h,b=a[this.g+9],c=w(this),e=w(this),g=Array(e),k=0;k<e;k++)g[k]=a[b+w(this)];a[b+c]=g};D[4555]=function(){this.h[this.g+1]=w(this)};D[30807]=function(){var a=this.h,b=a[this.g+9];Reflect.set(a[b+10],a[b+2],a[b+11])};
D[32004]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[38503]=function(){var a=this.h,b=a[this.g+9];a[b+7]=a[b+0]^a[b+6]};D[48532]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=q(b[a+7].l[w(this)])};D[7825]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[51227]=function(){var a=this.h,b=a[this.g+9];a[b+54]=a[b+55]};
D[16297]=function(){var a=this.h,b=a[this.g+9];a[b+4]=a[b+0]<<a[b+8]};D[41410]=function(){var a=this.g,b=this.h,c=b[b[a+9]+54];B(this,a);var e=b[a+4],g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};
D[59381]=function(){for(var a=this.g,b=this.h,c=b[a+9],e=w(this),g=w(this),k=w(this),l=w(this),m=w(this),v=w(this),u=Array(m),n=0;n<m;n++){var I=w(this),J=w(this);u[n]={V:I,H:J}}g=new r({o:k,u:l,F:g,U:v});for(n=0;n<u.length;n++)k=u[n],k.V?g.l.push(y(this,a,k.H)):g.l.push(b[a+7].l[k.H]);var z=this;a=function(K){return function(){return C(new t(z.m,z.J,z.i),K,this==null?z.i:this,Array.prototype.slice.call(arguments))}}(g);h.set(a,g);a.prototype=g.prototype;b[c+e]=a};
D[29038]=function(){var a=this.h,b=a[this.g+9];a[b+57]=a[b+55]!==a[b+56]};D[5194]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[12846]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[10184]=function(){var a=this.h,b=a[this.g+9];a[b+52]=!a[b+56]};D[60352]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=delete e[g]};D[39604]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[44984]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[36767]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)],e=[c[2],c[1],c[0]];c=e[0];e=A(this,e[1],e[2]);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};
D[49147]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[5501]=function(){this.h[this.g+1]=1472};D[16895]=function(){var a=this.h,b=a[this.g+9];a[b+53]&=a[b+52]};D[53125]=function(){this.h[this.g+1]=1181};
D[19292]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=A(this);e=w(this);var g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];e=w(this);var k=w(this),l=Array(k);for(g=0;g<k;g++)l[g]=b[c+w(this)];b[c+e]=l;c=b[c+w(this)];B(this,a);e=b[a+4];k=b[a+6];k&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);l=a+b[a+10];for(g=a;g<l;g++)b[g]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(k>>1):0]=c};
D[21717]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[39220]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this),g=b[c+w(this)],k=w(this);g.L>=g.I.length?b[a+1]=k:b[c+e]=g.I[g.L++]};D[38833]=function(){var a=this.h,b=a[this.g+9],c=A(this,42,291412739);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+10]=this.i[c]};
D[62086]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};D[3060]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[49654]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);e=a[b+w(this)];var g=a[b+w(this)],k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[2128]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[19999]=function(){var a=this.g,b=this.h;b[a+1]=b[b[a+9]+6]};
D[12685]=function(){var a=this.h,b=a[this.g+9],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={set:b,configurable:!0,enumerable:!0};a&&typeof a.get==="function"&&(b.get=a.get);Object.defineProperty(c,e,b)};D[2742]=function(){var a=this.h,b=a[this.g+9];a[b+6]=a[b+0]^a[b+5]};D[30379]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e<=a[b+w(this)]};D[59625]=function(){var a=this.h,b=a[this.g+9];a[b+17]=a[b+1]^a[b+16]};
D[22556]=function(){var a=this.h,b=a[this.g+9];a[b+4]=a[b+0]<<a[b+7]};D[55211]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this),g=w(this);b[c+e]&&(b[a+1]=g)};D[19309]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[54760]=function(){var a=this.h,b=a[this.g+9];a[b+8]=a[b+7]>>>a[b+6]};
D[14530]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};D[49810]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[34621]=function(){var a=this.h,b=a[this.g+9];a[b+15]*=a[b+14]};
D[12363]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)]};D[39089]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[12447]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[51187]=function(){var a=this.h;a[a[this.g+9]+56]=A(this,0,3237107754)};D[53454]=function(){var a=this.g,b=this.h,c=b[b[a+9]+19];B(this,a);var e=b[a+4],g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};D[20842]=function(){var a=this.h,b=a[this.g+9];a[b+10]+=a[b+14]};D[34560]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>a[b+w(this)]};
D[44207]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=A(this)};D[16616]=function(){var a=this.h,b=a[this.g+9];a[b+8]=a[b+6]>>>a[b+7]};D[43869]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[15527]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};D[15739]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[583]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[65533]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=b[a+2];e=w(this);b[c+e]=A(this)};D[31779]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[15183]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);e=a[b+w(this)];var g=w(this);if(g===3747332846)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};
D[22328]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[61203]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[29531]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[51143]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[19937]=function(){var a=this.h,b=a[this.g+9];a[b+55]=a[b+54][a[b+10]]};D[53103]=function(){var a=this.g,b=this.h;b[b[a+9]+1]=b[a+2]};D[3119]=function(){var a=this.g,b=this.h;b[a+1]=b[b[a+9]+10]};
D[18678]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[32639]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)],k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[51466]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};D[29700]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[43497]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[18210]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};
D[36567]=function(){for(var a=this.h,b=a[this.g+9],c=w(this),e=w(this),g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};D[11071]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};
D[63905]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===3747332846)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};
D[8056]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[61697]=function(){var a=this.h,b=a[this.g+9];a[b+5]=a[b+54]};D[44424]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[21600]=function(){var a=this.h,b=a[this.g+9];Reflect.set(a[b+54],a[b+41],a[b+55])};
D[17204]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=!a[b+w(this)]};D[53734]=function(){var a=this.g,b=this.h;b[b[a+9]+5]=q(b[a+7].l[0])};D[58815]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)]};D[8477]=function(){var a=this.h,b=a[this.g+9],c=A(this,5,2825951471);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+55]=this.i[c]};
D[19770]=function(){var a=this.g,b=this.h,c=b[a+5];c||(b[a+5]=c=[]);c.push({R:w(this),P:w(this),W:w(this),X:w(this)})};D[43820]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[33201]=function(){var a=this.h,b=a[this.g+9];a[b+47]+=a[b+53]};D[10962]=function(){var a=this.h,b=a[this.g+9];a[b+52]=!a[b+54]};D[50895]=function(){var a=this.h,b=a[this.g+9];a[b+5]=a[b+4]|a[b+6]};D[47157]=function(){var a=this.h,b=a[this.g+9];a[b+10]=-a[b+10]};
D[28912]=function(){var a=this.h,b=a[this.g+9];a[b+56]=a[b+54]!==a[b+15]};D[3632]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};
D[33319]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[52426]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[49215]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[8152]=function(){var a=this.h,b=a[this.g+9];a[b+7]=a[b+2]<<a[b+6]};D[49282]=function(){var a=this.h,b=a[this.g+9];a[b+52]=-a[b+52]};
D[36342]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};D[26235]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};D[31801]=function(){var a=this.h;throw a[a[this.g+9]+54];};
D[21849]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]>>>a[b+c[2]]};D[29921]=function(){var a=this.h,b=a[this.g+9];a[b+16]=a[b+0]===a[b+15]};D[15122]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[23222]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=w(this);if(g===3747332846)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[51328]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[14349]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=Math.pow(e,a[b+w(this)])};D[25004]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[63494]=function(){var a=this.h,b=a[this.g+9];a[b+14]-=a[b+10]};D[18932]=function(){var a=this.h,b=a[this.g+9];this.i[A(this)]=a[b+w(this)]};D[37173]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[42487]=function(){var a=this.h,b=a[this.g+9];a[b+6]=a[b+1]|a[b+7]};D[49823]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[58330]=function(){var a=this.h,b=a[this.g+9];a[b+52]=!a[b+54]};
D[3771]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=w(this);if(g===3747332846)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,Object.create(g.prototype||null),c<<1|1):a[b+c]=Reflect.construct(e,k)};D[65457]=function(){var a=this.h,b=a[this.g+9];a[b+17]=a[b+20]^a[b+8]};D[55060]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[17152]=function(){var a=this.h,b=a[this.g+9];a[b+57]=a[b+54]>a[b+56]};D[5681]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[8391]=function(){var a=this.h,b=a[this.g+9];a[b+13]=-a[b+13]};D[39237]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[36871]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[42372]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=b[a+2]};D[26251]=function(){var a=this.g,b=this.h;b[b[a+9]+42]=q(b[a+7].l[0])};
D[52700]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[276]=function(){for(var a=this.h,b=a[this.g+9],c=w(this),e=w(this),g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g;c=w(this);a[b+c]=a[b+w(this)]};
D[23310]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)]};D[43138]=function(){for(var a=this.g,b=this.h,c=b[a+9],e=w(this),g=w(this),k=Array(g),l=0;l<g;l++)k[l]=b[c+w(this)];b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+4];g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);k=a+b[a+10];for(l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};
D[10979]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[12017]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[51552]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e===a[b+w(this)]};D[12489]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=!a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[58580]=function(){var a=this.h,b=a[this.g+9];a[b+55]=a[b+54][a[b+12]]};D[11536]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[16916]=function(){var a=this.h;throw a[a[this.g+9]+w(this)];};
D[42003]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e!=a[b+w(this)]};D[46920]=function(){var a=this.g,b=this.h;b[a+1]=b[b[a+9]+w(this)]};D[17563]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[51928]=function(){var a=this.h,b=a[this.g+9];a[b+14]&=a[b+13]};D[39052]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)];c=[c[1],c[0],c[2]];a[b+c[0]]=A(this,c[1],c[2])};D[38524]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e/a[b+w(this)]};D[54830]=function(){this.h[this.g+1]=1324};
D[39744]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===3747332846)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[45525]=function(){var a=this.h,b=a[this.g+9];a[b+57]=a[b+55]%a[b+56]};D[8481]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[64153]=function(){var a=this.h,b=a[this.g+9];a[b+15]=a[b+13]|a[b+16]};D[43982]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=A(this);c=b[c+w(this)];B(this,a);e=b[a+4];var g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};D[7477]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[41204]=function(){var a=this.h,b=a[this.g+9],c=a[b+w(this)],e=a[b+w(this)];a=a[b+w(this)];Reflect.set(c,e,a)};D[30002]=function(){var a=this.h;a[a[this.g+9]+46]=6};D[64296]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[33771]=function(){this.h[this.g+5].pop()};
D[16758]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[21637]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this)};D[13616]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e<a[b+w(this)]};
D[32644]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]<<a[b+c[2]]};D[59937]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=[];if(e!==null&&e!==void 0){var k=Object.create(null);for(e=Object(e);e!==null;){for(var l=Object.getOwnPropertyNames(e),m=0;m<l.length;m++){var v=l[m];if(!(v in k)){k[v]=!0;var u=Object.getOwnPropertyDescriptor(e,v);u&&u.enumerable&&g.push(v)}}e=Object.getPrototypeOf(e)}}a[b+c]={I:g,L:0}};
D[29473]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e instanceof a[b+w(this)]};D[42765]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};
D[6829]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this),g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];e=w(this);var k=w(this),l=Array(k);for(g=0;g<k;g++)l[g]=b[c+w(this)];b[c+e]=l;c=b[c+w(this)];B(this,a);e=b[a+4];k=b[a+6];k&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);l=a+b[a+10];for(g=a;g<l;g++)b[g]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(k>>1):0]=c};D[33593]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)];c=[c[0],c[2],c[1]];a[b+c[0]]=a[b+c[1]]&a[b+c[2]]};
D[52105]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[62296]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=-a[b+w(this)]};
D[17721]=function(){var a=this.g,b=this.h,c=b[b[a+9]+10];B(this,a);var e=b[a+4],g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};D[21649]=function(){var a=this.g,b=this.h;b[b[a+9]+4]=b[a+2]};D[6959]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[43405]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[37975]=function(){var a=this.h,b=a[this.g+9];a[b+16]=a[b+7]<a[b+3]};D[11177]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[47476]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[20387]=function(){var a=this.h,b=a[this.g+9];a[b+53]&=a[b+52]};D[38267]=function(){var a=this.g,b=this.h,c=b[a+5];c||(b[a+5]=c=[]);c.push({T:w(this),K:w(this)})};D[55957]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[45977]=function(){var a=this.h,b=a[this.g+9];a[b+16]=a[b+1]>>>a[b+17]};
D[35334]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[7806]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=typeof a[b+w(this)]};
D[32933]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[50045]=function(){var a=this.h,b=a[this.g+9];a[b+10]=+a[b+10]};D[64674]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[3330]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[12306]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=c[1]};
D[12361]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[61627]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)];c=[c[2],c[1],c[0]];a[b+c[0]]=a[b+c[1]][a[b+c[2]]]};D[27294]=function(){var a=this.g,b=this.h;b[a+1]=b[b[a+9]+47]};D[18243]=function(){var a=this.h,b=a[this.g+9];a[b+8]=a[b+6]>>>a[b+7]};
D[38682]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e*a[b+w(this)]};D[45894]=function(){var a=this.h,b=a[this.g+9];a[b+54]=typeof a[b+6]};D[52958]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=w(this);for(var g=Array(e),k=0;k<e;k++)g[k]=a[b+w(this)];a[b+c]=g};D[9018]=function(){var a=this.g,b=this.h;b[b[a+9]+2]=b[a+2]};D[11894]=function(){var a=this.h,b=a[this.g+9];a[b+53]*=a[b+52]};
D[60653]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[35268]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)]};D[55159]=function(){var a=this.h,b=a[this.g+9];a[b+16]=a[b+17]|a[b+18]};D[32656]=function(){var a=this.h,b=a[this.g+9];Reflect.set(a[b+54],a[b+40],a[b+55])};D[26606]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[19948]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>a[b+w(this)]};D[32843]=function(){var a=this.h,b=a[this.g+9];a[b+54]=a[b+55][a[b+11]]};D[31865]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);for(var e=w(this),g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};D[10004]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this)};
D[34215]=function(){var a=this.g,b=this.h,c=b[a+9],e=[w(this)];c=b[c+e[0]];B(this,a);e=b[a+4];var g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);for(var k=a+b[a+10],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};D[60778]=function(){var a=this.h,b=a[this.g+9],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={get:b,configurable:!0,enumerable:!0};a&&typeof a.set==="function"&&(b.set=a.set);Object.defineProperty(c,e,b)};
D[47066]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)]};D[52809]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this)};D[12236]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[49145]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[50913]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)],k=w(this);if(k===3747332846)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[40781]=function(){var a=this.h,b=a[this.g+9];a[b+6]=~a[b+0]};
D[63187]=function(){var a=this.h,b=a[this.g+9];a[b+53]-=a[b+47]};D[8162]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[14423]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=!a[b+w(this)]};D[9627]=function(){debugger};D[41667]=function(){var a=this.h;a[a[this.g+9]+46]=7};
D[50408]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);b[c+e]=b[c+w(this)];e=w(this);for(var g=w(this),k=Array(g),l=0;l<g;l++)k[l]=b[c+w(this)];b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+4];g=b[a+6];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+2]);k=a+b[a+10];for(l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+9]+(g>>1):0]=c};D[16792]=function(){var a=this.h;a[a[this.g+9]+5]=A(this,41,958690854)};D[38571]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};
D[32926]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===3747332846)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[61566]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[54367]=function(){var a=this.h,b=a[this.g+9];a[b+13]=+a[b+13]};D[64075]=function(){var a=this.h,b=a[this.g+9];a[b+6]+=a[b+11]};D[4759]=function(){var a=this.h,b=a[this.g+9];a[b+15]-=a[b+9]};D[6219]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[40108]=function(){var a=this.h;a[a[this.g+9]+46]=9};
D[38338]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[43986]=function(){var a=this.h,b=a[this.g+9];a[b+12]=a[b+5]<a[b+13]};D[64367]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e%a[b+w(this)]};
D[57871]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[41401]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e>=a[b+w(this)]};D[45801]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e!==a[b+w(this)]};D[30937]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e in a[b+w(this)]};
D[15893]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[36350]=function(){var a=this.h,b=a[this.g+9];a[b+54]=a[b+34]+a[b+7]};D[57478]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[64511]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=!a[b+c[1]]};
D[19040]=function(){var a=this.h,b=a[this.g+9],c=A(this,2,3700643871);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+54]=this.i[c]};D[19922]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};D[59874]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[33577]=function(){var a=this.h,b=a[this.g+9],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]+a[b+c[2]]};D[25606]=function(){var a=this.h,b=a[this.g+9];a[b+55]=a[b+1][a[b+9]]};D[8220]=function(){var a=this.h,b=a[this.g+9],c=w(this);w(this);a[b+c]=void 0};D[29839]=function(){var a=this.h,b=a[this.g+9];a[b+14]=+a[b+14]};
D[310]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[59848]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e==a[b+w(this)]};D[2921]=function(){var a=this.h,b=a[this.g+9];a[b+11]&=a[b+10]};
D[20067]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this)};D[9978]=function(){var a=this.g,b=this.h,c=b[a+9],e=w(this);a=b[a+7].l[e];b=b[c+w(this)];a.B?a.D=b:a.h[a.A]=b};D[65083]=function(){for(var a=w(this),b=w(this),c=w(this),e=w(this)^a|0,g=b;g<c;g++)e=e+2654435769|0,this.m[a+(g-b)]=(this.m[g]^e^e>>>13)>>>0};
D[16558]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=w(this);for(var g=Array(e),k=0;k<e;k++)g[k]=a[b+w(this)];a[b+c]=g};D[41186]=function(){var a=this.h,b=a[this.g+9],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[39294]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=+a[b+w(this)]};
D[8012]=function(){var a=this.h,b=a[this.g+9],c=w(this);a[b+c]=~a[b+w(this)]};D[53408]=function(){var a=this.h;a[a[this.g+9]+56]=A(this,43,694865922)};var E=globalThis;typeof window!=="undefined"&&(E.window=window,E.document=typeof document!=="undefined"?document:void 0);typeof module!=="undefined"&&(E.module=module,E.exports=typeof exports!=="undefined"?exports:void 0);
for(var F=f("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"),G=
new Uint32Array(F.length/4),H=0;H<G.length;H++)G[H]=(F[H*4]|F[H*4+1]<<8|F[H*4+2]<<16|F[H*4+3]<<24)>>>0;
C(new t(G,[-1057851350,333627237,"3Afmg+N8z5SBJQS9",212658560,-743499258,"pyf/qsgexXXABdqe",1337319529,2121240731,void 0,"Ha3dPdCmz+rffw==","k0Dl+fJR6Kg=","","tG0OHZm2FwO5nz5z","OdmINgFLv98zS6/2","3s3XPcpWDeugfw7rmJYfPdWN/Bbo8txv","ceR/bInbDDSmTA/cu3VP9GlcSaw=",305597632,935545406,-543774523,-2064675302,"xIicASCIkxA=",-917077180,"qBIBpushwqo=","txsOjpJ6FoY=",177698421,1175482327,1288134198,-604091485,260565928,-1728938112,166824974,-581213137,-522503856,1237161824,-1383320162,-548156106,1781357162,
1714629496,1379744438,1139551694,29486995,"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",
"a2h14GloYdBeuG5AUchwcGLoBKA=",694865921],E),new r({o:0,u:12,F:0}),void 0,null);

return globalThis.factory;})(sandbox);})(globalThis);

"use strict";

function dailyServerUrl(path, variables) {
  const selected = String(variables.daily_server || "").trim().replace(/^https:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  const allowed = ["mc.vsaa.cn", "ms.xianyumusic.cn", "qm.xww.ccwu.cc", "qz.xisb.cn"];
  return "https://" + (allowed.includes(selected) ? selected : allowed[0]) + path;
}

// Public BakaMusic protocols, statically migrated to the QuickJS V2 SDK.
const manifest = {
  apiVersion: 2,
  kind: "provider",
  sourceId: "wy.v1",
  id: "cc.baka.wy",
  name: "网易云音乐",
  version: "1.1.8",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  cacheControl: "no-store",
  primaryKey: ["id"],
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  supportedQualities: ["128k", "320k", "flac", "hires", "atmos", "master"],
  supportedVideoQualities: ["480p", "720p", "1080p", "4k"],
  capabilities: [
    "search",
    "entities.get",
    "collections.get",
    "collections.members",
    "discovery.charts",
    "discovery.playlistTags",
    "discovery.playlists",
    "discovery.hotSearch",
    "discovery.daily",
    "media.prepare",
    "media.resolve",
    "media.video",
    "lyrics.get",
    "comments.list",
    "links.resolve",
    "links.share",
    "recognition.identify",
  ],
  optionalCapabilities: ["library.playlists"],
  userVariables: [
    {
      key: "wy_user_id",
      name: "网易云连接码",
      hint: "在所选服务的 /connect?platform=wy 登录后，将 wy_ 开头的连接码填入此处，用于每日推荐和平台歌单。",
    },
    { key: "daily_server", name: "每日推荐与歌单服务域名", hint: "留空使用 mc.vsaa.cn，也可选 ms.xianyumusic.cn、qm.xww.ccwu.cc 或 qz.xisb.cn。支持域名或 HTTPS 地址，末尾可带 /。请使用签发连接码的服务。" },
  ],
  hints: {
    importMusicSheet: [
      "网易云：APP点击分享，然后复制链接",
      "短链接（163cn.tv）需手动访问展开为完整URL后再导入",
      "默认歌单无法导入，先新建一个空白歌单复制过去再导入新歌单即可",
    ],
  },
};

function entityKind(entity) {
  const kind = entity.type || entity.kind;
  return kind === "playlist" ? "sheet" : kind === "track" ? "music" : kind;
}
function pageState(cursor) {
  if (cursor == null) return { upstreamPage: 1, offset: 0 };
  let value;
  try {
    if (typeof cursor !== "string" || !cursor.startsWith("v2:")) throw new Error();
    value = JSON.parse(decodeURIComponent(cursor.slice(3)));
  } catch (_) {
    throw new Error("Invalid provider page cursor");
  }
  if (
    !value ||
    !Number.isSafeInteger(value.upstreamPage) ||
    value.upstreamPage < 1 ||
    value.upstreamPage > 10000 ||
    !Number.isSafeInteger(value.offset) ||
    value.offset < 0 ||
    value.offset > 1000000
  ) {
    throw new Error("Invalid provider page cursor");
  }
  return value;
}
function pageNumber(cursor) {
  return pageState(cursor).upstreamPage;
}
function pageCursor(upstreamPage, offset) {
  return "v2:" + encodeURIComponent(JSON.stringify({ upstreamPage, offset }));
}
function pageLimit(request) {
  return Math.max(1, Math.min(100, Math.trunc(Number(request.limit) || 30)));
}
function flattenGroups(value) {
  const result = [];
  for (const group of Array.isArray(value) ? value : []) {
    const children = Array.isArray(group.data)
      ? group.data
      : Array.isArray(group.list)
        ? group.list
        : null;
    if (children) {
      result.push(
        ...children.map((item) =>
          item && typeof item === "object" && group.title && !item.group && !item.category
            ? { ...item, group: group.title }
            : item,
        ),
      );
    } else result.push(group);
  }
  return result;
}
function pageResult(result, request) {
  result = result || {};
  const candidates = Array.isArray(result)
    ? result
    : result.data || result.musicList || result.comments || [];
  const items = Array.isArray(candidates) ? candidates : [];
  const state = pageState(request.cursor);
  if (
    (!items.length && result.isEnd === false) ||
    (state.offset > 0 && state.offset >= items.length)
  ) {
    throw Object.assign(new Error("Provider pagination did not advance; retry this collection"), {
      code: "temporary_unavailable",
    });
  }
  const end = Math.min(items.length, state.offset + pageLimit(request));
  const output = {
    items: items.slice(state.offset, end),
    nextCursor:
      end < items.length
        ? pageCursor(state.upstreamPage, end)
        : result.isEnd === false
          ? pageCursor(state.upstreamPage + 1, 0)
          : null,
  };
  const entity = result.sheetItem || result.albumItem || result.artistItem;
  if (entity) output.entity = { ...(request.entity || {}), ...entity };
  if (Number.isFinite(result.total)) output.total = result.total;
  return output;
}
function sliceResult(result, request) {
  const items = flattenGroups((result && (result.data || result.tags)) || result);
  if (result && Array.isArray(result.pinned)) {
    const existing = new Set(items.map((item) => String(item && item.id)));
    items.unshift(...result.pinned.filter((item) => !existing.has(String(item && item.id))));
  }
  return pageResult({ data: items, total: items.length, isEnd: true }, request);
}
function tagResult(result, request) {
  const items = flattenGroups((result && (result.data || result.tags)) || result);
  const page = pageResult({ data: items, total: items.length, isEnd: true }, request);
  // Pins have their own order and may not belong to a category. Keep both lists.
  if (request.cursor == null && result && Array.isArray(result.pinned)) {
    page.pinned = result.pinned.map((item) => ({ ...item }));
  }
  return page;
}
function dailyResult(result, request) {
  result = result || {};
  return {
    ...result,
    ...pageResult({ ...result, data: result.musicList || result.data || [] }, request),
    state: ["ready", "login_required", "unconfigured", "blocked", "updating"].includes(result.state)
      ? result.state
      : "blocked",
  };
}


function commentSort(value) {
  if (value == null || value === "hot") return "hot";
  if (value === "latest" || value === "new" || value === "newest") return "latest";
  throw new Error("Invalid comment sort; expected hot or latest");
}
function commentCount(value) {
  if ((typeof value !== "number" && typeof value !== "string") || !/^(0|[1-9]\d*)$/.test(String(value))) return undefined;
  const count = Number(value);
  return Number.isSafeInteger(count) && count >= 0 ? count : undefined;
}
function commentText(value) {
  // Keep URL and filesystem tokens intact before decoding provider line breaks.
  return String(value == null ? "" : value).split(/((?:https?:\/\/|www\.)[^\s<>]+|[A-Za-z]:[\\/][^\s<>]+|(?:^|[\s(\[])\/[A-Za-z0-9_.~-][^\s<>]*)/gi)
    .map((part, index) => index % 2 ? part : part.replace(/\\r\\n|\\n|\\r|\/r\/n|\/n|\r\n?|<br\s*\/?>|&#(?:10|13|x0?a|x0?d);/gi, "\n")).join("");
}
function normalizeComment(item) {
  const result = { ...item, comment: commentText(item.comment) };
  if (typeof result.avatar === "string" && result.avatar.startsWith("//")) result.avatar = "https:" + result.avatar;
  if (Array.isArray(item.replies)) result.replies = item.replies.map(normalizeComment);
  if (item.quote && typeof item.quote === "object") result.quote = normalizeComment(item.quote);
  return result;
}
function commentReplyContext(entity, rootId) {
  return { v: 1, provider: "cc.baka.wy", entityId: entity.id, rootId: String(rootId) };
}
function commentRoot(entity, context) {
  if (context == null) return null;
  if (typeof context !== "object" || Array.isArray(context) || context.v !== 1 ||
      context.provider !== "cc.baka.wy" || context.entityId !== entity.id ||
      typeof context.rootId !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(context.rootId) ||
      Object.keys(context).some(key => !["v", "provider", "entityId", "rootId"].includes(key))) {
    throw new Error("Comment reply context does not match this provider or entity scope");
  }
  return context.rootId;
}
function commentMeta(item, entity, total) {
  const count = commentCount(total);
  if (count != null) item.replyCount = count;
  if (item.id != null && (count == null || count > 0)) item.replyContext = commentReplyContext(entity, item.id);
  return item;
}
function commentPageResult(result, request) {
  const state = pageState(request.cursor);
  const items = result.data;
  if (!Array.isArray(items) || items.length > 20 || (!items.length && result.isEnd === false) ||
      (state.offset > 0 && state.offset >= items.length)) throw new Error("Provider comment pagination did not advance");
  const end = Math.min(items.length, state.offset + pageLimit(request));
  let nextCursor = null;
  if (end < items.length) nextCursor = "v2:" + encodeURIComponent(JSON.stringify({ ...state, offset: end }));
  else if (result.isEnd === false) nextCursor = "v2:" + encodeURIComponent(JSON.stringify({ ...result.nextState, upstreamPage: state.upstreamPage + 1, offset: 0 }));
  return { items: items.slice(state.offset, end).map(normalizeComment), nextCursor,
    ...(Number.isSafeInteger(result.total) && result.total >= 0 ? { total: result.total } : {}) };
}

const operationCache = new WeakMap();
function operations(sdk) {
  if (operationCache.has(sdk)) return operationCache.get(sdk);
  const result = createOperations(sdk);
  operationCache.set(sdk, result);
  return result;
}
function createOperations(sdk) {
  // SDK transport and byte operations; no package or host-global dependency.
  function formEncode(params) {
    return Object.entries(params || {})
      .filter(([, value]) => value !== undefined)
      .map(
        ([key, value]) =>
          encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : String(value)),
      )
      .join("&");
  }
  function replaceQuery(url, values) {
    const parts = String(url).split("#"),
      pair = parts[0].split("?"),
      params = {};
    for (const segment of (pair[1] || "").split("&")) {
      if (!segment) continue;
      const equals = segment.indexOf("=");
      params[decodeURIComponent(equals < 0 ? segment : segment.slice(0, equals))] =
        decodeURIComponent(equals < 0 ? "" : segment.slice(equals + 1));
    }
    return (
      pair[0] +
      "?" +
      formEncode({ ...params, ...values }) +
      (parts.length > 1 ? "#" + parts.slice(1).join("#") : "")
    );
  }
  async function http(options) {
    if (typeof options === "string") options = { url: options };
    const request = {
      url: options.params ? replaceQuery(options.url, options.params) : options.url,
      method: String(options.method || "GET").toUpperCase(),
      headers: { ...(options.headers || {}) },
      responseType:
        options.responseType === "arraybuffer" ? "bytes" : options.responseType || "text",
    };
    if (options.timeout != null) request.timeoutMs = options.timeout;
    if (options.maxRedirects != null) request.maxRedirects = options.maxRedirects;
    if (options.data != null) {
      request.body = typeof options.data === "string" ? options.data : JSON.stringify(options.data);
      if (
        typeof options.data !== "string" &&
        !Object.keys(request.headers).some((key) => key.toLowerCase() === "content-type")
      ) {
        request.headers["Content-Type"] = "application/json";
      }
    }
    const response = await sdk.http.request(request);
    if (response.status < 200 || response.status >= 300) {
      const error = Object.assign(new Error("Provider request failed (" + response.status + ")"), {
        code:
          response.status === 429
            ? "rate_limited"
            : response.status === 401
              ? "authentication_required"
              : "temporary_unavailable",
        response: { status: response.status, headers: response.headers, data: response.body },
      });
      if (!options.validateStatus || !options.validateStatus(response.status)) throw error;
    }
    let data = response.body;
    if (request.responseType === "bytes") {
      data = sdkBytes(
        typeof data === "string" ? data : (data && (data.dataHex || data.hex)) || "",
        "hex",
      );
    } else if (typeof data === "string" && options.responseType !== "text") {
      try {
        data = JSON.parse(data);
      } catch (_) {
        /* HTML/text endpoints retain text. */
      }
    }
    return { status: response.status, headers: response.headers || {}, data };
  }
  function httpGet(url, options) {
    return http({ ...options, url, method: "GET" });
  }
  function httpPost(url, data, options) {
    return http({ ...options, url, data, method: "POST" });
  }
  function httpHead(url, options) {
    return http({ ...options, url, method: "HEAD" });
  }
  function hash(algorithm, value) {
    return sdk.crypto.hash(algorithm, sdk.bytes.encode(String(value)));
  }
  function hex(value) {
    return Array.from(value || [], (byte) => Number(byte).toString(16).padStart(2, "0")).join("");
  }
  function isBytes(value) {
    return value instanceof Uint8Array;
  }
  function sdkBytes(value, encoding) {
    let result;
    if (typeof value === "string") {
      const encoded = sdk.bytes.encode(value, encoding || "utf8");
      result = Uint8Array.from(encoded.match(/../g) || [], (byte) => parseInt(byte, 16));
    } else if (value instanceof ArrayBuffer) result = new Uint8Array(value);
    else result = Uint8Array.from(value || []);
    result.toString = function (format) {
      return sdk.bytes.decode(hex(this), format === "utf16le" ? "utf-16le" : format || "utf8");
    };
    return result;
  }
  function zeroBytes(size) {
    return sdkBytes(new Uint8Array(size));
  }
  function inflate(value, options) {
    const dataHex = sdk.bytes.decompress(hex(value), "zlib");
    return options && options.to === "string"
      ? sdk.bytes.decode(dataHex)
      : sdkBytes(dataHex, "hex");
  }
  function stripHtml(value) {
    return sdk.text.decodeHtml(String(value || "").replace(/<[^>]*>/g, ""));
  }
  function htmlAttributes(value, attribute) {
    const result = [],
      expression = new RegExp("\\b" + attribute + "\\s*=\\s*([\"'])(.*?)\\1", "gi");
    let match;
    while ((match = expression.exec(String(value)))) result.push(sdk.text.decodeHtml(match[2]));
    return result;
  }

  ("use strict");

  // eapi 加密（用于歌词接口）

  const eapiKey = "e82ckenh8dichen8";

  function eapiEncrypt(url, object) {
    const text = typeof object === "object" ? JSON.stringify(object) : object;
    const digest = hash("md5", "nobody" + url + "use" + text + "md5forencrypt");
    const data = url + "-36cd479b6b5-" + text + "-36cd479b6b5-" + digest;
    return {
      params: sdk.crypto
        .aesEncrypt({
          mode: "ecb",
          keyHex: sdk.bytes.encode(eapiKey),
          dataHex: sdk.bytes.encode(data),
          padding: "pkcs7",
        })
        .toUpperCase(),
    };
  }

  function create_key() {
    var d,
      e,
      b = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
      c = "";
    for (d = 0; 16 > d; d += 1)
      ((e = Math.random() * b.length), (e = Math.floor(e)), (c += b.charAt(e)));
    return c;
  }

  function AES(text, key) {
    return sdk.bytes.decode(
      sdk.crypto.aesEncrypt({
        mode: "cbc",
        keyHex: sdk.bytes.encode(key),
        ivHex: sdk.bytes.encode("0102030405060708"),
        dataHex: sdk.bytes.encode(text),
        padding: "pkcs7",
      }),
      "base64",
    );
  }
  function Rsa(text) {
    const modulus = BigInt(
      "0x00e0b509f6259df8642dbc35662901477df22677ec152b5ff68ace615bb7b725152b3ab17a876aea8a5aa76d2e417629ec4ee341f56135fccf695280104e0312ecbda92557c93870114af6c9d05c4f7f0c3685b7a46bee255932575cce10b424d813cfe4875d3e82047b97ddef52741d546b8e289dc6935b3ece0462db0a22b8e7",
    );
    let base = BigInt("0x" + sdk.bytes.encode(text.split("").reverse().join(""))),
      exponent = 65537n,
      result = 1n;
    while (exponent) {
      if (exponent & 1n) result = (result * base) % modulus;
      base = (base * base) % modulus;
      exponent >>= 1n;
    }
    return result.toString(16).padStart(256, "0");
  }

  function getParamsAndEnc(text) {
    const first = AES(text, "0CoJUm6Qyw8W8jud");
    const rand = create_key();
    const params = AES(first, rand);
    const encSecKey = Rsa(rand);
    return {
      params,
      encSecKey,
    };
  }

  const pageSize = 30;

  const headers = {
    authority: "music.163.com",
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
    "content-type": "application/x-www-form-urlencoded",
    accept: "*/*",
    origin: "https://music.163.com",
    "sec-fetch-site": "same-origin",
    "sec-fetch-mode": "cors",
    "sec-fetch-dest": "empty",
    referer: "https://music.163.com/",
    "accept-language": "zh-CN,zh;q=0.9",
  };

  const qualityLevels = {
    "128k": "128k",
    "320k": "320k",
    flac: "flac",
    flac24bit: "flac24bit",
    hires: "hires",
    atmos: "atmos",
    atmos_plus: "atmos_plus",
    master: "master",
  };

  function sizeFormate(size) {
    if (size < 1024) return size + "B";
    if (size < 1024 * 1024) return (size / 1024).toFixed(2) + "KB";
    if (size < 1024 * 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + "MB";
    return (size / (1024 * 1024 * 1024)).toFixed(2) + "GB";
  }

  function getWySkyQuality(song) {
    const candidates = Array.isArray(song.sks) ? song.sks : [];
    return candidates.find((candidate) => candidate?.it === "c51" && Number(candidate.size) > 0)
      || (Number(song.sk?.size) > 0 ? song.sk : undefined);
  }

  function applyPrivilegeQualities(qualities, privilege) {
    if (!privilege || !qualities) return;
    const maxBr = Number(privilege.maxbr || privilege.maxBr || 0);
    if (maxBr >= 128000) qualities["128k"] = qualities["128k"] || { bitrate: 128000 };
    if (maxBr >= 320000) qualities["320k"] = qualities["320k"] || { bitrate: 320000 };
    if (maxBr >= 999000) qualities["flac"] = qualities["flac"] || { bitrate: 1411000 };
    if (maxBr >= 1999000) qualities["hires"] = qualities["hires"] || { bitrate: 2304000 };

    // Newer API uses string levels: lossless / hires / jyeffect / sky / jymaster …
    const level = String(
      privilege.playMaxbr ||
        privilege.maxBrLevel ||
        privilege.maxbrLevel ||
        privilege.maxBrLevelStr ||
        "",
    ).toLowerCase();
    if (!level) return;
    if (/(standard|higher|exhigh|128|320)/.test(level)) {
      qualities["128k"] = qualities["128k"] || { bitrate: 128000 };
    }
    if (/(exhigh|320|higher)/.test(level)) {
      qualities["320k"] = qualities["320k"] || { bitrate: 320000 };
    }
    if (/(lossless|sq|flac)/.test(level)) {
      qualities["flac"] = qualities["flac"] || { bitrate: 1411000 };
    }
    if (/(hires|hr|hres)/.test(level)) {
      qualities["hires"] = qualities["hires"] || { bitrate: 2304000 };
    }
    // Keep client tiers distinct: jyeffect is atmos; sky is atmos_plus.
    if (/(jyeffect|effect|immers)/.test(level)) {
      qualities["atmos"] = qualities["atmos"] || { bitrate: 1411000 };
    }
    if (/sky/.test(level)) {
      qualities["atmos_plus"] = qualities["atmos_plus"] || { bitrate: 1411000 };
    }
    // 超清母带
    if (/(jymaster|master)/.test(level)) {
      qualities["master"] = qualities["master"] || { bitrate: 4608000 };
    }
  }

  function applyWyExtendedQualities(qualities, song, formattedSize = false) {
    for (const [key, field] of [["dolby", "db"], ["atmos_pro", "vi"]]) {
      const audio = song[field];
      const size = audio?.size;
      if ((typeof size !== "number" && typeof size !== "string") ||
          !Number.isFinite(Number(size)) || Number(size) <= 0) continue;
      qualities[key] = {
        size: formattedSize ? sizeFormate(Number(size)) : size,
        bitrate: audio.br || 1411000,
      };
    }
  }

  const identify = (function(globalThis){var kbP1TD,__globalObject,__TextDecoder,__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr;function FVnO0U(kbP1TD){var __globalObject=(kbP1TD|0x0)^0x9e3779b9,__TextDecoder=0x243f6a88|0x0,__Uint8Array=0x6a09e667|0x0,__Buffer;for(__Buffer=0x0;__Buffer<0x13;__Buffer++){lUEQl_(__globalObject=__globalObject+(__TextDecoder<<0x7^__TextDecoder>>>0x3)+__Uint8Array|0x0,__globalObject=__globalObject^__globalObject>>>0xf|0x0,__globalObject=__globalObject+(__globalObject<<0xb)|0x0,__TextDecoder=__TextDecoder^(__globalObject<<0x4)+(__globalObject>>>0x9)+__Uint8Array|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x6)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__Uint8Array=__Uint8Array+0x7f4a7c15|0x0)}lUEQl_(__globalObject=__globalObject^__TextDecoder|0x0,__globalObject=__globalObject+(__globalObject<<0x3)|0x0,__globalObject=__globalObject^__globalObject>>>0xb|0x0,__globalObject=__globalObject+(__globalObject<<0xf)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x7)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0x11|0x0);return(__globalObject>>>0x0)*0x100000+(__TextDecoder>>>0xc)}var fijRGf=[-0x34d,-0x280,0x20b,0xeb,-0x247,0x2b3,-0x4e,-0x3ba,0x90,-0x241,-0x278,0x3b,-0x29a,0x202,0x252,-0x1de,-0x15,0x29a,0x97,0xb2,0x3c5,-0x72,0x20b,0xb,-0x11f,0x296,0x1d0,-0x169,-0x25f,0xcc,-0x1c9,0x390,-0x3a2,0x1aa,-0x85,-0x21,0x368,-0x2ec,-0x265,-0x3f,0x1de,0x306,0xf7,0x23c,-0x112,-0x37,-0xcb,-0x2c3,-0x250,0x29d,0x2d7,-0x17c,-0x104,0x289,0x32f,0xe0,-0x1b2,0x4e,-0x295,0x20d,0x2c0,-0x314,-0x2f6,-0x39d,-0x16b,-0x2dc,0xe3,0x366,0x271,-0x18,0x241,-0x30a,-0x2e9,0x1e,-0xd6,0x6c,0x38a,0x11a,-0x188,-0x271,0x203,0x385,0xbe,0x2b8,0x156,-0x371,0x2d2,-0x28a,-0x3aa,-0x129,-0x257,-0x36f,0x3ae,-0xa9,0xc6,-0x89,0xef,-0x8e,-0x3e4,0x37,0x150,-0x127,-0x201,-0xc4,-0xe6,0x388,-0x1a7,0x1d2,0x2b5,-0xab,0x3da,0x32d,0x207,0x34d,-0x14b,-0xbc],VboCDqO="\u0046\u002e\u0025\u0066\u0043\u0049\u0039\u0078\u0035\u0060\u0039\u0058\u0040\u0026\u005d\u0043\u0056\u0025\u003d\u0074\u004b\u007b\u007d\u0020\u0055\u005e\u007e\u0038\u005a\u0062\u006a\u0023\u0051\u0022\u0057\u007a\u0067\u0052\u004b\u0023\u0045\u0066\u0029\u0056\u003c\u0031\u0079\u0073\u0064\u007a\u0039\u0050\u0043\u007c\u0027\u0026\u002c\u007a\u0034\u0047\u0022\u006f\u0030\u005e\u004c\u006f\u0049\u002a\u005a\u007c\u0077\u0048\u0072\u0055\u0070\u0065\u0065\u0076\u0062\u0073\u0074\u0042\u0036\u0037\u0042\u005a\u0020\u0070\u0074\u0035\u0073\u0038\u004d\u005a\u0048\u0031\u0026\u0063\u0027\u0076\u003e\u0032\u0043\u0061\u0054\u0045\u0053\u0066\u006f\u0049\u0064\u0052\u0054\u0032\u0037\u002f\u002c\u006f\u004e\u0020\u005a\u0051\u007b\u0037\u003d\u004d\u0063\u006f\u0027\u0070\u007e\u0033\u0065\u0069\u0074\u0067\u0042\u006b\u0077\u0047\u0033\u0024\u005a\u0021\u004f\u004e\u0058\u006d\u0028\u0032\u004c\u005b\u0064\u0079\u0064\u0022\u005b\u0029\u0059\u0074\u0070\u0039\u0054\u0070\u0068\u006b\u0071\u004a\u0074\u0073\u0030\u007b\u007d\u005b\u005e\u0028\u002b\u0025\u005f\u004b\u0024\u0076\u0054\u003a\u0054\u006d\u0054\u0045\u0051\u0028\u004f\u0057\u0066\u0051\u007c\u0038\u004e\u0030\u0023\u0038\u0053\u004e\u0021\u007b\u0024\u007c\u005b\u0056\u0055\u006d\u0057\u0023\u0048\u0035\u0048\u0029\u0056\u0031\u004f\u0039\u0039\u007a\u005b\u0053\u002c\u004b\u007c\u0042\u0022\u0045\u0024\u0052\u004b\u002c\u0076\u0075\u0067\u0022\u0036\u003a\u0048\u0032\u007d\u006e\u0075\u0071\u0028\u0026\u002f\u0073\u006a\u0069\u0028\u0053\u007a\u0078\u004f\u003b\u0079\u0061\u0040\u007c\u0041\u003b\u0071\u0077\u0020\u0042\u0021\u007e\u0042\u0075\u0075\u002c\u004d\u0020\u002a\u0037\u0022\u0072\u004c\u0032\u007a\u0060\u002b\u005c\u007d\u005b\u0053\u0047\u004f\u0073\u0065\u0036\u004b\u0074\u0036\u0035\u007b\u0039\u0048\u0027\u0068\u0044\u0041\u0022\u007d\u0065\u0045\u0031\u007c\u0065\u002d\u0026\u0065\u003f\u0066\u0070\u0023\u0056\u0056\u0021\u006f\u006b\u0065\u0070\u0039\u003e\u0054\u006d\u002b\u003d\u0079\u0025\u0046\u004e\u0043\u003a\u0044\u0052\u0065\u0032\u005e\u0066\u0042\u007b\u0075\u0031\u0048\u0051\u003f\u0069\u0076\u0045\u0072\u0040\u006d\u0059\u0034\u0032\u0038\u0048\u0044\u004a\u0065\u0036\u0063\u0075\u0068\u004a\u0023\u0046\u004b\u003d\u0021\u003c\u0067\u0035\u0060\u0030\u0032\u002f\u0033\u0028\u0041\u0053\u002f\u002c\u0054\u0079\u0066\u007d\u0063\u0025\u003d\u0020\u0075\u0022\u0041\u0077\u0052\u003b\u0046\u002f\u0031\u004a\u0046\u0026\u0062\u0051\u002f\u0046\u005a\u0061\u0069\u0055\u0071\u006d\u0065\u002e\u007c\u0039\u006d\u0047\u0048\u0062\u006f\u004e\u0070\u0054\u0078\u0027\u0076\u0076\u0024\u0024\u0030\u006a\u0065\u007b\u004f\u0056\u0060\u0029\u0045\u0067\u002d\u003b\u0072\u004b\u005e\u0066\u0068\u006f\u002b\u0020\u003e\u007e\u005f\u0045\u004b\u0056\u0021\u0058\u0029\u0072\u0068\u0024\u0022\u002f\u0031\u004c\u004b\u0066\u0029\u002c\u006d\u002d\u0037\u002f\u0075\u0068\u0043\u0067\u0060\u0051\u007d\u0051\u004a\u004d\u0053\u0053\u0064\u003d\u004d\u0049\u003c\u0075\u0034\u002a\u005c\u002b\u0026\u0041\u003b\u002c\u0029\u0044\u0063\u0047\u0028\u0059\u0065\u0036\u0022\u0051\u0057\u0030\u002f\u0049\u0045\u0052\u002c\u005f\u0067\u002b\u0025\u0049\u004c\u0076\u003d\u004c\u002c\u003c\u006b\u0054\u0028\u006d\u006c\u0049\u0058\u0039\u0060\u004e\u002f\u0025\u0030\u0073\u007b\u0028\u0031\u0065\u006c\u0044\u002e\u0067\u0025\u0074\u0074\u0073\u0037\u0061\u006b\u0023\u0052\u007c\u0031\u002a\u0071\u004d\u0068\u007c\u004f\u005c\u005a\u0023\u004e\u006e\u006d\u0053\u0023\u004e\u006d\u006f\u007d\u0023\u007e\u0056\u0068\u0078\u0063\u0063\u0022\u0035\u0075\u007c\u003c\u0060\u0031\u003e\u003a\u006e\u0047\u0051\u0041\u0029\u004b\u0027\u007d\u0076\u004e\u0074\u0047\u0046\u004e\u0054\u007b\u0050\u0064\u006e\u005f\u002b\u0041\u0071\u007d\u006b\u007c\u0067\u0060\u0039\u002d\u0024\u0031\u0050\u0049\u005f\u0060\u0063\u007b\u0073\u0020\u0078\u007c\u0067\u007c\u007b\u006c\u002f\u002a\u003a\u0075\u0060\u0022\u002a\u004d\u0057\u004c\u0032\u0026\u003f\u0029\u0028\u0050\u0042\u003d\u0077\u003f\u0033\u0034\u0061\u006e\u003d\u0029\u007d\u0066\u0050\u004c\u0053\u0031\u0059\u0071\u0068\u0038\u0069\u0046\u0028\u0024\u0064\u0033\u0031\u0028\u005f\u003d\u006a\u0023\u0027\u0060\u0034\u0050\u0025\u004a\u0066\u0026\u004e\u006f\u0030\u0050\u0028\u0064\u0050\u0025\u0076\u0036\u002d\u007b\u0055\u0046\u005d\u005c\u0041\u0032\u0057\u0055\u0024\u002e\u0056\u0062\u006e\u005e\u0054\u0038\u0041\u0025\u003b\u0028\u003a\u0062\u0020\u003b\u004f\u007e\u004b\u0071\u002c\u0063\u0072\u0032\u004c\u0032\u0056\u0058\u0054\u0068\u002d\u0058\u003e\u0039\u0029\u0054\u0047\u0050\u0043\u0030\u0053\u0067\u0073\u0023\u0044\u004b\u0077\u0050\u0042\u0042\u006b\u0065\u0078\u002d\u0076\u004a\u004d\u0077\u0073\u0022\u0045\u005b\u006e\u0049\u0056\u0026\u0064\u0078\u005d\u004a\u007c\u0020\u0024\u007d\u0052\u0039\u002e\u0034\u0053\u003a\u007e\u005a\u002b\u005a\u0076\u0027\u0036\u003b\u0030\u0057\u004a\u007e\u0039\u002a\u0050\u0026\u005d\u0030\u0047\u0030\u0025\u0027\u007e\u0039\u0033\u0033\u0050\u0021\u005c\u0054\u0064\u006d\u0078\u0075\u006b\u0041\u0073\u0067\u006b\u0057\u0033\u007d\u0067\u0044\u0042\u0075\u0046\u0057\u005f\u004d\u0055\u003c\u002a\u0063\u007a\u0056\u007e\u0023\u003c\u002a\u006a\u0053\u0047\u004c\u0020\u002f\u0049\u0021\u0031\u0023\u007e\u0060\u004c\u005c\u0060\u003b\u0056\u0074\u002c\u0028\u0031\u0063\u002b\u002b\u007b\u007d\u003a\u004d\u005b\u0059\u005d\u003d\u003a\u0062\u006c\u0028\u0067\u0029\u006a\u0075\u0030\u0079\u0041\u0033\u005b\u0048\u0069\u0054\u0023\u0072\u003e\u0061\u0041\u0075\u0044\u003b\u006e\u0078\u0075\u007d\u0055\u0067\u0040\u0023\u0066\u0043\u0025\u0069\u0070\u0066\u007d\u0050\u0071\u0062\u0062\u0040\u0029\u004c\u0065\u007e\u0052\u005f\u0061\u0052\u005f\u0070\u0026\u0049\u0038\u0057\u0036\u0041\u007e\u0040\u003a\u005d\u007d\u007b\u006d\u0075\u004c\u006e\u0036\u002f\u0063\u0063\u005a\u0074\u002a\u0077\u0022\u004b\u0029\u0027\u0031\u005c\u004f\u0027\u0071\u007d\u002d\u0047\u0078\u0074\u0063\u005c\u0047\u0048\u007c\u0049\u0048\u0030\u007d\u002c\u003a\u0078\u0061\u0025\u0061\u0078\u0056\u0050\u006c\u0070\u006b\u0043\u004b\u004d\u0075\u004a\u0028\u0047\u005b\u0077\u0027\u0043\u0066\u0066\u005c\u0064\u0033\u004b\u0051\u0075\u0028\u006c\u0051\u0027\u002a\u0025\u0052\u0045\u004c\u0075\u0044\u007d\u006b\u004b\u0020\u002e\u003a\u002a\u007b\u002c\u005b\u0045\u006c\u0061\u0076\u0035\u0037\u0020\u006e\u005c\u0065\u0055\u0069\u0044\u0046\u0045\u004e\u0056\u006e\u0060\u0049\u0025\u005e\u0079\u006b\u003e\u0064\u007a\u0060\u0062\u0057\u003e\u002c\u003d\u0025\u003d\u0048\u0069\u0030\u0062\u006b\u0024\u0072\u0027\u0053\u0038\u0043\u0049\u003b\u003c\u0048\u0029\u0043\u0073\u005e";function pvlKvx8(kbP1TD,__globalObject,__TextDecoder){for(var __Uint8Array="",__Buffer=0x0;__Buffer<__TextDecoder;__Buffer++){var __String,__Array,utf8ArrayToStr;lUEQl_(kbP1TD=kbP1TD+0x9e3779b9|0x0,__String=((kbP1TD^kbP1TD>>>0xd)%0x5f+0x5f)%0x5f,__Array=VboCDqO.charCodeAt(__globalObject+__Buffer)-0x20,utf8ArrayToStr=((__Array-__String)%0x5f+0x5f)%0x5f,__Uint8Array+=String.fromCharCode(utf8ArrayToStr+0x20))}return __Uint8Array}function Ib5JtF(kbP1TD){for(var __globalObject=0x0,__TextDecoder=0x0;__TextDecoder<kbP1TD.length;__TextDecoder++)__globalObject+=kbP1TD[__TextDecoder];return __globalObject}function lb5FdGv(kbP1TD,__globalObject){return fijRGf.slice(kbP1TD,__globalObject)}const FIlmbkx=[0x0,0x1,0x8,0xff,"\x6c\x65\x6e\x67\x74\x68",0x2b,0xe8,"\u0069","\u0066",0x4,void 0x0,0x2,0x56,"\x64","\x63",0x6d,0x3f,0x6,"\u0066\u0072\u006f\u006d\u0043\u006f\u0064\u0065\u0050\u006f\u0069\u006e\u0074",0x7,0xc,"\u0070\u0075\u0073\u0068",0xdc,"\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064",0x3,0x5b,0x1fff,0x58,0xd,0xe,"\x73\x6c\x69\x63\x65","\u0068","\x61",0xab,0x39,0xa,0x5,0xf,0xb,0x2c,"\x65",0x144,0x400,0x31,"\u006a",0xec,0x34,0xc8,0x10,0x180,"\x62",0xfa,0x1f4];function cwBWKC_(kbP1TD){var __globalObject="\x36\x59\x5f\x5a\x66\x44\x25\x72\x42\x6c\x5e\x55\x47\x40\x2b\x4a\x54\x7c\x28\x2f\x3d\x65\x30\x3e\x74\x79\x31\x39\x41\x62\x51\x73\x61\x3c\x4e\x75\x7d\x58\x77\x46\x3a\x7b\x64\x2e\x3f\x76\x5b\x43\x37\x2c\x45\x21\x67\x6e\x48\x23\x24\x3b\x6a\x6d\x63\x56\x35\x7a\x71\x4d\x6b\x29\x69\x32\x22\x34\x53\x5d\x70\x50\x49\x6f\x26\x4b\x68\x4c\x38\x2a\x60\x7e\x57\x4f\x52\x78\x33",__TextDecoder,__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,FVnO0U;lUEQl_(__TextDecoder=""+(kbP1TD||""),__Uint8Array=__TextDecoder.length,__Buffer=[],__String=FIlmbkx[0x0],__Array=FIlmbkx[0x0],utf8ArrayToStr=-FIlmbkx[0x1]);for(FVnO0U=FIlmbkx[0x0];FVnO0U<__Uint8Array;FVnO0U++){var fijRGf=__globalObject.indexOf(__TextDecoder[FVnO0U]);if(fijRGf===-FIlmbkx[0x1])continue;if(utf8ArrayToStr<FIlmbkx[0x0]){utf8ArrayToStr=fijRGf}else{lUEQl_(utf8ArrayToStr+=fijRGf*FIlmbkx[0x19],__String|=utf8ArrayToStr<<__Array,__Array+=(utf8ArrayToStr&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__Buffer.push(__String&FIlmbkx[0x3]),__String>>=FIlmbkx[0x2],__Array-=FIlmbkx[0x2])}while(__Array>FIlmbkx[0x13]);utf8ArrayToStr=-FIlmbkx[0x1]}}if(utf8ArrayToStr>-FIlmbkx[0x1]){__Buffer.push((__String|utf8ArrayToStr<<__Array)&FIlmbkx[0x3])}return JxARiO(__Buffer)}function SGUv0U(...__globalObject){__globalObject[FIlmbkx[0x4]]=FIlmbkx[0xb];return cwBWKC_(kbP1TD[FIlmbkx[0x1e]](__globalObject[FIlmbkx[0x0]],__globalObject[FIlmbkx[0x0]]+__globalObject[FIlmbkx[0x1]]))}kbP1TD="\x34\x4e\x2f\x33\x40\x3e\x57\x7e\x4d\x5e\x23\x5a\x3e\x2a\x5f\x42\x78\x4c\x7e\x69\x53\x66\x2a\x29\x58\x59\x5b\x4c\x56\x52\x4f\x2b\x3c\x5a\x24\x4c\x6d\x6f\x73\x6b\x62\x7a\x56\x60\x6b\x7a\x64\x50\x77\x34\x7a\x61\x4e\x43\x72\x26\x67\x73\x22\x4b\x5e\x49\x4e\x67\x4f\x6b\x56\x5e\x75\x43\x53\x4e\x63\x3b\x4c\x53\x4f\x47\x68\x51\x24\x29\x40\x3f\x74\x39\x25\x71\x7e\x42\x76\x3b\x6e\x76\x23\x74\x48\x50\x62\x3a\x71\x2f\x6f\x52\x4b\x38\x63\x71\x44\x4e\x28\x5b\x33\x50\x7c\x26\x60\x53\x48\x5b\x34\x40\x33\x3d\x6f\x21\x28\x49\x2e\x77\x3c\x44\x36\x48\x6b\x57\x34\x41\x36\x7d\x3a\x22\x4d\x3e\x47\x38\x4b\x48\x41\x6c\x37\x25\x2c\x62\x44\x6c\x26\x65\x55\x4b\x2b\x71\x6a\x64\x45\x42\x4e\x53\x6a\x3f\x3b\x2c\x4d\x40\x59\x7a\x54\x64\x2e\x67\x76\x25\x31\x24\x21\x78\x7a\x35\x79\x25\x59\x7d\x53\x24\x74\x66\x6e\x58\x2b\x78\x29\x7c\x76\x2f\x2e\x5d\x66\x37\x34\x7c\x7c\x76\x45\x7b\x62\x40\x30\x6b\x31\x36\x29\x5a\x4d\x3c\x5a\x6e\x3b\x44\x29\x77\x5f\x6b\x47\x47\x52\x23\x3e\x52\x51\x72\x6d\x32\x5f\x73\x4a\x7c\x6b\x53\x6a\x4a\x52\x6e\x3b\x4a\x6d\x3c\x4f\x60\x44\x5f\x2f\x36\x72\x2e\x36\x78\x33\x74\x23\x26\x43\x3b\x3b\x62\x5a\x69\x3a\x51\x6f\x56\x45\x3f\x26\x4a\x29\x79\x5a\x2f\x2e\x5a\x49\x22\x3e\x63\x76\x4b\x69\x3c\x64\x3b\x4d\x7d\x71\x45\x7a\x78\x5d\x6c\x62\x6a\x34\x37\x67\x7c\x44\x32\x7a\x34\x69\x4a\x3f\x7a\x48\x59\x37\x65\x41\x2c\x41\x79\x5d\x5b\x52\x4e\x2b\x2f\x4a\x70\x25\x60\x25\x78\x78\x4d\x48\x70\x54\x62\x30\x60\x5d\x22\x5d\x79\x53\x5d\x6e\x5b\x2f\x3f\x7c\x52\x60\x52\x7e\x75\x36\x70\x41\x66\x2e\x66\x50\x68\x64\x4a\x5f\x5f\x52\x7a\x2e\x7b\x51\x68\x77\x55\x5a\x2f\x25\x5f\x47\x62\x41\x29\x57\x4d\x4a\x2f\x37\x28\x5e\x60\x7c\x65\x2a\x57\x70\x62\x6e\x7d\x39\x4a\x73\x3f\x28\x77\x66\x75\x4c\x61\x4a\x2e\x37\x75\x4b\x5f\x55\x7b\x79\x40\x41\x6a\x26\x3f\x64\x30\x62\x51\x6f\x51\x7b\x74\x5e\x31\x72\x64\x60\x34\x33\x39\x47\x58\x2f\x6e\x47\x49\x79\x72\x59\x79\x40\x79\x7e\x7c\x3d\x74\x74\x4c\x70\x5d\x31\x6c\x5f\x67\x25\x64\x25\x29\x77\x4c\x5f\x4a\x61\x6d\x66\x36\x61\x70\x4a\x3c\x38\x73\x7a\x3f\x69\x64\x63\x50\x56\x75\x6c\x31\x4f\x34\x48\x75\x6f\x25\x2f\x2f\x3c\x5f\x34\x54\x60\x7e\x6c\x61\x26\x59\x5f\x66\x38\x57\x2a\x74\x51\x7c\x7c\x7b\x56\x63\x34\x48\x33\x28\x34\x69\x50\x53\x52\x48\x6b\x54\x34\x59\x52\x6d\x4f\x67\x3e\x37\x26\x56\x55\x63\x59\x67\x3a\x43\x60\x5d\x6f\x4a\x6a\x28\x41\x4e\x5f\x28\x2a\x57\x39\x63\x65\x5e\x48\x38\x45\x5f\x63\x4a\x34\x33\x75\x79\x62\x74\x78\x50\x78\x33\x52\x67\x4e\x54\x48\x59\x46\x52\x38\x57\x4c\x51\x34\x54\x64\x71\x78\x67\x34\x6a\x74\x73\x35\x70\x37\x56\x36\x4e\x78\x41\x6b\x46\x71\x67\x6b\x6e\x48\x38\x32\x6a\x44\x76\x74\x46\x44\x55\x62\x47\x44\x33\x64\x67\x72\x73\x6a\x5a\x65\x50\x45\x44\x79\x38\x53\x32\x30\x50\x66\x54\x6d\x6b\x34\x56\x49\x58\x73\x41\x38\x79\x36\x62\x46\x44\x5a\x6f\x64\x4c\x68\x48\x6e\x52\x46\x77\x55\x46\x63\x67\x75\x30\x68\x71\x7a\x59\x74\x41\x47\x6f\x64\x78\x73\x52\x42\x61\x7a\x79\x76\x37\x74\x35\x65\x6c\x73\x4b\x59\x31\x59\x47\x6b\x79\x63\x66\x6b\x37\x6b\x65\x34\x39\x69\x57\x57\x4f\x63\x32\x62\x67\x68\x50\x62\x41\x78\x58\x62\x71\x6e\x75\x44\x62\x35\x68\x6e\x78";function DqdFFw(...kbP1TD){lUEQl_(kbP1TD[FIlmbkx[0x4]]=FIlmbkx[0x0],kbP1TD[FIlmbkx[0x8]]=[function(){return globalThis},function(){return global},function(){return window},function(){return new Function("\x72\x65\x74\x75\x72\x6e\x20\x74\x68\x69\x73")()}],kbP1TD[-FIlmbkx[0x5]]=FIlmbkx[0xa],kbP1TD[FIlmbkx[0x6]]=[]);try{lUEQl_(kbP1TD[-FIlmbkx[0x5]]=Object,kbP1TD[FIlmbkx[0x6]][FIlmbkx[0x15]]("".__proto__.constructor.name))}catch(e){}nACju_:for(kbP1TD[FIlmbkx[0x7]]=FIlmbkx[0x0];kbP1TD[FIlmbkx[0x7]]<kbP1TD[FIlmbkx[0x8]][FIlmbkx[0x4]];kbP1TD[FIlmbkx[0x7]]++)try{kbP1TD[-FIlmbkx[0x5]]=kbP1TD[FIlmbkx[0x8]][kbP1TD[FIlmbkx[0x7]]]();for(kbP1TD[FIlmbkx[0x9]]=FIlmbkx[0x0];kbP1TD[FIlmbkx[0x9]]<kbP1TD[FIlmbkx[0x6]][FIlmbkx[0x4]];kbP1TD[FIlmbkx[0x9]]++)if(typeof kbP1TD[-FIlmbkx[0x5]][kbP1TD[FIlmbkx[0x6]][kbP1TD[FIlmbkx[0x9]]]]===FIlmbkx[0x17])continue nACju_;return kbP1TD[-FIlmbkx[0x5]]}catch(e){}return kbP1TD[-FIlmbkx[0x5]]||this}lUEQl_(__globalObject=DqdFFw()||{},__TextDecoder=__globalObject.TextDecoder,__Uint8Array=__globalObject.Uint8Array,__Buffer=__globalObject._unusedNodeBinary,__String=__globalObject.String||String,__Array=__globalObject.Array||Array,utf8ArrayToStr=function(...kbP1TD){var __globalObject,__TextDecoder;function __Uint8Array(__TextDecoder,__Uint8Array={UTVXJJ:{}},__Buffer){while(Ib5JtF(__TextDecoder)!==-0x1ce)switch(Ib5JtF(__TextDecoder)){case __TextDecoder[0xe]-0x144:case 0x30a:if(__TextDecoder[__TextDecoder[0x0]+0x34f]!=__TextDecoder[0x28]+0x21f){lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x8]-0x86b,__TextDecoder[0x10]+=__TextDecoder[0x22]-0xa9,__TextDecoder[0x27]+=__TextDecoder[0x45]-0x15,__TextDecoder[0x28]+=__TextDecoder[0x3e]- -0x45e,__TextDecoder[0x2c]+=__TextDecoder[0x3b]- -0x179,__TextDecoder[0x37]+=__TextDecoder[0x16]- -0xfc,__TextDecoder[0x41]+=__TextDecoder[0x0]- -0x890,__TextDecoder[0x45]+=__TextDecoder[0x44]-0x8bc,__TextDecoder[0x4c]+=__TextDecoder[0x4e]-0x2ca);break}if(__TextDecoder[__TextDecoder[0x53]+-0x2a6]>__TextDecoder[0x0]+0x6f7){lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x50]-0xc3c,__TextDecoder[0x10]+=__TextDecoder[0x48]- -0x2ce,__TextDecoder[0x27]+=__TextDecoder[0x18]- -0x535,__TextDecoder[0x28]+=__TextDecoder[0x3]- -0x1a,__TextDecoder[0x2c]+=__TextDecoder[0x16]-0x185,__TextDecoder[0x37]+=__TextDecoder[0x14]- -0x2a0,__TextDecoder[0x41]+=__TextDecoder[0x32]- -0x42,__TextDecoder[0x45]+=__TextDecoder[0x1]- -0xb94,__TextDecoder[0x4c]+=__TextDecoder[0x49]-0x4df);break}lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x1b]- -0x65f,__TextDecoder[0x10]+=__TextDecoder[0x24]-0x2f0,__TextDecoder[0x27]+=__TextDecoder[0x33]- -0x4ff,__TextDecoder[0x28]+=__TextDecoder[0x20]-0xf12,__TextDecoder[0x2c]+=__TextDecoder[0x37]- -0xc4d,__TextDecoder[0x37]+=__TextDecoder[0x3]- -0x247,__TextDecoder[0x41]+=__TextDecoder[0x55]- -0x694,__TextDecoder[0x45]+=__TextDecoder[0xe]-0x313,__TextDecoder[0x4c]+=__TextDecoder[0xe]-0x701);break;case-0x36c:case 0x1e7:case-0xe4:lUEQl_(kbP1TD[FIlmbkx[0x4]]=FIlmbkx[0x0],kbP1TD[FIlmbkx[__TextDecoder[0x0]+0x363]]=new __Array(__TextDecoder[0x2c]+0x2e9),kbP1TD[FIlmbkx[0x1]]=__String[FIlmbkx[__TextDecoder[0x1c]+0x271]]||__String[pvlKvx8(__TextDecoder[0x39]+0x8d50,0x2b,0xc)],__TextDecoder[0x1]+=__TextDecoder[0x53]-0x2ce,__TextDecoder[0x10]+=__TextDecoder[0x51]-0x7ab,__TextDecoder[0x27]+=__TextDecoder[0x35]-0x94f,__TextDecoder[0x28]+=__TextDecoder[0x1f]-0x39d,__TextDecoder[0x2c]+=__TextDecoder[0x34]- -0x1ce,__TextDecoder[0x37]+=__TextDecoder[0x4a]- -0xd4,__TextDecoder[0x41]+=__TextDecoder[0x7]- -0xca8,__TextDecoder[0x45]+=__TextDecoder[0x34]-0x41,__TextDecoder[0x4c]+=__TextDecoder[0x20]- -0x3bf);break;case __TextDecoder[0x3]-0x21:if(__TextDecoder[0x27]>__TextDecoder[0x54]+0x26f){lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x44]-0x629,__TextDecoder[0x10]+=__TextDecoder[0x26]- -0x69f,__TextDecoder[0x27]+=__TextDecoder[0x31]-0x879,__TextDecoder[0x28]+=__TextDecoder[0x24]-0x3c8,__TextDecoder[0x2c]+=__TextDecoder[0x29]-0x289,__TextDecoder[0x37]+=__TextDecoder[0xd]-0x79b,__TextDecoder[0x41]+=__TextDecoder[0x56]-0x301,__TextDecoder[0x45]+=__TextDecoder[0x15]- -0x847,__TextDecoder[0x4c]+=__TextDecoder[0x1d]- -0x2a8);break}lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x14]-0x77d,__TextDecoder[0x10]+=__TextDecoder[0x1c]- -0x699,__TextDecoder[0x27]+=__TextDecoder[0x41]-0x309,__TextDecoder[0x28]+=__TextDecoder[0x1f]-0x3f0,__TextDecoder[0x2c]+=__TextDecoder[0x45]- -0x4ff,__TextDecoder[0x37]+=__TextDecoder[0x13]-0x64b,__TextDecoder[0x41]+=__TextDecoder[0x4e]- -0x159,__TextDecoder[0x45]+=__TextDecoder[0x21]- -0x62b,__TextDecoder[0x4c]+=__TextDecoder[0x7]- -0x72e);break;case-0x16d:case 0x203:case 0x268:lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x4f]- -0x5b3,__TextDecoder[0x10]+=__TextDecoder[0x34]- -0x2ca,__TextDecoder[0x27]+=__TextDecoder[0x1e]- -0x224,__TextDecoder[0x28]+=__TextDecoder[0x13]- -0x28a,__TextDecoder[0x2c]+=__TextDecoder[0x31]-0x21a,__TextDecoder[0x37]+=__TextDecoder[0x1e]-0x200,__TextDecoder[0x41]+=__TextDecoder[0x38]- -0x1fb,__TextDecoder[0x45]+=__TextDecoder[0x28]-0x865,__TextDecoder[0x4c]+=__TextDecoder[0x44]-0x198);break;case 0x230:lUEQl_(kbP1TD[FIlmbkx[__TextDecoder[0x2c]+0x136]]=FIlmbkx[__TextDecoder[0x35]+-0x289],kbP1TD[FIlmbkx[__TextDecoder[0x37]+0x387]]=new __Array(0x80),kbP1TD[FIlmbkx[0x1]]=__String[FIlmbkx[0x12]]||__String[pvlKvx8(__TextDecoder[0x13]+0xf1281,0x17,0xc)],__TextDecoder[0x1]+=__TextDecoder[0x12]-0x43,__TextDecoder[0x10]+=__TextDecoder[0x23]-0x3d3,__TextDecoder[0x27]+=__TextDecoder[0x3f]- -0xbc,__TextDecoder[0x28]+=__TextDecoder[0x20]-0x17a,__TextDecoder[0x2c]+=__TextDecoder[0x3c]-0x32d,__TextDecoder[0x37]+=__TextDecoder[0x2c]- -0x8e4,__TextDecoder[0x41]+=__TextDecoder[0x3a]- -0x2ec,__TextDecoder[0x45]+=__TextDecoder[0x50]- -0xdc,__TextDecoder[0x4c]+=__TextDecoder[0x44]-0x677);break;case-0x241:case 0x2b:case 0x14f:lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x1c]- -0x4bd,__TextDecoder[0x10]+=__TextDecoder[0xb]-0x14e,__TextDecoder[0x27]+=__TextDecoder[0x2a]-0x1cf,__TextDecoder[0x28]+=__TextDecoder[0x30]- -0x2b3,__TextDecoder[0x2c]+=__TextDecoder[0x54]- -0x1aa,__TextDecoder[0x37]+=__TextDecoder[0x30]-0x10e,__TextDecoder[0x41]+=__TextDecoder[0x1d]- -0x15e,__TextDecoder[0x45]+=__TextDecoder[0x26]-0x41d,__TextDecoder[0x4c]+=__TextDecoder[0x25]- -0x35b);break;case 0x6c:case-0x1f8:lUEQl_(kbP1TD[FIlmbkx[__TextDecoder[0xf]+0x1e2]]=FIlmbkx[__TextDecoder[0x2c]+-0x3c5],kbP1TD[FIlmbkx[0x16]]=new __Array(0x80),kbP1TD[FIlmbkx[0x1]]=__String[FIlmbkx[__TextDecoder[0xb]+-0x29]]||__String[pvlKvx8(__TextDecoder[0x24]+0x7ccc3,0x4,0xc)],__TextDecoder[0x1]+=__TextDecoder[0x23]-0x6ef,__TextDecoder[0x10]+=__TextDecoder[0x50]-0x8c4,__TextDecoder[0x27]+=__TextDecoder[0x30]-0x23b,__TextDecoder[0x28]+=__TextDecoder[0x1f]- -0xd45,__TextDecoder[0x2c]+=__TextDecoder[0x17]-0x56f,__TextDecoder[0x37]+=__TextDecoder[0x1]- -0xa55,__TextDecoder[0x41]+=__TextDecoder[0x54]-0x215,__TextDecoder[0x45]+=__TextDecoder[0x1f]-0x4c0,__TextDecoder[0x4c]+=__TextDecoder[0x3f]- -0x3f3);break;case-0x365:case-0x24c:kbP1TD[FIlmbkx[__TextDecoder[0x1a]+-0x1c4]]=[];return __globalObject=!0x0,function(...__TextDecoder){lUEQl_(__TextDecoder[FIlmbkx[0x4]]=FIlmbkx[0x1],__TextDecoder[FIlmbkx[0xf]]=FIlmbkx[0xa],__TextDecoder[FIlmbkx[0xb]]=FIlmbkx[0xa],__TextDecoder[FIlmbkx[0xe]]=__TextDecoder[FIlmbkx[0x0]][FIlmbkx[0x4]],kbP1TD[FIlmbkx[0xc]][FIlmbkx[0x4]]=FIlmbkx[0x0]);for(__TextDecoder[FIlmbkx[0xd]]=FIlmbkx[0x0];__TextDecoder[FIlmbkx[0xd]]<__TextDecoder[FIlmbkx[0xe]];){lUEQl_(__TextDecoder[FIlmbkx[0xb]]=__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++],__TextDecoder[FIlmbkx[0xb]]<=0x7f?__TextDecoder[FIlmbkx[0xf]]=__TextDecoder[FIlmbkx[0xb]]:__TextDecoder[FIlmbkx[0xb]]<=0xdf?__TextDecoder[FIlmbkx[0xf]]=(__TextDecoder[FIlmbkx[0xb]]&0x1f)<<FIlmbkx[0x11]|__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++]&FIlmbkx[0x10]:__TextDecoder[FIlmbkx[0xb]]<=0xef?__TextDecoder[FIlmbkx[0xf]]=(__TextDecoder[FIlmbkx[0xb]]&FIlmbkx[0x25])<<FIlmbkx[0x14]|(__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++]&FIlmbkx[0x10])<<FIlmbkx[0x11]|__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++]&FIlmbkx[0x10]:__String[FIlmbkx[0x12]]?__TextDecoder[FIlmbkx[0xf]]=(__TextDecoder[FIlmbkx[0xb]]&FIlmbkx[0x13])<<0x12|(__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++]&FIlmbkx[0x10])<<FIlmbkx[0x14]|(__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++]&FIlmbkx[0x10])<<FIlmbkx[0x11]|__TextDecoder[FIlmbkx[0x0]][__TextDecoder[FIlmbkx[0xd]]++]&FIlmbkx[0x10]:(__TextDecoder[FIlmbkx[0xf]]=FIlmbkx[0x10],__TextDecoder[FIlmbkx[0xd]]+=FIlmbkx[0x18]),kbP1TD[FIlmbkx[0xc]][FIlmbkx[0x15]](kbP1TD[FIlmbkx[0x16]][__TextDecoder[FIlmbkx[0xf]]]||(kbP1TD[FIlmbkx[0x16]][__TextDecoder[FIlmbkx[0xf]]]=kbP1TD[FIlmbkx[0x1]](__TextDecoder[FIlmbkx[0xf]]))))}return kbP1TD[FIlmbkx[0xc]].join("")};case __TextDecoder[0x24]-0x58a:lUEQl_(__TextDecoder[0x1]+=__TextDecoder[0x2f]- -0x946,__TextDecoder[0x10]+=__TextDecoder[0x6]-0x11dd,__TextDecoder[0x27]+=__TextDecoder[0x29]-0x433,__TextDecoder[0x28]+=__TextDecoder[0x19]-0xc5,__TextDecoder[0x2c]+=__TextDecoder[0xa]- -0xdb,__TextDecoder[0x37]+=__TextDecoder[0x12]- -0x308,__TextDecoder[0x41]+=__TextDecoder[0x28]-0x3c9,__TextDecoder[0x45]+=__TextDecoder[0x22]- -0x566,__TextDecoder[0x4c]+=__TextDecoder[0x52]- -0x45b);break}}lUEQl_(__globalObject=void 0x0,__TextDecoder=__Uint8Array([-0x34d,0x3d2,...lb5FdGv(0x2,0x10),0x386,...lb5FdGv(0x11,0x27),0x16c,-0x12c8,...lb5FdGv(0x29,0x2c),0x3c5,...lb5FdGv(0x2d,0x37),-0x343,...lb5FdGv(0x38,0x41),0x21,...lb5FdGv(0x42,0x45),0x292,...lb5FdGv(0x46,0x4c),-0x21f,...lb5FdGv(0x4d,0x57)]));if(__globalObject){return __TextDecoder}}());function JxARiO(kbP1TD){return typeof __TextDecoder!==FIlmbkx[0x17]&&__TextDecoder?(new __TextDecoder).decode(new __Uint8Array(kbP1TD)):typeof __Buffer!==FIlmbkx[0x17]&&__Buffer?__Buffer.from(kbP1TD).toString("\u0075\u0074\u0066\u002d\u0038"):utf8ArrayToStr(kbP1TD)}function qVRdfJ(...__globalObject){__globalObject[FIlmbkx[0x4]]=FIlmbkx[0x18];function __TextDecoder(__globalObject){var __TextDecoder="\u0038\u0025\u0053\u0070\u0036\u007d\u0059\u0068\u002e\u0037\u0075\u002a\u003f\u003d\u0074\u0049\u0054\u0071\u002f\u0029\u0069\u003e\u005a\u004c\u003c\u0032\u0044\u004f\u007e\u007b\u004b\u0040\u0064\u005b\u0026\u0052\u0066\u0042\u007c\u0046\u0067\u0073\u007a\u0062\u0039\u006b\u0045\u0078\u004e\u0043\u006c\u0055\u0028\u0057\u0023\u003b\u0047\u0077\u0056\u005e\u005f\u0076\u0051\u0065\u0048\u0050\u0041\u0034\u006f\u0024\u0060\u002b\u0021\u0072\u005d\u006e\u0031\u0058\u0079\u0063\u0033\u0061\u002c\u004d\u004a\u003a\u0022\u0030\u0035\u006d\u006a",__Uint8Array,kbP1TD,__Buffer,__String,__Array,utf8ArrayToStr,FVnO0U;lUEQl_(__Uint8Array=""+(__globalObject||""),kbP1TD=__Uint8Array.length,__Buffer=[],__String=FIlmbkx[0x0],__Array=FIlmbkx[0x0],utf8ArrayToStr=-FIlmbkx[0x1]);for(FVnO0U=FIlmbkx[0x0];FVnO0U<kbP1TD;FVnO0U++){var fijRGf=__TextDecoder.indexOf(__Uint8Array[FVnO0U]);if(fijRGf===-FIlmbkx[0x1])continue;if(utf8ArrayToStr<FIlmbkx[0x0]){utf8ArrayToStr=fijRGf}else{lUEQl_(utf8ArrayToStr+=fijRGf*FIlmbkx[0x19],__String|=utf8ArrayToStr<<__Array,__Array+=(utf8ArrayToStr&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__Buffer.push(__String&FIlmbkx[0x3]),__String>>=FIlmbkx[0x2],__Array-=FIlmbkx[0x2])}while(__Array>FIlmbkx[0x13]);utf8ArrayToStr=-FIlmbkx[0x1]}}if(utf8ArrayToStr>-FIlmbkx[0x1]){__Buffer.push((__String|utf8ArrayToStr<<__Array)&FIlmbkx[0x3])}return JxARiO(__Buffer)}function __Uint8Array(__globalObject,__Uint8Array){return __TextDecoder(kbP1TD[FIlmbkx[0x1e]](__globalObject,__globalObject+__Uint8Array))}switch(__globalObject[FIlmbkx[0x0]]){case __Uint8Array(0xa0,FIlmbkx[0x2]):return __globalObject[FIlmbkx[0x1]]*__globalObject[FIlmbkx[0xb]]}}function cWqdDN(){}async function identify(__globalObject){function __TextDecoder(...__globalObject){lUEQl_(__globalObject[FIlmbkx[0x4]]=FIlmbkx[0x1],__globalObject[FIlmbkx[0x20]]="\x6a\x49\x60\x55\x79\x33\x29\x47\x2e\x59\x35\x67\x64\x68\x23\x4d\x4f\x6e\x43\x45\x48\x44\x3e\x78\x25\x37\x30\x38\x2a\x57\x41\x2c\x2f\x58\x7a\x6b\x42\x7c\x75\x5f\x34\x26\x69\x65\x31\x39\x3f\x7d\x52\x3c\x5e\x2b\x7e\x22\x7b\x51\x40\x4e\x3d\x4a\x46\x24\x36\x6f\x63\x76\x61\x5a\x53\x74\x32\x5d\x21\x4b\x3a\x66\x28\x70\x54\x3b\x72\x62\x56\x77\x50\x6c\x6d\x4c\x73\x71\x5b",__globalObject[FIlmbkx[0xb]]=""+(__globalObject[FIlmbkx[0x0]]||""),__globalObject[FIlmbkx[0x18]]=__globalObject[FIlmbkx[0xb]].length,__globalObject[FIlmbkx[0x22]]=[],__globalObject[FIlmbkx[0x21]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x11]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x13]]=-FIlmbkx[0x1]);for(__globalObject[FIlmbkx[0x1f]]=FIlmbkx[0x0];__globalObject[FIlmbkx[0x1f]]<__globalObject[FIlmbkx[0x18]];__globalObject[FIlmbkx[0x1f]]++){__globalObject[FIlmbkx[0x7]]=__globalObject[FIlmbkx[0x20]].indexOf(__globalObject[FIlmbkx[0xb]][__globalObject[FIlmbkx[0x1f]]]);if(__globalObject[FIlmbkx[0x7]]===-FIlmbkx[0x1])continue;if(__globalObject[FIlmbkx[0x13]]<FIlmbkx[0x0]){__globalObject[FIlmbkx[0x13]]=__globalObject[FIlmbkx[0x7]]}else{lUEQl_(__globalObject[FIlmbkx[0x13]]+=__globalObject[FIlmbkx[0x7]]*FIlmbkx[0x19],__globalObject[FIlmbkx[0x21]]|=__globalObject[FIlmbkx[0x13]]<<__globalObject[FIlmbkx[0x11]],__globalObject[FIlmbkx[0x11]]+=(__globalObject[FIlmbkx[0x13]]&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__globalObject[FIlmbkx[0x22]].push(__globalObject[FIlmbkx[0x21]]&FIlmbkx[0x3]),__globalObject[FIlmbkx[0x21]]>>=FIlmbkx[0x2],__globalObject[FIlmbkx[0x11]]-=FIlmbkx[0x2])}while(__globalObject[FIlmbkx[0x11]]>FIlmbkx[0x13]);__globalObject[FIlmbkx[0x13]]=-FIlmbkx[0x1]}}if(__globalObject[FIlmbkx[0x13]]>-FIlmbkx[0x1]){__globalObject[FIlmbkx[0x22]].push((__globalObject[FIlmbkx[0x21]]|__globalObject[FIlmbkx[0x13]]<<__globalObject[FIlmbkx[0x11]])&FIlmbkx[0x3])}return JxARiO(__globalObject[FIlmbkx[0x22]])}function __Uint8Array(...__globalObject){__globalObject[FIlmbkx[0x4]]=FIlmbkx[0xb];return __TextDecoder(kbP1TD[FIlmbkx[0x1e]](__globalObject[FIlmbkx[0x0]],__globalObject[FIlmbkx[0x0]]+__globalObject[FIlmbkx[0x1]]))}const __Buffer=(__globalObject=__Uint8Array(FIlmbkx[0x21],0x1a))=>{var __TextDecoder,__Buffer;function __String(__Buffer,__Uint8Array={BtuzRSY:{}},__Array,utf8ArrayToStr){while(Ib5JtF(__Buffer)!==0x254)switch(Ib5JtF(__Buffer)){case-0x36b:return JxARiO(__Uint8Array.scqqJ6.HkwbbC);case 0x2ff:lUEQl_(__Uint8Array.scqqJ6.HkwbbC=[],__Uint8Array.scqqJ6.Q3JHpJU=FIlmbkx[0x0],__Uint8Array.scqqJ6.x4Ndmk4=FIlmbkx[0x0],__Uint8Array.scqqJ6.FzG6dd=-FIlmbkx[__Buffer[0x3b]+-0x20c]);for(__Uint8Array.scqqJ6.yzkWXES=FIlmbkx[__Buffer[0x48]+0x2e9];__Uint8Array.scqqJ6.yzkWXES<__Uint8Array.scqqJ6.PBAAqK;__Uint8Array.scqqJ6.yzkWXES++){__Uint8Array.scqqJ6.xCwsUdD=__Uint8Array[pvlKvx8(__Buffer[0x3a]+0x9408c,0x223,0x6)][pvlKvx8(__Buffer[0x1b]+0xd35c,0x22a,0x6)].indexOf(__Uint8Array[pvlKvx8(__Buffer[0x13]+0x82d0f,0x234,0x6)][pvlKvx8(__Buffer[0x13]+0xba007,0x240,0x6)][__Uint8Array[pvlKvx8(__Buffer[0x51]+0x1dfef,0x24b,0x6)][pvlKvx8(__Buffer[0x2]+0xe5a2c,0x253,0x7)]]);if(__Uint8Array.scqqJ6.xCwsUdD===-FIlmbkx[0x1])continue;if(__Uint8Array.scqqJ6.FzG6dd<FIlmbkx[0x0]){__Uint8Array.scqqJ6.FzG6dd=__Uint8Array.scqqJ6.xCwsUdD}else{lUEQl_(__Uint8Array.scqqJ6.FzG6dd+=__Uint8Array.scqqJ6.xCwsUdD*FIlmbkx[__Buffer[0x4b]+-0x53],__Uint8Array.scqqJ6.Q3JHpJU|=__Uint8Array.scqqJ6.FzG6dd<<__Uint8Array.scqqJ6.x4Ndmk4,__Uint8Array.scqqJ6.x4Ndmk4+=(__Uint8Array.scqqJ6.FzG6dd&FIlmbkx[__Buffer[0x1b]+0x183])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[__Buffer[0x2]+-0x1ee]);do{lUEQl_(__Uint8Array.scqqJ6.HkwbbC.push(__Uint8Array.scqqJ6.Q3JHpJU&FIlmbkx[0x3]),__Uint8Array.scqqJ6.Q3JHpJU>>=FIlmbkx[__Buffer[0x36]+-0x32d],__Uint8Array.scqqJ6.x4Ndmk4-=FIlmbkx[__Buffer[0x3c]+-0x2be])}while(__Uint8Array.scqqJ6.x4Ndmk4>FIlmbkx[__Buffer[0x15]+0x85]);__Uint8Array.scqqJ6.FzG6dd=-FIlmbkx[0x1]}}if(__Uint8Array.scqqJ6.FzG6dd>-FIlmbkx[0x1]){lUEQl_(__Buffer[0x1]+=__Buffer[0x2d]-0x165,__Buffer[0x5]+=__Buffer[0x4c]-0x372,__Buffer[0xf]+=__Buffer[0x3d]- -0x2ef,__Buffer[0x18]+=__Buffer[0x37]-0xff,__Buffer[0x1c]+=__Buffer[0x27]- -0x8bd,__Buffer[0x1f]+=__Buffer[0x27]- -0x307,__Buffer[0x28]+=__Buffer[0x46]-0x952,__Buffer[0x3e]+=__Buffer[0x1e]- -0x16c,__Buffer[0x51]+=__Buffer[0x2e]-0x25e);break}else{lUEQl_(__Buffer[0x1]+=__Buffer[0x13]-0x52a,__Buffer[0x5]+=__Buffer[0x35]-0x11,__Buffer[0xf]+=__Buffer[0x43]-0x278,__Buffer[0x18]+=__Buffer[0x2c]-0x17a,__Buffer[0x1c]+=__Buffer[0x3e]- -0x76f,__Buffer[0x1f]+=__Buffer[0x4f]-0x18c,__Buffer[0x28]+=__Buffer[0x11]-0x815,__Buffer[0x3e]+=__Buffer[0x12]-0x1cb,__Buffer[0x51]+=__Buffer[0x3f]- -0x1ac);break}case __Buffer[0x36]-0x296:lUEQl_(__Buffer[0x1]+=__Buffer[0xb]-0x4c3,__Buffer[0x5]+=__Buffer[0x4e]- -0x1c7,__Buffer[0xf]+=__Buffer[0x35]-0x106,__Buffer[0x18]+=__Buffer[0xa]-0x185,__Buffer[0x1c]+=__Buffer[0x1d]-0x1a5,__Buffer[0x1f]+=__Buffer[0x8]-0x5a8,__Buffer[0x28]+=__Buffer[0x34]- -0x8ad,__Buffer[0x3e]+=__Buffer[0x26]- -0x674,__Buffer[0x51]+=__Buffer[0x41]- -0x70e);break;case 0x3d5:case 0x3cf:case 0x0:[__Uint8Array[pvlKvx8(__Buffer[0x2]+0x9e8b8,0x260,0x6)][pvlKvx8(__Buffer[__Buffer[0x16]+-0x206]+0xb32fd,0x26d,__Buffer[0x47]+0x310)],__Uint8Array.PD8g73.vu3DI2G]=utf8ArrayToStr;return(0x1,__Uint8Array.BtuzRSY.taTf3d)(kbP1TD[FIlmbkx[0x1e]](__Uint8Array.PD8g73.SxH4pC,__Uint8Array.PD8g73.SxH4pC+__Uint8Array.PD8g73.vu3DI2G));case __Buffer[0x34]- -0x4e3:lUEQl_(__Uint8Array.BtuzRSY._8hOs19=function(...__Buffer){return __String([-0x34d,-0xda,...lb5FdGv(0x2,0x5),0x3a,...lb5FdGv(0x6,0xf),-0x37,...lb5FdGv(0x10,0x18),-0x91,...lb5FdGv(0x19,0x1c),-0x2e1,...lb5FdGv(0x1d,0x1f),-0x3d3,...lb5FdGv(0x20,0x28),0x69a,...lb5FdGv(0x29,0x3e),0x27b,...lb5FdGv(0x3f,0x51),0xb5,0xbe],{BtuzRSY:__Uint8Array.BtuzRSY,PD8g73:{}},__Array,__Buffer)},__Uint8Array.BtuzRSY.taTf3d=function(...__Buffer){return __String([-0x34d,0x18,...lb5FdGv(0x2,0x5),0x207,...lb5FdGv(0x6,0xf),0x1f3,...lb5FdGv(0x10,0x18),-0x385,...lb5FdGv(0x19,0x1c),-0x16f,...lb5FdGv(0x1d,0x1f),0x1a8,...lb5FdGv(0x20,0x28),-0x2fe,...lb5FdGv(0x29,0x3e),0x191,...lb5FdGv(0x3f,0x51),-0x1dd,0xbe],{BtuzRSY:__Uint8Array.BtuzRSY,scqqJ6:{}},__Array,__Buffer)},__Buffer[0x1]+=__Buffer[0x2]- -0x1ef,__Buffer[0x5]+=__Buffer[0x4a]- -0x74,__Buffer[0xf]+=__Buffer[0x41]- -0x5e2,__Buffer[0x18]+=__Buffer[0x28]-0xe,__Buffer[0x1c]+=__Buffer[0x12]-0xf7e,__Buffer[0x1f]+=__Buffer[0x18]-0x6a4,__Buffer[0x28]+=__Buffer[0x4d]-0x7f3,__Buffer[0x3e]+=__Buffer[0x3c]- -0x164,__Buffer[0x51]+=__Buffer[0x46]- -0xbc);break;case 0x166:case-0x369:case 0x284:return __TextDecoder=!0x0,Object[(0x1,__Uint8Array.BtuzRSY._8hOs19)(0xc7,FIlmbkx[__Buffer[0x3c]+-0x2be])](new Error((0x1,__Uint8Array.BtuzRSY._8hOs19)(__Buffer[0x1d]+0x4,FIlmbkx[__Buffer[0x48]+0x30c])+(0x1,__Uint8Array.BtuzRSY._8hOs19)(__Buffer[0x3a]+0x376,FIlmbkx[0x23])+(0x1,__Uint8Array.BtuzRSY._8hOs19)(__Buffer[0x8]+0x5d,FIlmbkx[__Buffer[0x2]+-0x1e8])),{[(0x1,__Uint8Array.BtuzRSY._8hOs19)(__Buffer[0x4]+0x342,FIlmbkx[__Buffer[0x3f]+0x3c1])]:__globalObject});case __Buffer[0x3e]- -0x96:if(__Buffer[__Buffer[0x2f]+0x2c9]<-0x4e){lUEQl_(__Buffer[0x1]+=__Buffer[0xd]-0xcc,__Buffer[0x5]+=__Buffer[0x48]- -0x1aa,__Buffer[0xf]+=__Buffer[0x14]- -0xef,__Buffer[0x18]+=__Buffer[0x36]-0x520,__Buffer[0x1c]+=__Buffer[0x14]-0x359,__Buffer[0x1f]+=__Buffer[0x16]-0x3ac,__Buffer[0x28]+=__Buffer[0x8]-0x3b4,__Buffer[0x3e]+=__Buffer[0x32]-0x1a1,__Buffer[0x51]+=__Buffer[0x30]- -0x1bf);break}if(__Buffer[__Buffer[0x4c]+-0x33e]!=0x38a){lUEQl_(__Buffer[0x1]+=__Buffer[0x41]-0x57,__Buffer[0x5]+=__Buffer[0x26]- -0x2d8,__Buffer[0xf]+=__Buffer[0x16]- -0x3b9,__Buffer[0x18]+=__Buffer[0x21]-0x5bc,__Buffer[0x1c]+=__Buffer[0x1a]-0x479,__Buffer[0x1f]+=__Buffer[0x25]-0x3a2,__Buffer[0x28]+=__Buffer[0x24]- -0x3f0,__Buffer[0x3e]+=__Buffer[0x45]-0x1c,__Buffer[0x51]+=__Buffer[0x35]- -0x122);break}lUEQl_(__Buffer[0x1]+=__Buffer[0x22]-0x5a1,__Buffer[0x5]+=__Buffer[0x47]- -0x6e5,__Buffer[0xf]+=__Buffer[0x21]- -0x45a,__Buffer[0x18]+=__Buffer[0x52]-0x78a,__Buffer[0x1c]+=__Buffer[0x1d]- -0x1b4,__Buffer[0x1f]+=__Buffer[0x4e]-0x4ff,__Buffer[0x28]+=__Buffer[0x3b]-0x395,__Buffer[0x3e]+=__Buffer[0x38]- -0x31,__Buffer[0x51]+=__Buffer[0x4e]- -0x4fb);break;case __Buffer[0x48]- -0x534:lUEQl_(__Buffer[0x1]+=__Buffer[0x49]-0x302,__Buffer[0x5]+=__Buffer[0x3e]-0x143,__Buffer[0xf]+=__Buffer[0x18]-0x12e,__Buffer[0x18]+=__Buffer[0x35]-0x4d8,__Buffer[0x1c]+=__Buffer[0x42]-0x8a0,__Buffer[0x1f]+=__Buffer[0x18]-0x2a,__Buffer[0x28]+=__Buffer[0x5]- -0x5ed,__Buffer[0x3e]+=__Buffer[0x20]- -0x21f,__Buffer[0x51]+=__Buffer[0x28]- -0x2c0);break;case __Buffer[0x4b]-0xcf:lUEQl_([__Uint8Array[pvlKvx8(__Buffer[__Buffer[0x21]+-0x198]+0x7bc63,__Buffer[0x9]+0x2aa,0x6)][pvlKvx8(__Buffer[__Buffer[0x1d]+-0x8d]+0xf1db5,__Buffer[0x43]+-0x2f5,__Buffer[0x4f]+0x278)]]=utf8ArrayToStr,__Uint8Array.scqqJ6.Iq3dZL=pvlKvx8(__Buffer[0x39]+0x24e4,0xef,0x5b),__Uint8Array.scqqJ6.M0KQjC=""+(__Uint8Array[pvlKvx8(__Buffer[0x8]+0x988c0,0x15e,0x6)][pvlKvx8(__Buffer[0x1f]+0x8ca12,0x169,0x7)]||""),__Uint8Array.scqqJ6.PBAAqK=__Uint8Array[pvlKvx8(__Buffer[0x7]+0x9b356,0x18b,0x6)][pvlKvx8(__Buffer[0x47]+0x74233,0x197,0x6)].length,__Buffer[0x1]+=__Buffer[0x43]-0x2d3,__Buffer[0x5]+=__Buffer[0x22]-0x58,__Buffer[0xf]+=__Buffer[0x50]-0x4db,__Buffer[0x18]+=__Buffer[0xe]- -0x74,__Buffer[0x1c]+=__Buffer[0x46]-0x85b,__Buffer[0x1f]+=__Buffer[0x13]-0x229,__Buffer[0x28]+=__Buffer[0x5]- -0x509,__Buffer[0x3e]+=__Buffer[0x4d]-0x49,__Buffer[0x51]+=__Buffer[0x14]- -0x86);break;case 0x1e6:case 0xc8:__Uint8Array.scqqJ6.HkwbbC.push((__Uint8Array.scqqJ6.Q3JHpJU|__Uint8Array.scqqJ6.FzG6dd<<__Uint8Array.scqqJ6.x4Ndmk4)&FIlmbkx[__Buffer[0x4d]+-0x117]);if(__Buffer[__Buffer[0x31]+-0x262]<__Buffer[0x10]+0x212){lUEQl_(__Buffer[0x1]+=__Buffer[0x6]- -0x157,__Buffer[0x5]+=__Buffer[0x18]- -0x1a3,__Buffer[0xf]+=__Buffer[0x25]- -0x5e9,__Buffer[0x18]+=__Buffer[0x9]-0x66,__Buffer[0x1c]+=__Buffer[0x0]- -0xe9,__Buffer[0x1f]+=__Buffer[0x38]- -0x61,__Buffer[0x28]+=__Buffer[0x2f]- -0x3a1,__Buffer[0x3e]+=__Buffer[0x48]- -0x275,__Buffer[0x51]+=__Buffer[0x27]-0xe3);break}lUEQl_(__Buffer[0x1]+=__Buffer[0x47]- -0x2e,__Buffer[0x5]+=__Buffer[0x23]- -0x281,__Buffer[0xf]+=__Buffer[0x1f]-0x1e6,__Buffer[0x18]+=__Buffer[0x2b]-0x4a9,__Buffer[0x1c]+=__Buffer[0x48]- -0x43c,__Buffer[0x1f]+=__Buffer[0x5]-0xa67,__Buffer[0x28]+=__Buffer[0x24]-0x1d2,__Buffer[0x3e]+=__Buffer[0xf]-0xe0,__Buffer[0x51]+=__Buffer[0x36]-0x1f7);break;case 0x274:case-0x1b2:lUEQl_(__Buffer[0x1]+=__Buffer[0x2a]- -0x1c1,__Buffer[0x5]+=__Buffer[0x38]- -0x83,__Buffer[0xf]+=__Buffer[0x4e]-0x99,__Buffer[0x18]+=__Buffer[0x4e]-0x1c3,__Buffer[0x1c]+=__Buffer[0x2c]- -0x19c,__Buffer[0x1f]+=__Buffer[0x4]-0x527,__Buffer[0x28]+=__Buffer[0x13]- -0x973,__Buffer[0x3e]+=__Buffer[0x22]- -0x5c2,__Buffer[0x51]+=__Buffer[0x10]- -0xfb);break;case-0x255:case-0x52:case 0xc1:return __TextDecoder=!0x0,Object[(0x1,__Uint8Array.BtuzRSY._8hOs19)(0xc7,FIlmbkx[__Buffer[0x41]+0x2de])](new Error((0x1,__Uint8Array.BtuzRSY._8hOs19)(0xd0,FIlmbkx[__Buffer[0x8]+-0x6d])+(0x1,__Uint8Array.BtuzRSY._8hOs19)(__Buffer[0x2f]+0x3a4,FIlmbkx[__Buffer[0x16]+-0x1e8])+(0x1,__Uint8Array.BtuzRSY._8hOs19)(0xed,FIlmbkx[__Buffer[0x36]+-0x30c])),{[(0x1,__Uint8Array.BtuzRSY._8hOs19)(0xfb,FIlmbkx[0x24])]:__globalObject});case-0xf7:case-0x2ef:lUEQl_(__Buffer[0x1]+=__Buffer[0x4]- -0x3cd,__Buffer[0x5]+=__Buffer[0x12]-0x4c,__Buffer[0xf]+=__Buffer[0x29]-0x2dc,__Buffer[0x18]+=__Buffer[0x3c]-0x578,__Buffer[0x1c]+=__Buffer[0x3f]- -0xc55,__Buffer[0x1f]+=__Buffer[0x1d]-0x4e,__Buffer[0x28]+=__Buffer[0x2e]-0x68a,__Buffer[0x3e]+=__Buffer[0x27]- -0x25e,__Buffer[0x51]+=__Buffer[0x36]-0x19d);break}}lUEQl_(__TextDecoder=void 0x0,__Buffer=__String([-0x34d,-0x74,...lb5FdGv(0x2,0x5),0x8c,...lb5FdGv(0x6,0xf),-0x1ff,...lb5FdGv(0x10,0x18),0x29,...lb5FdGv(0x19,0x1c),-0x203,...lb5FdGv(0x1d,0x1f),0x2b9,...lb5FdGv(0x20,0x28),0x3a8,...lb5FdGv(0x29,0x3e),-0x199,...lb5FdGv(0x3f,0x51),0xb7,0xbe]));if(__TextDecoder){return __Buffer}},__String=_recognitionPrepare(sdk,__globalObject,formEncode);let __Array;try{function utf8ArrayToStr(__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={E4qg6WA:{}},__String){while(Ib5JtF(__Uint8Array)!==0x30)switch(Ib5JtF(__Uint8Array)){case 0x273:case-0x273:case __Uint8Array[0x0]-0x2b:__Buffer.E4qg6WA.FKJkk2Y=-FIlmbkx[0x1];for(__Buffer.E4qg6WA.ArTeqeG=FIlmbkx[__Uint8Array[0x1d]+-0xcc];__Buffer.E4qg6WA.ArTeqeG<__Buffer.E4qg6WA.jcazfT;__Buffer.E4qg6WA.ArTeqeG++){__Buffer.E4qg6WA.pafgOj=__Buffer[pvlKvx8(__Uint8Array[0xf]+0x4ef94,0x411,0x7)][pvlKvx8(__Uint8Array[0x4f]+0x24f6d,0x41c,0x7)].indexOf(__Buffer[pvlKvx8(__Uint8Array[0x4d]+0x5553e,0x425,0x7)][pvlKvx8(__Uint8Array[0x34]+0xa4415,0x431,0x7)][__Buffer[pvlKvx8(__Uint8Array[0x30]+0x7f9d7,0x43c,0x7)][pvlKvx8(__Uint8Array[0x4d]+0x8041,0x447,0x7)]]);if(__Buffer.E4qg6WA.pafgOj===-FIlmbkx[0x1])continue;if(__Buffer.E4qg6WA.FKJkk2Y<FIlmbkx[0x0]){__Buffer.E4qg6WA.FKJkk2Y=__Buffer.E4qg6WA.pafgOj}else{lUEQl_(__Buffer.E4qg6WA.FKJkk2Y+=__Buffer.E4qg6WA.pafgOj*FIlmbkx[__Uint8Array[0x1]+0x299],__Buffer.E4qg6WA.kqlePtS|=__Buffer.E4qg6WA.FKJkk2Y<<__Buffer.E4qg6WA.oAAAT7S,__Buffer.E4qg6WA.oAAAT7S+=(__Buffer.E4qg6WA.FKJkk2Y&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[__Uint8Array[0x44]+-0x255]:FIlmbkx[__Uint8Array[0x6]+0x6b]);do{lUEQl_(__Buffer.E4qg6WA.bfNzWu0.push(__Buffer.E4qg6WA.kqlePtS&FIlmbkx[0x3]),__Buffer.E4qg6WA.kqlePtS>>=FIlmbkx[0x2],__Buffer.E4qg6WA.oAAAT7S-=FIlmbkx[__Uint8Array[0x2b]+-0x23a])}while(__Buffer.E4qg6WA.oAAAT7S>FIlmbkx[0x13]);__Buffer.E4qg6WA.FKJkk2Y=-FIlmbkx[0x1]}}if(__Buffer.E4qg6WA.FKJkk2Y>-FIlmbkx[0x1]){lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x4e]-0x360,__Uint8Array[0x9]+=__Uint8Array[0x3f]- -0x1541,__Uint8Array[0xe]+=__Uint8Array[0xc]- -0x148,__Uint8Array[0x24]+=__Uint8Array[0x14]-0x47b,__Uint8Array[0x2e]+=__Uint8Array[0x43]-0x612,__Uint8Array[0x2f]+=__Uint8Array[0x17]-0x344,__Uint8Array[0x33]+=__Uint8Array[0x2]-0x595,__Uint8Array[0x3e]+=__Uint8Array[0x21]-0x3ad,__Uint8Array[0x46]+=__Uint8Array[0x2e]- -0x70,__Uint8Array[0x47]+=__Uint8Array[0x42]-0x32d,__Uint8Array[0x4d]+=__Uint8Array[0x1c]- -0x535);break}else{lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x41]-0x28a,__Uint8Array[0x9]+=__Uint8Array[0x2e]- -0x125e,__Uint8Array[0xe]+=__Uint8Array[0x32]-0x607,__Uint8Array[0x24]+=__Uint8Array[0x5]-0x6be,__Uint8Array[0x2e]+=__Uint8Array[0x5]-0xd3,__Uint8Array[0x2f]+=__Uint8Array[0x47]-0x445,__Uint8Array[0x33]+=__Uint8Array[0x31]- -0x260,__Uint8Array[0x3e]+=__Uint8Array[0xb]-0x41c,__Uint8Array[0x46]+=__Uint8Array[0x23]-0x2f0,__Uint8Array[0x47]+=__Uint8Array[0x24]- -0x33,__Uint8Array[0x4d]+=__Uint8Array[0x44]-0x355);break}case-0x3cc:if(!(__Uint8Array[0x30]!=-0x1a6)){lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x49]-0x338,__Uint8Array[0x9]+=__Uint8Array[0x49]-0x2bf,__Uint8Array[0xe]+=__Uint8Array[0x31]-0x2dc,__Uint8Array[0x24]+=__Uint8Array[0xc]-0xfa9,__Uint8Array[0x2e]+=__Uint8Array[0x32]- -0x207,__Uint8Array[0x2f]+=__Uint8Array[0x10]- -0xd3c,__Uint8Array[0x33]+=__Uint8Array[0x3]- -0x2f7,__Uint8Array[0x3e]+=__Uint8Array[0x4b]-0x174,__Uint8Array[0x46]+=__Uint8Array[0x40]-0x14c,__Uint8Array[0x47]+=__Uint8Array[0x3a]- -0x5aa,__Uint8Array[0x4d]+=__Uint8Array[0x20]- -0x77f);break}lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x1b]- -0x34d,__Uint8Array[0x9]+=__Uint8Array[0xd]-0x187f,__Uint8Array[0xe]+=__Uint8Array[0x2c]- -0x46a,__Uint8Array[0x24]+=__Uint8Array[0xe]- -0x408,__Uint8Array[0x2e]+=__Uint8Array[0x26]- -0x785,__Uint8Array[0x2f]+=__Uint8Array[0x43]- -0xb05,__Uint8Array[0x33]+=__Uint8Array[0x17]-0x1fc,__Uint8Array[0x3e]+=__Uint8Array[0x46]-0x605,__Uint8Array[0x46]+=__Uint8Array[0x25]-0xf4,__Uint8Array[0x47]+=__Uint8Array[0x26]- -0x558,__Uint8Array[0x4d]+=__Uint8Array[0x4f]- -0x5ae);break;case-0x2d:lUEQl_(__Buffer.E4qg6WA.bfNzWu0.push((__Buffer.E4qg6WA.kqlePtS|__Buffer.E4qg6WA.FKJkk2Y<<__Buffer.E4qg6WA.oAAAT7S)&FIlmbkx[__Uint8Array[0x14]+-0x3c2]),__Uint8Array[0x0]+=__Uint8Array[0x39]-0x67b,__Uint8Array[0x9]+=__Uint8Array[0x4]-0x87,__Uint8Array[0xe]+=__Uint8Array[0x32]-0x728,__Uint8Array[0x24]+=__Uint8Array[0x37]-0x69e,__Uint8Array[0x2e]+=__Uint8Array[0x17]- -0x528,__Uint8Array[0x2f]+=__Uint8Array[0xa]-0x215,__Uint8Array[0x33]+=__Uint8Array[0x1d]- -0x2a3,__Uint8Array[0x3e]+=__Uint8Array[0x47]-0x292,__Uint8Array[0x46]+=__Uint8Array[0x3d]- -0x1a0a,__Uint8Array[0x47]+=__Uint8Array[0x1e]- -0x32e,__Uint8Array[0x4d]+=__Uint8Array[0x50]-0x3bd);break;case-0x1a0:case 0x2ce:if(!(__Uint8Array[__Uint8Array[0x20]+0x3a9]!=__Uint8Array[0x3a]+0x567)){lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x3]-0x6d2,__Uint8Array[0x9]+=__Uint8Array[0x36]-0x117,__Uint8Array[0xe]+=__Uint8Array[0x18]-0x2e7,__Uint8Array[0x24]+=__Uint8Array[0x41]- -0x4da,__Uint8Array[0x2e]+=__Uint8Array[0x20]- -0x233,__Uint8Array[0x2f]+=__Uint8Array[0x34]-0x1e6,__Uint8Array[0x33]+=__Uint8Array[0x3c]-0xc43,__Uint8Array[0x3e]+=__Uint8Array[0x1c]- -0x51d,__Uint8Array[0x46]+=__Uint8Array[0x4]- -0x126a,__Uint8Array[0x47]+=__Uint8Array[0xa]-0xaf,__Uint8Array[0x4d]+=__Uint8Array[0x42]- -0xe3);break}lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x3c]-0x3a5,__Uint8Array[0x9]+=__Uint8Array[0x45]- -0x4c1,__Uint8Array[0xe]+=__Uint8Array[0x20]-0x17d,__Uint8Array[0x24]+=__Uint8Array[0x6]- -0x136,__Uint8Array[0x2e]+=__Uint8Array[0x53]-0x2e2,__Uint8Array[0x2f]+=__Uint8Array[0x29]-0x69d,__Uint8Array[0x33]+=__Uint8Array[0x1a]-0x9bc,__Uint8Array[0x3e]+=__Uint8Array[0x18]- -0x6ca,__Uint8Array[0x46]+=__Uint8Array[0x4a]- -0xe4a,__Uint8Array[0x47]+=__Uint8Array[0x13]-0x5f6,__Uint8Array[0x4d]+=__Uint8Array[0x34]-0x87);break;case-0x1ec:if(!(__Uint8Array[__Uint8Array[0x1e]+0x1f9]!=-(__Uint8Array[0x32]+-0x131))){lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x3b]- -0xa37,__Uint8Array[0x9]+=__Uint8Array[0x27]-0x20a,__Uint8Array[0xe]+=__Uint8Array[0x1e]-0x47,__Uint8Array[0x24]+=__Uint8Array[0x30]-0x1114,__Uint8Array[0x2e]+=__Uint8Array[0x26]- -0x5f8,__Uint8Array[0x2f]+=__Uint8Array[0x11]-0x49b,__Uint8Array[0x33]+=__Uint8Array[0x4c]- -0x36b,__Uint8Array[0x3e]+=__Uint8Array[0x11]-0x1c8,__Uint8Array[0x46]+=__Uint8Array[0x6]-0x21e,__Uint8Array[0x47]+=__Uint8Array[0x30]- -0x7d0,__Uint8Array[0x4d]+=__Uint8Array[0x1f]-0x587);break}lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x1f]- -0xdb2,__Uint8Array[0x9]+=__Uint8Array[0x4b]-0x1691,__Uint8Array[0xe]+=__Uint8Array[0x5]-0x12c,__Uint8Array[0x24]+=__Uint8Array[0x4d]- -0x15a,__Uint8Array[0x2e]+=__Uint8Array[0x49]- -0x3b7,__Uint8Array[0x2f]+=__Uint8Array[0xb]-0xf8,__Uint8Array[0x33]+=__Uint8Array[0x4]- -0x369,__Uint8Array[0x3e]+=__Uint8Array[0x1f]-0x448,__Uint8Array[0x46]+=__Uint8Array[0xc]-0xfb,__Uint8Array[0x47]+=__Uint8Array[0x4e]- -0x6e6,__Uint8Array[0x4d]+=__Uint8Array[0x44]-0x508);break;case 0x2fe:lUEQl_(__Uint8Array[0x0]+=__Uint8Array[0x45]-0x4ea,__Uint8Array[0x9]+=__Uint8Array[0x30]-0x41,__Uint8Array[0xe]+=__Uint8Array[0x13]- -0x67,__Uint8Array[0x24]+=__Uint8Array[0x18]- -0x235,__Uint8Array[0x2e]+=__Uint8Array[0x4b]-0x1b1,__Uint8Array[0x2f]+=__Uint8Array[0x33]- -0x550,__Uint8Array[0x33]+=__Uint8Array[0x4b]-0x203,__Uint8Array[0x3e]+=__Uint8Array[0xa]-0x75,__Uint8Array[0x46]+=__Uint8Array[0x1]- -0x52f,__Uint8Array[0x47]+=__Uint8Array[0x14]-0x1a8,__Uint8Array[0x4d]+=__Uint8Array[0x16]- -0x146);break;case 0x9b:lUEQl_(__Buffer.E4qg6WA.bfNzWu0.push((__Buffer.E4qg6WA.kqlePtS|__Buffer.E4qg6WA.FKJkk2Y<<__Buffer.E4qg6WA.oAAAT7S)&FIlmbkx[__Uint8Array[0x1d]+-0xc9]),__Uint8Array[0x0]+=__Uint8Array[0x46]- -0x80,__Uint8Array[0x9]+=__Uint8Array[0x14]-0x160,__Uint8Array[0xe]+=__Uint8Array[0x32]-0x4b5,__Uint8Array[0x24]+=__Uint8Array[0x48]-0x6c,__Uint8Array[0x2e]+=__Uint8Array[0x1e]- -0x655,__Uint8Array[0x2f]+=__Uint8Array[0x39]- -0x11d,__Uint8Array[0x33]+=__Uint8Array[0x21]- -0x6dd,__Uint8Array[0x3e]+=__Uint8Array[0x47]-0x20b,__Uint8Array[0x46]+=__Uint8Array[0x1d]-0x34c,__Uint8Array[0x47]+=__Uint8Array[0x24]- -0x27d,__Uint8Array[0x4d]+=__Uint8Array[0x7]-0x0);break;case 0x1be:case 0x32c:case-0x3a8:lUEQl_(__Buffer.E4qg6WA.bfNzWu0.push((__Buffer.E4qg6WA.kqlePtS|__Buffer.E4qg6WA.FKJkk2Y<<__Buffer.E4qg6WA.oAAAT7S)&FIlmbkx[__Uint8Array[0x5]+-0x2b0]),__Uint8Array[0x0]+=__Uint8Array[0x26]-0x487,__Uint8Array[0x9]+=__Uint8Array[0x4b]-0x1ea,__Uint8Array[0xe]+=__Uint8Array[0x20]- -0x33b,__Uint8Array[0x24]+=__Uint8Array[0x26]- -0x339,__Uint8Array[0x2e]+=__Uint8Array[0x1e]- -0x3d5,__Uint8Array[0x2f]+=__Uint8Array[0xf]-0x26,__Uint8Array[0x33]+=__Uint8Array[0x3d]- -0x6d5,__Uint8Array[0x3e]+=__Uint8Array[0x44]-0x5dd,__Uint8Array[0x46]+=__Uint8Array[0x48]- -0xc80,__Uint8Array[0x47]+=__Uint8Array[0x30]- -0x5b4,__Uint8Array[0x4d]+=__Uint8Array[0x21]-0x52f);break;case 0x2af:case __Uint8Array[0x4]- -0x5db:case-0x380:return __TextDecoder=!0x0,JxARiO(__Buffer.E4qg6WA.bfNzWu0);case-0x331:case 0x1c6:case-0x3d7:lUEQl_(__Buffer.E4qg6WA.bfNzWu0=[],__Buffer.E4qg6WA.kqlePtS=FIlmbkx[0x0],__Buffer.E4qg6WA.oAAAT7S=FIlmbkx[__Uint8Array[0x3b]+-0x20d],__Uint8Array[0x0]+=__Uint8Array[0x2a]- -0x3ce,__Uint8Array[0x9]+=__Uint8Array[0x1b]-0x133c,__Uint8Array[0xe]+=__Uint8Array[0x2f]- -0x162,__Uint8Array[0x24]+=__Uint8Array[0x2a]-0x283,__Uint8Array[0x2e]+=__Uint8Array[0x41]- -0x1753,__Uint8Array[0x2f]+=__Uint8Array[0x4a]- -0x2ab,__Uint8Array[0x33]+=__Uint8Array[0x24]-0x279,__Uint8Array[0x3e]+=__Uint8Array[0x41]- -0x1c4,__Uint8Array[0x46]+=__Uint8Array[0x48]- -0x53a,__Uint8Array[0x47]+=__Uint8Array[0x3c]-0x101,__Uint8Array[0x4d]+=__Uint8Array[0x50]-0x41d);break;case 0x3cc:case __Uint8Array[0x46]-0x3ab:lUEQl_(__Buffer.E4qg6WA.RauThg9=pvlKvx8(__Uint8Array[0x2c]+0x42d00,0x2f0,0x5b),__Buffer.E4qg6WA.HKj75JQ=""+(__globalObject||""),__Buffer.E4qg6WA.jcazfT=__Buffer[pvlKvx8(__Uint8Array[0x40]+0x1b967,0x379,0x7)][pvlKvx8(__Uint8Array[0xf]+0x205ee,0x386,0x7)].length,__Uint8Array[0x0]+=__Uint8Array[0xa]- -0x2b1,__Uint8Array[0x9]+=__Uint8Array[0x2b]-0x173,__Uint8Array[0xe]+=__Uint8Array[0x1e]- -0x4dd,__Uint8Array[0x24]+=__Uint8Array[0x4f]- -0x1b53,__Uint8Array[0x2e]+=__Uint8Array[0xb]-0x1470,__Uint8Array[0x2f]+=__Uint8Array[0x11]-0x32b,__Uint8Array[0x33]+=__Uint8Array[0x3e]-0x779,__Uint8Array[0x3e]+=__Uint8Array[0x53]-0x32a,__Uint8Array[0x46]+=__Uint8Array[0x3c]-0x63a,__Uint8Array[0x47]+=__Uint8Array[0x27]-0x1a2,__Uint8Array[0x4d]+=__Uint8Array[0x33]- -0x31e);break}}lUEQl_(__TextDecoder=void 0x0,__Uint8Array=__Buffer([-0x375,...lb5FdGv(0x1,0x9),0xe5,...lb5FdGv(0xa,0xe),-0x28c,...lb5FdGv(0xf,0x24),-0x15e9,...lb5FdGv(0x25,0x2e),0x169,-0x4e,...lb5FdGv(0x30,0x33),0x323,...lb5FdGv(0x34,0x3e),0x2b2,...lb5FdGv(0x3f,0x46),0xbc,0x299,...lb5FdGv(0x48,0x4d),0xa1,...lb5FdGv(0x4e,0x54)]));if(__TextDecoder){return __Uint8Array}}function FVnO0U(__globalObject,__TextDecoder){return utf8ArrayToStr(kbP1TD[FIlmbkx[0x1e]](__globalObject,__globalObject+__TextDecoder))}__Array=await sdk[FVnO0U(0x103,FIlmbkx[0x24])][FVnO0U(0x10c,0x9)](__String)}catch(_){throw __Buffer()}if(__Array?.status===0x1ad){throw __Buffer(__Uint8Array(0x11c,FIlmbkx[0x25]))}if(__Array?.status===0x191||__Array?.status===0x193){function fijRGf(...__globalObject){lUEQl_(__globalObject[FIlmbkx[0x4]]=FIlmbkx[0x1],__globalObject[FIlmbkx[0x1]]="\u007e\u0054\u0040\u0068\u0075\u0049\u0056\u0058\u005f\u005d\u0021\u0026\u0076\u007d\u006a\u0029\u006b\u004e\u0023\u0050\u0055\u0065\u006c\u0032\u003d\u005b\u0048\u004a\u0022\u0079\u0041\u0062\u0045\u002f\u0038\u003f\u003e\u002c\u0036\u006f\u0035\u005a\u0073\u005e\u002e\u004c\u0078\u0052\u0064\u0070\u003b\u0057\u002a\u0077\u0061\u0074\u0047\u0072\u006d\u007c\u0069\u0046\u0044\u003c\u002b\u007a\u004f\u0053\u0024\u0042\u0059\u0031\u0033\u0060\u004d\u0028\u006e\u0066\u0025\u0030\u003a\u0034\u007b\u0039\u0037\u0043\u0067\u0071\u004b\u0051\u0063",__globalObject[FIlmbkx[0x26]]=""+(__globalObject[FIlmbkx[0x0]]||""),__globalObject[FIlmbkx[0xe]]=__globalObject[FIlmbkx[0x26]].length,__globalObject[FIlmbkx[0xd]]=[],__globalObject[FIlmbkx[0x28]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x11]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x27]]=-FIlmbkx[0x1]);for(__globalObject[FIlmbkx[0x2]]=FIlmbkx[0x0];__globalObject[FIlmbkx[0x2]]<__globalObject[FIlmbkx[0xe]];__globalObject[FIlmbkx[0x2]]++){__globalObject[FIlmbkx[0x7]]=__globalObject[FIlmbkx[0x1]].indexOf(__globalObject[FIlmbkx[0x26]][__globalObject[FIlmbkx[0x2]]]);if(__globalObject[FIlmbkx[0x7]]===-FIlmbkx[0x1])continue;if(__globalObject[FIlmbkx[0x27]]<FIlmbkx[0x0]){__globalObject[FIlmbkx[0x27]]=__globalObject[FIlmbkx[0x7]]}else{lUEQl_(__globalObject[FIlmbkx[0x27]]+=__globalObject[FIlmbkx[0x7]]*FIlmbkx[0x19],__globalObject[FIlmbkx[0x28]]|=__globalObject[FIlmbkx[0x27]]<<__globalObject[FIlmbkx[0x11]],__globalObject[FIlmbkx[0x11]]+=(__globalObject[FIlmbkx[0x27]]&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__globalObject[FIlmbkx[0xd]].push(__globalObject[FIlmbkx[0x28]]&FIlmbkx[0x3]),__globalObject[FIlmbkx[0x28]]>>=FIlmbkx[0x2],__globalObject[FIlmbkx[0x11]]-=FIlmbkx[0x2])}while(__globalObject[FIlmbkx[0x11]]>FIlmbkx[0x13]);__globalObject[FIlmbkx[0x27]]=-FIlmbkx[0x1]}}if(__globalObject[FIlmbkx[0x27]]>-FIlmbkx[0x1]){__globalObject[FIlmbkx[0xd]].push((__globalObject[FIlmbkx[0x28]]|__globalObject[FIlmbkx[0x27]]<<__globalObject[FIlmbkx[0x11]])&FIlmbkx[0x3])}return JxARiO(__globalObject[FIlmbkx[0xd]])}function VboCDqO(__globalObject,__TextDecoder){return fijRGf(kbP1TD[FIlmbkx[0x1e]](__globalObject,__globalObject+__TextDecoder))}throw __Buffer(VboCDqO(0x131,FIlmbkx[0x30]))}if(__Array?.status!==FIlmbkx[0x2f]||typeof __Array[__Uint8Array(FIlmbkx[0x29],FIlmbkx[0x24])]!==__Uint8Array(0x14c,FIlmbkx[0x2])||__Array[__Uint8Array(FIlmbkx[0x29],FIlmbkx[0x24])][__Uint8Array(0x156,FIlmbkx[0x2])]>qVRdfJ(__Uint8Array(0x163,FIlmbkx[0x2]),FIlmbkx[0x9],FIlmbkx[0x2a])*FIlmbkx[0x2a]){throw __Buffer()}let cwBWKC_;try{function SGUv0U(...__globalObject){lUEQl_(__globalObject[FIlmbkx[0x4]]=FIlmbkx[0x1],__globalObject[FIlmbkx[0x2b]]="\x51\x67\x2b\x6b\x5f\x21\x64\x71\x36\x37\x4a\x69\x5e\x55\x31\x32\x28\x49\x39\x44\x23\x5d\x4b\x5b\x2f\x70\x7c\x72\x78\x73\x66\x2e\x57\x40\x29\x50\x30\x2c\x38\x6a\x34\x3b\x35\x41\x54\x22\x45\x65\x62\x58\x60\x59\x52\x33\x6e\x3e\x26\x4f\x3c\x43\x68\x47\x6c\x6f\x25\x76\x48\x4c\x75\x42\x2a\x7b\x74\x3d\x7d\x6d\x46\x7a\x3a\x56\x7e\x5a\x79\x24\x3f\x4e\x77\x4d\x61\x63\x53",__globalObject[FIlmbkx[0xb]]=""+(__globalObject[FIlmbkx[0x0]]||""),__globalObject[FIlmbkx[0x18]]=__globalObject[FIlmbkx[0xb]].length,__globalObject[FIlmbkx[0x2e]]=[],__globalObject[FIlmbkx[0x24]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x2d]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x13]]=-FIlmbkx[0x1]);for(__globalObject[FIlmbkx[0x2]]=FIlmbkx[0x0];__globalObject[FIlmbkx[0x2]]<__globalObject[FIlmbkx[0x18]];__globalObject[FIlmbkx[0x2]]++){__globalObject[FIlmbkx[0x2c]]=__globalObject[FIlmbkx[0x2b]].indexOf(__globalObject[FIlmbkx[0xb]][__globalObject[FIlmbkx[0x2]]]);if(__globalObject[FIlmbkx[0x2c]]===-FIlmbkx[0x1])continue;if(__globalObject[FIlmbkx[0x13]]<FIlmbkx[0x0]){__globalObject[FIlmbkx[0x13]]=__globalObject[FIlmbkx[0x2c]]}else{lUEQl_(__globalObject[FIlmbkx[0x13]]+=__globalObject[FIlmbkx[0x2c]]*FIlmbkx[0x19],__globalObject[FIlmbkx[0x24]]|=__globalObject[FIlmbkx[0x13]]<<__globalObject[FIlmbkx[0x2d]],__globalObject[FIlmbkx[0x2d]]+=(__globalObject[FIlmbkx[0x13]]&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__globalObject[FIlmbkx[0x2e]].push(__globalObject[FIlmbkx[0x24]]&FIlmbkx[0x3]),__globalObject[FIlmbkx[0x24]]>>=FIlmbkx[0x2],__globalObject[FIlmbkx[0x2d]]-=FIlmbkx[0x2])}while(__globalObject[FIlmbkx[0x2d]]>FIlmbkx[0x13]);__globalObject[FIlmbkx[0x13]]=-FIlmbkx[0x1]}}if(__globalObject[FIlmbkx[0x13]]>-FIlmbkx[0x1]){__globalObject[FIlmbkx[0x2e]].push((__globalObject[FIlmbkx[0x24]]|__globalObject[FIlmbkx[0x13]]<<__globalObject[FIlmbkx[0x2d]])&FIlmbkx[0x3])}return JxARiO(__globalObject[FIlmbkx[0x2e]])}function DqdFFw(...__globalObject){__globalObject[FIlmbkx[0x4]]=FIlmbkx[0xb];return SGUv0U(kbP1TD[FIlmbkx[0x1e]](__globalObject[FIlmbkx[0x0]],__globalObject[FIlmbkx[0x0]]+__globalObject[FIlmbkx[0x1]]))}let cWqdDN=__Array[DqdFFw(0x16f,FIlmbkx[0x24])];cwBWKC_=JSON[DqdFFw(0x178,FIlmbkx[0x13])](cWqdDN)}catch(_){throw __Buffer()}if(cwBWKC_?.code!==FIlmbkx[0x2f]||!cwBWKC_[__Uint8Array(FIlmbkx[0x31],FIlmbkx[0x24])]){throw __Buffer()}const{[__Uint8Array(0x18a,FIlmbkx[0x2])]:identify,[__Uint8Array(0x192,FIlmbkx[0x30])]:FUTZmq}=cwBWKC_[__Uint8Array(FIlmbkx[0x31],FIlmbkx[0x24])];if(identify===null&&FUTZmq===FIlmbkx[0x23]){function xdUEUP(__globalObject){var __TextDecoder="\u0066\u003f\u0072\u0037\u0061\u007c\u0056\u0079\u0029\u004b\u004f\u005f\u0038\u0046\u007e\u0033\u003b\u006b\u006c\u0067\u0064\u0053\u005b\u0050\u0069\u0042\u006a\u0054\u0074\u0073\u0060\u0062\u006d\u004c\u0034\u0048\u003c\u0030\u003d\u0035\u0057\u0078\u0028\u0040\u0076\u0023\u007d\u005e\u0070\u0058\u005a\u0068\u0051\u004e\u002b\u0036\u003a\u0071\u003e\u006f\u007a\u0032\u006e\u0025\u0075\u0041\u0049\u002c\u0043\u002a\u0031\u005d\u0026\u0059\u0055\u007b\u0077\u0021\u0044\u004d\u002f\u0065\u002e\u0045\u0022\u0024\u0063\u0052\u0039\u0047\u004a",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,FVnO0U,fijRGf;lUEQl_(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=FIlmbkx[0x0],utf8ArrayToStr=FIlmbkx[0x0],FVnO0U=-FIlmbkx[0x1]);for(fijRGf=FIlmbkx[0x0];fijRGf<__Buffer;fijRGf++){var VboCDqO=__TextDecoder.indexOf(__Uint8Array[fijRGf]);if(VboCDqO===-FIlmbkx[0x1])continue;if(FVnO0U<FIlmbkx[0x0]){FVnO0U=VboCDqO}else{lUEQl_(FVnO0U+=VboCDqO*FIlmbkx[0x19],__Array|=FVnO0U<<utf8ArrayToStr,utf8ArrayToStr+=(FVnO0U&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__String.push(__Array&FIlmbkx[0x3]),__Array>>=FIlmbkx[0x2],utf8ArrayToStr-=FIlmbkx[0x2])}while(utf8ArrayToStr>FIlmbkx[0x13]);FVnO0U=-FIlmbkx[0x1]}}if(FVnO0U>-FIlmbkx[0x1]){__String.push((__Array|FVnO0U<<utf8ArrayToStr)&FIlmbkx[0x3])}return JxARiO(__String)}function rN6WJ1_(...__globalObject){__globalObject[FIlmbkx[0x4]]=FIlmbkx[0xb];return xdUEUP(kbP1TD[FIlmbkx[0x1e]](__globalObject[FIlmbkx[0x0]],__globalObject[FIlmbkx[0x0]]+__globalObject[FIlmbkx[0x1]]))}return{[rN6WJ1_(0x1a5,FIlmbkx[0x1c])]:[]}}if(!Array[__Uint8Array(0x1b7,FIlmbkx[0x2])+"\u0079"](identify)){throw __Buffer()}const Gtc8XN5=identify[__Uint8Array(0x1c7,FIlmbkx[0x9])]((...__globalObject)=>{__globalObject[FIlmbkx[0x4]]=FIlmbkx[0x1];function __TextDecoder(...__globalObject){lUEQl_(__globalObject[FIlmbkx[0x4]]=FIlmbkx[0x1],__globalObject[FIlmbkx[0x1]]="\x6d\x25\x6c\x55\x31\x51\x2b\x72\x5a\x79\x3f\x4f\x37\x7a\x35\x73\x47\x22\x24\x70\x40\x3e\x3a\x23\x7e\x48\x4c\x57\x43\x69\x6f\x38\x34\x4e\x44\x63\x6e\x46\x2c\x71\x5d\x4b\x49\x77\x26\x21\x29\x36\x2f\x67\x45\x5f\x33\x58\x76\x7b\x39\x3c\x42\x54\x6b\x7c\x68\x4d\x30\x4a\x78\x5e\x28\x52\x66\x56\x64\x41\x53\x6a\x74\x60\x2e\x3b\x65\x62\x75\x59\x61\x32\x2a\x50\x5b\x7d\x3d",__globalObject[FIlmbkx[0x32]]=""+(__globalObject[FIlmbkx[0x0]]||""),__globalObject[FIlmbkx[0x18]]=__globalObject[FIlmbkx[0x32]].length,__globalObject[-FIlmbkx[0x33]]=[],__globalObject[FIlmbkx[0x24]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x8]]=FIlmbkx[0x0],__globalObject[FIlmbkx[0x13]]=-FIlmbkx[0x1]);for(__globalObject[FIlmbkx[0x1f]]=FIlmbkx[0x0];__globalObject[FIlmbkx[0x1f]]<__globalObject[FIlmbkx[0x18]];__globalObject[FIlmbkx[0x1f]]++){__globalObject[FIlmbkx[0x7]]=__globalObject[FIlmbkx[0x1]].indexOf(__globalObject[FIlmbkx[0x32]][__globalObject[FIlmbkx[0x1f]]]);if(__globalObject[FIlmbkx[0x7]]===-FIlmbkx[0x1])continue;if(__globalObject[FIlmbkx[0x13]]<FIlmbkx[0x0]){__globalObject[FIlmbkx[0x13]]=__globalObject[FIlmbkx[0x7]]}else{lUEQl_(__globalObject[FIlmbkx[0x13]]+=__globalObject[FIlmbkx[0x7]]*FIlmbkx[0x19],__globalObject[FIlmbkx[0x24]]|=__globalObject[FIlmbkx[0x13]]<<__globalObject[FIlmbkx[0x8]],__globalObject[FIlmbkx[0x8]]+=(__globalObject[FIlmbkx[0x13]]&FIlmbkx[0x1a])>FIlmbkx[0x1b]?FIlmbkx[0x1c]:FIlmbkx[0x1d]);do{lUEQl_(__globalObject[-FIlmbkx[0x33]].push(__globalObject[FIlmbkx[0x24]]&FIlmbkx[0x3]),__globalObject[FIlmbkx[0x24]]>>=FIlmbkx[0x2],__globalObject[FIlmbkx[0x8]]-=FIlmbkx[0x2])}while(__globalObject[FIlmbkx[0x8]]>FIlmbkx[0x13]);__globalObject[FIlmbkx[0x13]]=-FIlmbkx[0x1]}}if(__globalObject[FIlmbkx[0x13]]>-FIlmbkx[0x1]){__globalObject[-FIlmbkx[0x33]].push((__globalObject[FIlmbkx[0x24]]|__globalObject[FIlmbkx[0x13]]<<__globalObject[FIlmbkx[0x8]])&FIlmbkx[0x3])}return JxARiO(__globalObject[-FIlmbkx[0x33]])}function __Uint8Array(...__globalObject){__globalObject[FIlmbkx[0x4]]=FIlmbkx[0xb];return __TextDecoder(kbP1TD[FIlmbkx[0x1e]](__globalObject[FIlmbkx[0x0]],__globalObject[FIlmbkx[0x0]]+__globalObject[FIlmbkx[0x1]]))}const __String=__globalObject[FIlmbkx[0x0]]?.song;if(!__String||!new RegExp(__Uint8Array(0x1d0,FIlmbkx[0x2])+__Uint8Array(0x1dc,FIlmbkx[0x2])+"\u0024","")[__Uint8Array(0x1ea,FIlmbkx[0x24])](String(__String.id))||typeof __String[__Uint8Array(FIlmbkx[0x34],FIlmbkx[0x24])]!==__Uint8Array(0x1fd,FIlmbkx[0x2])||!__String[__Uint8Array(FIlmbkx[0x34],FIlmbkx[0x24])][__Uint8Array(0x207,FIlmbkx[0x24])]()){throw __Buffer()}return{...formatMusicItem(__String),[__Uint8Array(0x211,FIlmbkx[0x24])]:__Uint8Array(0x21d,FIlmbkx[0x13])}});return{[__Uint8Array(0x229,FIlmbkx[0x2])+__Uint8Array(0x236,FIlmbkx[0x24])]:Gtc8XN5}}function lUEQl_(){lUEQl_=function(){}}globalThis[SGUv0U(0x23c,FIlmbkx[0x2])]=identify;;return globalThis.output;})({});

  function formatMusicItem(_) {
    var _a, _b, _c, _d;
    const album = _.al || _.album;
    const qualities = {};

    applyPrivilegeQualities(qualities, _.privilege);
    applyWyExtendedQualities(qualities, _);

    if ((_.l && _.l.size) || (_.m && _.m.size && !_.h)) {
      const audioData = _.l || _.m;
      qualities["128k"] = { size: audioData.size, bitrate: audioData.br || 128000 };
    }

    if (_.h && _.h.size) {
      qualities["320k"] = { size: _.h.size, bitrate: _.h.br || 320000 };
    }

    if (_.sq && _.sq.size) {
      qualities["flac"] = { size: _.sq.size, bitrate: _.sq.br || 1411000 };
    }
    if (_.hr && _.hr.size) {
      qualities["hires"] = { size: _.hr.size, bitrate: _.hr.br || 2304000 };
    }
    // 超清母带 / 沉浸环绕声（列表接口常缺，靠 music/detail 批量补全）
    if (_.jm && _.jm.size) {
      qualities["master"] = { size: _.jm.size, bitrate: _.jm.br || 4608000 };
    }
    if (_.je && _.je.size) {
      qualities["atmos"] = { size: _.je.size, bitrate: _.je.br || 1411000 };
    }
    const sky = getWySkyQuality(_);
    if (sky) {
      qualities["atmos_plus"] = { size: sky.size, bitrate: sky.br || 1411000 };
    }

    if (Object.keys(qualities).length === 0) {
      qualities["128k"] = { bitrate: 128000 };
      qualities["320k"] = { bitrate: 320000 };
    }

    const artists = _.ar || _.artists || [];
    const singerList = artists.map((ar) => ({
      id: ar.id,
      name: ar.name,
      avatar: pickWyArtistAvatar(ar),
    }));

    return {
      id: _.id,
      artwork: album?.picUrl,
      title: _.name,
      artist: artists.map((ar) => ar.name).join(", "),
      singerList: singerList,
      album: album?.name,
      albumId: album?.id,
      duration: _.dt
        ? Math.floor(_.dt / 1000)
        : _.duration
          ? Math.floor(_.duration / 1000)
          : undefined,
      url: `https://share.duanx.cn/url/wy/${_.id}/128k`,
      qualities: qualities,
      copyrightId: _?.copyrightId,
      privilege: _.privilege,
      mv: _.mv || _.mvid || undefined,
    };
  }

  async function formatMusicItemWithQuality(_, qualityInfo = {}) {
    const album = _.al || _.album;
    const qualities = qualityInfo || {};

    const artists = _.ar || _.artists || [];
    const singerList = artists.map((ar) => ({
      id: ar.id,
      name: ar.name,
      avatar: pickWyArtistAvatar(ar),
    }));

    return {
      id: _.id,
      artwork: album?.picUrl,
      title: _.name,
      artist: artists.map((ar) => ar.name).join(", "),
      singerList: singerList,
      album: album?.name,
      albumId: album?.id,
      duration: _.dt
        ? Math.floor(_.dt / 1000)
        : _.duration
          ? Math.floor(_.duration / 1000)
          : undefined,
      url: `https://share.duanx.cn/url/wy/${_.id}/128k`,
      qualities: qualities,
      copyrightId: _?.copyrightId,
      privilege: _.privilege,
      mv: _.mv || _.mvid || undefined,
    };
  }

  function formatAlbumItem(_) {
    return {
      id: _.id,
      artist: _.artist.name,
      title: _.name,
      artwork: _.picUrl,
      description: "",
      worksNum: playlistSheetItem({}, _.size).worksNum,
      date:
        typeof _.publishTime === "number" &&
        Number.isFinite(_.publishTime) &&
        !Number.isNaN(new Date(_.publishTime).getTime())
          ? new Date(_.publishTime).toISOString().slice(0, 10)
          : undefined,
    };
  }

  async function getMusicQualityInfo(id) {
    try {
      const res = await httpGet(`https://music.163.com/api/song/music/detail/get?songId=${id}`, {
        headers: {
          referer: "https://music.163.com/",
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36",
        },
      });

      if (res.status !== 200 || res.data.code !== 200) return {};

      const data = res.data.data;
      const qualities = {};

      if (data.l && data.l.size) {
        qualities["128k"] = { size: sizeFormate(data.l.size), bitrate: data.l.br || 128000 };
      } else if (data.m && data.m.size) {
        qualities["128k"] = { size: sizeFormate(data.m.size), bitrate: data.m.br || 128000 };
      }
      if (data.h && data.h.size) {
        qualities["320k"] = { size: sizeFormate(data.h.size), bitrate: data.h.br || 320000 };
      }
      if (data.sq && data.sq.size) {
        qualities["flac"] = { size: sizeFormate(data.sq.size), bitrate: data.sq.br || 1411000 };
      }
      if (data.hr && data.hr.size) {
        qualities["hires"] = { size: sizeFormate(data.hr.size), bitrate: data.hr.br || 2304000 };
      }
      // 超清母带
      if (data.jm && data.jm.size) {
        qualities["master"] = { size: sizeFormate(data.jm.size), bitrate: data.jm.br || 4608000 };
      }
      // 高清臻音 / 沉浸环绕
      if (data.je && data.je.size) {
        qualities["atmos"] = { size: sizeFormate(data.je.size), bitrate: data.je.br || 1411000 };
      }
      const sky = getWySkyQuality(data);
      if (sky) {
        qualities["atmos_plus"] = { size: sizeFormate(sky.size), bitrate: sky.br || 1411000 };
      }
      // Extended tiers require authoritative audio sizes.
      applyWyExtendedQualities(qualities, data, true);

      return qualities;
    } catch (error) {
      sdk.log.error(`[网易云] 获取音质信息异常:`, error.message);
      return {};
    }
  }

  function extractWyQualityInfo(song) {
    const qualities = {};
    applyWyExtendedQualities(qualities, song, true);
    for (const [key, field, bitrate] of [
      ["128k", song.l?.size ? "l" : "m", 128000],
      ["320k", "h", 320000],
      ["flac", "sq", 1411000],
      ["hires", "hr", 2304000],
      ["master", "jm", 4608000],
      ["atmos", "je", 1411000],
    ]) {
      if (Number(song[field]?.size) > 0)
        qualities[key] = {
          size: sizeFormate(song[field].size),
          bitrate: song[field].br || bitrate,
        };
    }
    const sky = getWySkyQuality(song);
    if (sky) {
      qualities["atmos_plus"] = { size: sizeFormate(sky.size), bitrate: sky.br || 1411000 };
    }
    return qualities;
  }

  async function getBatchMusicQualityInfo(idList, songs = []) {
    const ids = [...new Set((idList || []).filter(Boolean).map(String))].filter((id) =>
      /^\d+$/.test(id),
    );
    const qualityInfoMap = {};
    for (const song of songs) qualityInfoMap[song.id] = extractWyQualityInfo(song);
    const batches = [];
    for (let i = 0; i < ids.length; i += 50) batches.push(ids.slice(i, i + 50));
    for (let offset = 0; offset < batches.length; offset += 2) {
      await Promise.all(
        batches.slice(offset, offset + 2).map(async (batch) => {
          const base = "/api/song/music/detail/get";
          const keys = batch.map((id, index) => base + "/".repeat(index));
          const body = Object.fromEntries(
            keys.map((key, index) => [key, JSON.stringify({ songId: batch[index] })]),
          );
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              const response = await http({
                method: "post",
                url: "https://interface3.music.163.com/eapi/batch",
                headers: {
                  Referer: "https://music.163.com/",
                  "Content-Type": "application/x-www-form-urlencoded",
                },
                data: formEncode(eapiEncrypt("/api/batch", body)),
                timeout: 10000,
              });
              if (response.data?.code !== 200) throw new Error("Invalid batch quality response");
              let incomplete = false;
              keys.forEach((key, index) => {
                const detail = response.data[key];
                if (
                  detail?.code !== 200 ||
                  !detail.data ||
                  (detail.data.songId != null && String(detail.data.songId) !== batch[index])
                ) {
                  incomplete = true;
                  return;
                }
                const id = batch[index];
                qualityInfoMap[id] = {
                  ...qualityInfoMap[id],
                  ...extractWyQualityInfo(detail.data),
                };
              });
              if (incomplete) throw new Error("Incomplete batch quality response");
              break;
            } catch (error) {
              if (attempt === 1) sdk.log.error("[WY] Batch quality lookup failed:", error.message);
            }
          }
        }),
      );
    }
    return qualityInfoMap;
  }

  /** Attach full quality map (incl. master/atmos) onto formatted songs. */
  async function withBatchQualities(songs) {
    const list = Array.isArray(songs) ? songs : [];
    if (!list.length) return [];
    const idList = list.map((s) => s && s.id).filter(Boolean);
    let qualityInfoMap = {};
    try {
      qualityInfoMap = await getBatchMusicQualityInfo(idList, list);
    } catch (e) {
      sdk.log.error("[网易云] 批量音质失败:", e && e.message);
    }
    return list.map((song) => {
      const formatted = formatMusicItem(song);
      const q = qualityInfoMap[song.id];
      if (q && Object.keys(q).length > 0) {
        // Prefer detail API sizes; keep privilege flags for missing tiers
        formatted.qualities = Object.assign({}, formatted.qualities || {}, q);
      }
      return formatted;
    });
  }

  /** Fetch song metadata and optionally enrich all quality tiers through EAPI batch. */
  async function getValidMusicItems(trackIds, options = {}) {
    const withQuality = options.withQuality !== false;
    if (!trackIds || !trackIds.length) return [];

    const headers = {
      Referer: "https://y.music.163.com/",
      Origin: "https://y.music.163.com/",
      authority: "music.163.com",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
      "Content-Type": "application/x-www-form-urlencoded",
    };
    try {
      const data = {
        c: JSON.stringify(
          trackIds.map((id) => ({
            id: id,
            v: 0,
          })),
        ),
        ids: JSON.stringify(trackIds),
      };
      const pae = getParamsAndEnc(JSON.stringify(data));
      const paeData = formEncode(pae);

      const res = (
        await http({
          method: "post",
          url: "https://music.163.com/weapi/v3/song/detail",
          headers,
          data: paeData,
        })
      ).data;

      if (res.code !== 200 || !res.songs || !res.privileges) {
        sdk.log.error("[网易云] 获取歌曲详情失败:", res.code, res.msg);
        if (options.strict) throw new Error("[网易云] 歌曲详情批次失败");
        return [];
      }

      const songsWithPrivilege = res.songs.map((song, index) => {
        const privilege = res.privileges.find((p) => p.id === song.id) || res.privileges[index];
        return { ...song, privilege };
      });

      const validMusicItems = songsWithPrivilege.map(formatMusicItem);

      if (withQuality) {
        const idList = validMusicItems.map((item) => item.id);
        const qualityInfoMap = await getBatchMusicQualityInfo(idList, songsWithPrivilege);
        validMusicItems.forEach((item) => {
          const qualityInfo = qualityInfoMap[item.id];
          if (qualityInfo) item.qualities = { ...item.qualities, ...qualityInfo };
        });
      }

      return validMusicItems;
    } catch (e) {
      sdk.log.error("[网易云] 获取歌单歌曲失败:", e);
      if (options.strict) throw e;
      return [];
    }
  }

  /** 模块级缓存：宿主不会把顶层 _trackIds 回传给下一页，必须本地记住 trackIds */
  const sheetTrackIdsCache = new Map();
  const sheetTrackTotalsCache = new Map();
  const SHEET_TRACK_CACHE_MAX = 40;

  function rememberSheetTrackIds(sheetId, trackIds, total) {
    const key = String(sheetId);
    if (!key || !Array.isArray(trackIds) || !trackIds.length) return;
    if (sheetTrackIdsCache.size >= SHEET_TRACK_CACHE_MAX && !sheetTrackIdsCache.has(key)) {
      const oldest = sheetTrackIdsCache.keys().next().value;
      sheetTrackIdsCache.delete(oldest);
      sheetTrackTotalsCache.delete(oldest);
    }
    sheetTrackIdsCache.set(key, trackIds);
    sheetTrackTotalsCache.set(key, total);
  }

  async function searchBase(query, page, type) {
    const data = {
      s: query,
      limit: pageSize,
      type: type,
      offset: (page - 1) * pageSize,
      csrf_token: "",
    };
    const pae = getParamsAndEnc(JSON.stringify(data));
    const paeData = formEncode(pae);
    const headers = {
      authority: "music.163.com",
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
      "content-type": "application/x-www-form-urlencoded",
      accept: "*/*",
      origin: "https://music.163.com",
      "sec-fetch-site": "same-origin",
      "sec-fetch-mode": "cors",
      "sec-fetch-dest": "empty",
      referer: "https://music.163.com/search/",
      "accept-language": "zh-CN,zh;q=0.9",
    };
    const res = (
      await http({
        method: "post",
        url: "https://music.163.com/weapi/search/get",
        headers,
        data: paeData,
      })
    ).data;
    return res;
  }

  async function searchMusic(query, page) {
    const res = await searchBase(query, page, 1);
    const songIds = (res.result.songs || []).map((song) => song.id);

    let formattedSongs = [];
    if (songIds.length > 0) {
      try {
        formattedSongs = await getValidMusicItems(songIds);
      } catch (error) {
        sdk.log.error("[网易云] 批量获取搜索歌曲详情失败:", error);
        formattedSongs = (res.result.songs || []).map(formatMusicItem);
      }
    }

    return {
      isEnd: res.result.songCount <= page * pageSize,
      data: formattedSongs,
    };
  }

  async function searchAlbum(query, page) {
    const res = await searchBase(query, page, 10);
    return {
      isEnd: res.result.albumCount <= page * pageSize,
      data: res.result.albums.map(formatAlbumItem),
    };
  }

  async function searchArtist(query, page) {
    const res = await searchBase(query, page, 100);
    return {
      isEnd: res.result.artistCount <= page * pageSize,
      data: res.result.artists.map((_) => ({
        name: _.name,
        id: _.id,
        avatar: pickWyArtistAvatar(_),
        songCount: _.musicSize,
        albumCount: _.albumSize,
      })),
    };
  }

  async function searchMusicSheet(query, page) {
    const res = await searchBase(query, page, 1000);
    return {
      isEnd: res.result.playlistCount <= page * pageSize,
      data: res.result.playlists.map((_) => ({
        title: _.name,
        id: String(_.id),
        coverImg: _.coverImgUrl,
        artist: _.creator?.nickname,
        playCount: _.playCount,
        worksNum: _.trackCount,
      })),
    };
  }

  async function searchLyric(query, page) {
    const res = await searchBase(query, page, 1);
    const songIds = (res.result.songs || []).map((song) => song.id);

    let formattedSongs = [];
    if (songIds.length > 0) {
      try {
        formattedSongs = await getValidMusicItems(songIds);
      } catch (error) {
        sdk.log.error("[网易云] 批量获取歌词搜索歌曲详情失败:", error);
        formattedSongs = (res.result.songs || []).map(formatMusicItem);
      }
    }

    return {
      isEnd: res.result.songCount <= page * pageSize,
      data: formattedSongs,
    };
  }

  function parseYrcToQrc(yrcContent) {
    if (!yrcContent) return null;

    const lines = yrcContent.trim().split("\n");
    const qrcLines = [];
    const yrcWordPattern = /\((\d+),(\d+),\d+\)([^(]*)/g;

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) continue;
      if (trimmedLine.startsWith('{"')) continue;

      const lineMatch = trimmedLine.match(/^\[(\d+),(\d+)\](.*)$/);
      if (!lineMatch) continue;

      const lineStartMs = lineMatch[1];
      const lineDurationMs = lineMatch[2];
      const content = lineMatch[3];

      yrcWordPattern.lastIndex = 0;
      const qrcWords = [];
      let match;
      while ((match = yrcWordPattern.exec(content)) !== null) {
        qrcWords.push(`${match[3]}(${match[1]},${match[2]})`);
      }

      if (qrcWords.length > 0) {
        qrcLines.push(`[${lineStartMs},${lineDurationMs}]${qrcWords.join("")}`);
      }
    }

    return qrcLines.length > 0 ? qrcLines.join("\n") : null;
  }

  // YRC 翻译/罗马音转 LRC 格式

  function parseYrcTrans(yrcContent) {
    if (!yrcContent) return null;

    const lines = yrcContent.trim().split("\n");
    const lrcLines = [];

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) continue;

      if (trimmedLine.startsWith('{"')) {
        try {
          const info = JSON.parse(trimmedLine);
          if (info.t !== undefined && info.c) {
            const text = info.c.map((word) => word.tx || "").join("");
            const timeMs = info.t;
            const ms = timeMs % 1000;
            const totalSec = Math.floor(timeMs / 1000);
            const min = Math.floor(totalSec / 60);
            const sec = totalSec % 60;
            const timeTag = `[${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}.${ms.toString().padStart(3, "0")}]`;
            lrcLines.push(`${timeTag}${text}`);
          }
        } catch (e) {
          continue;
        }
      } else if (/^\[[\d:.]+\]/.test(trimmedLine)) {
        lrcLines.push(trimmedLine);
      }
    }

    return lrcLines.length > 0 ? lrcLines.join("\n") : null;
  }

  function formatLyricTimeTag(timeMs) {
    const ms = timeMs % 1000;
    const totalSec = Math.floor(timeMs / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `[${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}.${ms.toString().padStart(3, "0")}]`;
  }

  function parseWyJsonLyricLine(line) {
    const trimmedLine = line.trim();
    if (!trimmedLine.startsWith('{"') || !trimmedLine.endsWith("}")) return null;

    try {
      const info = JSON.parse(trimmedLine);
      if (typeof info.t !== "number" || !Array.isArray(info.c)) return null;

      const text = info.c
        .map((word) => word.tx || "")
        .join("")
        .trim();
      if (!text) return null;

      return {
        timeMs: info.t,
        text,
      };
    } catch (e) {
      return null;
    }
  }

  // 非标准时间戳修正 [mm:ss:cc] -> [mm:ss.ccc]

  function normalizeColonTimeTag(lrcContent) {
    if (!lrcContent) return lrcContent;

    const timeTagPattern = /\[(\d+):([0-5]?\d):(\d{1,3})\]/g;
    if (!timeTagPattern.test(lrcContent)) return lrcContent;

    return lrcContent.replace(timeTagPattern, (_, min, sec, frac) => {
      let ms = frac;
      if (ms.length === 1) ms = `${ms}00`;
      else if (ms.length === 2) ms = `${ms}0`;
      else if (ms.length > 3) ms = ms.slice(0, 3);
      return `[${min}:${sec}.${ms}]`;
    });
  }

  function normalizeWyLyricText(lrcContent) {
    if (!lrcContent) return lrcContent;

    const normalizedContent = normalizeColonTimeTag(lrcContent);
    const normalizedLines = [];

    for (const line of normalizedContent.split(/\r?\n/)) {
      const jsonLine = parseWyJsonLyricLine(line);
      if (jsonLine) {
        normalizedLines.push(`${formatLyricTimeTag(jsonLine.timeMs)}${jsonLine.text}`);
        continue;
      }

      normalizedLines.push(line);
    }

    return normalizedLines.join("\n");
  }

  function getMvId(musicItem) {
    const mv = musicItem?.mv ?? musicItem?.mvId ?? musicItem?.mvid;
    if (mv && typeof mv === "object") {
      return mv.id ?? mv.mvId ?? mv.mvid;
    }
    return mv;
  }

  function getMvResolution(videoQuality) {
    const normalized = String(videoQuality || "1080p")
      .trim()
      .toLowerCase();
    if (normalized === "4k" || normalized === "2160p") return 2160;
    const matched = normalized.match(/(240|360|480|720|1080|2160)/);
    return matched ? Number(matched[1]) : 1080;
  }

  /**
   * 解析歌曲关联的 MV 播放源。
   * musicItem.mv 与 lx-lxwalnut-music-mobile 的 meta.mv 对齐；宿主负责展示与播放。
   */
  async function getMvSource(musicItem, videoQuality = "1080p") {
    const mvId = getMvId(musicItem);
    if (!mvId) return null;

    try {
      const resolution = getMvResolution(videoQuality);
      const encrypted = getParamsAndEnc(
        JSON.stringify({
          id: mvId,
          r: resolution,
          csrf_token: "",
        }),
      );
      const response = await httpPost(
        "https://music.163.com/weapi/song/enhance/play/mv/url",
        formEncode(encrypted),
        {
          headers,
          timeout: 10000,
        },
      );
      const source = response?.data?.data;
      if (response?.status !== 200 || response?.data?.code !== 200 || !source?.url) {
        sdk.log.error(
          `[网易云] 获取 MV 播放源失败: ${source?.msg || response?.data?.message || "未知错误"}`,
        );
        return null;
      }
      const expiresInSeconds = Number(source.expi || source.expiresIn || 0);
      const actualQuality = `${Number(source.r) || resolution}p`;
      const size = Number(source.size || source.filesize || source.fileSize || 0) || undefined;
      return {
        url: source.url,
        headers: {
          Referer: "https://music.163.com/",
          Origin: "https://music.163.com",
          "User-Agent": headers["user-agent"],
        },
        userAgent: headers["user-agent"],
        videoQuality: actualQuality,
        mimeType: "video/mp4",
        size,
        width: Number(source.width) || undefined,
        height: Number(source.height) || resolution,
        availableVideoQualities: [
          {
            key: actualQuality,
            label: actualQuality,
            width: Number(source.width) || undefined,
            height: Number(source.height) || resolution,
            size,
            bitrate: Number(source.bitrate) || undefined,
            mimeType: "video/mp4",
          },
        ],
        expiresAt: expiresInSeconds > 0 ? Date.now() + expiresInSeconds * 1000 : undefined,
      };
    } catch (error) {
      sdk.log.error(`[网易云] 获取 MV 播放源错误: ${error.message}`);
      return null;
    }
  }

  async function getMusicInfo(musicBase) {
    if (musicBase.artwork && musicBase.qualities && Object.keys(musicBase.qualities).length > 0) {
      return {
        id: musicBase.id,
        title: musicBase.title,
        artist: musicBase.artist,
        album: musicBase.album,
        albumId: musicBase.albumId,
        artwork: musicBase.artwork,
        qualities: musicBase.qualities,
        mv: musicBase.mv || musicBase.mvId || musicBase.mvid,
        platform: "网易云音乐",
      };
    }

    const headers = {
      Referer: "https://y.music.163.com/",
      Origin: "https://y.music.163.com/",
      authority: "music.163.com",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
      "Content-Type": "application/x-www-form-urlencoded",
    };

    const songId = musicBase.id || musicBase.songid;
    if (!songId) return null;

    try {
      const data = { id: songId, ids: `[${songId}]` };
      const result = (
        await httpGet("http://music.163.com/api/song/detail", {
          headers,
          params: data,
        })
      ).data;

      if (!result.songs || result.songs.length === 0) return null;

      const song = result.songs[0];
      const album = song.album || song.al;
      const artists = song.artists || song.ar || [];

      let qualities = {};
      try {
        qualities = await getMusicQualityInfo(songId);
      } catch (e) {
        sdk.log.error("[网易云] 获取音质信息失败:", e.message);
      }

      return {
        id: song.id,
        title: song.name,
        artist: artists.map((a) => a.name).join(", "),
        album: album ? album.name : undefined,
        albumId: album ? album.id : undefined,
        artwork: album ? album.picUrl : undefined,
        duration: song.duration ? Math.floor(song.duration / 1000) : undefined,
        qualities: Object.keys(qualities).length > 0 ? qualities : { "128k": {}, "320k": {} },
        mv: song.mv || song.mvid || undefined,
        platform: "网易云音乐",
      };
    } catch (error) {
      sdk.log.error("[网易云] getMusicInfo 错误:", error.message);
      return null;
    }
  }

  async function getLyric(musicItem) {
    const headers = {
      Referer: "https://y.music.163.com/",
      Origin: "https://y.music.163.com/",
      authority: "music.163.com",
      "User-Agent":
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/60.0.3112.90 Safari/537.36",
      "Content-Type": "application/x-www-form-urlencoded",
    };

    const eapiData = {
      id: musicItem.id,
      cp: false,
      tv: 0,
      lv: 0,
      rv: 0,
      kv: 0,
      yv: 0,
      ytv: 0,
      yrv: 0,
    };

    try {
      const encrypted = eapiEncrypt("/api/song/lyric/v1", eapiData);
      const result = (
        await http({
          method: "post",
          url: "https://interface3.music.163.com/eapi/song/lyric/v1",
          headers,
          data: formEncode(encrypted),
        })
      ).data;

      if (result.code !== 200) {
        throw new Error("Failed to get lyrics");
      }

      let rawLrc = null;
      let translation = null;
      let romanization = null;

      if (result.yrc?.lyric) {
        rawLrc = parseYrcToQrc(result.yrc.lyric);
      }
      if (!rawLrc && result.lrc?.lyric) {
        rawLrc = normalizeWyLyricText(result.lrc.lyric);
      }

      if (result.ytlrc?.lyric) {
        translation = parseYrcTrans(result.ytlrc.lyric);
      }
      if (!translation && result.tlyric?.lyric) {
        translation = normalizeWyLyricText(result.tlyric.lyric);
      }

      if (result.yromalrc?.lyric) {
        romanization = parseYrcTrans(result.yromalrc.lyric);
      }
      if (!romanization && result.romalrc?.lyric) {
        romanization = normalizeWyLyricText(result.romalrc.lyric);
      }

      return { rawLrc, translation, romanization };
    } catch (error) {
      sdk.log.error("[网易云] eapi获取歌词失败，尝试weapi:", error.message);

      const data = { id: musicItem.id, lv: -1, tv: -1, rv: -1, csrf_token: "" };
      const pae = getParamsAndEnc(JSON.stringify(data));
      const paeData = formEncode(pae);
      const result = (
        await http({
          method: "post",
          url: `https://interface.music.163.com/weapi/song/lyric?csrf_token=`,
          headers: {
            ...headers,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          data: paeData,
        })
      ).data;

      return {
        rawLrc: normalizeWyLyricText(result.lrc?.lyric),
        translation: normalizeWyLyricText(result.tlyric?.lyric),
        romanization: normalizeWyLyricText(result.romalrc?.lyric),
      };
    }
  }

  async function getAlbumInfo(albumItem) {
    const headers = {
      Referer: "https://y.music.163.com/",
      Origin: "https://y.music.163.com/",
      authority: "music.163.com",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
      "Content-Type": "application/x-www-form-urlencoded",
    };
    const data = {
      resourceType: 3,
      resourceId: albumItem.id,
      limit: 15,
      csrf_token: "",
    };
    const pae = getParamsAndEnc(JSON.stringify(data));
    const paeData = formEncode(pae);
    const res = (
      await http({
        method: "post",
        url: `https://interface.music.163.com/weapi/v1/album/${albumItem.id}?csrf_token=`,
        headers,
        data: paeData,
      })
    ).data;
    // Album/artist list payloads usually stop at hr(HR); jm/je need music/detail
    const musicList = await withBatchQualities(res.songs || []);
    return {
      albumItem: { description: res.album.description },
      musicList,
    };
  }

  // Song and album totals have separate meanings; never reuse a generic worksNum.
  function artistWorksItem(artist, type, ...totals) {
    const item = { ...artist };
    delete item.songCount;
    delete item.albumCount;
    const songs = playlistSheetItem(
      {},
      artist?.songCount,
      artist?.musicSize,
      artist?.trackCount,
      artist?.musicCount,
      artist?.song_count,
      artist?.worksNums,
    ).worksNum;
    const albums = playlistSheetItem(
      {},
      artist?.albumCount,
      artist?.albumSize,
      artist?.albumNum,
      artist?.album_count,
    ).worksNum;
    if (songs != null) item.songCount = songs;
    if (albums != null) item.albumCount = albums;
    const key = type === "album" ? "albumCount" : "songCount";
    const total = playlistSheetItem({}, ...totals, item[key]).worksNum;
    if (total != null) item[key] = total;
    return item;
  }

  async function getArtistWorks(artistItem, page, type) {
    const data = {
      csrf_token: "",
      ...(type === "album" ? { limit: 50, offset: (page - 1) * 50 } : {}),
    };
    const pae = getParamsAndEnc(JSON.stringify(data));
    const paeData = formEncode(pae);
    const headers = {
      authority: "music.163.com",
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
      "content-type": "application/x-www-form-urlencoded",
      accept: "*/*",
      origin: "https://music.163.com",
      "sec-fetch-site": "same-origin",
      "sec-fetch-mode": "cors",
      "sec-fetch-dest": "empty",
      referer: "https://music.163.com/search/",
      "accept-language": "zh-CN,zh;q=0.9",
    };
    if (type === "music") {
      const res = (
        await http({
          method: "post",
          url: `https://music.163.com/weapi/v1/artist/${artistItem.id}?csrf_token=`,
          headers,
          data: paeData,
        })
      ).data;
      const hotSongs = res.hotSongs || [];
      // hotSongs file fields often only go to hr(HR); batch-fetch master/atmos
      const dataList = await withBatchQualities(hotSongs);
      return {
        isEnd: true,
        artistItem: artistWorksItem(
          {
            ...artistItem,
            songCount: res.artist?.musicSize ?? artistItem.songCount,
            albumCount: res.artist?.albumSize ?? artistItem.albumCount,
          },
          "music",
        ),
        data: dataList,
      };
    } else if (type === "album") {
      const res = (
        await http({
          method: "post",
          url: `https://music.163.com/weapi/artist/albums/${artistItem.id}?csrf_token=`,
          headers,
          data: paeData,
        })
      ).data;
      return {
        isEnd: typeof res.more === "boolean" ? !res.more : res.hotAlbums.length < 50,
        artistItem: artistWorksItem(
          {
            ...artistItem,
            songCount: res.artist?.musicSize ?? artistItem.songCount,
            albumCount: res.artist?.albumSize ?? artistItem.albumCount,
          },
          "album",
        ),
        data: res.hotAlbums.map(formatAlbumItem),
      };
    }
  }

  async function getSheetMusicById(id, withSheetInfo = false) {
    const headers = {
      Referer: "https://y.music.163.com/",
      Origin: "https://y.music.163.com/",
      authority: "music.163.com",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
    };
    const sheetDetail = (
      await httpGet(`https://music.163.com/api/v3/playlist/detail?id=${id}&n=5000`, {
        headers,
      })
    ).data;
    const playlist = sheetDetail.playlist;
    if (!playlist || !Array.isArray(playlist.trackIds)) {
      throw new Error("[网易云] 歌单详情数据异常");
    }
    const trackIds = (playlist?.trackIds || []).map((_) => _.id);
    let result = [];
    let idx = 0;
    while (idx * 200 < trackIds.length) {
      const res = await getValidMusicItems(trackIds.slice(idx * 200, (idx + 1) * 200), {
        strict: true,
        withQuality: true,
      });
      result = result.concat(res);
      ++idx;
    }
    if (!withSheetInfo) {
      return result;
    }

    return {
      id: String(playlist?.id || id),
      title: playlist?.name || "",
      artwork: playlist?.coverImgUrl,
      artist: playlist?.creator?.nickname || "",
      description: playlist?.description || "",
      worksNum: Number(playlist?.trackCount) || result.length,
      playCount: Number(playlist?.playCount) || 0,
      createAt: Number(playlist?.createTime) || undefined,
      musicList: result,
    };
  }

  async function importMusicSheet(urlLike) {
    if (/^wy-daily(?:-\d{4}-\d{2}-\d{2})?$/.test(String(urlLike || "").trim())) {
      const daily = await getDailyRecommendations();
      if (daily.state !== "ready") throw new Error("每日推荐暂不可用，请检查网易云连接状态");
      return daily.sheetItem;
    }

    // 改进的正则：支持多种 URL 格式（包括 # 路由）
    // 匹配: y.music.163.com, music.163.com, music.163.com/#/, music.163.com/m/, 纯数字
    const matchResult = urlLike.match(
      /(?:https?:\/\/(?:y\.)?music\.163\.com\/(?:#\/|m\/)?playlist[\/\?](?:.*[?&])?id=(\d+))|(?:^\s*(\d+)\s*$)/,
    );

    const id = matchResult?.[1] || matchResult?.[2];

    if (!id) {
      sdk.log.error("[网易云] 无法从 URL 中提取歌单 ID:", urlLike);
      return null;
    }

    return getSheetMusicById(id, true);
  }

  // Playlist metadata is independent of the number of tracks loaded on this page.
  // Ignore absent/invalid counts; zero is a valid total for an empty playlist.
  function playlistSheetItem(sheet, ...totals) {
    const item = { ...sheet };
    delete item.worksNum;
    for (const value of [...totals, sheet?.worksNum, sheet?.trackCount, sheet?.musicCount]) {
      if (typeof value !== "number" && typeof value !== "string") continue;
      if (String(value).trim() === "") continue;
      const count = Number(value);
      if (Number.isSafeInteger(count) && count >= 0) {
        item.worksNum = count;
        break;
      }
    }
    return item;
  }

  async function getMusicSheetInfo(sheet, page) {
    if (/^wy-daily(?:-\d{4}-\d{2}-\d{2})?$/.test(String(sheet?.id || sheet || ""))) {
      if (Number(page || 1) > 1) return { isEnd: true, sheetItem: sheet, musicList: [] };
      const daily = await getDailyRecommendations();
      if (daily.state !== "ready") throw new Error("每日推荐暂不可用，请检查网易云连接状态");
      return { isEnd: true, sheetItem: daily.sheetItem, musicList: daily.musicList };
    }

    const id = sheet?.id != null && sheet.id !== "" ? String(sheet.id) : "";
    if (!id) {
      return { isEnd: true, musicList: [] };
    }

    // 优先 sheet 回传 → 模块缓存（宿主只合并 result.sheetItem，顶层 _trackIds 无效）
    let trackIds =
      (Array.isArray(sheet._trackIds) && sheet._trackIds.length ? sheet._trackIds : null) ||
      sheetTrackIdsCache.get(id) ||
      null;

    let total = sheetTrackTotalsCache.get(id) ?? sheet.worksNum;
    if (!trackIds) {
      try {
        const headers = {
          Referer: "https://y.music.163.com/",
          Origin: "https://y.music.163.com/",
          authority: "music.163.com",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
        };
        const sheetDetail = (
          await httpGet(`https://music.163.com/api/v3/playlist/detail?id=${id}&n=5000`, {
            headers,
          })
        ).data;
        if (sheetDetail?.code !== 200 || !Array.isArray(sheetDetail?.playlist?.trackIds)) {
          throw new Error("Provider playlist request failed");
        }
        total = sheetDetail.playlist.trackCount;
        trackIds = (sheetDetail?.playlist?.trackIds || [])
          .map((_) => _.id)
          .filter((tid) => tid != null);
      } catch (e) {
        sdk.log.error("[网易云] 获取歌单详情失败:", e?.message || e);
        throw e;
      }
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const sheetItem = playlistSheetItem(
      { id, ...(pageNum <= 1 ? { _trackIds: trackIds } : {}) },
      total,
      trackIds.length,
    );
    if (!trackIds.length) {
      return { isEnd: true, sheetItem, musicList: [] };
    }

    rememberSheetTrackIds(id, trackIds, sheetItem.worksNum);

    const pageSize = 40;
    const start = (pageNum - 1) * pageSize;
    const currentPageIds = trackIds.slice(start, start + pageSize);
    const isEnd = start + pageSize >= trackIds.length;

    if (!currentPageIds.length) {
      return {
        isEnd: true,
        musicList: [],
        sheetItem,
      };
    }

    const res = await getValidMusicItems(currentPageIds, { withQuality: true, strict: true });

    return {
      isEnd,
      musicList: res,
      // 必须放在 sheetItem 内，宿主才会合并并写回 ref 供下一页使用
      sheetItem,
    };
  }

  async function getRecommendSheetTags() {
    const data = { csrf_token: "" };
    const pae = getParamsAndEnc(JSON.stringify(data));
    const paeData = formEncode(pae);
    const res = (
      await http({
        method: "post",
        url: "https://music.163.com/weapi/playlist/catalogue",
        headers,
        data: paeData,
      })
    ).data;
    const cats = res.categories;
    const map = {};
    const catData = Object.entries(cats).map((_) => {
      const tagData = {
        title: _[1],
        data: [],
      };
      map[_[0]] = tagData;
      return tagData;
    });
    const pinned = [];
    res.sub.forEach((tag) => {
      const _tag = {
        id: tag.name,
        title: tag.name,
      };
      if (tag.hot) {
        pinned.push(_tag);
      }
      map[tag.category].data.push(_tag);
    });
    return {
      pinned,
      data: catData,
    };
  }

  async function getRecommendSheetsByTag(tag, page) {
    const pageSize = 20;
    const data = {
      cat: tag.id || "全部",
      order: "hot",
      limit: pageSize,
      offset: (page - 1) * pageSize,
      total: true,
      csrf_token: "",
    };
    const pae = getParamsAndEnc(JSON.stringify(data));
    const paeData = formEncode(pae);
    const res = (
      await http({
        method: "post",
        url: "https://music.163.com/weapi/playlist/list",
        headers,
        data: paeData,
      })
    ).data;
    const playLists = res.playlists.map((_) => ({
      // 必须 string：URL params 是字符串，number 会导致宿主 isSameMedia 失败 → 分页整表重载抽搐
      id: String(_.id),
      artist: _.creator.nickname,
      title: _.name,
      artwork: _.coverImgUrl,
      playCount: _.playCount,
      createUserId: _.userId,
      createTime: _.createTime,
      description: _.description,
    }));
    return {
      isEnd: !(res.more === true),
      data: playLists,
    };
  }

  // The public provider discovers chart categories from this HTML page. Keep
  // that source and its h2/ul grouping; the JSON toplist API loses categories.
  function parseTopListGroups(html) {
    const opening =
      /<([a-z][\w:-]*)\b[^>]*\bclass\s*=\s*(["'])[^"']*\bn-minelst\b[^"']*\2[^>]*>/i.exec(
        String(html),
      );
    if (!opening) throw new Error("Provider chart page has no chart navigation");
    const root = { tag: opening[1].toLowerCase(), children: [] };
    const stack = [root];
    const source = String(html).slice(opening.index + opening[0].length);
    const tokens = /<!--[\s\S]*?-->|<\/?[a-z][^>]*>|[^<]+/gi;
    const voidTags = new Set(["img", "br", "hr", "input", "meta", "link", "source", "wbr"]);
    const attr = (text, name) => {
      const match = new RegExp(
        "\\b" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))",
        "i",
      ).exec(text);
      return match ? sdk.text.decodeHtml(match[1] ?? match[2] ?? match[3] ?? "") : "";
    };
    let token;
    while ((token = tokens.exec(source)) && stack.length) {
      const value = token[0];
      if (value.startsWith("<!--")) continue;
      if (value.startsWith("</")) {
        const tag = value
          .slice(2)
          .match(/^[\w:-]+/)[0]
          .toLowerCase();
        const index = stack.map((node) => node.tag).lastIndexOf(tag);
        if (index >= 0) stack.length = index;
      } else if (value.startsWith("<")) {
        const tag = value
          .slice(1)
          .match(/^[\w:-]+/)[0]
          .toLowerCase();
        const node = { tag, raw: value, children: [] };
        stack[stack.length - 1].children.push(node);
        if (!voidTags.has(tag) && !value.endsWith("/>")) stack.push(node);
      } else stack[stack.length - 1].children.push({ text: value });
    }
    const text = (node) =>
      node.text != null ? sdk.text.decodeHtml(node.text) : (node.children || []).map(text).join("");
    const find = (node, predicate) => {
      for (const child of node.children || []) {
        if (predicate(child)) return child;
        const found = find(child, predicate);
        if (found) return found;
      }
      return null;
    };
    const hasClass = (node, name) =>
      attr(node.raw || "", "class")
        .split(/\s+/)
        .includes(name);
    const groups = [];
    let group;
    for (const node of root.children) {
      if (node.tag === "h2") {
        if (group?.title) groups.push(group);
        group = { title: text(node), data: [] };
      } else if (node.tag === "ul" && group) {
        group.data = node.children
          .filter((child) => child.tag)
          .map((item) => {
            const image = find(item, (child) => child.tag === "img");
            const coverImg = attr(image?.raw || "", "src").replace(
              /(\.jpg\?).*/,
              ".jpg?param=800y800",
            );
            return {
              id: attr(item.raw, "data-res-id"),
              coverImg,
              artwork: coverImg,
              title: text(
                find(item, (child) => child.tag === "p" && hasClass(child, "name")) || {},
              ),
              description: text(
                find(item, (child) => child.tag === "p" && hasClass(child, "s-fc4")) || {},
              ),
            };
          });
      }
    }
    if (group?.title) groups.push(group);
    return groups;
  }
  async function getTopLists() {
    const response = await httpGet("https://music.163.com/discover/toplist", {
      headers: {
        referer: "https://music.163.com/",
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36 Edg/108.0.1462.54",
      },
      responseType: "text",
    });
    return parseTopListGroups(response.data);
  }

  async function getTopListDetail(topListItem, page = 1) {
    return getMusicSheetInfo(topListItem, page);
  }
  // YRC 逐字歌词转 QRC 格式

  async function getMusicComments(musicItem, page = 1, request = {}) {
    if (typeof request === "string") request = { sort: request };
    const sort = commentSort(request.sort);
    const root = commentRoot(musicItem, request.replyContext);
    const pageSize = 20;
    const state = pageState(request.cursor);
    const finish = result => result;

    const id = "R_SO_4_" + musicItem.id;
    const payload = root ? { parentCommentId: root, threadId: id, time: state.commentTime == null ? -1 : state.commentTime, limit: pageSize }
      : { rid: id, limit: pageSize, offset: (page - 1) * pageSize, beforeTime: 0, csrf_token: "" };
    if (root && page > 1 && state.commentTime == null) throw new Error("Comment reply cursor is unavailable");
    const params = getParamsAndEnc(JSON.stringify(payload));
    const res = await httpPost(root ? "https://music.163.com/weapi/resource/comment/floor/get" :
      "https://music.163.com/weapi/v1/resource/" + (sort === "hot" ? "hotcomments/" : "comments/") + id,
      formEncode(params), { headers: { "User-Agent": "Mozilla/5.0", origin: "https://music.163.com", referer: "https://music.163.com/", "Content-Type": "application/x-www-form-urlencoded" } });
    if (res.data?.code !== 200) throw new Error("Provider comments request failed");
    const data = root ? res.data.data : res.data;
    const rows = root ? data?.comments : sort === "hot" ? data?.hotComments : data?.comments;
    if (!Array.isArray(rows)) throw new Error("Provider returned malformed comments");
    function format(item, main = false) {
      const result = { id: String(item.commentId), nickName: item.user?.nickname || "", avatar: item.user?.avatarUrl,
        comment: item.content || "", like: item.likedCount, createAt: item.time, location: item.ipLocation?.location, replies: [] };
      const quote = item.beReplied?.[0];
      if (quote) result.quote = { id: String(quote.beRepliedCommentId), nickName: quote.user?.nickname || "", avatar: quote.user?.avatarUrl, comment: quote.content || "", location: quote.ipLocation?.location };
      return main ? commentMeta(result, musicItem, item.showFloorComment?.replyCount) : result;
    }
    const hasMore = root ? data.hasMore : sort === "hot" ? data.hasMore : data.more;
    const total = commentCount(root ? data.totalCount : data.total);
    const nextTime = data.time == null ? rows[rows.length - 1]?.time : data.time;
    if (root && hasMore && (commentCount(nextTime) == null || String(nextTime) === String(state.commentTime))) throw new Error("Comment reply cursor did not advance");
    return finish({ data: rows.map(item => format(item, !root)), isEnd: typeof hasMore === "boolean" ? !hasMore : rows.length < pageSize,
      total, nextState: root ? { commentTime: nextTime } : {} });

  }

  function getMusicDetailPageUrl(musicItem) {
    const songId = musicItem.songmid || musicItem.id;
    return songId ? `https://music.163.com/#/song?id=${songId}` : "";
  }

  function normalizeWyArtistImage(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    const raw = value.trim();
    // The original CDN supports thumbnailing; full-size artist PNGs can exceed
    // the client's bounded artwork download even when the URL is valid.
    if (!/^(?:https?:)?\/\/[^/?#]+\.music\.126\.net\//i.test(raw)) return raw;
    const hashAt = raw.indexOf("#");
    const hash = hashAt < 0 ? "" : raw.slice(hashAt);
    const main = hashAt < 0 ? raw : raw.slice(0, hashAt);
    const queryAt = main.indexOf("?");
    const base = queryAt < 0 ? main : main.slice(0, queryAt);
    const parts = queryAt < 0 ? [] : main.slice(queryAt + 1).split("&").filter(Boolean);
    const query = parts.filter(part => !/^param=/i.test(part));
    query.push("param=500y500");
    return base + "?" + query.join("&") + hash;
  }

  function pickWyArtistAvatar(artist) {
    if (!artist || typeof artist !== "object") return "";
    const candidates = [
      artist.img1v1Url,
      artist.picUrl,
      artist.cover,
      artist.avatar,
      artist.img1v1,
      artist.pic,
    ];
    for (const raw of candidates) {
      if (!raw || typeof raw !== "string") continue;
      if (raw.includes("5639395138885805")) continue;
      if (raw.includes("default")) continue;
      return normalizeWyArtistImage(raw);
    }
    return "";
  }

  function formatWyArtistInfo(artist, artistItem) {
    if (!artist) return null;
    return {
      id: String(artist.id ?? artistItem.id),
      name: artist.name || artistItem.name || "",
      avatar: pickWyArtistAvatar(artist),
      description: artist.briefDesc || artist.description || artist.desc || "",
      worksNum: artist.musicSize,
      songCount: artist.musicSize,
      albumCount: artist.albumSize,
      platform: "网易云音乐",
    };
  }

  /** 补全作者头像/简介（歌曲列表里 ar 常无 pic） */
  async function getArtistInfo(artistItem) {
    if (!artistItem?.id) {
      return null;
    }
    const artistId = artistItem.id;

    // 1) Public API first (no weapi crypto; more reliable in plugin host)
    try {
      const res = (
        await http({
          method: "get",
          url: `https://music.163.com/api/artist/${artistId}`,
          headers: {
            ...headers,
            referer: "https://music.163.com/",
          },
          timeout: 10000,
        })
      ).data;
      const info = formatWyArtistInfo(res?.artist, artistItem);
      if (info && (info.avatar || info.name)) {
        return info;
      }
    } catch (e) {
      sdk.log.warn("[网易云] api/artist 失败，尝试 weapi:", e?.message || e);
    }

    // 2) weapi fallback (same as getArtistWorks)
    try {
      const data = { csrf_token: "" };
      const pae = getParamsAndEnc(JSON.stringify(data));
      const paeData = formEncode(pae);
      const res = (
        await http({
          method: "post",
          url: `https://music.163.com/weapi/v1/artist/${artistId}?csrf_token=`,
          headers,
          data: paeData,
          timeout: 10000,
        })
      ).data;
      const info = formatWyArtistInfo(res?.artist, artistItem);
      if (info) {
        return info;
      }
    } catch (e) {
      sdk.log.error("[网易云] 获取歌手详情失败:", e?.message || e);
    }
    return null;
  }

  async function getHotSearch() {
    const response = await httpPost(
      "https://interface3.music.163.com/eapi/search/chart/detail",
      formEncode(eapiEncrypt("/api/search/chart/detail", { id: "HOT_SEARCH_SONG#@#" })),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Referer: "https://music.163.com/",
        },
        timeout: 10000,
      },
    );
    const body = response.data;
    const list = body?.data?.itemList;
    if (body?.code !== 200 || !Array.isArray(list)) {
      throw new Error("网易云音乐热搜加载失败，请稍后重试");
    }
    return [
      ...new Set(
        list
          .map((item) => item?.searchWord)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => word.trim()),
      ),
    ].slice(0, 30);
  }

  function getPluginSiteUrl(path) {
    return dailyServerUrl(path, wyVariables());
  }
  function wyVariables() {
    return true ? sdk.settings || {} : {};
  }

  async function getDailyRecommendations() {
    const connectUrl = getPluginSiteUrl("/connect") + "?platform=wy";
    const result = { title: "每日推荐", accountName: "网易云音乐", connectUrl };
    const token = String(wyVariables().wy_user_id || "").trim();
    if (!token) return { ...result, state: "unconfigured" };
    if (!/^wy_[a-f0-9]{48}$/.test(token)) return { ...result, state: "login_required" };
    try {
      const response = await httpGet(
        getPluginSiteUrl("/api/wy/recommendations/daily"),
        {
          headers: { "X-User-Id": token },
          timeout: 60000,
        },
      );
      const body = response.data;
      if (body?.code !== 0)
        return {
          ...result,
          state: [-100, 401, 403, 1001, 1005, 28010].includes(body?.code)
            ? "login_required"
            : "error",
        };
      const data = body.data;
      const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
      if (data?.date !== today || !Array.isArray(data.tracks))
        return { ...result, state: "updating" };
      if (!Number.isFinite(data.refresh_at) || data.refresh_at <= Date.now())
        return { ...result, state: "updating" };
      const image = (value) =>
        typeof value === "string" && /^(?:https?:)?\/\//.test(value)
          ? value.replace(/^http:\/\//, "https://").replace(/^\/\//, "https://")
          : "";
      const songs = data.tracks
        .filter((t) => /^[1-9]\d*$/.test(String(t?.id || "")))
        .map((t) => ({
          ...t,
          id: t.id,
          name: t.title || t.name,
          ar: t.artists || t.ar || [],
          al: {
            ...(t.album || t.al || {}),
            picUrl: image(t.cover || t.album?.picUrl || t.al?.picUrl),
          },
          dt: t.duration_ms ?? t.duration,
        }));
      const musicList = songs.map(formatMusicItem);
      const qualityMap = await getBatchMusicQualityInfo(
        songs.map((t) => t.id),
        songs,
      );
      for (const item of musicList) item.qualities = { ...item.qualities, ...qualityMap[item.id] };
      const artwork = image(data.cover) || musicList.find((t) => t.artwork)?.artwork || "";
      const description =
        typeof data.description === "string" && data.description.trim()
          ? data.description.trim()
          : "根据你的音乐偏好，每天更新推荐歌曲。";
      return {
        ...result,
        title: data.title || result.title,
        state: "ready",
        date: data.date,
        refreshAt: data.refresh_at,
        sheetItem: {
          id: "wy-daily-" + data.date,
          title: data.title || result.title,
          artist: result.accountName,
          artwork,
          coverImg: artwork,
          description,
          worksNum: musicList.length,
          musicList,
        },
        musicList,
      };
    } catch (error) {
      return {
        ...result,
        state: [401, 403].includes(error?.response?.status) ? "login_required" : "error",
      };
    }
  }

  async function search(query, page, type) {
    if (type === "music") {
      return await searchMusic(query, page);
    }
    if (type === "album") {
      return await searchAlbum(query, page);
    }
    if (type === "artist") {
      return await searchArtist(query, page);
    }
    if (type === "sheet") {
      return await searchMusicSheet(query, page);
    }
    if (type === "lyric") {
      return await searchLyric(query, page);
    }
  }
  async function getMediaSource(musicItem, quality) {
    if (typeof requestMusicUrl !== "function") {
      throw Object.assign(new Error("Configure a music URL source"), {
        code: "authentication_required",
      });
    }
    if (
      musicItem.qualities &&
      Object.keys(musicItem.qualities).length &&
      !musicItem.qualities[quality]
    ) {
      throw new Error(`该歌曲不支持 ${quality} 音质`);
    }
    const result = await requestMusicUrl(musicItem, quality, sdk);
    return typeof result === "string" ? { url: result, quality } : result;
  }
  let activeImport = null;
  function importedSnapshot(entity) {
    if (!entity._bakaImportToken) return null;
    if (
      !activeImport ||
      activeImport.token !== entity._bakaImportToken ||
      activeImport.entity.id !== entity.id ||
      activeImport.expiresAt <= Date.now()
    ) {
      activeImport = null;
      throw Object.assign(new Error("Imported collection expired; import its share link again"), {
        code: "temporary_unavailable",
      });
    }
    return activeImport;
  }
  async function importCollection(url) {
    const imported = await importMusicSheet(url);
    if (!imported || !Array.isArray(imported.musicList) || imported.id == null) {
      throw Object.assign(new Error("The share link did not return a valid collection"), {
        code: "track_unavailable",
      });
    }
    if (imported.musicList.length > 100000) {
      throw Object.assign(new Error("Imported collection exceeds the 100000-track limit"), {
        code: "temporary_unavailable",
      });
    }
    const token = sdk.crypto.randomBytes(16);
    const entity = { ...imported, type: imported.type || "sheet", _bakaImportToken: token };
    delete entity.musicList;
    activeImport = {
      token,
      entity,
      items: imported.musicList,
      expiresAt: Date.now() + 10 * 60 * 1000,
    };
    return entity;
  }

  async function personalPage(r, entity) {
    const key = String(sdk.settings?.wy_user_id || "").trim();
    const site = path => dailyServerUrl(path, sdk.settings || {});
    if (!key) {
      if (entity) throw new Error("请先连接账号");
      return {state:"unconfigured",connectUrl:site("/connect"),items:[],nextCursor:null};
    }
    const scope = sdk.crypto.hash("sha256",sdk.bytes.encode(site("/") + key,"utf8")).slice(0,24);
    const prefix = "library-" + scope + "-";
    const ref = entity ? String(entity.id).slice(prefix.length) : "";
    if (entity && (!String(entity.id).startsWith(prefix) || !/^[A-Za-z0-9_-]{1,128}$/.test(ref))) throw new Error("账号已切换，请刷新歌单");
    const size = Math.min(r.limit || 30,100);
    const binding = prefix + ref + ":" + size + ":";
    const cursor = r.cursor == null ? "" : String(r.cursor);
    const match = cursor.startsWith(binding) && /^(\d+)(?:-([a-f0-9]{24}))?$/.exec(cursor.slice(binding.length));
    const page = r.cursor == null ? 1 : Number(match?.[1]);
    if (r.cursor != null && (!match || page < 2 || page > 10000)) throw new Error("Invalid cursor");
    let revision = match?.[2];
    const offset = (page - 1) * size;
    async function read(path) {
      const url = site(path);
      if (!url.startsWith("https://")) throw new Error("连接需要 HTTPS");
      const headers = {"X-User-Id":key};
      if (entity) headers.Accept = "application/vnd.lyramesh.playlist-snapshot+json";
      const response = await sdk.http.request({method:"GET",url,headers,responseType:"json",timeoutMs:25000});
      if (response.status !== 200 || response.body?.code !== 0) throw new Error("歌单加载失败，请检查连接后重试");
      return response.body.data;
    }
    const sheet = (id,title,artwork,count) => ({type:"sheet",id:prefix + id,title:String(title || "未命名歌单"),
      artwork:artwork || "", ...(count != null ? {worksNum:Number(count)} : {})});
    let rows, total, more;
    const path = "/api/wy/library/playlists?page=" + page + "&size=" + size;
    if (!entity) {
      const data = await read(path);
      rows = data.items.map(x => {
        const direct = x.privacy === 0 && x.specialType === 0;
        return {...sheet((direct ? "public_" : "") + x.id, x.name, x.coverImgUrl, x.trackCount),
          subscribed: !!x.subscribed};
      });
      more = !!data.more;
    } else {
      const id = ref.replace(/^public_/, "");
      if (!/^[1-9]\d*$/.test(id)) throw new Error("请刷新歌单");
      const cacheKey = "wy-index:" + prefix + ref;
      const valid = ids => Array.isArray(ids) && ids.length <= 100000 &&
        ids.every(x => Number.isSafeInteger(x) && x > 0);
      let index, ids;
      if (revision) {
        const saved = JSON.parse(await sdk.storage.get(cacheKey) || "null");
        if (!saved || saved.revision !== revision || saved.expires <= Date.now() || !valid(saved.ids))
          throw new Error("歌单已更新，请刷新");
        index = saved.ids;
      } else if (page === 1 && ref.startsWith("public_")) {
        try {
          const response = await httpGet("https://music.163.com/api/v3/playlist/detail?id=" + id + "&n=0&s=0",
            {headers:{Referer:"https://music.163.com/"},timeout:10000});
          const playlist = response.data?.playlist;
          const list = playlist?.trackIds?.map(x => x.id);
          if (response.data?.code === 200 && valid(list) && list.length === playlist.trackCount &&
              (entity.worksNum == null || list.length === entity.worksNum)) index = list;
        } catch (_) { /* Use the account index when the public index is unavailable. */ }
      }
      if (!index) {
        const data = await read(path + "&id=" + id);
        total = Number(data.total);
        if (data.snapshot === true) {
          if (!valid(data.ids) || data.ids.length !== total) throw new Error("歌单不完整，请刷新");
          index = data.ids;
        } else {
          // Older sites return just the requested page.
          ids = data.ids ?? data.items.map(x => x.id);
        }
      }
      if (index) {
        total = index.length;
        ids = index.slice(offset, offset + size);
        if (page === 1 && total <= size) await sdk.storage.remove(cacheKey);
        if (page === 1 && total > size) {
          revision = sdk.crypto.hash("sha256",sdk.bytes.encode(JSON.stringify(index),"utf8")).slice(0,24);
          const registry = "wy-index-keys";
          const keys = JSON.parse(await sdk.storage.get(registry) || "[]")
            .filter(x => typeof x === "string" && x.startsWith("wy-index:library-") && x !== cacheKey);
          while (keys.length >= 8) await sdk.storage.remove(keys.shift());
          await sdk.storage.set(cacheKey,JSON.stringify({revision,ids:index,expires:Date.now()+3600000}));
          await sdk.storage.set(registry,JSON.stringify([...keys,cacheKey]));
        }
      }
      const tracks = await getValidMusicItems(ids, {strict:true, withQuality:true});
      const byId = new Map(tracks.map(song => [String(song.id), song]));
      rows = ids.map(id => byId.get(String(id))).filter(Boolean);
    }
    if (!Array.isArray(rows) || (total != null && (!Number.isSafeInteger(total) || total < 0))) throw new Error("Invalid playlist page");
    const items = entity ? rows.map(x => ({...x,type:"music"})) : rows;
    if (more == null) more = offset + size < total;
    if (!items.length && more) throw new Error("歌单已更新，请刷新");
    return {items, nextCursor:more ? binding + (page + 1) + (revision ? "-" + revision : "") : null, state:"ready", ...(total == null ? {} : {total})};
  }

  return {
    search,
    identify,
    entity: (entity) =>
      entityKind(entity) === "artist" ? getArtistInfo(entity) : getMusicInfo(entity),
    collection: async (entity) => {
      const snapshot = importedSnapshot(entity);
      if (snapshot) return snapshot.entity;
      if (entityKind(entity) === "artist") return getArtistInfo(entity);
      const result = await (entityKind(entity) === "chart"
        ? getTopListDetail(entity, 1)
        : entityKind(entity) === "album"
          ? getAlbumInfo(entity)
          : getMusicSheetInfo(entity, 1));
      const metadata = result.albumItem || result.sheetItem || result;
      const { musicList, data, isEnd, ...details } = metadata;
      return { ...entity, ...details };
    },
    members: (entity, page, kind) => {
      const snapshot = importedSnapshot(entity);
      if (snapshot)
        return {
          isEnd: true,
          musicList: snapshot.items,
          sheetItem: snapshot.entity,
          total: snapshot.items.length,
        };
      return entityKind(entity) === "artist"
        ? getArtistWorks(entity, page, kind)
        : entityKind(entity) === "chart"
          ? getTopListDetail(entity, page)
          : entityKind(entity) === "album"
            ? getAlbumInfo(entity, page)
            : getMusicSheetInfo(entity, page);
    },
    charts: getTopLists,
    tags: getRecommendSheetTags,
    playlists: getRecommendSheetsByTag,
    hotSearch: getHotSearch,
    personalPage,
    daily: getDailyRecommendations,

    resolve: getMediaSource,
    video: getMvSource,
    lyric: getLyric,
    comments: getMusicComments,
    importSheet: importCollection,
    share: getMusicDetailPageUrl,
  };
}

const handlers = {
  recognition: { identify: async ({ payload }, sdk) => operations(sdk).identify(payload) },
  search: async (request, sdk) =>
    pageResult(
      await operations(sdk).search(request.query, pageNumber(request.cursor), request.kind),
      request,
    ),
  entities: { get: async ({ entity }, sdk) => operations(sdk).entity(entity) },
  collections: {
    get: async ({ entity }, sdk) => operations(sdk).collection(entity),
    members: async (request, sdk) =>
      pageResult(
        await operations(sdk).members(request.entity, pageNumber(request.cursor), request.kind),
        request,
      ),
  },
  discovery: {
    charts: async (request, sdk) => sliceResult(await operations(sdk).charts(), request),
    playlistTags: async (request, sdk) => tagResult(await operations(sdk).tags(), request),
    playlists: async (request, sdk) =>
      pageResult(await operations(sdk).playlists(request.tag, pageNumber(request.cursor)), request),
    hotSearch: async (request, sdk) => sliceResult(await operations(sdk).hotSearch(), request),
    daily: async (request, sdk) => dailyResult(await operations(sdk).daily(), request),
  },
  media: {
    prepare: async ({ entity, quality }) => ({
      protocol: "lx",
      source: "wy",
      musicInfo: {
        ...entity,
        songmid: entity.songmid || entity.hash || entity.copyrightId || entity.id,
      },
      quality,
    }),
    resolve: async ({ entity, quality }, sdk) =>
      operations(sdk).resolve(entity, quality || manifest.supportedQualities[0]),
    video: async ({ entity, quality }, sdk) => operations(sdk).video(entity, quality || "1080p"),
  },
  lyrics: { get: async ({ entity }, sdk) => operations(sdk).lyric(entity) },
  comments: {
    list: async (request, sdk) =>
      commentPageResult(
        await operations(sdk).comments(request.entity, pageNumber(request.cursor), request),
        request,
      ),
  },
  links: {
    resolve: async ({ url }, sdk) => operations(sdk).importSheet(url),
    share: async ({ entity }, sdk) => operations(sdk).share(entity),
  },
};
// Bind every public page cursor to its catalog/account request. Only digests and
// bounded paging state cross the boundary; credentials and entity metadata do not.
function bindPageHandlers() {
  function stable(value) {
    if (Array.isArray(value)) return value.map(stable);
    if (value && typeof value === "object") {
      const result = {};
      for (const key of Object.keys(value).sort()) result[key] = stable(value[key]);
      return result;
    }
    return value;
  }
  for (const capability of manifest.capabilities) {
    if (
      capability !== "search" &&
      capability !== "collections.members" &&
      capability !== "comments.list" &&
      !capability.startsWith("discovery.")
    )
      continue;
    const keys = capability.split(".");
    const key = keys.pop();
    const group = keys.reduce((value, name) => value[name], handlers);
    const handler = group[key];
    group[key] = async (request, sdk) => {
      const entity = request.entity;
      const context = {
        provider: manifest.id,
        version: manifest.version,
        source: manifest.srcUrl,
        capability,
        entity: entity
          ? { id: entity.id, type: entityKind(entity), token: entity._bakaImportToken }
          : null,
        query: request.query,
        kind: request.kind,
        tag:
          request.tag && typeof request.tag === "object" && request.tag.id != null
            ? { id: request.tag.id, digest: request.tag.digest }
            : request.tag,
        sort: capability === "comments.list" ? commentSort(request.sort) : request.sort,
        commentLimit: capability === "comments.list" ? pageLimit(request) : undefined,
        replyContext: capability === "comments.list" ? request.replyContext : undefined,
        context: request.context,
        revision: request.revision,
        sourceRevision: request.sourceRevision,
        accountRevision: request.accountRevision,
        account: sdk.settings || {},
        day: capability === "discovery.daily" ? new Date().toISOString().slice(0, 10) : null,
      };
      const binding = sdk.crypto.hash("sha256", sdk.bytes.encode(JSON.stringify(stable(context))));
      let cursor = null;
      if (request.cursor != null) {
        let value;
        try {
          if (
            typeof request.cursor !== "string" ||
            request.cursor.length > 2048 ||
            !request.cursor.startsWith("v2c:")
          )
            throw new Error();
          value = JSON.parse(request.cursor.slice(4));
          if (!value || value.binding !== binding || typeof value.cursor !== "string")
            throw new Error();
          pageState(value.cursor);
        } catch (_) {
          throw new Error("Provider cursor does not match this request or account");
        }
        cursor = value.cursor;
      }
      const page = await handler({ ...request, cursor }, sdk);
      if (page.nextCursor != null) {
        page.nextCursor = "v2c:" + JSON.stringify({ binding, cursor: page.nextCursor });
      }
      return page;
    };
  }
}
bindPageHandlers();
module.exports = { manifest, handlers };

// Account sheets use an opaque, settings-bound identity. Public collections keep their own protocol.
{
  const api = handlers;
  api.library = { playlists: (r, sdk) => operations(sdk).personalPage(r) };
  const { get, members } = api.collections;
  const personal = r => /^library-[a-f0-9]{24}-/.test(String(r.entity?.id || ""));
  api.collections.get = (r, sdk) => personal(r) ? Promise.resolve(r.entity) : get(r, sdk);
  api.collections.members = (r, sdk) => personal(r) ? operations(sdk).personalPage(r, r.entity) : members(r, sdk);
}
