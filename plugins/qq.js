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
var d={};function f(a){return typeof _unusedNodeBinary!=="undefined"?_unusedNodeBinary.from(a,"base64"):Uint8Array.from(atob(a),function(b){return b.charCodeAt(0)})}var h=new WeakMap;function n(a,b){this.h=a;this.B=b;this.C=!1;this.F=void 0}function q(a){return a.C?a.F:a.h[a.B]}function r(a){this.T=a;this.l=[];this.prototype={}}function u(a,b,c){this.m=a;this.K=b;this.i=c;this.D=null;this.h=[];this.j=3;this.g=0}function w(a){return a.m[a.h[a.g+8]++]}
function x(a,b,c,e,g){for(var l=b.T,k=a.h,m=a.j,v=11+l.v,t=m+v;k.length<t;)k.push(void 0);for(var p=m;p<t;p++)k[p]=void 0;p=m+11;k[m+8]=l.G;k[m+7]=a.g;k[m+0]=g;k[m+10]=e;k[m+6]=b;k[m+2]=v;k[m+5]=p;typeof d.N==="number"&&(k[m+d.N]=t);typeof d.P==="number"&&(k[m+d.P]=l.o);k[m+1]=c;typeof d.u==="number"&&(k[m+d.u]=l.G);typeof d.A==="number"&&(k[m+d.A]=0);a.j=t;if(c){if(l.V){b=l.o-1;for(e=0;e<b;e++)k[p+e]=e<c.length?c[e]:void 0;k[p+b]=c.slice(b)}else for(b=0;b<c.length&&b<l.v;b++)k[p+b]=c[b];l.o<l.v&&
(k[p+l.o]=c)}a.g=m}function y(a,b,c){b=a.h[b+5]+c;c=a.D||(a.D=[]);return c[b]||(c[b]=new n(a.h,b))}function A(a,b,c){b=b??w(a);c=c??w(a);a=a.K[b];if(!c)return a;if(typeof a==="number")return a^c;if(typeof a!=="string")return a;a=f(a);b="";for(var e=0;e<a.length/2;e++)c=c+2654435769|0,b+=String.fromCharCode((a[e*2]|a[e*2+1]<<8)^(c^c>>>13)&65535);return b}function B(a,b){var c=a.D;if(c){var e=a.h;a=b+e[b+2];for(b=e[b+5];b<a;b++)if(e=c[b])e.F=e.h[e.B],e.C=!0,c[b]=void 0}}
function C(a,b,c,e){for(x(a,b,e,c,0);;){c=a.g;b=a.h;e=a.m;var g=b[c+8];if(g>=e.length)break;b[c+8]=g+1;var l=a.m[g];typeof d.u==="number"&&(b[c+d.u]=(b[c+d.u]+1)%e.length);typeof d.A==="number"&&b[c+d.A]++;typeof d.O==="number"&&(b[c+d.O]=l);typeof d.H==="number"&&(b[c+d.H]=b[c+d.H]^g|0);try{a[l]()}catch(k){c=0;for(e=a.g;e;){if((g=b[e+3])&&g.length>0){c=e;break}B(a,e);a.j=e;e=b[e+7];a.g=e}if(!c)throw k;e=b[c+3].pop();g=b[c+5];e.L!==void 0?(b[g+e.L]=k,b[c+8]=e.U):(b[g+e.R]=e.Y,b[g+e.X]=k,b[c+8]=e.S);
a.j=c+b[c+2];a.g=c}if(!a.g)return a.h[0]}}var D=u.prototype;D[35044]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[59559]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};
D[31367]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[19054]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);for(var e=w(this),g={},l=0;l<e;l++){var k=a[b+w(this)],m=a[b+w(this)];g[k]=m}a[b+c]=g};D[14771]=function(){var a=this.h,b=a[this.g+5],c=a[b+w(this)],e=a[b+w(this)];a=a[b+w(this)];Reflect.set(c,e,a)};D[4836]=function(){var a=this.h,b=a[this.g+5],c=A(this,0,3119797905);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+48]=this.i[c]};
D[28731]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};D[26198]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};D[57248]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[9880]=function(){var a=this.h,b=a[this.g+5];a[b+10]=-a[b+10]};
D[57641]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=q(b[a+6].l[w(this)])};D[45290]=function(){var a=this.h;a[a[this.g+5]+40]=11};D[49804]=function(){var a=this.h,b=a[this.g+5],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={set:b,configurable:!0,enumerable:!0};a&&typeof a.get==="function"&&(b.get=a.get);Object.defineProperty(c,e,b)};D[30667]=function(){var a=this.g,b=this.h;b[b[a+5]+4]=b[a+10]};
D[17980]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[42705]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[47910]=function(){for(var a=this.g,b=this.h,c=b[a+5],e=w(this),g=w(this),l=w(this),k=w(this),m=w(this),v=w(this),t=Array(m),p=0;p<m;p++){var I=w(this),J=w(this);t[p]={W:I,I:J}}g=new r({o:l,v:k,G:g,V:v});for(p=0;p<t.length;p++)l=t[p],l.W?g.l.push(y(this,a,l.I)):g.l.push(b[a+6].l[l.I]);var z=this;a=function(K){return function(){return C(new u(z.m,z.K,z.i),K,this==null?z.i:this,Array.prototype.slice.call(arguments))}}(g);h.set(a,g);a.prototype=g.prototype;b[c+e]=a};
D[36790]=function(){for(var a=this.h,b=a[this.g+5],c=w(this),e=w(this),g=Array(e),l=0;l<e;l++)g[l]=a[b+w(this)];a[b+c]=g};D[50427]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[39026]=function(){this.h[this.g+3].pop()};D[2509]=function(){var a=this.h;a[a[this.g+5]+49]=A(this,14,918212776)};
D[47241]=function(){var a=this.h,b=a[this.g+5],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={get:b,configurable:!0,enumerable:!0};a&&typeof a.set==="function"&&(b.set=a.set);Object.defineProperty(c,e,b)};D[58546]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[57888]=function(){var a=this.h,b=a[this.g+5];a[b+46]-=a[b+41]};D[12052]=function(){var a=this.h;throw a[a[this.g+5]+47];};D[35227]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[62677]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[30466]=function(){var a=this.h,b=a[this.g+5];a[b+16]-=a[b+10]};D[39297]=function(){for(var a=this.h,b=a[this.g+5],c=w(this),e=w(this),g={},l=0;l<e;l++){var k=a[b+w(this)],m=a[b+w(this)];g[k]=m}a[b+c]=g};
D[60539]=function(){var a=this.h,b=a[this.g+5];a[b+45]=!a[b+47]};D[58158]=function(){var a=this.h,b=a[this.g+5];a[b+15]=+a[b+15]};D[35340]=function(){var a=this.h,b=a[this.g+5];a[b+13]&=a[b+12]};D[29852]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[55E3]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[5131]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=typeof a[b+w(this)]};D[1694]=function(){var a=this.h,b=a[this.g+5];a[b+49]=a[b+47]!==a[b+7]};D[30050]=function(){var a=this.h,b=a[this.g+5];a[b+46]&=a[b+45]};D[38614]=function(){var a=this.h,b=a[this.g+5],c=A(this,5,2029402815);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+17]=this.i[c]};
D[10336]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[14703]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[57629]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[9391]=function(){var a=this.h,b=a[this.g+5];a[b+5]=a[b+4]>>>a[b+6]};D[35199]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[32973]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=c[1]};D[21126]=function(){var a=this.h,b=a[this.g+5];a[b+48]=a[b+49]!==a[b+11]};
D[3202]=function(){var a=this.h,b=a[this.g+5];a[b+6]=a[b+0]^a[b+10]};D[63444]=function(){var a=this.h,b=a[this.g+5];a[b+7]=a[b+2]<<a[b+6]};D[10615]=function(){var a=this.h;a[a[this.g+5]+39]=241};D[4715]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=b[a+10];e=w(this);b[c+e]=A(this)};D[227]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[44347]=function(){this.h[this.g+8]=1266};D[39027]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[12280]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[19181]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[20332]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[58484]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[22488]=function(){debugger};D[19448]=function(){var a=this.h,b=a[this.g+5];a[b+46]&=a[b+45]};
D[51499]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)]};D[878]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[45112]=function(){var a=this.h,b=a[this.g+5];a[b+12]=-a[b+12]};D[23202]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e<a[b+w(this)]};
D[61136]=function(){var a=this.h,b=a[this.g+5];a[b+11]&=a[b+10]};D[5514]=function(){var a=this.g,b=this.h,c=b[b[a+5]+10];B(this,a);var e=b[a+7],g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};
D[27998]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[36850]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===2557862942)var l=a[b+w(this)];else{l=Array(g);for(var k=0;k<g;k++)l[k]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,l,this.i,c<<1):a[b+c]=e.apply(null,l)};
D[39373]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[30057]=function(){var a=this.h,b=a[this.g+5];a[b+7]=a[b+2]<<a[b+6]};D[38821]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this),w(this)],e=[c[1],c[0],c[2]];c=e[0];e=A(this,e[1],e[2]);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};
D[46783]=function(){var a=this.h,b=a[this.g+5];a[b+48]=a[b+47]};D[63203]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[24164]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[3860]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)]};D[16295]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[46236]=function(){var a=this.h,b=a[this.g+5];a[b+10]+=a[b+16]};
D[11832]=function(){var a=this.g,b=this.h,c=b[b[a+5]+47];B(this,a);var e=b[a+7],g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[10425]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[6492]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=w(this);if(g===2557862942)var l=a[b+w(this)];else{l=Array(g);for(var k=0;k<g;k++)l[k]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,l,Object.create(g.prototype||null),c<<1|1):a[b+c]=Reflect.construct(e,l)};D[35095]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e in a[b+w(this)]};D[60144]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};
D[58984]=function(){var a=this.h,b=a[this.g+5];this.i[A(this)]=a[b+w(this)]};D[61410]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[30529]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[17878]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[6798]=function(){var a=this.h,b=a[this.g+5];a[b+45]=!a[b+47]};D[10447]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[57219]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=b[a+10]};D[26412]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=-a[b+w(this)]};D[57444]=function(){var a=this.h,b=a[this.g+5];a[b+47]=a[b+48]};D[48291]=function(){var a=this.h,b=a[this.g+5];a[b+48]=a[b+1][a[b+8]]};D[50916]=function(){var a=this.g,b=this.h;b[b[a+5]+5]=q(b[a+6].l[0])};
D[17488]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===2557862942)var l=a[b+w(this)];else{l=Array(g);for(var k=0;k<g;k++)l[k]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,l,this.i,c<<1):a[b+c]=e.apply(null,l)};D[65149]=function(){var a=this.h,b=a[this.g+5];a[b+47]=a[b+1][a[b+6]]};D[7434]=function(){var a=this.h,b=a[this.g+5];a[b+10]=+a[b+10]};
D[64624]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[38799]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this),g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];c=b[c+w(this)];B(this,a);e=b[a+7];g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[60557]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[31358]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]|a[b+c[2]]};D[58635]=function(){var a=this.g,b=this.h;b[b[a+5]+2]=b[a+10]};D[62260]=function(){var a=this.h,b=a[this.g+5];a[b+12]=a[b+5]<a[b+13]};D[53485]=function(){var a=this.h,b=a[this.g+5];a[b+15]=a[b+13]|a[b+16]};D[6856]=function(){var a=this.h,b=a[this.g+5];a[b+50]=a[b+48]!==a[b+49]};
D[18752]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[22613]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=Math.pow(e,a[b+w(this)])};D[24024]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[53605]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};D[25597]=function(){var a=this.h,b=a[this.g+5];a[b+49]=typeof a[b+48]};D[11223]=function(){var a=this.h,b=a[this.g+5];a[b+16]*=a[b+15]};D[736]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[34863]=function(){var a=this.g,b=this.h;b[b[a+5]+5]=b[a+10]};D[52039]=function(){var a=this.h,b=a[this.g+5];a[b+50]=a[b+47]!==a[b+49]};D[28491]=function(){this.h[this.g+8]=w(this)};D[19333]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)],l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[12873]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=!a[b+w(this)]};D[39442]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e==a[b+w(this)]};D[49864]=function(){var a=this.h,b=a[this.g+5],c=w(this);w(this);a[b+c]=void 0};D[5794]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[35229]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=b[c+w(this)];c=b[c+w(this)];B(this,a);e=b[a+7];var g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};
D[21183]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)],l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};D[60288]=function(){var a=this.h,b=a[this.g+5];Reflect.set(a[b+10],a[b+2],a[b+11])};D[48053]=function(){var a=this.h,b=a[this.g+5];a[b+14]=a[b+7]<a[b+3]};
D[62875]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[13789]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[52189]=function(){var a=this.h,b=a[this.g+5];a[b+48]=a[b+49]};D[29940]=function(){var a=this.h,b=a[this.g+5],c=A(this,1,2585392201);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+47]=this.i[c]};
D[10148]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[1199]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this),g=b[c+w(this)],l=w(this);g.M>=g.J.length?b[a+8]=l:b[c+e]=g.J[g.M++]};D[32149]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[45071]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[10823]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>a[b+w(this)]};D[62658]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=a[b+c[1]]};D[28497]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this),w(this)];c=[c[0],c[2],c[1]];a[b+c[0]]=A(this,c[1],c[2])};D[16619]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[29616]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=delete e[g]};D[20918]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};D[29038]=function(){for(var a=w(this),b=w(this),c=w(this),e=w(this)^a|0,g=b;g<c;g++)e=e+2654435769|0,this.m[a+(g-b)]=(this.m[g]^e^e>>>13)>>>0};
D[64874]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};D[12683]=function(){var a=this.g,b=this.h;b[a+8]=b[b[a+5]+41]};D[37020]=function(){var a=this.h,b=a[this.g+5];a[b+47]=a[b+20]+a[b+49]};D[39212]=function(){var a=this.g,b=this.h;b[a+8]=b[b[a+5]+w(this)]};D[42643]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e<=a[b+w(this)]};
D[56621]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=w(this)};D[19403]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[41831]=function(){var a=this.g,b=this.h,c=b[b[a+5]+52];B(this,a);var e=b[a+7],g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};
D[57265]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[54955]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[45181]=function(){var a=this.h,b=a[this.g+5],c=A(this,41,1051610117);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+10]=this.i[c]};D[19290]=function(){var a=this.g,b=this.h,c=b[a+3];c||(b[a+3]=c=[]);c.push({S:w(this),R:w(this),X:w(this),Y:w(this)})};
D[12474]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e*a[b+w(this)]};D[14210]=function(){var a=this.h,b=a[this.g+5];a[b+11]-=a[b+6]};D[18940]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[51056]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[65060]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this)};
D[14655]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[63006]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[16065]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>a[b+w(this)]};
D[60976]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=!a[b+w(this)]};D[31465]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);a=b[a+6].l[e];b=b[c+w(this)];a.C?a.F=b:a.h[a.B]=b};D[27835]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[63994]=function(){this.h[this.g+8]=1127};
D[64900]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[29412]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=b[a+10]};
D[45764]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};D[15577]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[57748]=function(){var a=this.h;throw a[a[this.g+5]+w(this)];};D[16387]=function(){var a=this.g,b=this.h;b[b[a+5]+36]=q(b[a+6].l[0])};D[3064]=function(){var a=this.h,b=a[this.g+5];a[b+48]=a[b+47]+a[b+22]};D[17690]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[37478]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[14126]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e&a[b+w(this)]};D[29061]=function(){var a=this.h,b=a[this.g+5];a[b+48]=a[b+1][a[b+10]]};
D[41146]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this),w(this)];c=[c[1],c[0],c[2]];a[b+c[0]]=a[b+c[1]][a[b+c[2]]]};D[51422]=function(){var a=this.g,b=this.h;b[a+8]=b[b[a+5]+6]};D[22948]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e%a[b+w(this)]};D[54696]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e instanceof a[b+w(this)]};D[21311]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this),g=w(this);b[c+e]||(b[a+8]=g)};
D[42147]=function(){var a=this.h,b=a[this.g+5];a[b+45]=!a[b+48]};D[53883]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};D[60940]=function(){var a=this.h,b=a[this.g+5];a[b+46]*=a[b+45]};D[27022]=function(){var a=this.h,b=a[this.g+5];a[b+47]=!a[b+1]};
D[38127]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};D[38241]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[27301]=function(){var a=this.h,b=a[this.g+5];a[b+6]=~a[b+0]};D[60223]=function(){var a=this.g,b=this.h,c=b[b[a+5]+21];B(this,a);var e=b[a+7],g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[15766]=function(){var a=this.g,b=this.h;b[b[a+5]+1]=b[a+10]};D[1393]=function(){var a=this.h,b=a[this.g+5];a[b+5]=a[b+47]};D[44489]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e===a[b+w(this)]};
D[38384]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=+a[b+w(this)]};D[15107]=function(){var a=this.h,b=a[this.g+5];a[b+6]=a[b+1]|a[b+7]};D[47778]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[56714]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>=a[b+w(this)]};
D[26255]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};D[23541]=function(){var a=this.g,b=this.h;b[a+8]=b[b[a+5]+10]};
D[54646]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[1322]=function(){var a=this.h;a[a[this.g+5]+10]=A(this,4,0)};D[45627]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[41213]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[23319]=function(){this.h[this.g+8]=825};D[25534]=function(){var a=this.h,b=a[this.g+5];a[b+12]=+a[b+12]};D[19411]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[4705]=function(){var a=this.g,b=this.h;b[a+8]=b[b[a+5]+9]};
D[15385]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[5446]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[47715]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[2011]=function(){var a=this.h,b=a[this.g+5];a[b+16]=a[b+18]<<a[b+15]};
D[30750]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);e=a[b+w(this)];var g=a[b+w(this)],l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};D[15513]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e!==a[b+w(this)]};
D[47204]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this)};D[54941]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)]};D[56693]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this)};
D[53253]=function(){var a=this.h,b=a[this.g+5];a[b+14]=a[b+15]|a[b+16]};D[42233]=function(){var a=this.h;a[a[this.g+5]+5]=A(this,40,3484026380)};D[57334]=function(){var a=this.h,b=a[this.g+5];a[b+45]=+a[b+45]};D[11999]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[15610]=function(){var a=this.h,b=a[this.g+5];a[b+5]=a[b+1]>>>a[b+4]};
D[31472]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e!=a[b+w(this)]};D[57659]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=A(this)};D[16368]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[53906]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[64658]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[42444]=function(){this.h[this.g+8]=968};D[22659]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[60356]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[10252]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=[];if(e!==null&&e!==void 0){var l=Object.create(null);for(e=Object(e);e!==null;){for(var k=Object.getOwnPropertyNames(e),m=0;m<k.length;m++){var v=k[m];if(!(v in l)){l[v]=!0;var t=Object.getOwnPropertyDescriptor(e,v);t&&t.enumerable&&g.push(v)}}e=Object.getPrototypeOf(e)}}a[b+c]={J:g,M:0}};D[9766]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this)};
D[38875]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]&a[b+c[2]]};D[59019]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[18757]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=A(this);c=b[c+w(this)];B(this,a);e=b[a+7];var g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[62112]=function(){var a=this.h,b=a[this.g+5];a[b+4]=a[b+1]<<a[b+7]};D[51277]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=~a[b+w(this)]};
D[42106]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this),w(this)];c=[c[2],c[1],c[0]];a[b+c[0]]=a[b+c[1]]!==a[b+c[2]]};D[3430]=function(){var a=this.h,b=a[this.g+5];a[b+45]=-a[b+45]};D[47168]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this)};
D[21695]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[43691]=function(){var a=this.h,b=a[this.g+5];a[b+41]+=a[b+46]};D[40641]=function(){var a=this.h,b=a[this.g+5];a[b+14]=a[b+1]>>>a[b+15]};
D[29009]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);e=Object.prototype.hasOwnProperty.call(this.i,e)?this.i[e]:void 0;a[b+c]=typeof e};D[8190]=function(){var a=this.h;a[a[this.g+5]+38]=606931949};D[4519]=function(){var a=this.h,b=a[this.g+5];a[b+15]=a[b+1]^a[b+14]};D[42841]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[4533]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[31910]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e/a[b+w(this)]};D[8524]=function(){var a=this.h;a[a[this.g+5]+49]=A(this,39,4083353693)};D[45740]=function(){var a=this.h,b=a[this.g+5];a[b+6]=a[b+1]|a[b+7]};
D[15104]=function(){var a=this.g,b=this.h,c=b[b[a+5]+w(this)];B(this,a);var e=b[a+7],g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[6172]=function(){var a=this.h;a[a[this.g+5]+40]=6};
D[53372]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=A(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[38369]=function(){var a=this.h,b=a[this.g+5];a[b+47]=a[b+1][a[b+9]]};D[64628]=function(){var a=this.h,b=a[this.g+5];a[b+18]=a[b+0]===a[b+17]};
D[30890]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};D[30189]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);a[b+c]=a[b+w(this)]};D[23470]=function(){var a=this.h,b=a[this.g+5],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=!a[b+c[1]]};D[26467]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this),g=w(this);b[c+e]&&(b[a+8]=g)};
D[59431]=function(){var a=this.g,b=this.h,c=b[a+5],e=w(this);b[c+e]=A(this);e=w(this);var g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];c=b[c+w(this)];B(this,a);e=b[a+7];g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[65498]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=a[b+w(this)]};D[7574]=function(){var a=this.h,b=a[this.g+5];a[b+4]=a[b+1]^a[b+5]};
D[24900]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===2557862942)var l=a[b+w(this)];else{l=Array(g);for(var k=0;k<g;k++)l[k]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,l,this.i,c<<1):a[b+c]=e.apply(null,l)};D[56587]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[11703]=function(){var a=this.g,b=this.h,c=b[a+5],e=[w(this)];c=b[c+e[0]];B(this,a);e=b[a+7];var g=b[a+0];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+10]);for(var l=a+b[a+2],k=a;k<l;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+5]+(g>>1):0]=c};D[58333]=function(){var a=this.g,b=this.h,c=b[a+3];c||(b[a+3]=c=[]);c.push({U:w(this),L:w(this)})};
D[45086]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[10001]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=w(this);if(g===2557862942)var l=a[b+w(this)];else{l=Array(g);for(var k=0;k<g;k++)l[k]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,l,this.i,c<<1):a[b+c]=e.apply(null,l)};
D[12319]=function(){var a=this.h,b=a[this.g+5];a[b+13]-=a[b+9]};D[59340]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];g=a[b+w(this)];var l=w(this);if(l===2557862942)var k=a[b+w(this)];else{k=Array(l);for(var m=0;m<l;m++)k[m]=a[b+w(this)]}(l=g&&h.get(g))?x(this,l,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[24598]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=A(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[28962]=function(){var a=this.h,b=a[this.g+5];a[b+15]=a[b+18]^a[b+8]};D[12321]=function(){var a=this.h,b=a[this.g+5],c=w(this);a[b+c]=A(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=A(this)};
D[44823]=function(){var a=this.h,b=a[this.g+5],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[20889]=function(){var a=this.h,b=a[this.g+5];a[b+5]=a[b+8]>>>a[b+4]};var E=globalThis;typeof window!=="undefined"&&(E.window=window,E.document=typeof document!=="undefined"?document:void 0);typeof module!=="undefined"&&(E.module=module,E.exports=typeof exports!=="undefined"?exports:void 0);
for(var F=f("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"),G=
new Uint32Array(F.length/4),H=0;H<G.length;H++)G[H]=(F[H*4]|F[H*4+1]<<8|F[H*4+2]<<16|F[H*4+3]<<24)>>>0;
C(new u(G,["RhF8+Q1noasbP55K","zaydUwPH9kw=",-1162834638,-1660514093,void 0,"Wg16hWU7Z69jG3ln","Ig1QhV81V69IYw==","2kCgyOlf4yuAoBcY","hIoKcYeZNSE=","","24rfHce1wzIWnofj","vVIXx5ZDA0/30vNl","4TbynfIN6/bLGpevEzvjVt/NxX3DxtlS","jusKX8Eq0bH9WcbCMHe70xKvgCI=",918212777,181091054,-1333631720,1955594520,83824819,1805653235,"jegmcL6JMQA=","uFMf1oqiBC4=",-389086826,-871610666,-1023678183,-931814059,-1204813321,-371895914,-1414626601,500788856,-228759859,780855770,-1019394587,-1713582221,-51820854,-1143244285,
-1442303858,-139972440,986687723,-211609827,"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",
"9yLy5/pz6o7eAu651TH1muPmhGs="],E),new r({o:0,v:12,G:0}),void 0,null);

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
  sourceId: "qq.v1",
  id: "cc.baka.qq",
  name: "QQ音乐",
  version: "1.2.3",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  cacheControl: "no-cache",
  primaryKey: ["id", "songmid"],
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  supportedQualities: [
    "128k",
    "320k",
    "flac",
    "flac24bit",
    "hires",
    "atmos",
    "atmos_plus",
    "master",
  ],
  supportedVideoQualities: ["360p", "480p", "720p", "1080p", "4k"],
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
      key: "qq_user_id",
      name: "用户 ID",
      hint: "前往所选服务的 /connect 扫码连接 QQ 音乐，复制用户 ID 后填入。此 ID 由本站生成，不是 QQ 号。每日推荐无需审核。",
    },
    { key: "daily_server", name: "每日推荐与歌单服务域名", hint: "留空使用 mc.vsaa.cn，也可选 ms.xianyumusic.cn、qm.xww.ccwu.cc 或 qz.xisb.cn。支持域名或 HTTPS 地址，末尾可带 /。请使用签发连接码的服务。" },
  ],
  hints: {
    importMusicSheet: [
      "QQ音乐APP：自建歌单-分享-分享到微信好友/QQ好友；然后点开并复制链接，直接粘贴即可",
      "H5：复制URL并粘贴，或者直接输入纯数字歌单ID即可",
      "导入时间和歌单大小有关，请耐心等待",
    ],
  },
};

function qqArtworkUrl(value, original = false) {
  if (typeof value !== "string") return value;
  const match = /^(?:https?:)?\/\/(y\.gtimg\.cn|qpic\.y\.qq\.com|music-file\.y\.qq\.com)(\/[^#]*)(#.*)?$/i.exec(value);
  if (!match) return value;
  const host = match[1].toLowerCase();
  let tail = match[2];
  if (host === "y.gtimg.cn" && original) {
    tail = tail.replace(/^(\/music\/photo_new\/T(?:001|002|011))R\d+x\d+(M000)/, "$1$2");
  } else if (host === "y.gtimg.cn") {
    tail = tail.replace(/^(\/music\/photo_new\/T001)R(\d+)x(\d+)(M000)/,
      (whole, prefix, width, height, suffix) => width === height && Number(width) < 800
        ? prefix + "R800x800" + suffix : whole);
  } else if (host === "qpic.y.qq.com") {
    tail = tail.replace(/^(\/music_cover\/[^?#]+\/)(\d+)(?=[?#]|$)/,
      (whole, prefix, size) => Number(size) < (original ? 1000 : 600)
        ? prefix + (original ? "1000" : "600") : whole);
  } else if (tail.startsWith("/songlist/") && original) {
    const question = tail.indexOf("?");
    if (question >= 0) {
      const query = tail.slice(question + 1).split("&").filter(part => !/^imageView2(?:\/|$)/.test(part));
      tail = tail.slice(0, question) + (query.length ? "?" + query.join("&") : "");
    }
  } else if (tail.startsWith("/songlist/")) {
    tail = tail.replace(/([?&]imageView2\/\d+\/w\/)(\d+)(\/h\/)(\d+)(?=[/&?#]|$)/,
      (whole, prefix, width, separator, height) => width === height && Number(width) < 800
        ? prefix + "800" + separator + "800" : whole);
  }
  return "https://" + host + tail + (match[3] || "");
}
function qqArtworkEntity(value, original = false) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  let result = value;
  for (const key of ["avatar", "artwork"]) {
    const normalized = qqArtworkUrl(value[key], original);
    if (normalized !== value[key]) result = { ...result, [key]: normalized };
  }
  if (Array.isArray(value.singerList)) {
    const singers = value.singerList.map(singer => qqArtworkEntity(singer));
    if (singers.some((singer, index) => singer !== value.singerList[index]))
      result = { ...result, singerList: singers };
  }
  return result;
}
function qqArtworkResult(value, original = false) {
  let result = qqArtworkEntity(value, original);
  if (!result || typeof result !== "object" || Array.isArray(result)) return result;
  for (const key of ["entity", "sheetItem", "albumItem", "artistItem"]) {
    if (result[key]) {
      const entity = qqArtworkEntity(result[key], true);
      if (entity !== result[key]) result = { ...result, [key]: entity };
    }
  }
  for (const key of ["items", "pinned"]) {
    if (Array.isArray(result[key])) {
      const items = result[key].map(item => qqArtworkEntity(item));
      if (items.some((item, index) => item !== result[key][index]))
        result = { ...result, [key]: items };
    }
  }
  return result;
}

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
          ? pageCursor(result.nextPage || state.upstreamPage + 1, 0)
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


function commentImages(value) {
  if (!Array.isArray(value)) return [];
  return value.flatMap(image => {
    if (!image || typeof image !== "object") return [];
    const url = commentImageUrl(image.url);
    if (!url) return [];
    const result = { url };
    const thumbnailUrl = commentImageUrl(image.thumbnailUrl);
    if (thumbnailUrl) result.thumbnailUrl = thumbnailUrl;
    for (const key of ["width", "height"]) {
      const size = image[key];
      if ((typeof size === "number" || typeof size === "string") && String(size).trim() &&
          Number.isSafeInteger(Number(size)) && Number(size) > 0) result[key] = Number(size);
    }
    return [result];
  });
}
function commentImageUrl(value) {
  if (typeof value !== "string") return "";
  const url = value.trim().replace(/^\/\//, "https://");
  return /^https?:\/\/(?:\[[0-9a-f:]+\]|[^/?#\s:@]+)(?::\d+)?(?:[/?#][^\s]*)?$/i.test(url) ? url : "";
}
function qqCommentImages(item) {
  const size = typeof item.PicSize === "string" ? item.PicSize.match(/^(\d+)x(\d+)$/) : null;
  return commentImages([{ url: item.Pic, width: size?.[1], height: size?.[2] }]);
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
  return { v: 1, provider: "cc.baka.qq", entityId: entity.id, rootId: String(rootId) };
}
function commentRoot(entity, context) {
  if (context == null) return null;
  if (typeof context !== "object" || Array.isArray(context) || context.v !== 1 ||
      context.provider !== "cc.baka.qq" || context.entityId !== entity.id ||
      typeof context.rootId !== "string" || !/^[A-Za-z0-9_!.*-]{1,256}$/.test(context.rootId) ||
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
  function signedMusicuUrl(url, body) {
    if (!/^https?:\/\/[^/?#]+\/cgi-bin\/musicu\.fcg(?:[?#]|$)/i.test(url)) return url;
    const hashAt = url.indexOf("#");
    const fragment = hashAt < 0 ? "" : url.slice(hashAt);
    const base = hashAt < 0 ? url : url.slice(0, hashAt);
    const questionAt = base.indexOf("?");
    const path = questionAt < 0 ? base : base.slice(0, questionAt);
    const pairs = questionAt < 0 ? [] : base.slice(questionAt + 1).split("&").filter(Boolean);
    let payload = body;
    if (payload == null) {
      const data = pairs.find(pair => decodeURIComponent(pair.split("=", 1)[0]) === "data");
      if (data) payload = decodeURIComponent(data.slice(data.indexOf("=") + 1).replace(/\+/g, " "));
    }
    if (typeof payload !== "string" || !payload.length)
      throw new Error("QQ RPC request has no signable JSON data");
    const unsigned = pairs.filter(pair => decodeURIComponent(pair.split("=", 1)[0]) !== "sign");
    unsigned.push("sign=" + encodeURIComponent(zzcSign(payload)));
    return path + "?" + unsigned.join("&") + fragment;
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
    request.url = signedMusicuUrl(request.url, request.body);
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

  const pageSize = 20;

  const searchTypeMap = {
    0: "song",
    2: "album",
    1: "singer",
    3: "songlist",
    7: "song",
    12: "mv",
  };

  const headers = {
    referer: "https://y.qq.com",
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
    Cookie: "uin=",
  };

  const mobileSearchHeaders = {
    "User-Agent": "QQMusic 14090508(android 12)",
  };

  const SIGN_PART_1_INDEXES = [23, 14, 6, 36, 16, 40, 7, 19];
  const SIGN_PART_2_INDEXES = [16, 1, 32, 12, 19, 27, 8, 5];
  const SIGN_SCRAMBLE_VALUES = [
    89, 39, 179, 150, 218, 82, 58, 252, 177, 52, 186, 123, 120, 64, 242, 133, 143, 161, 121, 179,
  ];

  const typeMap = {
    m4a: {
      s: "C400",
      e: ".m4a",
    },
    128: {
      s: "M500",
      e: ".mp3",
    },
    320: {
      s: "M800",
      e: ".mp3",
    },
    ape: {
      s: "A000",
      e: ".ape",
    },
    flac: {
      s: "F000",
      e: ".flac",
    },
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

  const videoQualityLevels = [
    { filetype: 10, quality: "360p", height: 360 },
    { filetype: 20, quality: "480p", height: 480 },
    { filetype: 30, quality: "720p", height: 720 },
    { filetype: 40, quality: "1080p", height: 1080 },
    { filetype: 50, quality: "4k", height: 2160 },
  ];

  function parseQualities(file) {
    if (!file) return {};

    const qualities = {};
    if (file.size_128mp3 && file.size_128mp3 !== 0) {
      qualities["128k"] = { size: file.size_128mp3, bitrate: 128000 };
    }
    if (file.size_320mp3 && file.size_320mp3 !== 0) {
      qualities["320k"] = { size: file.size_320mp3, bitrate: 320000 };
    }
    if (file.size_flac && file.size_flac !== 0) {
      qualities["flac"] = { size: file.size_flac, bitrate: 1411000 };
    }
    if (file.size_hires && file.size_hires !== 0) {
      qualities["hires"] = { size: file.size_hires, bitrate: 1536000 };
    }
    if (["number", "string"].includes(typeof file.size_dolby) &&
        Number.isFinite(Number(file.size_dolby)) && Number(file.size_dolby) > 0) {
      qualities["dolby"] = { size: file.size_dolby, bitrate: 1411000 };
    }
    // size_new: master / atmos / atmos_plus / vinyl / …
    if (file.size_new && file.size_new[0] !== 0) {
      qualities["master"] = { size: file.size_new[0], bitrate: 2304000 };
    }
    if (file.size_new && file.size_new[1] !== 0) {
      qualities["atmos"] = { size: file.size_new[1], bitrate: 1411000 };
    }
    if (file.size_new && file.size_new[2] !== 0) {
      qualities["atmos_plus"] = { size: file.size_new[2], bitrate: 1411000 };
    }
    if (file.size_new && file.size_new[4] !== 0) {
      qualities["vinyl"] = { size: file.size_new[4], bitrate: 2500000 };
    }
    return qualities;
  }

  function normalizeQqPmid(value) {
    return typeof value === "string" && value.trim() ? value.trim() : "";
  }

  function getQqCoverUrl(prefix, pmid, size = 800) {
    const id = normalizeQqPmid(pmid);
    if (!id) return undefined;
    const sizePart = size ? `R${size}x${size}` : "";
    return `https://y.gtimg.cn/music/photo_new/${prefix}${sizePart}M000${id}.jpg`;
  }

  function getQqSongCoverPmid(track) {
    if (!track) return "";

    // QQ 音乐客户端将单曲独立封面 pmid 用 T062 前缀拼图。
    // musicu.fcg/search 返回中这个值通常落在 vs[1]；为空时才回退专辑封面。
    if (Array.isArray(track.vs)) {
      const vsPmid = normalizeQqPmid(track.vs[1]);
      if (vsPmid) return vsPmid;
    }

    return (
      normalizeQqPmid(track.radio_pmid) ||
      normalizeQqPmid(track.radioPmid) ||
      normalizeQqPmid(track.album_mv_pic_mid) ||
      normalizeQqPmid(track.albumMvPicMid) ||
      normalizeQqPmid(track.albumMVPicMid) ||
      normalizeQqPmid(track.album_mv_pmid)
    );
  }

  function buildQqArtwork(track, size = 800) {
    const songCoverPmid = getQqSongCoverPmid(track);
    if (songCoverPmid) return getQqCoverUrl("T062", songCoverPmid, size);

    const album = (track && track.album) || {};
    const albumPmid =
      normalizeQqPmid(album.pmid) ||
      normalizeQqPmid(album.pMid) ||
      normalizeQqPmid(album.picMid) ||
      normalizeQqPmid(track && track.albumpmid) ||
      normalizeQqPmid(track && track.albumPmid) ||
      normalizeQqPmid(album.mid) ||
      normalizeQqPmid(track && track.albummid) ||
      normalizeQqPmid(track && track.albumMid);
    if (albumPmid) return getQqCoverUrl("T002", albumPmid, size);

    const singers = (track && (track.singer || track.singers)) || [];
    const singer = singers[0] || {};
    const singerPmid =
      normalizeQqPmid(singer.pmid) ||
      normalizeQqPmid(singer.pMid) ||
      normalizeQqPmid(singer.picMid) ||
      normalizeQqPmid(singer.mid) ||
      normalizeQqPmid(track && track.singermid);
    return singerPmid ? getQqCoverUrl("T001", singerPmid, 300) : undefined;
  }

  // 备注：QQ 的 musicu.fcg 接口中，comm.ct 决定 file（音质）字段的完整度。
  // ct 19 = QQ 客户端，会下发完整的 size_hires / hires_sample / hires_bitdepth；
  // ct 24 = web 端，同一接口会把 hires 抹成 0（size_flac 等不受影响）。
  // 因此所有需要逐曲音质的接口（专辑、歌手歌曲、歌单、排行榜）都必须用 ct 19。
  const TRACK_QUALITY_COMM = { ct: 19, cv: 1859 };

  const identify = (function(globalThis){var cDVPWQh,__globalObject,__TextDecoder,__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr;function H1dynm(cDVPWQh){var __globalObject=(cDVPWQh|0x0)^0x9e3779b9,__TextDecoder=0x243f6a88|0x0,__Uint8Array=0x6a09e667|0x0,__Buffer;for(__Buffer=0x0;__Buffer<0x13;__Buffer++){Wi8wGO(__globalObject=__globalObject+(__TextDecoder<<0x7^__TextDecoder>>>0x3)+__Uint8Array|0x0,__globalObject=__globalObject^__globalObject>>>0xf|0x0,__globalObject=__globalObject+(__globalObject<<0xb)|0x0,__TextDecoder=__TextDecoder^(__globalObject<<0x4)+(__globalObject>>>0x9)+__Uint8Array|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x6)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__Uint8Array=__Uint8Array+0x7f4a7c15|0x0)}Wi8wGO(__globalObject=__globalObject^__TextDecoder|0x0,__globalObject=__globalObject+(__globalObject<<0x3)|0x0,__globalObject=__globalObject^__globalObject>>>0xb|0x0,__globalObject=__globalObject+(__globalObject<<0xf)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x7)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0x11|0x0);return(__globalObject>>>0x0)*0x100000+(__TextDecoder>>>0xc)}var VxQRm1c=[-0x2dc,-0x2c6,0x371,0x81,-0xa3,0xc,0x204,0x27e,0x81,0x2a,0x327,0x228,0x8c,-0x2b,0x16e,0x6a,-0x263,-0x1dd,0x3c7,-0x1c6,0x345,0x28f,-0xe8,-0x2f7,-0x49,-0x35c,-0x1e4,0x246,-0x20a,-0x2fb,0x5c,-0x39d,0x83,0x218,-0xc7,0x1c3,-0x13c,0x15c,0x22,-0x39e,-0x167,0xfa,0xff,0x84,-0x204,0x18,0x397,0xbe,0x283,0x3f,0x27e,-0x1b1,0x2af,-0x214,0x1f4,0x3a0,0x291,0x336,0xdf,0x14c,-0x86,0x1f4,-0x272,-0x3d9,0x3cf,0x353,0x2a5,-0x293,0x23b,-0xcf,-0xe5,-0x120,0xc1,0x297,-0x2b5,0x292,-0x8e,0x1dc,0x170,0xc8,-0x149,-0x303,0x390,0x3b6,-0x356,0x63,0x1ee,0xe,-0x22e,-0xd5,-0x5,-0x5a,-0xe7,0x364,0x40,0x340,0x193,0x3ba,-0x331,0x3a1,-0x15d,0x276,0x63,-0x101,-0x3e6,-0x249,0x1e5,-0x2d2,0x88,0x255],ezG3OQ="\x58\x4e\x7c\x2f\x79\x5d\x22\x2f\x20\x79\x5a\x76\x43\x7b\x3a\x57\x51\x69\x62\x55\x75\x60\x59\x4a\x73\x56\x63\x44\x60\x76\x65\x5c\x51\x77\x76\x5c\x2c\x76\x7b\x22\x64\x51\x45\x69\x69\x6b\x41\x69\x47\x37\x53\x27\x49\x43\x20\x54\x5e\x2a\x34\x3a\x3b\x66\x56\x3d\x70\x37\x7a\x31\x69\x27\x34\x57\x3b\x7b\x35\x3d\x2a\x4a\x6c\x78\x47\x4f\x5e\x7b\x3f\x26\x3c\x68\x6a\x45\x54\x73\x5f\x28\x6f\x69\x5b\x42\x30\x29\x35\x6c\x6e\x31\x5a\x52\x40\x54\x61\x4c\x3e\x6e\x51\x67\x3b\x65\x70\x3a\x52\x3f\x5a\x79\x69\x3e\x6c\x37\x75\x2b\x63\x67\x39\x49\x64\x49\x72\x3d\x6d\x61\x74\x62\x78\x30\x59\x66\x3c\x5e\x6b\x77\x4b\x63\x34\x4f\x66\x54\x5e\x2c\x2d\x2d\x41\x48\x75\x47\x3f\x47\x6b\x22\x21\x62\x75\x4d\x6f\x26\x20\x65\x5a\x6f\x4c\x2e\x3e\x32\x2e\x6a\x42\x49\x68\x29\x6d\x3d\x79\x58\x72\x7d\x66\x3c\x65\x3d\x2d\x35\x27\x22\x45\x73\x63\x24\x5b\x4f\x6f\x4a\x5b\x2b\x27\x5b\x51\x70\x21\x4e\x7d\x7a\x3f\x62\x76\x6b\x20\x42\x58\x7a\x52\x23\x75\x4b\x4f\x6b\x61\x52\x6f\x4f\x33\x22\x56\x62\x5d\x76\x7d\x4c\x55\x25\x60\x67\x7b\x5e\x39\x74\x7c\x6e\x36\x5e\x49\x3a\x73\x2a\x4a\x45\x54\x38\x7a\x2f\x67\x55\x6e\x39\x7c\x44\x51\x6d\x23\x3a\x38\x5c\x78\x38\x50\x4a\x62\x7b\x30\x21\x6f\x40\x77\x20\x6d\x61\x27\x2c\x55\x4e\x21\x65\x31\x4c\x35\x2d\x3b\x6d\x4c\x6e\x5b\x69\x68\x6b\x31\x56\x2c\x63\x56\x42\x39\x33\x25\x44\x29\x44\x65\x51\x21\x71\x38\x31\x66\x31\x55\x50\x2a\x55\x79\x2b\x25\x2c\x53\x5f\x57\x52\x38\x3c\x3f\x70\x53\x5f\x43\x57\x51\x68\x31\x63\x2c\x32\x37\x22\x79\x60\x3e\x48\x44\x70\x6c\x35\x3a\x28\x7e\x3e\x29\x3e\x34\x68\x39\x29\x4b\x24\x2e\x3c\x77\x68\x48\x6a\x6a\x6d\x43\x48\x62\x7a\x53\x5d\x57\x5c\x3a\x76\x57\x29\x26\x2b\x25\x43\x63\x78\x7e\x73\x44\x7c\x30\x4a\x5f\x56\x69\x7b\x73\x37\x6d\x2d\x33\x6e\x68\x3b\x5f\x2c\x50\x7e\x6f\x21\x54\x2c\x4c\x2e\x7b\x60\x69\x60\x74\x7e\x63\x5e\x4c\x2e\x30\x70\x60\x50\x50\x6f\x64\x2c\x2e\x53\x69\x68\x72\x7d\x6d\x46\x7b\x77\x75\x6b\x30\x7c\x61\x34\x76\x7d\x79\x21\x70\x63\x4c\x6a\x42\x30\x2b\x6d\x46\x7c\x5f\x48\x36\x78\x2c\x68\x62\x55\x7d\x67\x61\x7b\x41\x5b\x3e\x78\x44\x44\x55\x54\x3d\x4b\x71\x3c\x31\x35\x62\x2c\x26\x42\x2e\x3f\x28\x26\x25\x74\x66\x4c\x52\x4a\x7b\x56\x6b\x20\x65\x56\x26\x3a\x46\x72\x3b\x7e\x37\x5f\x36\x4c\x52\x5d\x41\x20\x5e\x79\x5a\x5a\x5e\x67\x42\x4a\x3d\x62\x5d\x31\x7e\x26\x20\x6c\x73\x5e\x79\x74\x69\x22\x2b\x5a\x42\x20\x65\x4c\x2a\x51\x3c\x38\x76\x2f\x54\x38\x3b\x7d\x61\x21\x38\x2c\x6c\x20\x54\x27\x6d\x25\x5c\x5d\x77\x2e\x22\x27\x5c\x57\x3b\x77\x5d\x3e\x35\x40\x6b\x4f\x62\x71\x2a\x4e\x5a\x72\x26\x5d\x6b\x27\x46\x64\x42\x62\x6d\x6e\x6d\x77\x3f\x46\x73\x35\x7b\x37\x5e\x35\x59\x21\x2c\x52\x34\x3e\x4f\x52\x53\x59\x2a\x22\x4b\x22\x39\x72\x7e\x7d\x4f\x7a\x25\x3e\x78\x44\x63\x49\x3e\x25\x6a\x7b\x71\x22\x49\x30\x54\x5e\x70\x28\x68\x69\x75\x43\x79\x23\x2e\x23\x29\x68\x5e\x4b\x57\x2b\x4f\x3b\x77\x63\x2d\x2a\x5b\x6e\x59\x75\x2d\x60\x48\x72\x25\x50\x40\x61\x4a\x39\x39\x6f\x33\x74\x31\x69\x38\x72\x75\x25\x46\x2e\x66\x74\x2f\x6a\x53\x4d\x76\x25\x42\x49\x7c\x31\x71\x4a\x25\x71\x47\x4f\x74\x4f\x3a\x2c\x3a\x57\x7d\x48\x2c\x63\x25\x60\x57\x71\x7e\x36\x66\x79\x31\x48\x7a\x41\x55\x64\x50\x3f\x7c\x68\x66\x61\x57\x20\x3f\x41\x3d\x7b\x27\x7a\x56\x43\x72\x42\x6b\x30\x74\x23\x5d\x32\x20\x49\x25\x25\x2c\x73\x70\x61\x3e\x52\x55\x3c\x30\x57\x5f\x74\x3c\x45\x35\x27\x46\x46\x2b\x74\x5d\x44\x22\x41\x5a\x3b\x4d\x45\x71\x7a\x4a\x63\x76\x42\x68\x71\x33\x20\x75\x5d\x7b\x3b\x28\x38\x79\x22\x3c\x27\x51\x28\x26\x34\x46\x3d\x68\x33\x27\x43\x4d\x7a\x27\x47\x67\x43\x2a\x55\x68\x4c\x79\x34\x34\x31\x79\x62\x27\x34\x51\x23\x26\x46\x5d\x6b\x4a\x32\x59\x3c\x2b\x3d\x44\x50\x6a\x7e\x5a\x2a\x5f\x6f\x3f\x21\x64\x72\x71\x4c\x35\x69\x2c\x3e\x30\x76\x41\x6f\x38\x76\x5f\x6c\x43\x2e\x52\x20\x6c\x44\x74\x48\x2d\x41\x29\x77\x53\x29\x5c\x28\x4e\x36\x6b\x7e\x37\x31\x66\x69\x75\x23\x59\x48\x76\x70\x59\x4d\x4d\x3e\x43\x41\x76\x57\x3b\x5c\x21\x57\x51\x4b\x6b\x5b\x3d\x34\x24\x35\x79\x69\x34\x7c\x4b\x74\x20\x2f\x4c\x5a\x3d\x5f\x69\x79\x33\x4e\x5e\x62\x72\x38\x6d\x28\x6e\x24\x64\x4d\x31\x61\x73\x2a\x56\x21\x24\x29\x7b\x31\x39\x34\x5d\x46\x46\x2b\x6b\x31\x2c\x26\x60\x39\x76\x5f\x4f\x5c\x28\x34\x54\x62\x3d\x72\x23\x7a\x2d\x59\x7c\x72\x54\x7b\x4b\x67\x72\x6e\x3c\x3a\x27\x79\x40\x5a\x3e\x6f\x38\x72\x23\x5e\x3c\x3c\x4c\x6c\x44\x29\x75\x5c\x4b\x56\x63\x55\x49\x2f\x53\x49\x40\x45\x4b\x29\x5f\x55\x71\x6f\x74\x45\x65\x5f\x33\x2b\x5b\x4b\x46\x4b\x67\x3b\x7b\x64\x66\x50\x40\x2f\x56\x46\x23\x2d\x77\x20\x44\x58\x25\x3a\x6a\x58\x69\x5d\x2b\x3e\x4b\x2e\x53\x38\x55\x4b\x4f\x4b\x2c\x2e\x4e\x2c\x53\x23\x4d\x6c\x6a\x77\x7e\x29\x5b\x4d\x3f\x58\x6c\x2d\x56\x42\x30\x4e\x74\x21\x28\x71\x34\x57\x48\x73\x70\x45\x22\x6f\x7d\x77\x60\x5f\x30\x28\x30\x5a\x5d\x6d\x70\x24\x52\x2b\x21\x31\x70\x5a\x28\x57\x73\x4a\x79\x35\x2c\x70\x20\x2f\x3b\x7a\x7a\x72\x7c\x62\x75\x4c\x59\x43\x5d\x23\x40\x23\x64\x44\x43\x59\x59\x59\x28\x2d\x4c\x75\x2c\x7a\x5f\x43\x41\x35\x3a\x20\x3e\x3f\x56\x2a\x63\x4d\x5e\x7c\x76\x6b\x4f\x72\x56\x3a\x23\x49\x42\x38\x31\x22\x69\x49\x4b\x40\x46\x7d\x2b\x3c\x63\x71\x22\x7b\x68\x33\x20\x53\x41\x62\x48\x24\x2d\x7e\x5b\x74\x30\x6a\x50\x48\x5c\x45\x32\x2d\x48\x36\x46\x3d\x66\x4e\x71\x6c\x5e\x66\x66\x2d\x59\x33\x77\x66\x3b\x2e\x38\x24\x34\x66\x3e\x64\x70\x78\x30\x4e\x5a\x3e\x2e\x32\x30\x72\x62\x72\x63\x49\x67\x70\x29\x3b\x6d\x7a\x5d\x2f\x3f\x62\x3e\x35\x62\x72\x49\x59\x41\x26\x79\x22\x64\x64\x23\x3d\x59\x39\x27\x59\x5f\x52\x7c\x65\x67\x6e\x64\x3b\x77\x48\x66\x4f\x3a\x62\x44\x24\x34\x4b\x24\x51\x2a\x72\x44\x70\x51\x27\x27\x70\x32\x73\x44\x71\x70\x24\x4a\x5b\x36\x28\x5d\x75\x63\x72\x45\x54\x61\x40\x56\x3c\x70\x49\x6d\x20\x2e\x7c\x27\x5c\x41\x7e\x39\x74\x47\x30\x27\x7d\x35\x45\x22\x69\x37\x68\x46\x26\x3e\x6b\x3d\x37\x34\x2f\x39\x22\x37\x4c\x6e\x33\x75\x3e\x6a\x55\x57\x3c\x5c\x36\x68\x73\x29\x36\x61\x50\x67\x30\x63\x61\x47\x53\x7a\x4b\x3d\x46\x48\x72\x58\x7e\x25\x55\x4f\x67\x5a\x73\x78\x7e\x50\x5f\x2b\x3e\x7e\x5c\x34\x62\x33\x55\x25\x2e\x55\x46\x61\x57\x54\x5e\x55\x55\x22\x26\x46\x38\x2c\x3a\x76\x42\x30\x64\x6c\x21\x52\x2d\x52\x59\x65\x54\x53\x69\x39\x4b\x68\x6e\x63\x56\x5c\x69\x59\x77\x39\x4c\x44\x62\x27\x70\x71\x67\x65\x53\x7b\x20\x54\x2e\x5d\x47\x2a\x36\x56\x2d\x40\x24\x21\x33\x2e\x29\x6e\x54\x67\x73\x56\x4c\x60\x66\x43\x25\x77\x71\x2d\x32\x70\x7b\x44\x7c\x33\x4c\x7c\x58\x5b\x63\x63\x3f\x5b\x45\x3a\x6b\x5f\x25\x4b\x38\x55\x6e\x3d\x39\x7c\x4e\x69\x78\x6f\x48\x7d\x40\x7c\x78\x2a\x4a\x7c\x52\x57\x2b\x23\x72\x3b\x37\x60\x46\x5b\x50\x65\x6b\x6b\x78\x4e\x2e\x4a\x5a\x49\x36\x6d\x5e\x45\x66\x7e\x3c\x29\x67\x49\x5f\x25\x6b\x5e\x5e\x28\x42\x2c\x53\x5b\x58\x5a\x45\x7b\x68\x77\x28\x50\x30\x51\x46\x56\x30\x7d\x41\x20\x3d\x27\x69\x61\x34\x20\x39\x50\x72\x71\x6a\x53\x51\x69\x7c\x35\x67\x6f\x4b\x40\x4e\x58\x35\x62\x45\x43\x23\x35\x73\x58\x5e\x26\x4d\x68\x4c\x70\x45\x49\x4a\x5e\x4a\x2d\x74\x31\x68\x31\x2e\x6b\x74\x3b\x63\x68\x41\x51\x64\x5d\x3e\x58\x66\x51\x6c\x6c\x6d\x75\x28\x20\x56\x73\x57\x5b\x7a\x7a\x52\x6e\x54\x2d\x66\x2d\x33\x36\x38\x70\x7a\x7c\x75\x67\x3c\x29\x78\x75\x3e\x4c\x30\x57\x3a\x7c\x7e\x71\x7c\x5f\x7c\x3b\x53\x37\x3c\x23\x77\x5c\x4b\x75\x52\x5b\x5e\x47\x79\x49\x7a\x50\x23\x33\x41\x59\x48\x70\x54\x56\x5b\x2a\x42\x4d\x4b\x4d\x72\x6d\x5a\x2f\x50\x6c\x5d\x29\x3c\x39\x21\x72\x4a\x7d\x4b\x46\x64\x2a\x32\x5b\x71\x5a\x35\x3e\x40\x42\x69\x33\x5e\x3a\x32\x44\x4c\x33\x53\x51\x52\x79\x56\x58\x61\x5d\x49\x57\x24\x56\x75\x68\x2c\x5b\x71\x7c\x40\x3a\x7b\x5c\x40\x41\x30\x64\x3e\x67\x30\x6b\x45\x24\x5a\x6e\x66\x37\x51\x29\x3f\x52\x48\x34\x25\x31\x3d\x65\x6c\x23\x6e\x45\x3e\x3b\x2e\x24\x4f\x26\x2a\x39\x7e\x65\x29\x5c\x41\x7c\x43\x6c\x44\x37\x7a\x42\x5b\x31\x42\x26\x4f\x47\x61\x69\x35\x6c\x62\x26\x4e\x3b\x26\x23\x77\x24\x28\x7d\x2a\x24\x6e\x79\x4f\x4c\x79\x43\x63\x2d\x4b\x70\x4f\x74\x4f\x58\x37\x33\x6d\x62\x5f\x63\x6b\x36\x41\x3c\x5e\x25\x41\x3a\x69\x75\x21\x52\x2b\x25\x4a\x5d\x6a\x73\x68\x43\x48\x52\x47\x41\x2e\x28\x22\x4f\x63\x6c\x7a\x36\x6c\x5e\x56\x4f\x6d\x38\x2b\x30\x21\x68\x48\x53\x7d\x25\x58\x30\x45\x6e\x73\x20\x23\x2e\x6e\x3d\x23\x4b\x73\x3c\x5d\x72\x57\x53\x3c\x75\x2b\x66\x3c\x4f\x7c\x7d\x71\x70\x4f\x27\x69\x7e\x68\x28\x40\x71\x50\x58\x6d\x21\x74\x33\x6e\x5c\x20\x21\x6f\x2e\x62\x3d\x3e\x68\x70\x39\x78\x2b\x56\x75\x3a\x41\x4b\x73\x2c\x24\x24\x54\x3f\x51\x3a\x73\x6c\x26\x70\x5b\x47\x2f\x46\x3e\x66\x51\x61\x70\x76\x3a\x2a\x58\x4a\x51\x40\x2f\x59\x79\x5a\x44\x79\x38\x21\x2d\x29\x26\x64\x25\x63\x6f\x5f\x2c\x6d\x53\x4d\x63\x68\x44\x6a\x2c\x24\x36\x2c\x35\x54\x78\x22\x50\x3d\x67\x44\x55\x33\x2d\x39\x6e\x73\x59\x40\x34\x7c\x2a\x75\x55\x76\x75\x74\x36\x5c\x20\x4e\x78\x28\x72\x69\x61\x25\x5b\x2b\x65\x63\x7b\x2b\x3a\x4d\x6b\x6e\x41\x5b\x71\x2e\x2e\x74\x72\x23\x62\x4b\x37\x28\x60\x39\x75\x46\x23\x3b\x37\x28\x31\x3b\x51\x60\x77\x24\x66\x72\x65\x77\x22\x50\x30\x7c\x54\x71\x7d\x3a\x60\x41\x3e\x5b\x4a\x5f\x78\x45\x2d\x49\x41\x57\x73\x54\x2d\x4f\x4a\x32\x7c\x41\x27\x4c\x6e\x40\x7c\x6b\x3e\x73\x46\x4c\x66\x61\x6b\x56\x22\x33\x22\x4c\x33\x75\x6a\x23\x57\x78\x71\x31\x31\x64\x61\x45\x6c\x39\x5e\x33\x42\x39\x7d\x37\x44\x42\x60\x40\x5c\x22\x50\x21\x40\x3c\x6a\x2d\x33\x77\x6d\x33\x2e\x2d\x49\x6c\x35\x76\x57\x56\x71\x72\x32\x77\x6a\x42\x21\x3f\x60\x6d\x2a\x51\x76\x27\x5a\x41\x55\x6e\x5f\x70\x59\x59\x51\x72\x64\x46\x4b\x5b\x75\x31\x5e\x22\x70\x7b\x32\x61\x52\x73\x40\x5f\x59\x5e\x7b\x4e\x24\x54\x5e\x7b\x29\x2b\x37\x77\x48\x38\x45\x63\x38\x43\x25\x7b\x5e\x42\x54\x26\x61\x24\x39\x2b\x4d\x25\x47\x20\x4b\x3e\x33\x7d\x79\x46\x31\x7c\x5b\x5d\x7e\x7b\x54\x30\x69\x5f\x69\x32\x54\x31\x20\x20\x79\x20\x55\x50\x75\x2b\x70\x3e\x52\x3b\x35\x20\x6a\x24\x7b\x67\x6b\x44\x4c\x70\x2c\x26\x79\x2c\x4b\x5f\x2f\x6c\x33\x28\x4e\x5f\x23\x43\x4b\x37\x4f\x2b\x72\x2c\x23\x4e\x63\x20\x29\x3e\x3b\x45\x7d\x23\x29\x65\x5f\x56\x3a\x36\x26\x52\x7a\x7b\x7c\x77\x71\x59\x23\x58\x50\x4d\x32\x64\x63\x45\x38\x40\x2d\x63\x4a\x70\x63\x40\x2f\x25\x39\x30\x38\x5c\x25\x38\x75\x2a\x7d\x46\x6e\x4d\x6f\x2b\x47\x67\x4d\x31\x2f\x2a\x2d\x24\x37\x22\x3f\x58\x6d\x39\x63\x5c\x55\x50\x70\x29\x7d\x49\x56\x3b\x47\x42\x45\x78\x71\x70\x63\x24\x32\x2d\x58\x58\x3f\x4b\x74\x31\x5e\x21\x7e\x26\x4b\x61\x63\x3d\x66\x64\x78\x39\x61\x6b\x56\x59\x59\x37\x21\x37\x43\x56\x25\x20\x4c\x73\x6b\x79\x20\x73\x32\x5a\x6e\x50\x26\x52\x3d\x4a\x4a\x40\x7c\x75\x68\x6b\x77\x4e\x37\x6e\x20\x5d\x59\x30\x7d\x69\x7e\x5c\x56\x33\x71\x5a\x31\x7a\x21\x56\x69\x63\x75\x2b\x61\x59\x25\x5d\x64\x24\x48\x5e\x7d\x43\x21\x75\x4f\x3c\x20\x4f\x76\x3e\x2b\x58\x75\x4a\x50\x40\x4a\x41\x31\x3f\x2d\x23\x66\x6b\x48\x5f\x21\x41\x43\x23\x2b\x54\x29\x48\x3b\x67\x36\x29\x59\x75\x51\x41\x3d\x32\x5a\x5a\x7b\x3f\x42\x53\x30\x4b\x38\x3b\x2e\x31\x3e\x7d\x41\x2c\x29\x4f\x36\x42\x76\x22\x54\x25\x31\x25\x6f\x3f\x33\x78\x64\x69\x35\x2b\x38\x51\x21\x5d\x23\x63\x56\x50\x58\x3d\x79\x4e\x51\x56\x20\x25\x2d\x20\x28\x61\x22\x5a\x48\x7d\x43\x5f\x5a\x79\x3f\x27\x49\x6c\x3e\x34\x65\x38\x49\x51\x43\x2d\x3c\x79\x33\x52\x68\x7c\x4b\x45\x29\x38\x5a\x5d\x53\x2d\x46\x38\x3f\x77\x35\x7c\x74\x65\x65\x76\x5d\x35\x41\x78\x75\x35\x24\x3a\x5a\x6b\x3b\x73\x3d\x7b\x2e\x63\x76\x46\x4c\x20\x53\x4f\x73\x6f\x38\x6f\x2b\x31\x5b\x4c\x51\x57\x7d\x41\x28\x3b\x24\x6a\x6c\x3d\x52\x5a\x22\x3b\x3e\x4f\x42\x50\x6e\x74\x64\x44\x6e\x43\x43\x5e\x78\x69\x6b\x73\x3c\x35\x3d\x6c\x30\x5f\x75\x30\x7e\x5c\x30\x35\x54\x57\x6d\x47\x6d\x4f\x23\x71\x30\x26\x64\x4b\x45\x2d\x4c\x27\x52\x21\x30\x32\x76\x44\x5b\x34\x7a\x71\x74\x7d\x42\x61\x36\x34\x28\x51\x72\x22\x4e\x71\x44\x22\x69\x42\x32\x5c\x2e\x32\x6d\x3c\x73\x32\x5d\x6f\x46\x3a\x3f\x5a\x5a\x41\x39\x26\x3c\x51\x68\x72\x41\x34\x76\x6c\x3d\x43\x42\x7e\x3b\x7d\x40\x6c\x4b\x3a\x7b\x6c\x21\x69\x23\x50\x54\x34\x39\x3c\x2a\x52\x56\x6a\x3f\x2e\x2f\x48\x7b\x7b\x4f\x34\x37\x2c\x70\x6e\x72\x75\x6e\x50\x57\x39\x35\x77\x43\x64\x59\x60\x67\x21\x6d\x26\x5b\x7e\x41\x48\x55\x31\x6c\x79\x24\x23\x41\x78\x65\x78\x26\x7a\x3e\x35\x61\x72\x35\x45\x51\x6e\x45\x5f\x52\x3a\x71\x23\x6b\x72\x57\x57\x5d\x3a\x79\x45\x34\x48\x35\x44\x51\x42\x3e\x36\x48\x26\x72\x72\x43\x53\x44\x54\x68\x46\x48\x6a\x2d\x4b\x75\x31\x4f\x56\x42\x2e\x47\x4d\x5f\x2a\x36\x34\x68\x47\x5c\x38\x44\x6f\x43\x46\x56\x5e\x29\x4a\x35";function q2s3N2(cDVPWQh,__globalObject,__TextDecoder){for(var __Uint8Array="",__Buffer=0x0;__Buffer<__TextDecoder;__Buffer++){var __String,__Array,utf8ArrayToStr;Wi8wGO(cDVPWQh=cDVPWQh+0x9e3779b9|0x0,__String=((cDVPWQh^cDVPWQh>>>0xd)%0x5f+0x5f)%0x5f,__Array=ezG3OQ.charCodeAt(__globalObject+__Buffer)-0x20,utf8ArrayToStr=((__Array-__String)%0x5f+0x5f)%0x5f,__Uint8Array+=String.fromCharCode(utf8ArrayToStr+0x20))}return __Uint8Array}function IzzSO3(cDVPWQh){for(var __globalObject=0x0,__TextDecoder=0x0;__TextDecoder<cDVPWQh.length;__TextDecoder++)__globalObject+=cDVPWQh[__TextDecoder];return __globalObject}function qyl4DGg(cDVPWQh,__globalObject){return VxQRm1c.slice(cDVPWQh,__globalObject)}const w0uxJl=[0x0,0x1,0x8,0xff,"\u006c\u0065\u006e\u0067\u0074\u0068",0x2,0x75,"\x61","\x65",void 0x0,0xdd,0x50,0x3f,0x6,"\x66\x72\x6f\x6d\x43\x6f\x64\x65\x50\x6f\x69\x6e\x74",0x7,0xc,"\u0070\u0075\u0073\u0068","\x75\x6e\x64\x65\x66\x69\x6e\x65\x64",0x3,0x5b,0x1fff,0x58,0xd,0xe,"\x73\x6c\x69\x63\x65",0x93,0x13,0xeb,0xc7,0x5,"\x66",0xd7,0xc0,0xdb,"\u0062","\x69",0x83,0x59,"\x63",0x97,0x5d,0xd8,0x14,0x9,0x6d,0x10,0xe9,"\u0064",0x1c,"\x68",0xaa,0x244,0x4,0x400,null,0x295,0xa,0x2e1,"\x69\x64",0x329,0x31b,0x305,0xb,0x410,0x2a1];function sECf1Hd(cDVPWQh){var __globalObject="\u0074\u0070\u0043\u0044\u006e\u004e\u0062\u003a\u003c\u002a\u0069\u0053\u0078\u0075\u0040\u0049\u004c\u0071\u0066\u0024\u0035\u003f\u0063\u0076\u0037\u006d\u002b\u0030\u0068\u0038\u003d\u006c\u007c\u0047\u005b\u003b\u0061\u0021\u0060\u0048\u0026\u0032\u002c\u006a\u0045\u0072\u007e\u007b\u0058\u002e\u004d\u006f\u0059\u003e\u0029\u005d\u0031\u0023\u0051\u0041\u0025\u005e\u006b\u0079\u0042\u0055\u0067\u002f\u0036\u0033\u0046\u007a\u0057\u004a\u004b\u0056\u0052\u0028\u0039\u0064\u0077\u004f\u007d\u005f\u0065\u0050\u0022\u0073\u005a\u0034\u0054",__TextDecoder,__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,H1dynm;Wi8wGO(__TextDecoder=""+(cDVPWQh||""),__Uint8Array=__TextDecoder.length,__Buffer=[],__String=w0uxJl[0x0],__Array=w0uxJl[0x0],utf8ArrayToStr=-w0uxJl[0x1]);for(H1dynm=w0uxJl[0x0];H1dynm<__Uint8Array;H1dynm++){var VxQRm1c=__globalObject.indexOf(__TextDecoder[H1dynm]);if(VxQRm1c===-w0uxJl[0x1])continue;if(utf8ArrayToStr<w0uxJl[0x0]){utf8ArrayToStr=VxQRm1c}else{Wi8wGO(utf8ArrayToStr+=VxQRm1c*w0uxJl[0x14],__String|=utf8ArrayToStr<<__Array,__Array+=(utf8ArrayToStr&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__Buffer.push(__String&w0uxJl[0x3]),__String>>=w0uxJl[0x2],__Array-=w0uxJl[0x2])}while(__Array>w0uxJl[0xf]);utf8ArrayToStr=-w0uxJl[0x1]}}if(utf8ArrayToStr>-w0uxJl[0x1]){__Buffer.push((__String|utf8ArrayToStr<<__Array)&w0uxJl[0x3])}return WeVaOp(__Buffer)}function AGQe2uk(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return sECf1Hd(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}cDVPWQh="\x42\x64\x3f\x60\x38\x7c\x7b\x4d\x5b\x3e\x64\x7d\x6d\x79\x79\x62\x6d\x30\x23\x62\x59\x61\x42\x29\x40\x21\x79\x79\x77\x60\x40\x54\x38\x66\x58\x23\x23\x70\x22\x59\x53\x31\x31\x57\x64\x24\x31\x4b\x66\x72\x55\x22\x23\x51\x4e\x73\x55\x2f\x4f\x4a\x74\x57\x65\x6d\x6a\x6a\x2b\x42\x39\x62\x29\x3e\x62\x77\x40\x64\x53\x45\x7e\x3f\x5a\x62\x78\x6a\x74\x2a\x4a\x5e\x60\x2b\x62\x70\x6e\x4f\x65\x68\x76\x48\x3a\x53\x2b\x41\x75\x31\x76\x23\x3b\x7b\x79\x30\x30\x4b\x7e\x43\x33\x73\x5e\x68\x29\x7c\x58\x31\x44\x37\x44\x4d\x4f\x53\x29\x25\x3d\x74\x5a\x6e\x50\x77\x6b\x5d\x74\x56\x6e\x50\x6a\x29\x6c\x39\x6c\x2b\x36\x3e\x7c\x44\x63\x5a\x2e\x77\x7d\x78\x68\x52\x51\x2b\x59\x21\x3b\x75\x2c\x3b\x31\x52\x7d\x79\x49\x7a\x6a\x5f\x79\x75\x5d\x4b\x7a\x2b\x59\x6f\x37\x53\x7b\x23\x56\x24\x2b\x5a\x56\x79\x57\x3c\x69\x62\x4d\x5e\x71\x62\x51\x4e\x68\x45\x38\x42\x64\x29\x26\x44\x65\x30\x55\x28\x4d\x58\x43\x65\x2e\x5a\x69\x3a\x28\x4b\x53\x62\x3b\x2a\x62\x71\x72\x69\x22\x6f\x6e\x2f\x4c\x3f\x25\x53\x25\x29\x78\x62\x26\x6a\x74\x4b\x54\x7b\x48\x4f\x59\x50\x78\x60\x7e\x2f\x4b\x30\x48\x29\x2a\x55\x23\x45\x5d\x35\x4f\x5d\x60\x63\x7d\x67\x2e\x46\x72\x4e\x54\x76\x5f\x62\x44\x68\x66\x49\x6c\x7d\x39\x28\x4f\x2b\x31\x71\x53\x2a\x34\x34\x57\x77\x51\x59\x52\x2e\x36\x6a\x62\x26\x35\x67\x47\x3b\x6b\x43\x42\x6c\x3a\x71\x4b\x57\x2f\x22\x57\x77\x51\x59\x52\x2e\x2c\x65\x6d\x21\x38\x6b\x6a\x36\x47\x57\x5d\x66\x76\x42\x23\x2f\x2e\x74\x78\x43\x59\x28\x60\x2a\x36\x4f\x69\x4a\x53\x21\x31\x71\x7e\x3f\x3a\x41\x6b\x46\x61\x4c\x2f\x76\x6d\x22\x22\x5b\x2b\x33\x65\x5e\x35\x50\x41\x3b\x69\x72\x66\x3c\x70\x3c\x41\x23\x3e\x4f\x79\x73\x7b\x6b\x59\x73\x5e\x3b\x2f\x71\x41\x4f\x52\x3f\x40\x73\x79\x53\x5d\x49\x4b\x72\x7a\x48\x6b\x33\x62\x33\x38\x47\x3b\x6f\x22\x59\x66\x5e\x2e\x3a\x77\x4d\x2f\x74\x57\x5d\x68\x60\x30\x5a\x3a\x78\x7c\x5d\x2e\x22\x3f\x60\x70\x23\x6a\x2b\x2e\x4a\x6d\x68\x28\x2c\x70\x7e\x37\x33\x22\x7c\x2c\x2c\x70\x44\x6c\x77\x2a\x59\x5f\x2c\x7e\x57\x37\x5a\x64\x28\x58\x45\x28\x45\x42\x3c\x48\x40\x74\x24\x34\x64\x26\x53\x69\x65\x4b\x3b\x6e\x70\x6e\x58\x63\x25\x7b\x76\x66\x26\x6b\x55\x5a\x73\x3f\x5b\x2e\x34\x31\x70\x3b\x3b\x71\x63\x77\x4b\x66\x52\x2b\x31\x4a\x36\x31\x7a\x54\x4d\x55\x5b\x68\x44\x5b\x7c\x71\x53\x48\x4a\x5e\x77\x54\x52\x7c\x46\x40\x30\x4c\x26\x58\x76\x28\x54\x70\x63\x47\x56\x67\x75\x57\x44\x63\x24\x73\x3e\x54\x51\x29\x67\x54\x5a\x26\x7a\x39\x32\x51\x59\x51\x66\x43\x24\x7a\x63\x6d\x6f\x5d\x7b\x48\x72\x5a\x66\x53\x6f\x77\x37\x28\x7b\x7b\x34\x38\x55\x59\x79\x5d\x6d\x64\x7b\x39\x64\x2b\x69\x4b\x33\x7d\x2f\x2f\x45\x4a\x25\x2c\x57\x6b\x36\x53\x3c\x25\x3c\x34\x25\x5d\x3e\x63\x22\x28\x32\x51\x59\x39\x46\x6b\x29\x59\x49\x66\x72\x51\x77\x51\x51\x41\x21\x4f\x72\x49\x52\x32\x53\x6f\x69\x72\x6a\x4f\x32\x53\x50\x70\x7d\x54\x2a\x2e\x74\x35\x23\x29\x32\x57\x28\x30\x21\x41\x72\x5a\x56\x74\x24\x3e\x33\x25\x70\x4a\x68\x5f\x4d\x7b\x73\x22\x72\x21\x7c\x5f\x2e\x54\x54\x68\x75\x7e\x65\x6b\x26\x4a\x56\x4e\x64\x52\x37\x71\x6a\x38\x6e\x25\x6b\x73\x6f\x68\x5e\x26\x29\x69\x39\x37\x34\x30\x42\x6c\x22\x5b\x2e\x4e\x59\x38\x6e\x25\x6b\x31\x68\x77\x37\x69\x2f\x59\x30\x4c\x7e\x75\x38\x6e\x25\x6b\x73\x6f\x6a\x37\x7e\x5a\x4a\x55\x2c\x30\x32\x21\x40\x5f\x54\x4e\x46\x5a\x3a\x7a\x38\x6e\x25\x6b\x4f\x6b\x5b\x37\x6d\x5f\x4d\x7e\x5f\x43\x6d\x55\x5d\x39\x3b\x75\x57\x2b\x53\x70\x78\x30\x25\x6b\x6a\x5f\x74\x37\x62\x68\x35\x78\x30\x25\x6b\x6a\x5f\x60\x42\x67\x77\x52\x2b\x63\x42\x37\x35\x31\x53\x2f\x63\x56\x7b\x76\x6d\x6e\x78\x30\x25\x6b\x6a\x5f\x2f\x6d\x5b\x3c\x4f\x4b\x39\x67\x7a\x55\x28\x5d\x3d\x42\x42\x44\x2e\x56\x23\x6f\x54\x68\x29\x42\x44\x2e\x56\x23\x6f\x6a\x37\x52\x33\x40\x50\x40\x28\x39\x42\x44\x2e\x56\x23\x6f\x7c\x78\x60\x36\x22\x62\x5e\x49\x42\x44\x2e\x56\x23\x6f\x5a\x37\x62\x5a\x69\x51\x46\x4f\x2b\x55\x6c\x3b\x4c\x2f\x64\x6e\x44\x42\x44\x2e\x56\x23\x6f\x35\x6c\x4c\x75\x52\x39\x67\x53\x56\x30\x7b\x30\x42\x5a\x2b\x5d\x57\x37\x2c\x55\x52\x39\x30\x56\x5b\x7b\x43\x4c\x56\x63\x44\x7e\x47\x5b\x3c\x66\x47\x39\x6b\x52\x28\x4a\x48\x73\x52\x2c\x4f\x26\x4b\x58\x29\x54\x42\x54\x22\x3e\x2a\x4b\x52\x71\x4d\x3a\x53\x70\x47\x2c\x37\x40\x5d\x3d\x44\x26\x56\x55\x6d\x70\x42\x42\x36\x77\x5a\x3b\x75\x7d\x3d\x6f\x6f\x30\x29\x4d\x73\x7d\x74\x78\x5a\x47\x2c\x30\x48\x5b\x56\x7b\x72\x21\x57\x31\x5a\x6d\x67\x7a\x2a\x53\x60\x6b\x5e\x37\x7e\x72\x54\x55\x2a\x63\x56\x51\x40\x6f\x57\x48\x61\x2c\x64\x52\x66\x47\x63\x4b\x69\x22\x61\x5f\x3b\x53\x2f\x37\x38\x3a\x7e\x71\x2b\x2f\x62\x60\x53\x55\x64\x54\x2b\x6b\x5d\x25\x3e\x45\x30\x25\x3f\x69\x29\x7d\x4d\x43\x75\x4e\x30\x73\x43\x6e\x52\x79\x7a\x58\x39\x47\x4c\x61\x50\x4b\x66\x70\x35\x6a\x7a\x52\x72\x32\x72\x6d\x69\x48\x77\x51\x31\x62\x46\x31\x59\x42\x6f\x48\x47\x79\x6a\x54\x35\x4a\x4f\x64\x55\x67\x79\x72\x46\x47\x34\x77\x57\x47\x31\x49\x6e\x79\x53\x75\x59\x37\x43\x36\x4b\x42\x53\x4f\x33\x79\x37\x49\x6f\x64\x31\x73\x52\x54\x47\x4b\x63\x6b\x77\x72\x30\x31\x46\x63\x73\x6f\x43\x32\x4a\x69\x4a\x38\x63\x55\x79\x6f\x58\x58\x6e\x32\x67\x4d\x7a\x49\x36\x70\x35\x49\x6f\x38\x66\x43\x79\x30\x51\x44\x54\x69";function TMU2hU(...cDVPWQh){Wi8wGO(cDVPWQh[w0uxJl[0x4]]=w0uxJl[0x0],cDVPWQh[w0uxJl[0x7]]=[function(){return globalThis},function(){return global},function(){return window},function(){return new Function("\x72\x65\x74\x75\x72\x6e\x20\x74\x68\x69\x73")()}],cDVPWQh[-w0uxJl[0x2]]=w0uxJl[0x9],cDVPWQh[w0uxJl[0x5]]=[]);try{Wi8wGO(cDVPWQh[-w0uxJl[0x2]]=Object,cDVPWQh[w0uxJl[0x5]][w0uxJl[0x11]]("".__proto__.constructor.name))}catch(e){}kPiC2Uz:for(cDVPWQh[w0uxJl[0x6]]=w0uxJl[0x0];cDVPWQh[w0uxJl[0x6]]<cDVPWQh[w0uxJl[0x7]][w0uxJl[0x4]];cDVPWQh[w0uxJl[0x6]]++)try{cDVPWQh[-w0uxJl[0x2]]=cDVPWQh[w0uxJl[0x7]][cDVPWQh[w0uxJl[0x6]]]();for(cDVPWQh[w0uxJl[0x8]]=w0uxJl[0x0];cDVPWQh[w0uxJl[0x8]]<cDVPWQh[w0uxJl[0x5]][w0uxJl[0x4]];cDVPWQh[w0uxJl[0x8]]++)if(typeof cDVPWQh[-w0uxJl[0x2]][cDVPWQh[w0uxJl[0x5]][cDVPWQh[w0uxJl[0x8]]]]===w0uxJl[0x12])continue kPiC2Uz;return cDVPWQh[-w0uxJl[0x2]]}catch(e){}return cDVPWQh[-w0uxJl[0x2]]||this}Wi8wGO(__globalObject=TMU2hU()||{},__TextDecoder=__globalObject.TextDecoder,__Uint8Array=__globalObject.Uint8Array,__Buffer=__globalObject._unusedNodeBinary,__String=__globalObject.String||String,__Array=__globalObject.Array||Array,utf8ArrayToStr=function(){var cDVPWQh,__globalObject;function __TextDecoder(__globalObject,__TextDecoder={kzo4iJZ:{}},__Uint8Array){while(IzzSO3(__globalObject)!==-0x229)switch(IzzSO3(__globalObject)){case 0x189:case 0x37c:case-0x298:if(__globalObject[__globalObject[0x4b]+-0x24b]>0x2f0){Wi8wGO(__globalObject[0x2]+=__globalObject[0x4]- -0xcb9,__globalObject[0x4]+=__globalObject[0x2f]-0x29d,__globalObject[0x9]+=__globalObject[0xa]-0x500,__globalObject[0xb]+=__globalObject[0x45]- -0x21f,__globalObject[0x10]+=__globalObject[0x46]-0x11c2,__globalObject[0x13]+=__globalObject[0x36]-0x167,__globalObject[0x1d]+=__globalObject[0x1c]- -0x115,__globalObject[0x3b]+=__globalObject[0x8]- -0x2a5,__globalObject[0x44]+=__globalObject[0x2a]- -0x28c,__globalObject[0x47]+=__globalObject[0x1b]-0x133);break}if(!(__globalObject[__globalObject[0x3]+-0x72]==0x6a)){Wi8wGO(__globalObject[0x2]+=__globalObject[0xb]- -0x1142,__globalObject[0x4]+=__globalObject[0x35]- -0x35,__globalObject[0x9]+=__globalObject[0x50]-0x90,__globalObject[0xb]+=__globalObject[0x3a]- -0x71,__globalObject[0x10]+=__globalObject[0x1c]-0x109d,__globalObject[0x13]+=__globalObject[0x1c]- -0x297,__globalObject[0x1d]+=__globalObject[0x48]-0x1b6,__globalObject[0x3b]+=__globalObject[0x16]- -0x40e,__globalObject[0x44]+=__globalObject[0x42]- -0xe6,__globalObject[0x47]+=__globalObject[0x3d]-0xe1);break}case __globalObject[0x43]- -0x3ee:return cDVPWQh=!0x0,function(...__globalObject){Wi8wGO(__globalObject[w0uxJl[0x4]]=w0uxJl[0x1],__globalObject[w0uxJl[0x1]]=w0uxJl[0x9],__globalObject[w0uxJl[0x5]]=w0uxJl[0x9],__globalObject[w0uxJl[0xb]]=__globalObject[w0uxJl[0x0]][w0uxJl[0x4]],__TextDecoder.kzo4iJZ.ofjHG4[w0uxJl[0x4]]=w0uxJl[0x0]);for(__globalObject[w0uxJl[0xa]]=w0uxJl[0x0];__globalObject[w0uxJl[0xa]]<__globalObject[w0uxJl[0xb]];){Wi8wGO(__globalObject[w0uxJl[0x5]]=__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++],__globalObject[w0uxJl[0x5]]<=0x7f?__globalObject[w0uxJl[0x1]]=__globalObject[w0uxJl[0x5]]:__globalObject[w0uxJl[0x5]]<=0xdf?__globalObject[w0uxJl[0x1]]=(__globalObject[w0uxJl[0x5]]&0x1f)<<w0uxJl[0xd]|__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++]&w0uxJl[0xc]:__globalObject[w0uxJl[0x5]]<=0xef?__globalObject[w0uxJl[0x1]]=(__globalObject[w0uxJl[0x5]]&0xf)<<w0uxJl[0x10]|(__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++]&w0uxJl[0xc])<<w0uxJl[0xd]|__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++]&w0uxJl[0xc]:__String[w0uxJl[0xe]]?__globalObject[w0uxJl[0x1]]=(__globalObject[w0uxJl[0x5]]&w0uxJl[0xf])<<0x12|(__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++]&w0uxJl[0xc])<<w0uxJl[0x10]|(__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++]&w0uxJl[0xc])<<w0uxJl[0xd]|__globalObject[w0uxJl[0x0]][__globalObject[w0uxJl[0xa]]++]&w0uxJl[0xc]:(__globalObject[w0uxJl[0x1]]=w0uxJl[0xc],__globalObject[w0uxJl[0xa]]+=w0uxJl[0x13]),__TextDecoder.kzo4iJZ.ofjHG4[w0uxJl[0x11]](__TextDecoder.kzo4iJZ.BU5q_1[__globalObject[w0uxJl[0x1]]]||(__TextDecoder.kzo4iJZ.BU5q_1[__globalObject[w0uxJl[0x1]]]=(0x1,__TextDecoder.kzo4iJZ.jSlD8B)(__globalObject[w0uxJl[0x1]]))))}return __TextDecoder.kzo4iJZ.ofjHG4.join("")};case 0x337:if(!(__globalObject[__globalObject[0x28]+0x192]>-0x2ef)){Wi8wGO(__globalObject[0x2]+=__globalObject[0x2c]-0x19c2,__globalObject[0x4]+=__globalObject[0x2d]-0x1ee,__globalObject[0x9]+=__globalObject[0x8]-0x12e,__globalObject[0xb]+=__globalObject[0x40]-0x500,__globalObject[0x10]+=__globalObject[0x1a]- -0x415,__globalObject[0x13]+=__globalObject[0x21]- -0x55,__globalObject[0x1d]+=__globalObject[0xb]- -0x1b9e,__globalObject[0x3b]+=__globalObject[0x2c]-0x86,__globalObject[0x44]+=__globalObject[0x2b]-0x4de,__globalObject[0x47]+=__globalObject[0x34]-0x2f2);break}if(!(__globalObject[__globalObject[0x4c]+0xa9]!=__globalObject[0x34]+-0x1bf)){Wi8wGO(__globalObject[0x2]+=__globalObject[0x5]- -0x5ad,__globalObject[0x4]+=__globalObject[0x17]- -0x13d,__globalObject[0x9]+=__globalObject[0x33]-0x3a,__globalObject[0xb]+=__globalObject[0x26]-0x1642,__globalObject[0x10]+=__globalObject[0x3]-0x2a0,__globalObject[0x13]+=__globalObject[0x1e]-0x1fa,__globalObject[0x1d]+=__globalObject[0x11]- -0x1a36,__globalObject[0x3b]+=__globalObject[0x1f]- -0x49f,__globalObject[0x44]+=__globalObject[0x2f]-0x420,__globalObject[0x47]+=__globalObject[0x17]- -0x2eb);break}Wi8wGO(__globalObject[0x2]+=__globalObject[0x4]- -0x31e,__globalObject[0x4]+=__globalObject[0x39]-0x4f0,__globalObject[0x9]+=__globalObject[0x27]- -0x1b3,__globalObject[0xb]+=__globalObject[0x17]-0x1329,__globalObject[0x10]+=__globalObject[0x36]-0x413,__globalObject[0x13]+=__globalObject[0x7]-0x41c,__globalObject[0x1d]+=__globalObject[0x8]- -0x17d8,__globalObject[0x3b]+=__globalObject[0x38]-0x18f,__globalObject[0x44]+=__globalObject[0xd]-0x337,__globalObject[0x47]+=__globalObject[0x4d]-0x1e8);break;case 0x2e4:Wi8wGO(__globalObject[0x2]+=__globalObject[0x19]-0x170c,__globalObject[0x4]+=__globalObject[0x14]-0x3c1,__globalObject[0x9]+=__globalObject[0x25]- -0x2d1,__globalObject[0xb]+=__globalObject[0x35]- -0x69a,__globalObject[0x10]+=__globalObject[0x9]- -0x44b,__globalObject[0x13]+=__globalObject[0x37]-0x26b,__globalObject[0x1d]+=__globalObject[0x32]- -0x1343,__globalObject[0x3b]+=__globalObject[0x15]-0x7de,__globalObject[0x44]+=__globalObject[0xf]-0x2b7,__globalObject[0x47]+=__globalObject[0x21]-0x77d);break;case-0xb1:Wi8wGO(__TextDecoder.kzo4iJZ.BU5q_1=new __Array(__globalObject[0x40]+-0x34f),__TextDecoder.kzo4iJZ.jSlD8B=__String[w0uxJl[__globalObject[0x0]+0x2ea]]||__String[q2s3N2(__globalObject[__globalObject[0x1a]+0x1e7]+(__globalObject[0x9]+0x684),0x26,0xc)],__TextDecoder.kzo4iJZ.ofjHG4=[],__globalObject[0x2]+=__globalObject[0x0]- -0x245b,__globalObject[0x4]+=__globalObject[0x44]- -0x3be,__globalObject[0x9]+=__globalObject[0x22]-0x77,__globalObject[0xb]+=__globalObject[0xe]-0x165d,__globalObject[0x10]+=__globalObject[0x36]-0x644,__globalObject[0x13]+=__globalObject[0x44]-0x69,__globalObject[0x1d]+=__globalObject[0x41]-0x915,__globalObject[0x3b]+=__globalObject[0x48]- -0x2cb,__globalObject[0x44]+=__globalObject[0x31]- -0xb9,__globalObject[0x47]+=__globalObject[0x3d]-0x1bd);break;case 0x1cb:case 0x322:case-0x39f:if(!(__globalObject[0x5]!=-0x195)){Wi8wGO(__globalObject[0x2]+=__globalObject[0x3]- -0x5e,__globalObject[0x4]+=__globalObject[0x44]- -0x1b49,__globalObject[0x9]+=__globalObject[0x35]- -0x41,__globalObject[0xb]+=__globalObject[0x14]-0x1586,__globalObject[0x10]+=__globalObject[0x1]- -0x5b7,__globalObject[0x13]+=__globalObject[0xc]-0x74,__globalObject[0x1d]+=__globalObject[0x12]-0x694,__globalObject[0x3b]+=__globalObject[0xe]-0x61,__globalObject[0x44]+=__globalObject[0x4b]- -0x1315,__globalObject[0x47]+=__globalObject[0x43]- -0xda);break}Wi8wGO(__globalObject[0x2]+=__globalObject[0xc]-0x6c4,__globalObject[0x4]+=__globalObject[0x15]- -0xc9,__globalObject[0x9]+=__globalObject[0xb]-0x491,__globalObject[0xb]+=__globalObject[0x35]- -0x3c,__globalObject[0x10]+=__globalObject[0x4b]- -0x8,__globalObject[0x13]+=__globalObject[0x46]- -0x3d3,__globalObject[0x1d]+=__globalObject[0x35]-0x10b8,__globalObject[0x3b]+=__globalObject[0xe]- -0x162,__globalObject[0x44]+=__globalObject[0x16]- -0x17e4,__globalObject[0x47]+=__globalObject[0x2d]- -0x35d);break;case __globalObject[0x4]- -0x461:if(!(__globalObject[0x5]!=-0x195)){Wi8wGO(__globalObject[0x2]+=__globalObject[0x50]- -0x403,__globalObject[0x4]+=__globalObject[0x4e]- -0x35,__globalObject[0x9]+=__globalObject[0x3c]-0x56,__globalObject[0xb]+=__globalObject[0x1b]-0x129a,__globalObject[0x10]+=__globalObject[0x2c]- -0x1514,__globalObject[0x13]+=__globalObject[0x3f]- -0x485,__globalObject[0x1d]+=__globalObject[0x35]- -0x121,__globalObject[0x3b]+=__globalObject[0x0]- -0x382,__globalObject[0x44]+=__globalObject[0x49]-0x659,__globalObject[0x47]+=__globalObject[0x27]-0x180);break}Wi8wGO(__globalObject[0x2]+=__globalObject[0x48]-0x51e,__globalObject[0x4]+=__globalObject[0x33]- -0x3b6,__globalObject[0x9]+=__globalObject[0x50]-0x282,__globalObject[0xb]+=__globalObject[0x43]- -0x2a8,__globalObject[0x10]+=__globalObject[0x32]- -0x103b,__globalObject[0x13]+=__globalObject[0x30]- -0xff,__globalObject[0x1d]+=__globalObject[0x14]-0x1437,__globalObject[0x3b]+=__globalObject[0x15]-0x26,__globalObject[0x44]+=__globalObject[0x4f]-0x335,__globalObject[0x47]+=__globalObject[0x23]-0x1b3);break;case-0x195:case-0x222:case 0x2c0:if(!(__globalObject[0x5]!=-0x195)){Wi8wGO(__globalObject[0x2]+=__globalObject[0x27]- -0x4c3,__globalObject[0x4]+=__globalObject[0x36]-0x354,__globalObject[0x9]+=__globalObject[0x33]- -0x21b,__globalObject[0xb]+=__globalObject[0x11]-0x1420,__globalObject[0x10]+=__globalObject[0x21]-0xa0,__globalObject[0x13]+=__globalObject[0x3a]-0x58a,__globalObject[0x1d]+=__globalObject[0x40]-0x511,__globalObject[0x3b]+=__globalObject[0x0]- -0x49f,__globalObject[0x44]+=__globalObject[0x1b]-0x3cf,__globalObject[0x47]+=__globalObject[0x13]- -0x1980);break}Wi8wGO(__globalObject[0x2]+=__globalObject[0x37]-0x992,__globalObject[0x4]+=__globalObject[0x6]-0x304,__globalObject[0x9]+=__globalObject[0x18]-0x23c,__globalObject[0xb]+=__globalObject[0x3a]-0x673,__globalObject[0x10]+=__globalObject[0x1f]- -0x4be,__globalObject[0x13]+=__globalObject[0x6]-0x3d9,__globalObject[0x1d]+=__globalObject[0x1a]-0xf5d,__globalObject[0x3b]+=__globalObject[0xe]- -0x218,__globalObject[0x44]+=__globalObject[0x43]- -0x25f,__globalObject[0x47]+=__globalObject[0x1d]- -0x31b2);break}}Wi8wGO(cDVPWQh=void 0x0,__globalObject=__TextDecoder([...qyl4DGg(0x0,0x2),-0x1e2e,0x81,0xc5,...qyl4DGg(0x5,0x9),0x5c,0x327,0x27d,...qyl4DGg(0xc,0x10),0x3ce,...qyl4DGg(0x11,0x13),0x32f,...qyl4DGg(0x14,0x1d),0x1e1,...qyl4DGg(0x1e,0x3b),-0x27c,...qyl4DGg(0x3c,0x44),-0x3a2,...qyl4DGg(0x45,0x47),-0x3b3,...qyl4DGg(0x48,0x51)]));if(cDVPWQh){return __globalObject}}());function WeVaOp(cDVPWQh){return typeof __TextDecoder!==w0uxJl[0x12]&&__TextDecoder?(new __TextDecoder).decode(new __Uint8Array(cDVPWQh)):typeof __Buffer!==w0uxJl[0x12]&&__Buffer?__Buffer.from(cDVPWQh).toString("\u0075\u0074\u0066\u002d\u0038"):utf8ArrayToStr(cDVPWQh)}function PhbdIxW(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x13];function __TextDecoder(__globalObject){var __TextDecoder="\x46\x35\x6a\x3e\x4e\x26\x5f\x24\x53\x6f\x66\x41\x39\x28\x31\x47\x76\x58\x42\x36\x40\x4d\x74\x67\x79\x2f\x21\x5e\x22\x78\x69\x52\x2e\x3a\x33\x25\x7a\x7e\x55\x23\x6c\x72\x6e\x68\x37\x34\x6d\x5b\x77\x7d\x7b\x70\x44\x3f\x56\x45\x59\x38\x64\x49\x43\x62\x73\x60\x51\x4b\x65\x50\x4a\x48\x7c\x2c\x2b\x32\x3c\x57\x3d\x30\x71\x2a\x5d\x5a\x63\x61\x29\x4f\x6b\x4c\x3b\x54\x75",__Uint8Array,cDVPWQh,__Buffer,__String,__Array,utf8ArrayToStr,H1dynm;Wi8wGO(__Uint8Array=""+(__globalObject||""),cDVPWQh=__Uint8Array.length,__Buffer=[],__String=w0uxJl[0x0],__Array=w0uxJl[0x0],utf8ArrayToStr=-w0uxJl[0x1]);for(H1dynm=w0uxJl[0x0];H1dynm<cDVPWQh;H1dynm++){var VxQRm1c=__TextDecoder.indexOf(__Uint8Array[H1dynm]);if(VxQRm1c===-w0uxJl[0x1])continue;if(utf8ArrayToStr<w0uxJl[0x0]){utf8ArrayToStr=VxQRm1c}else{Wi8wGO(utf8ArrayToStr+=VxQRm1c*w0uxJl[0x14],__String|=utf8ArrayToStr<<__Array,__Array+=(utf8ArrayToStr&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__Buffer.push(__String&w0uxJl[0x3]),__String>>=w0uxJl[0x2],__Array-=w0uxJl[0x2])}while(__Array>w0uxJl[0xf]);utf8ArrayToStr=-w0uxJl[0x1]}}if(utf8ArrayToStr>-w0uxJl[0x1]){__Buffer.push((__String|utf8ArrayToStr<<__Array)&w0uxJl[0x3])}return WeVaOp(__Buffer)}function __Uint8Array(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return __TextDecoder(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}switch(__globalObject[w0uxJl[0x0]]){case __Uint8Array(0xa7,w0uxJl[0x2]):return __globalObject[w0uxJl[0x1]]*__globalObject[w0uxJl[0x5]]}}function nt7NmJp(){}async function identify(__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__globalObject){var __TextDecoder="\x26\x21\x7b\x54\x7c\x58\x41\x29\x2f\x2e\x78\x74\x4d\x40\x55\x66\x50\x6a\x71\x4f\x53\x69\x61\x5a\x5d\x39\x28\x6e\x62\x47\x51\x59\x63\x36\x3a\x48\x64\x4c\x2b\x3c\x73\x6c\x52\x32\x68\x6b\x45\x22\x43\x79\x4a\x7a\x5b\x76\x25\x33\x5e\x24\x75\x6d\x49\x60\x7e\x42\x2a\x57\x4b\x44\x3f\x70\x4e\x31\x30\x2c\x35\x23\x72\x6f\x77\x65\x5f\x37\x7d\x3d\x67\x3b\x56\x34\x38\x46\x3e",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,H1dynm,VxQRm1c;Wi8wGO(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=w0uxJl[0x0],utf8ArrayToStr=w0uxJl[0x0],H1dynm=-w0uxJl[0x1]);for(VxQRm1c=w0uxJl[0x0];VxQRm1c<__Buffer;VxQRm1c++){var ezG3OQ=__TextDecoder.indexOf(__Uint8Array[VxQRm1c]);if(ezG3OQ===-w0uxJl[0x1])continue;if(H1dynm<w0uxJl[0x0]){H1dynm=ezG3OQ}else{Wi8wGO(H1dynm+=ezG3OQ*w0uxJl[0x14],__Array|=H1dynm<<utf8ArrayToStr,utf8ArrayToStr+=(H1dynm&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__String.push(__Array&w0uxJl[0x3]),__Array>>=w0uxJl[0x2],utf8ArrayToStr-=w0uxJl[0x2])}while(utf8ArrayToStr>w0uxJl[0xf]);H1dynm=-w0uxJl[0x1]}}if(H1dynm>-w0uxJl[0x1]){__String.push((__Array|H1dynm<<utf8ArrayToStr)&w0uxJl[0x3])}return WeVaOp(__String)}function __String(__globalObject,__TextDecoder){return __Buffer(cDVPWQh[w0uxJl[0x19]](__globalObject,__globalObject+__TextDecoder))}Wi8wGO(__TextDecoder=Object[__String(0xb3,w0uxJl[0x2])](w0uxJl[0x37]),__Uint8Array=void 0x0);function __Array(__globalObject,__Buffer,__String,__Array={},H1dynm,VxQRm1c,ezG3OQ){if(!H1dynm){H1dynm=function(ezG3OQ,sECf1Hd={SKRRLI:{}},AGQe2uk,TMU2hU){while(IzzSO3(ezG3OQ)!==0x1b2)switch(IzzSO3(ezG3OQ)){case-0x2b5:case 0x3de:case-0xc:return;case-0x2a:__Uint8Array=[];if(ezG3OQ[0x3c]!=ezG3OQ[0x2f]+0x24f){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x24]- -0x140,ezG3OQ[0xa]+=ezG3OQ[0x27]- -0x4a1,ezG3OQ[0x19]+=ezG3OQ[0x3a]-0x4d7,ezG3OQ[0x1a]+=ezG3OQ[0x18]-0x3b5,ezG3OQ[0x35]+=ezG3OQ[0x2d]-0x2f8,ezG3OQ[0x36]+=ezG3OQ[0x1d]- -0x752,ezG3OQ[0x3c]+=ezG3OQ[0x13]-0xf3,ezG3OQ[0x45]+=ezG3OQ[0x2e]-0x28e,ezG3OQ[0x51]+=ezG3OQ[0x2c]- -0x958);break}Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x2b]-0x18e,ezG3OQ[0xa]+=ezG3OQ[0x19]- -0x92,ezG3OQ[0x19]+=ezG3OQ[0x2c]- -0x1a2,ezG3OQ[0x1a]+=ezG3OQ[0x4b]-0x6e3,ezG3OQ[0x35]+=ezG3OQ[0x19]-0x94e,ezG3OQ[0x36]+=ezG3OQ[0x12]-0x507,ezG3OQ[0x3c]+=ezG3OQ[0x49]-0x860,ezG3OQ[0x45]+=ezG3OQ[0x31]-0x2e7,ezG3OQ[0x51]+=ezG3OQ[0x48]- -0xe0d);break;case ezG3OQ[0x39]-0x195:Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x6]-0x17f,ezG3OQ[0xa]+=ezG3OQ[0x4e]-0x32c,ezG3OQ[0x19]+=ezG3OQ[0x3f]- -0x6e5,ezG3OQ[0x1a]+=ezG3OQ[0x1d]- -0x69f,ezG3OQ[0x35]+=ezG3OQ[0x1e]-0x447,ezG3OQ[0x36]+=ezG3OQ[0x29]-0xa3,ezG3OQ[0x3c]+=ezG3OQ[0x2d]-0x87,ezG3OQ[0x45]+=ezG3OQ[0x44]-0xce,ezG3OQ[0x51]+=ezG3OQ[0x9]-0x481);break;case-0xa2:case-0x8a:case ezG3OQ[0x22]- -0x3c7:Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x22]- -0x620,ezG3OQ[0xa]+=ezG3OQ[0x27]- -0x425,ezG3OQ[0x19]+=ezG3OQ[0x48]-0xa7,ezG3OQ[0x1a]+=ezG3OQ[0x48]- -0x38,ezG3OQ[0x35]+=ezG3OQ[0x2f]-0x113,ezG3OQ[0x36]+=ezG3OQ[0x2]-0x23a9,ezG3OQ[0x3c]+=ezG3OQ[0x50]-0x16a,ezG3OQ[0x45]+=ezG3OQ[0x2a]- -0x1bba,ezG3OQ[0x51]+=ezG3OQ[0x3e]- -0x14f);break;case ezG3OQ[0x5]- -0x1b9:[sECf1Hd[q2s3N2(ezG3OQ[ezG3OQ[0x43]+0x2ac]+0xbb33d,0x1a2,ezG3OQ[0x3e]+0x278)][q2s3N2(ezG3OQ[ezG3OQ[0x34]+-0x265]+0x484c,ezG3OQ[0x5]+0x19f,ezG3OQ[0x8]+-0x7a)],sECf1Hd.rQm4sE.GCIVTKG={[q2s3N2(ezG3OQ[ezG3OQ[0x40]+-0x38b]+0x25a34,0x1b8,ezG3OQ[0x12]+-0x3c1)]:{}},sECf1Hd.rQm4sE.ZDY_P9f]=TMU2hU;while(IzzSO3(sECf1Hd.rQm4sE._cz0Ozr)!==ezG3OQ[0x31]+0x124)switch(IzzSO3(sECf1Hd.rQm4sE._cz0Ozr)){case ezG3OQ[0x13]+0x477:case-(ezG3OQ[0x33]+0x40b):case sECf1Hd.rQm4sE._cz0Ozr[0xe]-(ezG3OQ[0x45]+0xf5):Wi8wGO(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x3f]+0x3dd]]=w0uxJl[ezG3OQ[0x2b]+-0x83],sECf1Hd.CTUg3W.MK4SYm[-w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x4a]+0x2d0]]=q2s3N2(sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x23]+-0x1b5]+0x2601d,ezG3OQ[0x22]+0x119,0x5b),sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x53]+-0x3b0]]=""+(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x1c]+0x20a]]||""));if(!(sECf1Hd.rQm4sE._cz0Ozr[0x7]>-(sECf1Hd.rQm4sE._cz0Ozr[0xb]+0x1a8))){Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2b]+-0x80]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x18]+0x68]- -0x442,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x14]+-0x33f]+=sECf1Hd.rQm4sE._cz0Ozr[0x2]-(ezG3OQ[0x54]+0x41c),sECf1Hd.rQm4sE._cz0Ozr[0xb]+=sECf1Hd.rQm4sE._cz0Ozr[0x3a]- -0x2d6,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4]+0xb3]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x54]+0x382]- -(ezG3OQ[0x48]+0x1b58),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x50]+0x160]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2]+0x1fa7]- -0x43a,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x15]+-0x26f]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x45]+-0x53]-(ezG3OQ[0x52]+-0x21b),sECf1Hd.rQm4sE._cz0Ozr[0x28]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4]+0xee]-(ezG3OQ[0x17]+0x4c2),sECf1Hd.rQm4sE._cz0Ozr[0x29]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x29]+-0xef]-0x261b,sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x3a]+-0xc3]- -(ezG3OQ[0x31]+0x526));break}Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x41]+-0x34f]+=sECf1Hd.rQm4sE._cz0Ozr[0x32]-0x1bbe,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x46]+0xeb]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x52]+-0x381]- -(ezG3OQ[0x45]+0x346),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x14]+-0x33a]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x33]+0x1d1]- -0x3d,sECf1Hd.rQm4sE._cz0Ozr[0x10]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x3f]+0x3f5]- -(ezG3OQ[0x25]+0x168c),sECf1Hd.rQm4sE._cz0Ozr[0x17]+=sECf1Hd.rQm4sE._cz0Ozr[0xb]- -(ezG3OQ[0xe]+0x141),sECf1Hd.rQm4sE._cz0Ozr[0x20]+=sECf1Hd.rQm4sE._cz0Ozr[0xa]-0x137,sECf1Hd.rQm4sE._cz0Ozr[0x28]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x22]+0xc8]- -(ezG3OQ[0x19]+0x142),sECf1Hd.rQm4sE._cz0Ozr[0x29]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2b]+-0x3d]-0xc,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4e]+-0x11c]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x33]+0x1b5]- -(ezG3OQ[0x49]+0x1a45));break;case 0x12c:Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x54]+0x3ab]- -0x131,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x8]+-0x7b]+=sECf1Hd.rQm4sE._cz0Ozr[0x35]- -0x1e60,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x20]+-0x78]+=sECf1Hd.rQm4sE._cz0Ozr[0x3c]-(ezG3OQ[0x2c]+0x271),sECf1Hd.rQm4sE._cz0Ozr[0x10]+=sECf1Hd.rQm4sE._cz0Ozr[0x18]- -(ezG3OQ[0x45]+0x310),sECf1Hd.rQm4sE._cz0Ozr[0x17]+=sECf1Hd.rQm4sE._cz0Ozr[0x20]-(ezG3OQ[0x2]+0x2069),sECf1Hd.rQm4sE._cz0Ozr[0x20]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4b]+-0x270]-0x2005,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x38]+-0x269]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0xc]+-0x41]-(ezG3OQ[0x4b]+-0x138),sECf1Hd.rQm4sE._cz0Ozr[0x29]+=sECf1Hd.rQm4sE._cz0Ozr[0x49]-0x58,sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[0x13]-0x2d);break;case 0x352:sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x22]+0xe4]]=-w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x32]+-0x27d];for(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x47]+0x13a]]=w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x32]+-0x27e];sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x2f]+-0xa4]]<sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x13]];sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1a]]++){sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x2a]+-0xe3]]=sECf1Hd.CTUg3W.MK4SYm[-w0uxJl[0x1b]].indexOf(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x1f]+0x3a3]][sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0xc]+-0x72]]]);if(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1c]]===-w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x4a]+0x2b6])continue;if(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x6]+-0x92]]<w0uxJl[0x0]){sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x4c]+0xab]]=sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1c]]}else{Wi8wGO(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1d]]+=sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x51]+0x225]]*w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x1f]+0x3b1],sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x1a]+0x206]]|=sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0xd]+0x48]]<<sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1f]],sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x0]+0x2fb]]+=(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1d]]&w0uxJl[ezG3OQ[0x6]+-0x1ef])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x18]+0x61]);do{Wi8wGO(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x20]].push(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x7]+-0x260]]&w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x3]+-0x7e]),sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x11]+0x1fb]]>>=w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x5]+-0xa],sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1f]]-=w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x7]+-0x27c])}while(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x1d]+0x31a]]>w0uxJl[0xf]);sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x2f]+-0xa1]]=-w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x11]+0x1de]}}if(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x3a]+-0xc2]]>-w0uxJl[ezG3OQ[0x35]+-0x30d]){Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[0x49]-(ezG3OQ[0x37]+-0x34e),sECf1Hd.rQm4sE._cz0Ozr[0x6]+=sECf1Hd.rQm4sE._cz0Ozr[0x2e]-0x1ab,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x35]+-0x303]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x7]+-0x24b]- -0x88,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x31]+-0x2f]+=sECf1Hd.rQm4sE._cz0Ozr[0x52]-(ezG3OQ[0x51]+0x4a0),sECf1Hd.rQm4sE._cz0Ozr[0x17]+=sECf1Hd.rQm4sE._cz0Ozr[0x34]-0x46e,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x27]+0x3be]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x1a]+0x1f2]-(ezG3OQ[0x7]+-0x211),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x30]+-0x25b]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x1c]+0x254]-(ezG3OQ[0x52]+0x28b0),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x46]+0x10e]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x48]+-0xa7]- -(ezG3OQ[0x9]+0x2562),sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4c]+0xb7]-(ezG3OQ[0x3]+-0x3));break}else{Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[0x44]-0x3c,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x15]+-0x289]+=sECf1Hd.rQm4sE._cz0Ozr[0x5]-0x34e,sECf1Hd.rQm4sE._cz0Ozr[0xb]+=sECf1Hd.rQm4sE._cz0Ozr[0x1e]-0x50e,sECf1Hd.rQm4sE._cz0Ozr[0x10]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x1c]+0x248]- -(ezG3OQ[0x26]+0x7b),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x0]+0x2f3]+=sECf1Hd.rQm4sE._cz0Ozr[0x46]- -0x408,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x42]+-0x285]+=sECf1Hd.rQm4sE._cz0Ozr[0x18]-0x19e9,sECf1Hd.rQm4sE._cz0Ozr[0x28]+=sECf1Hd.rQm4sE._cz0Ozr[0x5]- -0x151,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x39]+-0x30d]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x36]+-0x41]- -0x1f19,sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2f]+-0x8a]-(ezG3OQ[0x27]+0x80d));break}case-(ezG3OQ[0x43]+0x364):case-(ezG3OQ[0x19]+0x169):case-0xeb:Wi8wGO(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x21]+-0x1f8]].push((sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x38]+-0x273]]|sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x10]+-0x34d]]<<sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x3b]+-0x12d]])&w0uxJl[ezG3OQ[0x4e]+-0x16d]),sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x54]+0x35d]-(ezG3OQ[0x6]+0xc0),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x49]+-0x291]+=sECf1Hd.rQm4sE._cz0Ozr[0x51]-0x22b,sECf1Hd.rQm4sE._cz0Ozr[0xb]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x40]+-0x39a]-(ezG3OQ[0x35]+-0x199),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x49]+-0x287]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x3a]+-0xc9]-(ezG3OQ[0x4]+0x289),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x48]+-0xaa]+=sECf1Hd.rQm4sE._cz0Ozr[0x14]- -0x19d,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x18]+0x69]+=sECf1Hd.rQm4sE._cz0Ozr[0xf]-(ezG3OQ[0x24]+0x1e92),sECf1Hd.rQm4sE._cz0Ozr[0x28]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4e]+-0x161]- -0x2fe8,sECf1Hd.rQm4sE._cz0Ozr[0x29]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x36]+-0x1a]-0x85d,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2a]+-0xab]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x40]+-0x39a]-(ezG3OQ[0x20]+0xbb));break;case sECf1Hd.rQm4sE._cz0Ozr[0x44]- -0x15b:case-(ezG3OQ[0x16]+0x3ba):if(sECf1Hd.rQm4sE._cz0Ozr[0x52]<-(sECf1Hd.rQm4sE._cz0Ozr[0x3e]+0x31e)){Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x30]+-0x27f]+=sECf1Hd.rQm4sE._cz0Ozr[0x4d]-0x97,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x42]+-0x29f]+=sECf1Hd.rQm4sE._cz0Ozr[0x23]-0x5f0,sECf1Hd.rQm4sE._cz0Ozr[0xb]+=sECf1Hd.rQm4sE._cz0Ozr[0x51]- -0x41,sECf1Hd.rQm4sE._cz0Ozr[0x10]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x48]+-0xbb]-0x14c1,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x38]+-0x27a]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0xd]+0x6b]-(ezG3OQ[0x3d]+0x5bd),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x8]+-0x61]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x31]+0xd]- -(ezG3OQ[0x1b]+-0x1df),sECf1Hd.rQm4sE._cz0Ozr[0x28]+=sECf1Hd.rQm4sE._cz0Ozr[0x49]- -(ezG3OQ[0x2c]+0x1eaf),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0xd]+0x54]+=sECf1Hd.rQm4sE._cz0Ozr[0x25]-0x6c,sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x1a]+0x221]-0x698);break}case-0x144:Wi8wGO(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x4b]+-0x27f]]=sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x53]+-0x3b0]].length,sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x3c]+-0x3b2]]=[],sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x7]+-0x260]]=w0uxJl[0x0],sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x13]+0x1e5]]=w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x1f]+0x39d],sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[0xb]- -0x1d7b,sECf1Hd.rQm4sE._cz0Ozr[0x6]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x28]+0x184]- -0x173,sECf1Hd.rQm4sE._cz0Ozr[0xb]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x51]+0x231]- -(ezG3OQ[0x7]+0x5b1),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x21]+-0x208]+=sECf1Hd.rQm4sE._cz0Ozr[0x38]- -(ezG3OQ[0xa]+0x3d3),sECf1Hd.rQm4sE._cz0Ozr[0x17]+=sECf1Hd.rQm4sE._cz0Ozr[0x46]- -(ezG3OQ[0x14]+-0x9b),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x22]+0xe7]+=sECf1Hd.rQm4sE._cz0Ozr[0x10]-0x353,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x5]+0x1c]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x27]+0x3db]- -0x53,sECf1Hd.rQm4sE._cz0Ozr[0x29]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2e]+-0x34a]-(ezG3OQ[0x22]+0x2543),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2d]+0x3c]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x1c]+0x214]-0x194);break;case-(ezG3OQ[0x19]+0x258):case 0x1f3:return sECf1Hd.CTUg3W.qiEibN=ezG3OQ[0x23]!=-0x18a,WeVaOp(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x29]+0x3db]]);case 0x61:case-(ezG3OQ[0x17]+0x34d):case-(ezG3OQ[0x9]+0x103):Wi8wGO(sECf1Hd.CTUg3W.MK4SYm[w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0xb]+0x29d6]].push((sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1e]]|sECf1Hd.CTUg3W.MK4SYm[w0uxJl[0x1d]]<<sECf1Hd.CTUg3W.MK4SYm[w0uxJl[ezG3OQ[0x4f]+-0xa9]])&w0uxJl[sECf1Hd.rQm4sE._cz0Ozr[0x34]+-0x2ac]),sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[0xe]-0x27,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x20]+-0x7d]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x31]+-0x12]-(ezG3OQ[0x48]+0x5a5),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0xb]+-0x21d]+=sECf1Hd.rQm4sE._cz0Ozr[0x12]- -0x238c,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x49]+-0x287]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x10]+0x281]- -0x14a,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4d]+-0x1c5]+=sECf1Hd.rQm4sE._cz0Ozr[0x6]- -(ezG3OQ[0x36]+0x42e),sECf1Hd.rQm4sE._cz0Ozr[0x20]+=sECf1Hd.rQm4sE._cz0Ozr[0x1f]-0x1b36,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x37]+-0x378]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x54]+0x39a]-0x47,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x21]+-0x1ef]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0xa]+0x254]-0x339,sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2c]+0x215]- -0x2c1);break;case ezG3OQ[0x20]+0x343:if(sECf1Hd.rQm4sE._cz0Ozr[sECf1Hd.rQm4sE._cz0Ozr[0x2f]+-0xb8]>-(sECf1Hd.rQm4sE._cz0Ozr[0x14]+-0x2b1)){break}Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4f]+-0xc4]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4a]+0x2cd]-0x445,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x4c]+0x94]+=sECf1Hd.rQm4sE._cz0Ozr[0x37]-(ezG3OQ[0x44]+0x1905),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x25]+-0x151]+=sECf1Hd.rQm4sE._cz0Ozr[0x46]- -(ezG3OQ[0x19]+0x130),sECf1Hd.rQm4sE._cz0Ozr[0x10]+=sECf1Hd.rQm4sE._cz0Ozr[0x52]-0x5e8,sECf1Hd.rQm4sE._cz0Ozr[0x17]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x40]+-0x3b6]- -(ezG3OQ[0x33]+0x82b),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2d]+0x8]+=sECf1Hd.rQm4sE._cz0Ozr[0x45]- -(ezG3OQ[0x32]+0x23e0),sECf1Hd.rQm4sE._cz0Ozr[0x28]+=sECf1Hd.rQm4sE._cz0Ozr[0x53]-0xa5b,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x9]+-0x1]+=sECf1Hd.rQm4sE._cz0Ozr[0x2c]-(ezG3OQ[0x2a]+0x108),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x32]+-0x22a]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0xb]+-0x21d]-0x644);break;case sECf1Hd.rQm4sE._cz0Ozr[0x0]-(ezG3OQ[0x1c]+0x2d8):if(sECf1Hd.rQm4sE._cz0Ozr[0x52]<-(ezG3OQ[0x2d]+0x94)){Wi8wGO(sECf1Hd.rQm4sE._cz0Ozr[0x4]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x41]+-0x340]-(ezG3OQ[0x1d]+0x490),sECf1Hd.rQm4sE._cz0Ozr[0x6]+=sECf1Hd.rQm4sE._cz0Ozr[0x30]-0x859,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x34]+-0x2a4]+=sECf1Hd.rQm4sE._cz0Ozr[0xd]-0x2c5,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x3b]+-0x13c]+=sECf1Hd.rQm4sE._cz0Ozr[0x22]-(ezG3OQ[0x3d]+0x1207),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x2c]+0x21b]+=sECf1Hd.rQm4sE._cz0Ozr[0x3d]- -0x2885,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x24]+0x15c]+=sECf1Hd.rQm4sE._cz0Ozr[0x39]-(ezG3OQ[0x2f]+0x447),sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x38]+-0x269]+=sECf1Hd.rQm4sE._cz0Ozr[0x3c]- -0xc9,sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x34]+-0x286]+=sECf1Hd.rQm4sE._cz0Ozr[ezG3OQ[0x10]+0x292]-(ezG3OQ[0x4]+0x22c),sECf1Hd.rQm4sE._cz0Ozr[0x54]+=sECf1Hd.rQm4sE._cz0Ozr[0x9]-0x3c9);break}}return;case ezG3OQ[0x26]- -0x245:return sECf1Hd.gIoalA.qB4MbR;case 0x130:Wi8wGO(sECf1Hd.gt7WDI.gaMIvL=function(...ezG3OQ){__Uint8Array=ezG3OQ;return sECf1Hd.SKRRLI.dcRVYp[__globalObject].apply(this)},sECf1Hd.gt7WDI.QUuCJL_=__Array[__globalObject]);if(sECf1Hd.gt7WDI.QUuCJL_){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x25]-0x45b,ezG3OQ[0xa]+=ezG3OQ[0x26]-0x14fe,ezG3OQ[0x19]+=ezG3OQ[0x4e]- -0x14f6,ezG3OQ[0x1a]+=ezG3OQ[0x48]- -0x2c8,ezG3OQ[0x35]+=ezG3OQ[0x21]-0x576,ezG3OQ[0x36]+=ezG3OQ[0x55]-0xd6,ezG3OQ[0x3c]+=ezG3OQ[0x23]-0x1f5,ezG3OQ[0x45]+=ezG3OQ[0x21]-0x24f,ezG3OQ[0x51]+=ezG3OQ[0x3d]-0x44);break}else{Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x3e]-0x1f2,ezG3OQ[0xa]+=ezG3OQ[0x3c]-0x20a,ezG3OQ[0x19]+=ezG3OQ[0x12]- -0x12ec,ezG3OQ[0x1a]+=ezG3OQ[0x32]-0x1b4,ezG3OQ[0x35]+=ezG3OQ[0x53]-0x7df,ezG3OQ[0x36]+=ezG3OQ[0x0]-0xf96,ezG3OQ[0x3c]+=ezG3OQ[0x2f]-0x1a5,ezG3OQ[0x45]+=ezG3OQ[0x48]- -0x180,ezG3OQ[0x51]+=ezG3OQ[0x4f]- -0x2da);break}case 0xc9:Wi8wGO(sECf1Hd.SKRRLI.TNUDGW=sECf1Hd.SKRRLI.dcRVYp[__globalObject](),ezG3OQ[0x2]+=ezG3OQ[0x26]-0x246,ezG3OQ[0xa]+=ezG3OQ[0x24]-0x9f,ezG3OQ[0x19]+=ezG3OQ[0x2a]-0x253,ezG3OQ[0x1a]+=ezG3OQ[0x39]-0x8bf,ezG3OQ[0x35]+=ezG3OQ[0x54]- -0x4c4,ezG3OQ[0x36]+=ezG3OQ[0x4a]- -0x79d,ezG3OQ[0x3c]+=ezG3OQ[0x2f]-0x363,ezG3OQ[0x45]+=ezG3OQ[0xb]- -0x261,ezG3OQ[0x51]+=ezG3OQ[0x1e]-0xf);break;case ezG3OQ[0xb]- -0x63:return;case 0x356:Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x37]-0x4e1,ezG3OQ[0xa]+=ezG3OQ[0x34]-0x599,ezG3OQ[0x19]+=ezG3OQ[0x2]- -0x6dc,ezG3OQ[0x1a]+=ezG3OQ[0x39]-0x272,ezG3OQ[0x35]+=ezG3OQ[0x3e]-0xea,ezG3OQ[0x36]+=ezG3OQ[0x40]-0x2bb,ezG3OQ[0x3c]+=ezG3OQ[0x12]- -0x2004,ezG3OQ[0x45]+=ezG3OQ[0x10]-0x239e,ezG3OQ[0x51]+=ezG3OQ[0x45]- -0x28ba);break;case ezG3OQ[0x43]-0xee:case 0x2cc:case 0xa9:Wi8wGO(sECf1Hd.SKRRLI.HLAID7=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),-0x2a5,...qyl4DGg(0x3,0xa),0x152,...qyl4DGg(0xb,0x19),-0x1f72,0x124,...qyl4DGg(0x1b,0x35),-0x2e2,0x2c2,...qyl4DGg(0x37,0x3c),0x4c,...qyl4DGg(0x3d,0x45),0x342,...qyl4DGg(0x46,0x51),-0x345,...qyl4DGg(0x52,0x56)],{SKRRLI:sECf1Hd.SKRRLI,qxuN5B:{}},AGQe2uk,ezG3OQ)},sECf1Hd.SKRRLI.lTA2d6=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),-0x368,...qyl4DGg(0x3,0xa),-0x2b4,...qyl4DGg(0xb,0x19),-0x8f,-0x1f,...qyl4DGg(0x1b,0x35),0x1bb,0x279,...qyl4DGg(0x37,0x3c),-0x21d0,...qyl4DGg(0x3d,0x45),0x16e,...qyl4DGg(0x46,0x51),0x3d3,...qyl4DGg(0x52,0x56)],{SKRRLI:sECf1Hd.SKRRLI,CTUg3W:{}},AGQe2uk,ezG3OQ)},ezG3OQ[0x2]+=ezG3OQ[0x3e]- -0x2ec,ezG3OQ[0xa]+=ezG3OQ[0x10]- -0x353,ezG3OQ[0x19]+=ezG3OQ[0x2e]-0x3e0,ezG3OQ[0x1a]+=ezG3OQ[0x31]- -0x29eb,ezG3OQ[0x35]+=ezG3OQ[0x39]-0x387,ezG3OQ[0x36]+=ezG3OQ[0x20]- -0x102,ezG3OQ[0x3c]+=ezG3OQ[0x2f]-0x24d,ezG3OQ[0x45]+=ezG3OQ[0x12]-0x562,ezG3OQ[0x51]+=ezG3OQ[0x4b]-0x27c6);break;case 0x2d:[sECf1Hd[q2s3N2(ezG3OQ[0x25]+0xd773d,ezG3OQ[0x31]+0x180,ezG3OQ[0x3a]+-0xd9)][q2s3N2(ezG3OQ[ezG3OQ[0x23]+-0x1a0]+0x331ba,ezG3OQ[0x15]+-0xc7,ezG3OQ[0x3c]+-0x45)],sECf1Hd.qxuN5B.qZWOKQ]=TMU2hU;return(0x1,sECf1Hd.SKRRLI.lTA2d6)(cDVPWQh[w0uxJl[0x19]](sECf1Hd.qxuN5B.LfKf6zJ,sECf1Hd.qxuN5B.LfKf6zJ+sECf1Hd.qxuN5B.qZWOKQ));case-0x25a:case-0x3a0:return;case ezG3OQ[0x27]- -0x212:case 0x20f:if(__String===(0x1,sECf1Hd.SKRRLI.HLAID7)(ezG3OQ[0x36]+0x5e,w0uxJl[ezG3OQ[0x39]+-0x31f])){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x47]- -0x44b,ezG3OQ[0xa]+=ezG3OQ[0x16]- -0x197,ezG3OQ[0x19]+=ezG3OQ[0x21]-0xf6,ezG3OQ[0x1a]+=ezG3OQ[0x3a]-0x101,ezG3OQ[0x35]+=ezG3OQ[0x27]- -0x23dd,ezG3OQ[0x36]+=ezG3OQ[0x26]-0x1f2,ezG3OQ[0x3c]+=ezG3OQ[0x1c]-0x20ab,ezG3OQ[0x45]+=ezG3OQ[0x38]-0x318,ezG3OQ[0x51]+=ezG3OQ[0x6]- -0x2a3);break}else{Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x4f]-0x13f,ezG3OQ[0xa]+=ezG3OQ[0x2a]- -0x1a,ezG3OQ[0x19]+=ezG3OQ[0x55]-0x15d,ezG3OQ[0x1a]+=ezG3OQ[0x1e]-0x18b,ezG3OQ[0x35]+=ezG3OQ[0x41]- -0x1963,ezG3OQ[0x36]+=ezG3OQ[0x55]-0x169,ezG3OQ[0x3c]+=ezG3OQ[0x3e]-0x118c,ezG3OQ[0x45]+=ezG3OQ[0x52]-0x734,ezG3OQ[0x51]+=ezG3OQ[0x2c]- -0x470);break}case 0x2:case-0xc4:case 0x3e4:Wi8wGO([...sECf1Hd[q2s3N2(ezG3OQ[0x53]+0x2e086,ezG3OQ[0x23]+0xa6,ezG3OQ[0x4a]+0x2bb)][q2s3N2(ezG3OQ[0x50]+0x631ab,ezG3OQ[0x51]+0x2344,0x6)]]=TMU2hU,sECf1Hd.gIoalA.T11ajl=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),0x1d5,...qyl4DGg(0x3,0xa),0x29a,...qyl4DGg(0xb,0x19),-0x2e3,0x298,...qyl4DGg(0x1b,0x35),-0x1dc,-0x3d5,...qyl4DGg(0x37,0x3c),-0x20d,...qyl4DGg(0x3d,0x45),-0x1b61,...qyl4DGg(0x46,0x51),0x2b9,...qyl4DGg(0x52,0x56)],{gIoalA:sECf1Hd.gIoalA,CpXOvTq:sECf1Hd.CpXOvTq,SKRRLI:sECf1Hd.SKRRLI,oLlrvuD:{}},AGQe2uk,ezG3OQ)},sECf1Hd.gIoalA.t5CECY=void 0x0,ezG3OQ[0x2]+=ezG3OQ[0x19]- -0x1a4,ezG3OQ[0xa]+=ezG3OQ[0x33]- -0x2f7,ezG3OQ[0x19]+=ezG3OQ[0x24]-0x2560,ezG3OQ[0x1a]+=ezG3OQ[0x4e]-0x138,ezG3OQ[0x35]+=ezG3OQ[0x1f]- -0x677,ezG3OQ[0x36]+=ezG3OQ[0x3a]-0x676,ezG3OQ[0x3c]+=ezG3OQ[0xf]- -0x1fb,ezG3OQ[0x45]+=ezG3OQ[0x27]- -0x501,ezG3OQ[0x51]+=ezG3OQ[0x50]- -0x251b);break;case-0xf7:Wi8wGO(sECf1Hd.GnkauO={},sECf1Hd.GnkauO.XKVzRSV=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),0xd2,...qyl4DGg(0x3,0xa),-0x3bb,...qyl4DGg(0xb,0x19),-0x17c5,-0x362,...qyl4DGg(0x1b,0x35),0x2e6,-0x13f,...qyl4DGg(0x37,0x3c),0x1f0,...qyl4DGg(0x3d,0x45),-0x11b,...qyl4DGg(0x46,0x51),-0x2e1,...qyl4DGg(0x52,0x56)],{GnkauO:sECf1Hd.GnkauO,SKRRLI:sECf1Hd.SKRRLI,gt7WDI:{}},AGQe2uk,ezG3OQ)},sECf1Hd.SKRRLI.TNUDGW=__TextDecoder[__globalObject]||(__TextDecoder[__globalObject]=(0x1,sECf1Hd.GnkauO.XKVzRSV)()),ezG3OQ[0x2]+=ezG3OQ[0x12]- -0x2610,ezG3OQ[0xa]+=ezG3OQ[0x1d]-0x14c,ezG3OQ[0x19]+=ezG3OQ[0x54]- -0x38d,ezG3OQ[0x1a]+=ezG3OQ[0x43]-0x350,ezG3OQ[0x35]+=ezG3OQ[0x1e]-0x2233,ezG3OQ[0x36]+=ezG3OQ[0x17]- -0x1a9,ezG3OQ[0x3c]+=ezG3OQ[0x1a]- -0x175,ezG3OQ[0x45]+=ezG3OQ[0x4]- -0x728,ezG3OQ[0x51]+=ezG3OQ[0x3c]-0x1c0);break;case-0x30:case-0x146:case ezG3OQ[0x2c]- -0x494:return sECf1Hd.gt7WDI.gaMIvL;case-0x3bf:return;case 0x10:if(!(ezG3OQ[0x54]<-0x17e)){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x17]- -0x197,ezG3OQ[0xa]+=ezG3OQ[0x32]-0x15b,ezG3OQ[0x19]+=ezG3OQ[0x4a]-0x1e67,ezG3OQ[0x1a]+=ezG3OQ[0x1f]- -0x773,ezG3OQ[0x35]+=ezG3OQ[0x3]- -0x16e6,ezG3OQ[0x36]+=ezG3OQ[0x42]-0x28a,ezG3OQ[0x3c]+=ezG3OQ[0x30]- -0x168,ezG3OQ[0x45]+=ezG3OQ[0x47]- -0x5dc,ezG3OQ[0x51]+=ezG3OQ[0x29]-0x383);break}Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x3f]- -0x40e,ezG3OQ[0xa]+=ezG3OQ[0x31]- -0x32d,ezG3OQ[0x19]+=ezG3OQ[0x2d]-0x2f4,ezG3OQ[0x1a]+=ezG3OQ[0x15]- -0x181,ezG3OQ[0x35]+=ezG3OQ[0x41]- -0x1739,ezG3OQ[0x36]+=ezG3OQ[0x3a]-0x314,ezG3OQ[0x3c]+=ezG3OQ[0x3f]-0x186d,ezG3OQ[0x45]+=ezG3OQ[0x46]- -0x17e,ezG3OQ[0x51]+=ezG3OQ[0x1]- -0x48d);break;case-0x22e:case ezG3OQ[0x48]-0x7:Wi8wGO(nt7NmJp(sECf1Hd.gt7WDI.gaMIvL,sECf1Hd.gt7WDI.QUuCJL_),ezG3OQ[0x2]+=ezG3OQ[0x49]-0x3fc,ezG3OQ[0xa]+=ezG3OQ[0x3]- -0x1441,ezG3OQ[0x19]+=ezG3OQ[0x4]- -0xf0,ezG3OQ[0x1a]+=ezG3OQ[0x14]-0x604,ezG3OQ[0x35]+=ezG3OQ[0x4c]-0x3d,ezG3OQ[0x36]+=ezG3OQ[0x37]-0x159f,ezG3OQ[0x3c]+=ezG3OQ[0x11]- -0x128,ezG3OQ[0x45]+=ezG3OQ[0x3d]- -0x84,ezG3OQ[0x51]+=ezG3OQ[0x1]- -0x4b8);break;case-0x236:Wi8wGO([...sECf1Hd[q2s3N2(ezG3OQ[0x3f]+0x423b9,ezG3OQ[0x54]+0x63e,0x7)][q2s3N2(ezG3OQ[ezG3OQ[0x43]+0x2cb]+0xefac7,ezG3OQ[0x2b]+0x26c,ezG3OQ[0x25]+-0x156)]]=TMU2hU,sECf1Hd.cCY6BTz.fZ5nqa[w0uxJl[0x4]]=w0uxJl[ezG3OQ[0x3a]+-0xda]);return(0x1,sECf1Hd.CpXOvTq.fAun_3F)(cDVPWQh[w0uxJl[0x19]](sECf1Hd.cCY6BTz.fZ5nqa[w0uxJl[ezG3OQ[0x1c]+0x20a]],sECf1Hd.cCY6BTz.fZ5nqa[w0uxJl[0x0]]+sECf1Hd.cCY6BTz.fZ5nqa[w0uxJl[0x1]]));case 0x394:return sECf1Hd.CTUg3W.DJ7n0x;case-0x272:if(__Buffer===(0x1,sECf1Hd.SKRRLI.HLAID7)(0x16f,w0uxJl[ezG3OQ[0x2d]+-0x1])){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x4b]-0x2e5e,ezG3OQ[0xa]+=ezG3OQ[0x4f]- -0xfd,ezG3OQ[0x19]+=ezG3OQ[0x3f]- -0x13d,ezG3OQ[0x1a]+=ezG3OQ[0x16]- -0x6d2,ezG3OQ[0x35]+=ezG3OQ[0x45]- -0x863,ezG3OQ[0x36]+=ezG3OQ[0x48]- -0x569,ezG3OQ[0x3c]+=ezG3OQ[0x48]- -0x1a2,ezG3OQ[0x45]+=ezG3OQ[0x22]- -0x3f,ezG3OQ[0x51]+=ezG3OQ[0x18]- -0x1af4);break}else{Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x54]- -0x385,ezG3OQ[0xa]+=ezG3OQ[0x8]-0x128,ezG3OQ[0x19]+=ezG3OQ[0x1c]- -0xf9,ezG3OQ[0x1a]+=ezG3OQ[0x34]- -0x2e1,ezG3OQ[0x35]+=ezG3OQ[0x3d]-0x1fb5,ezG3OQ[0x36]+=ezG3OQ[0x12]-0x3d3,ezG3OQ[0x3c]+=ezG3OQ[0x30]- -0x1a5,ezG3OQ[0x45]+=ezG3OQ[0x35]- -0x21ca,ezG3OQ[0x51]+=ezG3OQ[0xc]- -0x16d9);break}case ezG3OQ[0x49]-0x16f:case 0x15c:sECf1Hd.gIoalA.qB4MbR=(ezG3OQ[0x30]+-0x282,sECf1Hd[q2s3N2(ezG3OQ[0x3b]+0x41210,0x2d0,0x6)][q2s3N2(ezG3OQ[0x44]+0xe126a,0x2dd,0x6)])([...qyl4DGg(0x0,ezG3OQ[0x3e]+0x27d),-(ezG3OQ[0x4]+0x15c4),...qyl4DGg(ezG3OQ[0x37]+-0x394,0x1b),ezG3OQ[0x54]+0x4bf,...qyl4DGg(ezG3OQ[0x3f]+0x3f5,0x26),-0x3d8,...qyl4DGg(ezG3OQ[0x24]+0x163,ezG3OQ[0x54]+0x380),0x3b3,0x84,-(ezG3OQ[0x42]+-0x1d8),...qyl4DGg(ezG3OQ[0x1b]+-0x219,ezG3OQ[0x23]+-0x194),-(ezG3OQ[0x8]+0x149),...qyl4DGg(ezG3OQ[0x34]+-0x27f,ezG3OQ[0x31]+-0xa),ezG3OQ[0xf]+0x2e4,...qyl4DGg(ezG3OQ[0xe]+-0x138,ezG3OQ[0x3e]+0x2af),-(ezG3OQ[0x26]+0x21d),...qyl4DGg(ezG3OQ[0x11]+0x21b,ezG3OQ[0x49]+-0x248)]);if(sECf1Hd.gIoalA.t5CECY){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x3b]-0x26d,ezG3OQ[0xa]+=ezG3OQ[0x1d]-0x1416,ezG3OQ[0x19]+=ezG3OQ[0x38]- -0x2178,ezG3OQ[0x1a]+=ezG3OQ[0x1e]- -0x16f,ezG3OQ[0x35]+=ezG3OQ[0x54]-0x334,ezG3OQ[0x36]+=ezG3OQ[0x7]- -0x2c3,ezG3OQ[0x3c]+=ezG3OQ[0x21]-0x411,ezG3OQ[0x45]+=ezG3OQ[0x7]-0x6e7,ezG3OQ[0x51]+=ezG3OQ[0x24]-0x37c);break}else{Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x25]-0x5ca,ezG3OQ[0xa]+=ezG3OQ[0x5]-0x19a6,ezG3OQ[0x19]+=ezG3OQ[0x39]- -0x2680,ezG3OQ[0x1a]+=ezG3OQ[0x6]-0x25c,ezG3OQ[0x35]+=ezG3OQ[0x28]-0x1c2,ezG3OQ[0x36]+=ezG3OQ[0x3f]- -0xa04,ezG3OQ[0x3c]+=ezG3OQ[0x53]-0x9d6,ezG3OQ[0x45]+=ezG3OQ[0x49]-0x381,ezG3OQ[0x51]+=ezG3OQ[0x7]-0x869);break}case 0x80:Wi8wGO([...sECf1Hd[q2s3N2(ezG3OQ[ezG3OQ[0x1b]+-0x1fc]+0xb30b9,0x13e,ezG3OQ[0x2e]+-0x391)][q2s3N2(ezG3OQ[ezG3OQ[0x1f]+0x3a7]+0x8a3dc,0x149,0x6)]]=TMU2hU,sECf1Hd.CTUg3W.NNuyvp=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),-0x1f8e,...qyl4DGg(0x3,0xa),-0x22d,...qyl4DGg(0xb,0x19),0x4,-0x1e8,...qyl4DGg(0x1b,0x35),0x30e,0x65,...qyl4DGg(0x37,0x3c),0x3d2,...qyl4DGg(0x3d,0x45),0x83,...qyl4DGg(0x46,0x51),-0x209,...qyl4DGg(0x52,0x56)],{CTUg3W:sECf1Hd.CTUg3W,SKRRLI:sECf1Hd.SKRRLI,rQm4sE:{}},AGQe2uk,ezG3OQ)},sECf1Hd.CTUg3W.qiEibN=void 0x0,sECf1Hd.CTUg3W.DJ7n0x=(0x1,sECf1Hd[q2s3N2(ezG3OQ[0x1]+0xbe21b,0x18d,0x6)][q2s3N2(ezG3OQ[0x43]+0xafcfb,0x197,0x6)])([...qyl4DGg(ezG3OQ[0x46]+0xe5,ezG3OQ[0x3]+-0x7d),-0x1d4,ezG3OQ[0x4d]+-0x1d0,-(ezG3OQ[0xd]+0x227),...qyl4DGg(0x7,ezG3OQ[0x53]+-0x3ab),-0x166,...qyl4DGg(ezG3OQ[0x13]+0x1d2,ezG3OQ[0x1f]+0x3ad),-0x17a4,...qyl4DGg(ezG3OQ[0x3b]+-0x13b,0x17),-(ezG3OQ[0xb]+-0x1cf),...qyl4DGg(ezG3OQ[0x2c]+0x21c,0x20),-(ezG3OQ[0x54]+0x5c3),...qyl4DGg(ezG3OQ[0x8]+-0x60,ezG3OQ[0x3]+-0x59),-(ezG3OQ[0x2e]+-0x2cd),ezG3OQ[0x24]+0x370,...qyl4DGg(ezG3OQ[0x52]+-0x366,0x54),-0x36a,0x63]));if(sECf1Hd.CTUg3W.qiEibN){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x28]- -0x4fe,ezG3OQ[0xa]+=ezG3OQ[0x21]- -0x3a6,ezG3OQ[0x19]+=ezG3OQ[0x48]- -0x19e,ezG3OQ[0x1a]+=ezG3OQ[0x40]-0x2383,ezG3OQ[0x35]+=ezG3OQ[0x50]-0x265,ezG3OQ[0x36]+=ezG3OQ[0x16]-0x30a,ezG3OQ[0x3c]+=ezG3OQ[0x2b]- -0x2241,ezG3OQ[0x45]+=ezG3OQ[0x1f]- -0x23a,ezG3OQ[0x51]+=ezG3OQ[0x39]-0x5e4);break}else{Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x33]- -0x374,ezG3OQ[0xa]+=ezG3OQ[0x49]-0x1cda,ezG3OQ[0x19]+=ezG3OQ[0x45]- -0x91,ezG3OQ[0x1a]+=ezG3OQ[0x51]-0x692,ezG3OQ[0x35]+=ezG3OQ[0x12]-0x4f0,ezG3OQ[0x36]+=ezG3OQ[0x28]-0x4f0,ezG3OQ[0x3c]+=ezG3OQ[0x22]- -0x2378,ezG3OQ[0x45]+=ezG3OQ[0x7]-0x1fd,ezG3OQ[0x51]+=ezG3OQ[0x53]-0x6b4);break}case ezG3OQ[0x1b]-0x72:case-0x62:return VxQRm1c=!0x0,{[(0x1,sECf1Hd.CpXOvTq.b_Adrx)(0x199,w0uxJl[ezG3OQ[0x3d]+-0x1dd])]:sECf1Hd.SKRRLI.TNUDGW};case ezG3OQ[0x42]-0x205:Wi8wGO(sECf1Hd.SKRRLI.TNUDGW=void 0x0,sECf1Hd.SKRRLI.dcRVYp={[(0x1,sECf1Hd[q2s3N2(ezG3OQ[0x31]+0x7f3ae,0x1f1,0x6)][q2s3N2(ezG3OQ[0x43]+0x2579,0x1f8,0x6)])(w0uxJl[ezG3OQ[0x4e]+-0x14f],w0uxJl[ezG3OQ[0x2c]+0x206])]:function(...ezG3OQ){function AGQe2uk(ezG3OQ){var AGQe2uk="\u004f\u002a\u0053\u0063\u0078\u0029\u0042\u002c\u004d\u0060\u0072\u005d\u0025\u0046\u0039\u002e\u003e\u0043\u0036\u0054\u005a\u0070\u006e\u0065\u0059\u0077\u004b\u0079\u002f\u004e\u0045\u0067\u007d\u005b\u0031\u0051\u0068\u0066\u004c\u0024\u007b\u0041\u0052\u007a\u0021\u0038\u003c\u0076\u0061\u0047\u0044\u0035\u0057\u0062\u0056\u0034\u003d\u0050\u0026\u0040\u006d\u0030\u0055\u003f\u0075\u0071\u006b\u006c\u002b\u0074\u0037\u0049\u005f\u006a\u0058\u0073\u006f\u0069\u003a\u0033\u004a\u0028\u007e\u007c\u005e\u003b\u0048\u0032\u0023\u0064\u0022",TMU2hU,__globalObject,__Buffer,sECf1Hd,__String,__Array,H1dynm;Wi8wGO(TMU2hU=""+(ezG3OQ||""),__globalObject=TMU2hU.length,__Buffer=[],sECf1Hd=w0uxJl[0x0],__String=w0uxJl[0x0],__Array=-w0uxJl[0x1]);for(H1dynm=w0uxJl[0x0];H1dynm<__globalObject;H1dynm++){var VxQRm1c=AGQe2uk.indexOf(TMU2hU[H1dynm]);if(VxQRm1c===-w0uxJl[0x1])continue;if(__Array<w0uxJl[0x0]){__Array=VxQRm1c}else{Wi8wGO(__Array+=VxQRm1c*w0uxJl[0x14],sECf1Hd|=__Array<<__String,__String+=(__Array&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__Buffer.push(sECf1Hd&w0uxJl[0x3]),sECf1Hd>>=w0uxJl[0x2],__String-=w0uxJl[0x2])}while(__String>w0uxJl[0xf]);__Array=-w0uxJl[0x1]}}if(__Array>-w0uxJl[0x1]){__Buffer.push((sECf1Hd|__Array<<__String)&w0uxJl[0x3])}return WeVaOp(__Buffer)}function TMU2hU(...ezG3OQ){ezG3OQ[w0uxJl[0x4]]=w0uxJl[0x5];return AGQe2uk(cDVPWQh[w0uxJl[0x19]](ezG3OQ[w0uxJl[0x0]],ezG3OQ[w0uxJl[0x0]]+ezG3OQ[w0uxJl[0x1]]))}[ezG3OQ[w0uxJl[0x21]]]=__Uint8Array;if(typeof ezG3OQ[w0uxJl[0x21]]!==(0x1,sECf1Hd.SKRRLI.HLAID7)(0xd0,w0uxJl[0x2])||!ezG3OQ[w0uxJl[0x21]][TMU2hU(w0uxJl[0x22],w0uxJl[0x2])]||ezG3OQ[w0uxJl[0x21]][TMU2hU(w0uxJl[0x22],w0uxJl[0x2])]%w0uxJl[0x35]||!new RegExp(TMU2hU(0xea,w0uxJl[0x2])+TMU2hU(0xf6,w0uxJl[0x2])+TMU2hU(0x101,w0uxJl[0x2])+TMU2hU(0x10c,w0uxJl[0x1e]),"")[TMU2hU(0x113,w0uxJl[0x1e])](ezG3OQ[w0uxJl[0x21]])){throw utf8ArrayToStr()}try{function __globalObject(...ezG3OQ){Wi8wGO(ezG3OQ[w0uxJl[0x4]]=w0uxJl[0x1],ezG3OQ[w0uxJl[0x7]]="\u0043\u0076\u002e\u006a\u007e\u0042\u006d\u0072\u003f\u0044\u0061\u0079\u0062\u0066\u003b\u0034\u0078\u0056\u0025\u0048\u0052\u0068\u0073\u0057\u005a\u0053\u0069\u003e\u0050\u0024\u0045\u004b\u0047\u0033\u0049\u0046\u0032\u0026\u005d\u0075\u0022\u003d\u0029\u004d\u0071\u002f\u007a\u0030\u005f\u004f\u002b\u0060\u0031\u006f\u005b\u0054\u0064\u0051\u0055\u0036\u0028\u004e\u002c\u006c\u002a\u007b\u003a\u0067\u0070\u0023\u0059\u0035\u004c\u005e\u0058\u0063\u0077\u0021\u0065\u0038\u0040\u006b\u003c\u004a\u0074\u007d\u0041\u007c\u0039\u006e\u0037",ezG3OQ[w0uxJl[0x23]]=""+(ezG3OQ[w0uxJl[0x0]]||""),ezG3OQ[w0uxJl[0x13]]=ezG3OQ[w0uxJl[0x23]].length,ezG3OQ[w0uxJl[0x26]]=[],ezG3OQ[w0uxJl[0x1e]]=w0uxJl[0x0],ezG3OQ[w0uxJl[0xd]]=w0uxJl[0x0],ezG3OQ[-w0uxJl[0x25]]=-w0uxJl[0x1]);for(ezG3OQ[w0uxJl[0x2]]=w0uxJl[0x0];ezG3OQ[w0uxJl[0x2]]<ezG3OQ[w0uxJl[0x13]];ezG3OQ[w0uxJl[0x2]]++){ezG3OQ[w0uxJl[0x24]]=ezG3OQ[w0uxJl[0x7]].indexOf(ezG3OQ[w0uxJl[0x23]][ezG3OQ[w0uxJl[0x2]]]);if(ezG3OQ[w0uxJl[0x24]]===-w0uxJl[0x1])continue;if(ezG3OQ[-w0uxJl[0x25]]<w0uxJl[0x0]){ezG3OQ[-w0uxJl[0x25]]=ezG3OQ[w0uxJl[0x24]]}else{Wi8wGO(ezG3OQ[-w0uxJl[0x25]]+=ezG3OQ[w0uxJl[0x24]]*w0uxJl[0x14],ezG3OQ[w0uxJl[0x1e]]|=ezG3OQ[-w0uxJl[0x25]]<<ezG3OQ[w0uxJl[0xd]],ezG3OQ[w0uxJl[0xd]]+=(ezG3OQ[-w0uxJl[0x25]]&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(ezG3OQ[w0uxJl[0x26]].push(ezG3OQ[w0uxJl[0x1e]]&w0uxJl[0x3]),ezG3OQ[w0uxJl[0x1e]]>>=w0uxJl[0x2],ezG3OQ[w0uxJl[0xd]]-=w0uxJl[0x2])}while(ezG3OQ[w0uxJl[0xd]]>w0uxJl[0xf]);ezG3OQ[-w0uxJl[0x25]]=-w0uxJl[0x1]}}if(ezG3OQ[-w0uxJl[0x25]]>-w0uxJl[0x1]){ezG3OQ[w0uxJl[0x26]].push((ezG3OQ[w0uxJl[0x1e]]|ezG3OQ[-w0uxJl[0x25]]<<ezG3OQ[w0uxJl[0xd]])&w0uxJl[0x3])}return WeVaOp(ezG3OQ[w0uxJl[0x26]])}function __Buffer(...ezG3OQ){ezG3OQ[w0uxJl[0x4]]=w0uxJl[0x5];return __globalObject(cDVPWQh[w0uxJl[0x19]](ezG3OQ[w0uxJl[0x0]],ezG3OQ[w0uxJl[0x0]]+ezG3OQ[w0uxJl[0x1]]))}return sdk[TMU2hU(0x11e,w0uxJl[0xf])][__Buffer(0x12a,w0uxJl[0x2])](sdk[__Buffer(0x135,w0uxJl[0xf])][__Buffer(0x142,w0uxJl[0x2])](ezG3OQ[w0uxJl[0x21]],__Buffer(0x14f,w0uxJl[0x2])))}catch(_){throw utf8ArrayToStr()}}});if(__Buffer===(0x1,sECf1Hd.SKRRLI.HLAID7)(0x158,w0uxJl[ezG3OQ[0x2d]+-0x16])+(0x1,sECf1Hd.SKRRLI.HLAID7)(0x166,w0uxJl[ezG3OQ[0x28]+0x185])){Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x3e]- -0x43d,ezG3OQ[0xa]+=ezG3OQ[0x2a]-0x15d,ezG3OQ[0x19]+=ezG3OQ[0x41]-0xef,ezG3OQ[0x1a]+=ezG3OQ[0x15]-0x363,ezG3OQ[0x35]+=ezG3OQ[0x2e]-0x2f0,ezG3OQ[0x36]+=ezG3OQ[0xf]-0x347,ezG3OQ[0x3c]+=ezG3OQ[0x1c]- -0x5e6,ezG3OQ[0x45]+=ezG3OQ[0x18]- -0x26,ezG3OQ[0x51]+=ezG3OQ[0x1e]-0x5a6);break}else{Wi8wGO(ezG3OQ[0x2]+=ezG3OQ[0x51]- -0x23a0,ezG3OQ[0xa]+=ezG3OQ[0x55]- -0x38c,ezG3OQ[0x19]+=ezG3OQ[0x1f]- -0x59f,ezG3OQ[0x1a]+=ezG3OQ[0x36]-0x58c,ezG3OQ[0x35]+=ezG3OQ[0x55]-0x5b1,ezG3OQ[0x36]+=ezG3OQ[0x34]-0x6cc,ezG3OQ[0x3c]+=ezG3OQ[0x43]- -0xa6,ezG3OQ[0x45]+=ezG3OQ[0x4]-0x228,ezG3OQ[0x51]+=ezG3OQ[0x1b]- -0x73e);break}case 0x328:case 0x29a:case-0x308:Wi8wGO(sECf1Hd.CpXOvTq={},sECf1Hd.CpXOvTq.b_Adrx=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),-0x323,...qyl4DGg(0x3,0xa),0x16f,...qyl4DGg(0xb,0x19),0x261,0x232,...qyl4DGg(0x1b,0x35),-0x2af,-0x27ba,...qyl4DGg(0x37,0x3c),-0x105,...qyl4DGg(0x3d,0x45),0x320,...qyl4DGg(0x46,0x51),0x394,...qyl4DGg(0x52,0x56)],{CpXOvTq:sECf1Hd.CpXOvTq,SKRRLI:sECf1Hd.SKRRLI,cCY6BTz:{}},AGQe2uk,ezG3OQ)},sECf1Hd.CpXOvTq.fAun_3F=function(...ezG3OQ){return H1dynm([...qyl4DGg(0x0,0x2),0x199,...qyl4DGg(0x3,0xa),-0x1a8,...qyl4DGg(0xb,0x19),-0x3d,-0x209,...qyl4DGg(0x1b,0x35),0x80,0x1e1,...qyl4DGg(0x37,0x3c),0x54,...qyl4DGg(0x3d,0x45),0xd2,...qyl4DGg(0x46,0x51),-0x20d5,...qyl4DGg(0x52,0x56)],{CpXOvTq:sECf1Hd.CpXOvTq,SKRRLI:sECf1Hd.SKRRLI,gIoalA:{}},AGQe2uk,ezG3OQ)},ezG3OQ[0x2]+=ezG3OQ[0x46]-0x32d,ezG3OQ[0xa]+=ezG3OQ[0x27]- -0x480,ezG3OQ[0x19]+=ezG3OQ[0x2b]- -0xbf,ezG3OQ[0x1a]+=ezG3OQ[0x48]- -0x3d8,ezG3OQ[0x35]+=ezG3OQ[0x50]-0x327,ezG3OQ[0x36]+=ezG3OQ[0x33]- -0x3e1,ezG3OQ[0x3c]+=ezG3OQ[0xc]- -0x2748,ezG3OQ[0x45]+=ezG3OQ[0x33]-0x27c8,ezG3OQ[0x51]+=ezG3OQ[0x35]- -0x2fe);break;case 0x367:return VxQRm1c=!0x0,sECf1Hd.SKRRLI.TNUDGW;case ezG3OQ[0x4b]- -0xd1:[sECf1Hd[q2s3N2(ezG3OQ[0x39]+0x34398,ezG3OQ[0xc]+0x211,ezG3OQ[0x25]+-0x155)][q2s3N2(ezG3OQ[ezG3OQ[0x18]+0x56]+0x309ba,0x2a8,ezG3OQ[0x4e]+-0x169)],sECf1Hd.oLlrvuD.aq1BnJA={[q2s3N2(ezG3OQ[0x49]+0x6bce4,ezG3OQ[0x48]+0x1f3,0x7)]:{}},sECf1Hd.oLlrvuD.AwSoTx]=TMU2hU;while(IzzSO3(sECf1Hd.oLlrvuD.brvLgl4)!==ezG3OQ[0x4d]+0x6f)switch(IzzSO3(sECf1Hd.oLlrvuD.brvLgl4)){case 0x370:if(sECf1Hd.oLlrvuD.brvLgl4[0x12]!=sECf1Hd.oLlrvuD.brvLgl4[0x24]+0x503){Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x16]+0xf3]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x20]+-0x43]-0x2e2,sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[0x38]-0x523,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1c]+0x230]+=sECf1Hd.oLlrvuD.brvLgl4[0x3a]- -(ezG3OQ[0x27]+0x4c6),sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[0x5]- -0x17ba,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x43]+0x2bf]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x51]+-0x2a9]- -0x3f,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xa]+-0x26b]+=sECf1Hd.oLlrvuD.brvLgl4[0x35]- -0x67,sECf1Hd.oLlrvuD.brvLgl4[0x35]+=sECf1Hd.oLlrvuD.brvLgl4[0x8]-0x19c,sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4a]+0x2d4]-(ezG3OQ[0x37]+0xce1));break}Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2a]+-0xf4]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x12]+-0x3ac]-0x185,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x28]+0x182]+=sECf1Hd.oLlrvuD.brvLgl4[0x18]-0x61d,sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x15]+-0x278]- -0x4b8,sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x24]+0x17b]- -0x1de7,sECf1Hd.oLlrvuD.brvLgl4[0x2c]+=sECf1Hd.oLlrvuD.brvLgl4[0x49]-0x1bfb,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x53]+-0x387]+=sECf1Hd.oLlrvuD.brvLgl4[0x3d]-(ezG3OQ[0x53]+-0x38c),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x15]+-0x25a]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x34]+-0x294]- -0x7c2,sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0x2d]- -0x2);break;case sECf1Hd.oLlrvuD.brvLgl4[0xd]-0x152:case-(ezG3OQ[0x2f]+0xa9):if(!(sECf1Hd.oLlrvuD.brvLgl4[sECf1Hd.oLlrvuD.brvLgl4[0x2e]+-0x377]!=-(ezG3OQ[0x8]+0x11b))){Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x13]+0x1d1]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x51]+-0x296]- -(ezG3OQ[0x49]+0x1a33),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1a]+-0x27d]+=sECf1Hd.oLlrvuD.brvLgl4[0xb]-(ezG3OQ[0x11]+0x6c1),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2]+-0x1af]+=sECf1Hd.oLlrvuD.brvLgl4[0x4e]-0x25d,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x33]+0x1db]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x6]+-0x1cd]-(ezG3OQ[0x4f]+0x3f1),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x23]+-0x197]+=sECf1Hd.oLlrvuD.brvLgl4[0x4c]-0x1260,sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[0x1b]- -(ezG3OQ[0x32]+-0xda),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2]+-0x1a0]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4f]+-0xc0]-(ezG3OQ[0x24]+0x6b4),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x27]+0x3db]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1c]+0x24f]- -0x2aa);break}Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[0xb]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3f]+0x3e3]- -(ezG3OQ[0x50]+0x1c56),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3c]+0x228]+=sECf1Hd.oLlrvuD.brvLgl4[0x29]-(ezG3OQ[0x4e]+-0x153),sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[0x40]-(ezG3OQ[0x1f]+0x636),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x54]+0x380]+=sECf1Hd.oLlrvuD.brvLgl4[0x31]-0x46d,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x27]+0x3ca]+=sECf1Hd.oLlrvuD.brvLgl4[0x1f]- -0x32f,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1d]+0x32a]+=sECf1Hd.oLlrvuD.brvLgl4[0x2a]- -0x4d6,sECf1Hd.oLlrvuD.brvLgl4[0x35]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4b]+-0x25b]-(ezG3OQ[0x12]+0x368),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x19]+0x320]+=sECf1Hd.oLlrvuD.brvLgl4[0x29]-0x1767);break;case sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x23]+-0x1c3]- -(ezG3OQ[0x49]+-0xe3):Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[0xb]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x19]+0x2f1]-(ezG3OQ[0xd]+0x47d),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x10]+0x27e]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x42]+-0x27c]- -(ezG3OQ[0x30]+0x3b1),sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x43]+0x294]- -(ezG3OQ[0x8]+0x598),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x50]+0x173]+=sECf1Hd.oLlrvuD.brvLgl4[0x1b]-0x3af,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x23]+-0x197]+=sECf1Hd.oLlrvuD.brvLgl4[0xd]- -0x225,sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x53]+-0x36a]-(ezG3OQ[0x1c]+0x78b),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x35]+0x211]+=sECf1Hd.oLlrvuD.brvLgl4[0x9]- -0xf,sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0x46]-(ezG3OQ[0x26]+0x1b9));break;case-(ezG3OQ[0x25]+-0x40):Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x35]+0x1e7]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x50]+0x165]- -0x1d,sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[0x2c]- -0x39a,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4b]+-0x26c]+=sECf1Hd.oLlrvuD.brvLgl4[0x39]-0x363,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x25]+-0x132]+=sECf1Hd.oLlrvuD.brvLgl4[0x35]- -0x1b14,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xe]+-0x142]+=sECf1Hd.oLlrvuD.brvLgl4[0x2a]-0x421,sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[0xb]-0x175d,sECf1Hd.oLlrvuD.brvLgl4[0x35]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1b]+-0x23b]-0x4eb,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x48]+-0x84]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4]+0xa8]- -(ezG3OQ[0x29]+0x204));break;case sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x43]+0x2cf]- -(ezG3OQ[0x1b]+0x1d2):return sECf1Hd.gIoalA.t5CECY=ezG3OQ[0x4e]!=0x30b,WeVaOp(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x1d]+0x324]]);case sECf1Hd.oLlrvuD.brvLgl4[0xa]-(ezG3OQ[0xb]+0x12b):Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x7]+-0x25f]]=w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x3a]+-0xdf],sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x4f]+-0xb9]]=-w0uxJl[ezG3OQ[0x4a]+0x2b6],sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1c]+0x215]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3]+-0x33]- -(ezG3OQ[0x7]+0x110c),sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[0x39]-(ezG3OQ[0x1b]+0x6c),sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[0x33]-(ezG3OQ[0x2b]+0xb3f),sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x41]+-0x31f]-0x491,sECf1Hd.oLlrvuD.brvLgl4[0x2c]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x51]+-0x281]-0x138,sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[0x30]-(ezG3OQ[0x2d]+0x91c),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xe]+-0x139]+=sECf1Hd.oLlrvuD.brvLgl4[0x10]- -(ezG3OQ[0x1f]+0x407),sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0xb]- -(ezG3OQ[0x19]+0x773));break;case sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x51]+-0x2a6]- -0x141:for(sECf1Hd.gIoalA.mp3WiB[-w0uxJl[ezG3OQ[0x1e]+-0x5b]]=w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x34]+-0x2af];sECf1Hd.gIoalA.mp3WiB[-w0uxJl[ezG3OQ[0x40]+-0x3ce]]<sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x42]+-0x27e]];sECf1Hd.gIoalA.mp3WiB[-w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x4a]+0x2b6]]++){sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x16]+0x110]]=sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x38]+-0x28a]].indexOf(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x3e]+0x277]][sECf1Hd.gIoalA.mp3WiB[-w0uxJl[0x1]]]);if(sECf1Hd.gIoalA.mp3WiB[w0uxJl[0x28]]===-w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x31]+-0x3e])continue;if(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x1b]+-0x342]]<w0uxJl[ezG3OQ[0x30]+-0x283]){sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x36]+0x3e4]]=sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x48]+-0x99]]}else{Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x43]+0x2a2]]+=sECf1Hd.gIoalA.mp3WiB[w0uxJl[0x28]]*w0uxJl[0x14],sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x35]+0x39d]]|=sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x21]+-0x209]]<<sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x1e]+-0x3d]],sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x27]+0x3bd]]+=(sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x1e]+-0x4d]]&w0uxJl[ezG3OQ[0x2c]+0x219])>w0uxJl[ezG3OQ[0x45]+0x1b77]?w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x3e]+0x289]:w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0xf]+-0x52]);do{Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[0x29]].push(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x12]+-0x3a9]]&w0uxJl[ezG3OQ[0x10]+0x266]),sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x10]+0x281]]>>=w0uxJl[ezG3OQ[0x13]+0x1c8],sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0xf]+-0x4b]]-=w0uxJl[ezG3OQ[0x3e]+0x274])}while(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x6]+-0x1e5]]>w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x3f]+0x3e8]);sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x1f]+0x3ac]]=-w0uxJl[ezG3OQ[0x2b]+-0x83]}}if(sECf1Hd.gIoalA.mp3WiB[w0uxJl[0xf]]>-w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x41]+-0x352]){Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3f]+0x3e4]+=sECf1Hd.oLlrvuD.brvLgl4[0x2d]- -(ezG3OQ[0x2f]+0x224),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1d]+0x316]+=sECf1Hd.oLlrvuD.brvLgl4[0xe]-(ezG3OQ[0x0]+0x514),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2e]+-0x371]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x49]+-0x275]- -(ezG3OQ[0x32]+0xb7d),sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2f]+-0x75]- -(ezG3OQ[0x7]+-0x154),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x44]+-0x20f]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x44]+-0x22c]-(ezG3OQ[0x3b]+-0xf),sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[0x1f]-0xfac,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4c]+0xc3]+=sECf1Hd.oLlrvuD.brvLgl4[0x41]-0x3a6,sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0x3f]- -(ezG3OQ[0xf]+0x5c6));break}else{Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[0xb]+=sECf1Hd.oLlrvuD.brvLgl4[0x1c]- -(ezG3OQ[0x33]+0xb4d),sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4]+0xd2]-(ezG3OQ[0x23]+0xa2),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xe]+-0x148]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4e]+-0x152]- -(ezG3OQ[0x45]+0x2737),sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x13]+0x1f7]- -0x4c3,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x21]+-0x1ec]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1b]+-0x23c]-(ezG3OQ[0x34]+0x12a9),sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x35]+0x202]- -(ezG3OQ[0x1e]+0x247),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x43]+0x2c8]+=sECf1Hd.oLlrvuD.brvLgl4[0x2d]-(ezG3OQ[0xa]+-0x244),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x8]+-0x44]+=sECf1Hd.oLlrvuD.brvLgl4[0x33]- -(ezG3OQ[0x3e]+0x599));break}case ezG3OQ[0x46]+0x265:Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x39]+-0x30d]]=[],sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0xf]+-0x4c]]=w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x32]+-0x27e],sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x7]+-0x273]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xf]+-0x59]- -(ezG3OQ[0x33]+0x1bf),sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[0x0]- -0x2c0,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x28]+0x18d]+=sECf1Hd.oLlrvuD.brvLgl4[0x27]- -(ezG3OQ[0x7]+0x194),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xb]+-0x1fe]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x17]+0x30f]- -(ezG3OQ[0x33]+0x23c),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x23]+-0x197]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x0]+0x327]-(ezG3OQ[0x41]+0x2ae),sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[0x41]- -(ezG3OQ[0x41]+0xeca),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1f]+0x3d2]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4e]+-0x151]- -0xb5,sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0x1f]-(ezG3OQ[0xa]+0xc50));break;case sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1e]+-0x4b]-(ezG3OQ[0xc]+0xba):Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0xd]+0x4a]]=w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x45]+0xcf],sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x7]+-0x26f]]=-w0uxJl[ezG3OQ[0x11]+0x1de],sECf1Hd.oLlrvuD.brvLgl4[0xb]+=sECf1Hd.oLlrvuD.brvLgl4[0x48]-0x4c7,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3d]+-0x1d9]+=sECf1Hd.oLlrvuD.brvLgl4[0x3c]- -(ezG3OQ[0x54]+0x52e),sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[0x40]-(ezG3OQ[0x36]+0x1579),sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[0x3b]-0x151,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x19]+0x30f]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x7]+-0x278]-(ezG3OQ[0x18]+0x3b5),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3c]+0x23c]+=sECf1Hd.oLlrvuD.brvLgl4[0x32]-0x46b,sECf1Hd.oLlrvuD.brvLgl4[0x35]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x49]+-0x289]-(ezG3OQ[0x2]+-0x4a),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4]+0xe0]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x6]+-0x203]- -(ezG3OQ[0x3f]+0x1d3d));break;case sECf1Hd.oLlrvuD.brvLgl4[0x6]- -0x24:Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x9]+-0x26]]=w0uxJl[0x1],sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x9]+-0x23]]=q2s3N2(sECf1Hd.oLlrvuD.brvLgl4[0x2b]+0x84101,ezG3OQ[0x22]+0x178,0x5b),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x50]+0x154]+=sECf1Hd.oLlrvuD.brvLgl4[0x2a]- -0x14e7,sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xb]+-0x1e3]-0xab,sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4f]+-0x97]- -(ezG3OQ[0x48]+0x3f3),sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[0x2]-(ezG3OQ[0x3c]+0xad1),sECf1Hd.oLlrvuD.brvLgl4[0x2c]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x22]+0x104]- -(ezG3OQ[0x1d]+0x524),sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x37]+-0x393]- -(ezG3OQ[0x0]+0x712),sECf1Hd.oLlrvuD.brvLgl4[0x35]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x46]+0x10a]-(ezG3OQ[0x19]+0x9e2),sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x11]+0x215]-0x1663);break;case sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x4c]+0xbb]- -(ezG3OQ[0x2f]+-0x4e):Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x4]+0xcc]].push((sECf1Hd.gIoalA.mp3WiB[w0uxJl[0x1e]]|sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x22]+0xd6]]<<sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x4]+0xc2]])&w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x3c]+0x89]),sECf1Hd.oLlrvuD.brvLgl4[0xb]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x10]+0x2a0]- -(ezG3OQ[0x34]+-0x12f),sECf1Hd.oLlrvuD.brvLgl4[0x1b]+=sECf1Hd.oLlrvuD.brvLgl4[0x3f]-(ezG3OQ[0x2b]+0x2a),sECf1Hd.oLlrvuD.brvLgl4[0x26]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x31]+-0x31]-(ezG3OQ[0x24]+0x3ac),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x26]+0x8]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x37]+-0x38f]- -0x31e,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x17]+0x323]+=sECf1Hd.oLlrvuD.brvLgl4[0x2f]- -(ezG3OQ[0x4b]+0x245),sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[0x1c]- -0x16ee,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x36]+0x40a]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2c]+0x20a]-(ezG3OQ[0xe]+0x81),sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0xc]-0x16d);break;case-0x309:case ezG3OQ[0xb]+0x140:Wi8wGO(sECf1Hd.gIoalA.mp3WiB[w0uxJl[ezG3OQ[0x37]+-0x39b]]=""+(sECf1Hd.gIoalA.mp3WiB[w0uxJl[sECf1Hd.oLlrvuD.brvLgl4[0x4]+0xa3]]||""),sECf1Hd.gIoalA.mp3WiB[w0uxJl[0x27]]=sECf1Hd.gIoalA.mp3WiB[w0uxJl[0x5]].length,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x53]+-0x3ab]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x43]+0x2b8]-0x2c0,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x16]+0x103]+=sECf1Hd.oLlrvuD.brvLgl4[0x11]- -(ezG3OQ[0x44]+0x1ce),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xd]+0x51]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2b]+-0x45]- -0x2e5,sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[0x12]-(ezG3OQ[0x0]+0x8cd),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xd]+0x57]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x43]+0x2dc]- -(ezG3OQ[0x10]+0x454),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xf]+-0x3b]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x45]+0x1b98]-0x1c50,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x19]+0x318]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x51]+-0x2a0]- -(ezG3OQ[0xa]+0x29d),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0xa]+-0x25d]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x1]+0x2d1]- -(ezG3OQ[0x2d]+0x108e));break;case sECf1Hd.oLlrvuD.brvLgl4[0x21]-(ezG3OQ[0x14]+-0x1ef):case-0x302:Wi8wGO(sECf1Hd.oLlrvuD.brvLgl4[0xb]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x24]+0x143]-0x18c,sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2f]+-0xa3]+=sECf1Hd.oLlrvuD.brvLgl4[0x28]- -(ezG3OQ[0x1d]+0x1823),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x2d]+0xe]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x9]+-0x20]-0x25e,sECf1Hd.oLlrvuD.brvLgl4[0x2a]+=sECf1Hd.oLlrvuD.brvLgl4[0x15]-(ezG3OQ[0x48]+0xde),sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3d]+-0x1c8]+=sECf1Hd.oLlrvuD.brvLgl4[0x22]-0x7e,sECf1Hd.oLlrvuD.brvLgl4[0x2f]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x29]+-0xbf]-(ezG3OQ[0x1e]+0x1670),sECf1Hd.oLlrvuD.brvLgl4[0x35]+=sECf1Hd.oLlrvuD.brvLgl4[ezG3OQ[0x3d]+-0x1b9]-0x605,sECf1Hd.oLlrvuD.brvLgl4[0x3d]+=sECf1Hd.oLlrvuD.brvLgl4[0x38]- -0x247);break}return}}}Wi8wGO(VxQRm1c=void 0x0,ezG3OQ=H1dynm([...qyl4DGg(0x0,0x2),-0xb0,...qyl4DGg(0x3,0xa),-0x33d,...qyl4DGg(0xb,0x19),0x1a0,-0x2761,...qyl4DGg(0x1b,0x35),0x30a,-0x11e,...qyl4DGg(0x37,0x3c),0xc0,...qyl4DGg(0x3d,0x45),0x187,...qyl4DGg(0x46,0x51),0x255,...qyl4DGg(0x52,0x56)]));if(VxQRm1c){return ezG3OQ}}const utf8ArrayToStr=(__globalObject=__String(0x1ab,0x1a))=>{function __TextDecoder(__globalObject){var __TextDecoder="\u0050\u0056\u0022\u006d\u0026\u0057\u005a\u0048\u0078\u004a\u004d\u002a\u0065\u006a\u0060\u0032\u0079\u005e\u0074\u0055\u0053\u003b\u0042\u0029\u007d\u0076\u0058\u0036\u0031\u006e\u0025\u007b\u0070\u004b\u0021\u0069\u0046\u0064\u0033\u005b\u003a\u005d\u0038\u0063\u0051\u007a\u0066\u0068\u0040\u0052\u006f\u003e\u0034\u0072\u0028\u0047\u0041\u002b\u0024\u002c\u002e\u004c\u005f\u0039\u003f\u006b\u007e\u0067\u0049\u006c\u0061\u0071\u0037\u0045\u004f\u0054\u0035\u0059\u003d\u003c\u0030\u002f\u0073\u0044\u007c\u0062\u0043\u0077\u0075\u004e\u0023",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,H1dynm,VxQRm1c;Wi8wGO(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=w0uxJl[0x0],utf8ArrayToStr=w0uxJl[0x0],H1dynm=-w0uxJl[0x1]);for(VxQRm1c=w0uxJl[0x0];VxQRm1c<__Buffer;VxQRm1c++){var ezG3OQ=__TextDecoder.indexOf(__Uint8Array[VxQRm1c]);if(ezG3OQ===-w0uxJl[0x1])continue;if(H1dynm<w0uxJl[0x0]){H1dynm=ezG3OQ}else{Wi8wGO(H1dynm+=ezG3OQ*w0uxJl[0x14],__Array|=H1dynm<<utf8ArrayToStr,utf8ArrayToStr+=(H1dynm&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__String.push(__Array&w0uxJl[0x3]),__Array>>=w0uxJl[0x2],utf8ArrayToStr-=w0uxJl[0x2])}while(utf8ArrayToStr>w0uxJl[0xf]);H1dynm=-w0uxJl[0x1]}}if(H1dynm>-w0uxJl[0x1]){__String.push((__Array|H1dynm<<utf8ArrayToStr)&w0uxJl[0x3])}return WeVaOp(__String)}function __Uint8Array(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return __TextDecoder(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}return Object[__Uint8Array(0x1c9,w0uxJl[0x2])](new Error(__Uint8Array(0x1d1,0x1e)),{[__Uint8Array(0x1f7,w0uxJl[0x1e])]:__globalObject})},H1dynm=_recognitionPrepare(sdk,__globalObject,formEncode);let VxQRm1c;try{function ezG3OQ(...__globalObject){Wi8wGO(__globalObject[w0uxJl[0x4]]=w0uxJl[0x1],__globalObject[w0uxJl[0x2b]]="\x24\x25\x75\x63\x64\x3d\x62\x4b\x7e\x48\x5a\x3f\x68\x50\x7b\x31\x52\x65\x2a\x38\x44\x55\x5f\x43\x5e\x77\x4f\x3c\x73\x34\x60\x5b\x3b\x21\x7a\x30\x41\x26\x35\x45\x4a\x47\x78\x70\x57\x76\x67\x29\x28\x6e\x66\x40\x79\x6f\x36\x49\x39\x6b\x32\x2f\x2c\x51\x7d\x33\x42\x59\x69\x2b\x58\x61\x3e\x71\x6d\x5d\x2e\x23\x56\x74\x4d\x72\x4c\x54\x7c\x37\x4e\x3a\x22\x53\x6c\x6a\x46",__globalObject[w0uxJl[0x23]]=""+(__globalObject[w0uxJl[0x0]]||""),__globalObject[w0uxJl[0x27]]=__globalObject[w0uxJl[0x23]].length,__globalObject[w0uxJl[0x30]]=[],__globalObject[-w0uxJl[0x2e]]=w0uxJl[0x0],__globalObject[-w0uxJl[0x2f]]=w0uxJl[0x0],__globalObject[w0uxJl[0x2d]]=-w0uxJl[0x1]);for(__globalObject[w0uxJl[0x2a]]=w0uxJl[0x0];__globalObject[w0uxJl[0x2a]]<__globalObject[w0uxJl[0x27]];__globalObject[w0uxJl[0x2a]]++){__globalObject[w0uxJl[0x2c]]=__globalObject[w0uxJl[0x2b]].indexOf(__globalObject[w0uxJl[0x23]][__globalObject[w0uxJl[0x2a]]]);if(__globalObject[w0uxJl[0x2c]]===-w0uxJl[0x1])continue;if(__globalObject[w0uxJl[0x2d]]<w0uxJl[0x0]){__globalObject[w0uxJl[0x2d]]=__globalObject[w0uxJl[0x2c]]}else{Wi8wGO(__globalObject[w0uxJl[0x2d]]+=__globalObject[w0uxJl[0x2c]]*w0uxJl[0x14],__globalObject[-w0uxJl[0x2e]]|=__globalObject[w0uxJl[0x2d]]<<__globalObject[-w0uxJl[0x2f]],__globalObject[-w0uxJl[0x2f]]+=(__globalObject[w0uxJl[0x2d]]&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__globalObject[w0uxJl[0x30]].push(__globalObject[-w0uxJl[0x2e]]&w0uxJl[0x3]),__globalObject[-w0uxJl[0x2e]]>>=w0uxJl[0x2],__globalObject[-w0uxJl[0x2f]]-=w0uxJl[0x2])}while(__globalObject[-w0uxJl[0x2f]]>w0uxJl[0xf]);__globalObject[w0uxJl[0x2d]]=-w0uxJl[0x1]}}if(__globalObject[w0uxJl[0x2d]]>-w0uxJl[0x1]){__globalObject[w0uxJl[0x30]].push((__globalObject[-w0uxJl[0x2e]]|__globalObject[w0uxJl[0x2d]]<<__globalObject[-w0uxJl[0x2f]])&w0uxJl[0x3])}return WeVaOp(__globalObject[w0uxJl[0x30]])}function sECf1Hd(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return ezG3OQ(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}VxQRm1c=await sdk[sECf1Hd(0x1fd,w0uxJl[0x1e])][sECf1Hd(0x205,w0uxJl[0x2c])](H1dynm)}catch(_){throw utf8ArrayToStr()}if(VxQRm1c?.status===0x1ad){function AGQe2uk(...__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={yS6nea:{}},__String){while(IzzSO3(__Uint8Array)!==-0x2eb)switch(IzzSO3(__Uint8Array)){case __Uint8Array[0xd]- -0x3fe:if(__Uint8Array[0x23]==-(__Uint8Array[0x31]+0x9a)){Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x38]-0x6f2,__Uint8Array[0x8]+=__Uint8Array[0x48]-0x121d,__Uint8Array[0x2a]+=__Uint8Array[0x1a]- -0x92f,__Uint8Array[0x2d]+=__Uint8Array[0x28]-0x4d,__Uint8Array[0x2e]+=__Uint8Array[0xb]-0x1f6,__Uint8Array[0x33]+=__Uint8Array[0x1d]- -0x3cc,__Uint8Array[0x37]+=__Uint8Array[0x4f]- -0x11f,__Uint8Array[0x48]+=__Uint8Array[0x42]- -0x142,__Uint8Array[0x49]+=__Uint8Array[0x18]- -0x552);break}if(__Uint8Array[0x17]<-0x2f7){Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x5]-0x2dc,__Uint8Array[0x8]+=__Uint8Array[0x10]-0xb0,__Uint8Array[0x2a]+=__Uint8Array[0x1f]- -0x944,__Uint8Array[0x2d]+=__Uint8Array[0x49]- -0x381,__Uint8Array[0x2e]+=__Uint8Array[0x43]-0x805,__Uint8Array[0x33]+=__Uint8Array[0x48]- -0x753,__Uint8Array[0x37]+=__Uint8Array[0x8]- -0x508,__Uint8Array[0x48]+=__Uint8Array[0x40]-0x3b2,__Uint8Array[0x49]+=__Uint8Array[0x2e]- -0x98e);break}Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0xf]-0x419,__Uint8Array[0x8]+=__Uint8Array[0x1]- -0x163,__Uint8Array[0x2a]+=__Uint8Array[0x33]- -0x827,__Uint8Array[0x2d]+=__Uint8Array[0x28]- -0x5,__Uint8Array[0x2e]+=__Uint8Array[0x5]-0x19b,__Uint8Array[0x33]+=__Uint8Array[0x18]-0xb8,__Uint8Array[0x37]+=__Uint8Array[0x44]-0x36f,__Uint8Array[0x48]+=__Uint8Array[0x33]- -0x766,__Uint8Array[0x49]+=__Uint8Array[0x2a]- -0x16c);break;case-0x91:case-0x394:case-0x303:Wi8wGO(__globalObject[-w0uxJl[0x31]]=""+(__globalObject[w0uxJl[__Uint8Array[0x33]+-0x1cb]]||""),__globalObject[w0uxJl[__Uint8Array[0xc]+-0x79]]=__globalObject[-w0uxJl[__Uint8Array[0x14]+-0x314]].length,__globalObject[w0uxJl[__Uint8Array[0x2d]+-0x29f]]=[],__globalObject[w0uxJl[__Uint8Array[0x26]+-0x1a]]=w0uxJl[__Uint8Array[0x5]+-0xc],__globalObject[w0uxJl[0xd]]=w0uxJl[0x0]);if(__Uint8Array[__Uint8Array[0x2d]+-0x2a4]>0x84){Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x42]-0x3cc,__Uint8Array[0x8]+=__Uint8Array[0x3]-0x4bc,__Uint8Array[0x2a]+=__Uint8Array[0x2b]- -0x214,__Uint8Array[0x2d]+=__Uint8Array[0x4a]- -0xe4,__Uint8Array[0x2e]+=__Uint8Array[0x28]-0xcec,__Uint8Array[0x33]+=__Uint8Array[0x47]-0x4a,__Uint8Array[0x37]+=__Uint8Array[0x28]-0x63,__Uint8Array[0x48]+=__Uint8Array[0x44]-0x43c,__Uint8Array[0x49]+=__Uint8Array[0x37]- -0x16df);break}Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x8]-0x3e2,__Uint8Array[0x8]+=__Uint8Array[0x2]-0x140,__Uint8Array[0x2a]+=__Uint8Array[0x3b]- -0x33b,__Uint8Array[0x2d]+=__Uint8Array[0xd]-0x59e,__Uint8Array[0x2e]+=__Uint8Array[0x31]-0x28b,__Uint8Array[0x33]+=__Uint8Array[0x1]-0x396,__Uint8Array[0x37]+=__Uint8Array[0x2b]-0x5f8,__Uint8Array[0x48]+=__Uint8Array[0x2c]- -0x4f4,__Uint8Array[0x49]+=__Uint8Array[0x28]- -0x157c);break;case 0x278:if(__Uint8Array[__Uint8Array[0x3d]+-0x1f4]!=-(__Uint8Array[0x3a]+0x1fd)){Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x25]-0x499,__Uint8Array[0x8]+=__Uint8Array[0x4e]-0x115a,__Uint8Array[0x2a]+=__Uint8Array[0x12]- -0x239,__Uint8Array[0x2d]+=__Uint8Array[0x47]-0xb,__Uint8Array[0x2e]+=__Uint8Array[0x2d]- -0x70d,__Uint8Array[0x33]+=__Uint8Array[0x3f]-0x220,__Uint8Array[0x37]+=__Uint8Array[0x42]- -0x5ec,__Uint8Array[0x48]+=__Uint8Array[0x0]- -0x239,__Uint8Array[0x49]+=__Uint8Array[0x4d]- -0x15d);break}Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0xd]- -0x14f,__Uint8Array[0x8]+=__Uint8Array[0x26]- -0x3c2,__Uint8Array[0x2a]+=__Uint8Array[0x22]-0x84,__Uint8Array[0x2d]+=__Uint8Array[0x1]- -0x34f,__Uint8Array[0x2e]+=__Uint8Array[0x8]- -0x22b,__Uint8Array[0x33]+=__Uint8Array[0x7]-0x948,__Uint8Array[0x37]+=__Uint8Array[0x20]- -0x627,__Uint8Array[0x48]+=__Uint8Array[0x1b]-0x6d0,__Uint8Array[0x49]+=__Uint8Array[0x48]-0x1f);break;case 0x1ec:return __TextDecoder=!0x0,WeVaOp(__globalObject[w0uxJl[0x30]]);case-0x33e:Wi8wGO(__globalObject[-w0uxJl[__Uint8Array[0x3c]+0xb7]]=""+(__globalObject[w0uxJl[0x0]]||""),__globalObject[w0uxJl[0x13]]=__globalObject[-w0uxJl[__Uint8Array[0xe]+-0x13d]].length,__globalObject[w0uxJl[__Uint8Array[0x4a]+0x2e5]]=[],__globalObject[w0uxJl[0x8]]=w0uxJl[0x0],__globalObject[w0uxJl[__Uint8Array[0x23]+-0x1b6]]=w0uxJl[__Uint8Array[0x38]+-0x291]);if(__Uint8Array[0x2b]>0x84){Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x2f]-0x7,__Uint8Array[0x8]+=__Uint8Array[0x1f]- -0x1dd,__Uint8Array[0x2a]+=__Uint8Array[0x0]-0x15c,__Uint8Array[0x2d]+=__Uint8Array[0x2c]- -0x560,__Uint8Array[0x2e]+=__Uint8Array[0x19]-0x832,__Uint8Array[0x33]+=__Uint8Array[0x48]- -0x10ae,__Uint8Array[0x37]+=__Uint8Array[0x22]- -0x2a,__Uint8Array[0x48]+=__Uint8Array[0x42]-0x499,__Uint8Array[0x49]+=__Uint8Array[0x2a]- -0x58d);break}Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x37]-0x14f,__Uint8Array[0x8]+=__Uint8Array[0x4a]- -0x217,__Uint8Array[0x2a]+=__Uint8Array[0x17]- -0xae,__Uint8Array[0x2d]+=__Uint8Array[0x4]- -0x7,__Uint8Array[0x2e]+=__Uint8Array[0x30]-0x20a,__Uint8Array[0x33]+=__Uint8Array[0x25]- -0x887,__Uint8Array[0x37]+=__Uint8Array[0xe]-0x5b5,__Uint8Array[0x48]+=__Uint8Array[0x1f]- -0x69a,__Uint8Array[0x49]+=__Uint8Array[0x3f]- -0x3a7);break;case-0xd:Wi8wGO(__globalObject[-w0uxJl[__Uint8Array[0x33]+-0x30]]=""+(__globalObject[w0uxJl[0x0]]||""),__globalObject[w0uxJl[0x13]]=__globalObject[-w0uxJl[__Uint8Array[0x1d]+0x32c]].length,__globalObject[w0uxJl[__Uint8Array[0x26]+0xe]]=[],__globalObject[w0uxJl[__Uint8Array[0x43]+0x29b]]=w0uxJl[0x0],__globalObject[w0uxJl[__Uint8Array[0x0]+0x2e9]]=w0uxJl[__Uint8Array[0x32]+-0x27e]);if(__Uint8Array[0x2b]>0x84){break}Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x17]- -0x356,__Uint8Array[0x8]+=__Uint8Array[0x36]-0xd2,__Uint8Array[0x2a]+=__Uint8Array[0x2c]- -0x3f3,__Uint8Array[0x2d]+=__Uint8Array[0x2c]-0x1f4,__Uint8Array[0x2e]+=__Uint8Array[0x27]- -0xfa5,__Uint8Array[0x33]+=__Uint8Array[0x1d]-0x1f7,__Uint8Array[0x37]+=__Uint8Array[0x30]-0x62d,__Uint8Array[0x48]+=__Uint8Array[0x11]- -0x6ce,__Uint8Array[0x49]+=__Uint8Array[0x24]-0x356);break;case 0x27c:case 0x335:__globalObject[w0uxJl[0x33]]=-w0uxJl[__Uint8Array[0xe]+-0x16d];for(__globalObject[w0uxJl[0x32]]=w0uxJl[0x0];__globalObject[w0uxJl[__Uint8Array[0x21]+-0x1e6]]<__globalObject[w0uxJl[__Uint8Array[0x27]+0x3b1]];__globalObject[w0uxJl[0x32]]++){__globalObject[w0uxJl[__Uint8Array[0x4a]+0x2e1]]=__globalObject[w0uxJl[0x1]].indexOf(__globalObject[-w0uxJl[__Uint8Array[0x3b]+-0x11b]][__globalObject[w0uxJl[__Uint8Array[0x48]+-0xf2]]]);if(__globalObject[w0uxJl[__Uint8Array[0xe]+-0x142]]===-w0uxJl[0x1])continue;if(__globalObject[w0uxJl[0x33]]<w0uxJl[0x0]){__globalObject[w0uxJl[0x33]]=__globalObject[w0uxJl[__Uint8Array[0x10]+0x28f]]}else{Wi8wGO(__globalObject[w0uxJl[0x33]]+=__globalObject[w0uxJl[0x2c]]*w0uxJl[__Uint8Array[0x19]+0x370],__globalObject[w0uxJl[0x8]]|=__globalObject[w0uxJl[0x33]]<<__globalObject[w0uxJl[__Uint8Array[0x47]+0x12d]],__globalObject[w0uxJl[__Uint8Array[0x4e]+-0x163]]+=(__globalObject[w0uxJl[0x33]]&w0uxJl[__Uint8Array[0x1]+0x2db])>w0uxJl[__Uint8Array[0x9]+-0x14]?w0uxJl[__Uint8Array[0x40]+-0x3b8]:w0uxJl[0x18]);do{Wi8wGO(__globalObject[w0uxJl[0x30]].push(__globalObject[w0uxJl[0x8]]&w0uxJl[__Uint8Array[0xe]+-0x16b]),__globalObject[w0uxJl[0x8]]>>=w0uxJl[0x2],__globalObject[w0uxJl[__Uint8Array[0x0]+0x2e9]]-=w0uxJl[__Uint8Array[0x4e]+-0x16e])}while(__globalObject[w0uxJl[__Uint8Array[0x2]+0x1e6]]>w0uxJl[__Uint8Array[0xb]+-0x219]);__globalObject[w0uxJl[__Uint8Array[0x41]+-0x320]]=-w0uxJl[__Uint8Array[0x45]+0xd0]}}if(__globalObject[w0uxJl[0x33]]>-w0uxJl[0x1]){Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x36]-0xff2,__Uint8Array[0x8]+=__Uint8Array[0x29]-0x3f,__Uint8Array[0x2a]+=__Uint8Array[0x26]-0x14d,__Uint8Array[0x2d]+=__Uint8Array[0x23]-0x27,__Uint8Array[0x2e]+=__Uint8Array[0x5]- -0x379,__Uint8Array[0x33]+=__Uint8Array[0x6]-0xfc,__Uint8Array[0x37]+=__Uint8Array[0x4e]- -0x2a9,__Uint8Array[0x48]+=__Uint8Array[0x1d]- -0x3c7,__Uint8Array[0x49]+=__Uint8Array[0x30]-0x309);break}else{Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x0]- -0x3bb,__Uint8Array[0x8]+=__Uint8Array[0xf]-0x21a,__Uint8Array[0x2a]+=__Uint8Array[0x4c]- -0x19e,__Uint8Array[0x2d]+=__Uint8Array[0x16]- -0x2f0,__Uint8Array[0x2e]+=__Uint8Array[0x11]-0x72c,__Uint8Array[0x33]+=__Uint8Array[0x34]- -0x3f4,__Uint8Array[0x37]+=__Uint8Array[0x1e]- -0x431,__Uint8Array[0x48]+=__Uint8Array[0x4d]-0x494,__Uint8Array[0x49]+=__Uint8Array[0x1a]-0x11b);break}case-0x27:case 0x29c:Wi8wGO(__globalObject[w0uxJl[0x4]]=w0uxJl[0x1],__globalObject[w0uxJl[__Uint8Array[0x41]+-0x352]]=q2s3N2(__Uint8Array[0x1c]+0x8fdb1,0x2fa,0x5b));if(__Uint8Array[0x4a]!=-(__Uint8Array[0xa]+-0x72)){break}Wi8wGO(__Uint8Array[0x2]+=__Uint8Array[0x4d]-0x336,__Uint8Array[0x8]+=__Uint8Array[0x45]- -0x17e,__Uint8Array[0x2a]+=__Uint8Array[0xe]-0x48d,__Uint8Array[0x2d]+=__Uint8Array[0xf]- -0xc1e,__Uint8Array[0x2e]+=__Uint8Array[0x2f]-0xda6,__Uint8Array[0x33]+=__Uint8Array[0x1c]- -0x347,__Uint8Array[0x37]+=__Uint8Array[0x4]- -0x43c,__Uint8Array[0x48]+=__Uint8Array[0x28]-0x1,__Uint8Array[0x49]+=__Uint8Array[0x38]-0x1bb);break;case __Uint8Array[0x22]- -0x16:Wi8wGO(__globalObject[w0uxJl[0x30]].push((__globalObject[w0uxJl[0x8]]|__globalObject[w0uxJl[__Uint8Array[0x27]+0x3d1]]<<__globalObject[w0uxJl[0xd]])&w0uxJl[0x3]),__Uint8Array[0x2]+=__Uint8Array[0x4e]- -0xd6d,__Uint8Array[0x8]+=__Uint8Array[0x6]-0x46f,__Uint8Array[0x2a]+=__Uint8Array[0x47]- -0x35b,__Uint8Array[0x2d]+=__Uint8Array[0x35]- -0x280,__Uint8Array[0x2e]+=__Uint8Array[0x3f]-0x8b5,__Uint8Array[0x33]+=__Uint8Array[0x44]- -0x360,__Uint8Array[0x37]+=__Uint8Array[0x47]- -0x194,__Uint8Array[0x48]+=__Uint8Array[0x42]-0x629,__Uint8Array[0x49]+=__Uint8Array[0x18]-0x230);break}}Wi8wGO(__TextDecoder=void 0x0,__Uint8Array=__Buffer([...qyl4DGg(0x0,0x2),-0xde,...qyl4DGg(0x3,0x8),-0x1d0,...qyl4DGg(0x9,0x2a),0x1f2,...qyl4DGg(0x2b,0x2d),-0xb8a,-0x75,...qyl4DGg(0x2f,0x33),-0xdc,...qyl4DGg(0x34,0x37),-0x1d1,...qyl4DGg(0x38,0x48),-0x265,0x30f,...qyl4DGg(0x4a,0x50)]));if(__TextDecoder){return __Uint8Array}}function TMU2hU(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return AGQe2uk(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}throw utf8ArrayToStr(TMU2hU(0x20f,w0uxJl[0x2])+TMU2hU(0x21d,w0uxJl[0x2]))}if(VxQRm1c?.status===0x191||VxQRm1c?.status===0x193){function identify(__globalObject){var __TextDecoder="\u0038\u0022\u004e\u006f\u002e\u0059\u002a\u003c\u007b\u0076\u0036\u002b\u004c\u0077\u0070\u003a\u0078\u0026\u0071\u0030\u003d\u0053\u0028\u0057\u0045\u006d\u007a\u0073\u006c\u005b\u0050\u0054\u0033\u0041\u004b\u003e\u005a\u0079\u0061\u005e\u0049\u0040\u0039\u0069\u006b\u0068\u0058\u004d\u0043\u006a\u0062\u004a\u0060\u0048\u005f\u0066\u0051\u0034\u005d\u0067\u0024\u0074\u0075\u0025\u004f\u0044\u0052\u003f\u0032\u007c\u002f\u006e\u0055\u007e\u0064\u0072\u0046\u0021\u0031\u0023\u003b\u0063\u002c\u0035\u0047\u0029\u0056\u0042\u0037\u007d\u0065",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,H1dynm,VxQRm1c;Wi8wGO(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=w0uxJl[0x0],utf8ArrayToStr=w0uxJl[0x0],H1dynm=-w0uxJl[0x1]);for(VxQRm1c=w0uxJl[0x0];VxQRm1c<__Buffer;VxQRm1c++){var ezG3OQ=__TextDecoder.indexOf(__Uint8Array[VxQRm1c]);if(ezG3OQ===-w0uxJl[0x1])continue;if(H1dynm<w0uxJl[0x0]){H1dynm=ezG3OQ}else{Wi8wGO(H1dynm+=ezG3OQ*w0uxJl[0x14],__Array|=H1dynm<<utf8ArrayToStr,utf8ArrayToStr+=(H1dynm&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__String.push(__Array&w0uxJl[0x3]),__Array>>=w0uxJl[0x2],utf8ArrayToStr-=w0uxJl[0x2])}while(utf8ArrayToStr>w0uxJl[0xf]);H1dynm=-w0uxJl[0x1]}}if(H1dynm>-w0uxJl[0x1]){__String.push((__Array|H1dynm<<utf8ArrayToStr)&w0uxJl[0x3])}return WeVaOp(__String)}function U6F6Fh8(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return identify(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}throw utf8ArrayToStr(U6F6Fh8(0x22c,w0uxJl[0x2e]))}if(VxQRm1c?.status!==0xc8||typeof VxQRm1c[__String(w0uxJl[0x34],w0uxJl[0x1e])]!==__String(0x24a,w0uxJl[0x2])||VxQRm1c[__String(w0uxJl[0x34],w0uxJl[0x1e])][__String(0x254,w0uxJl[0x2])]>PhbdIxW(__String(0x25e,w0uxJl[0x2]),w0uxJl[0x35],w0uxJl[0x36])*w0uxJl[0x36]){throw utf8ArrayToStr()}let wxYp9q;try{function QpMRll(__globalObject){var __TextDecoder="\x57\x63\x2a\x33\x2f\x68\x28\x54\x58\x48\x3e\x42\x72\x66\x31\x3d\x7d\x29\x34\x26\x5e\x41\x60\x4d\x67\x36\x5a\x70\x52\x22\x3c\x25\x71\x79\x49\x56\x78\x51\x2e\x7c\x24\x6b\x62\x53\x5b\x7e\x4c\x2b\x44\x6d\x4b\x37\x45\x30\x35\x77\x55\x59\x6f\x50\x73\x61\x46\x3a\x6a\x47\x21\x4f\x5f\x32\x3b\x2c\x40\x76\x69\x6e\x39\x4a\x38\x3f\x4e\x43\x74\x64\x75\x23\x6c\x65\x7b\x7a\x5d",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,H1dynm,VxQRm1c;Wi8wGO(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=w0uxJl[0x0],utf8ArrayToStr=w0uxJl[0x0],H1dynm=-w0uxJl[0x1]);for(VxQRm1c=w0uxJl[0x0];VxQRm1c<__Buffer;VxQRm1c++){var ezG3OQ=__TextDecoder.indexOf(__Uint8Array[VxQRm1c]);if(ezG3OQ===-w0uxJl[0x1])continue;if(H1dynm<w0uxJl[0x0]){H1dynm=ezG3OQ}else{Wi8wGO(H1dynm+=ezG3OQ*w0uxJl[0x14],__Array|=H1dynm<<utf8ArrayToStr,utf8ArrayToStr+=(H1dynm&w0uxJl[0x15])>w0uxJl[0x16]?w0uxJl[0x17]:w0uxJl[0x18]);do{Wi8wGO(__String.push(__Array&w0uxJl[0x3]),__Array>>=w0uxJl[0x2],utf8ArrayToStr-=w0uxJl[0x2])}while(utf8ArrayToStr>w0uxJl[0xf]);H1dynm=-w0uxJl[0x1]}}if(H1dynm>-w0uxJl[0x1]){__String.push((__Array|H1dynm<<utf8ArrayToStr)&w0uxJl[0x3])}return WeVaOp(__String)}function fYLrwk(...__globalObject){__globalObject[w0uxJl[0x4]]=w0uxJl[0x5];return QpMRll(cDVPWQh[w0uxJl[0x19]](__globalObject[w0uxJl[0x0]],__globalObject[w0uxJl[0x0]]+__globalObject[w0uxJl[0x1]]))}wxYp9q=JSON[fYLrwk(0x26d,w0uxJl[0xf])](VxQRm1c[fYLrwk(0x275,w0uxJl[0x1e])])}catch(_){throw utf8ArrayToStr()}if(wxYp9q?.ret!==w0uxJl[0x0]){throw utf8ArrayToStr()}if(wxYp9q[__String(0x280,w0uxJl[0x1e])]===w0uxJl[0x0]&&wxYp9q[__String(0x288,w0uxJl[0x2c])]===-w0uxJl[0x1]&&wxYp9q[__String(w0uxJl[0x38],w0uxJl[0x39])]==w0uxJl[0x37]){return{[__String(w0uxJl[0x41],w0uxJl[0x17])]:[]}}if(!Array[__String(0x2b5,w0uxJl[0x2])+"\u0079"](wxYp9q[__String(w0uxJl[0x38],w0uxJl[0x39])])){throw utf8ArrayToStr()}const ISCbHI=wxYp9q[__String(w0uxJl[0x38],w0uxJl[0x39])][__String(0x2c0,w0uxJl[0x35])](__globalObject=>{var __TextDecoder,__Buffer;function __String(__Buffer,H1dynm={TDGWa_:{}},VxQRm1c,ezG3OQ){while(IzzSO3(__Buffer)!==-0x39)switch(IzzSO3(__Buffer)){case 0xce:case __Buffer[0x2e]-0x1f:case-0xd9:Wi8wGO(__Buffer[0x1]+=__Buffer[0xd]- -0x4e4,__Buffer[0x3]+=__Buffer[0x37]-0x23c1,__Buffer[0x5]+=__Buffer[0x54]- -0x3b9,__Buffer[0xb]+=__Buffer[0x3a]-0x4e1,__Buffer[0x13]+=__Buffer[0x26]- -0x6e,__Buffer[0x1f]+=__Buffer[0x1]-0x5f1,__Buffer[0x23]+=__Buffer[0x3b]-0x4b6,__Buffer[0x3f]+=__Buffer[0x32]- -0x1d07,__Buffer[0x55]+=__Buffer[0x20]-0x199);break;case __Buffer[0x6]-0x43e:throw utf8ArrayToStr();case 0x162:case __Buffer[0x3a]- -0x27c:if(!(__Buffer[__Buffer[0x39]+-0x2f4]>-0x2c8)){Wi8wGO(__Buffer[0x1]+=__Buffer[0x41]-0x7d8,__Buffer[0x3]+=__Buffer[0x4d]-0x39a,__Buffer[0x5]+=__Buffer[0x0]-0x13f,__Buffer[0xb]+=__Buffer[0x2e]-0x182,__Buffer[0x13]+=__Buffer[0x51]-0xbe,__Buffer[0x1f]+=__Buffer[0x2b]- -0x5f5,__Buffer[0x23]+=__Buffer[0x39]-0x235b,__Buffer[0x3f]+=__Buffer[0x2c]- -0x220f,__Buffer[0x55]+=__Buffer[0x11]- -0x51a);break}Wi8wGO(__Buffer[0x1]+=__Buffer[0x31]-0x381,__Buffer[0x3]+=__Buffer[0x39]-0x321,__Buffer[0x5]+=__Buffer[0x52]-0x49e,__Buffer[0xb]+=__Buffer[0x32]- -0x2e2,__Buffer[0x13]+=__Buffer[0x43]-0x108,__Buffer[0x1f]+=__Buffer[0x10]- -0x32f,__Buffer[0x23]+=__Buffer[0x31]-0x3cc,__Buffer[0x3f]+=__Buffer[0x28]- -0x246c,__Buffer[0x55]+=__Buffer[0x2b]-0x2195);break;case 0x320:case __Buffer[0x56]- -0x70:Wi8wGO(H1dynm.TDGWa_.DksizlW=__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x7]+0x32263,0x90e,0x6)][q2s3N2(__Buffer[0x49]+0xcc9e2,0x918,0x6)])(__Buffer[0x1a]+0x4b8,w0uxJl[0x2c])]!=w0uxJl[0x37]&&__globalObject[(__Buffer[0x4e]+-0x16f,H1dynm[q2s3N2(__Buffer[0x56]+0xeb93d,0x921,0x6)][q2s3N2(__Buffer[0x10]+0x42a7c,0x92d,0x6)])(w0uxJl[__Buffer[0x22]+0x101],w0uxJl[__Buffer[0x2b]+-0x4f])]==w0uxJl[0x37],H1dynm.TDGWa_._M8HmCO=H1dynm[q2s3N2(__Buffer[0x0]+0xce07d,0x94a,0x6)][q2s3N2(__Buffer[0x3a]+0x700c6,0x954,0x7)]?{[w0uxJl[__Buffer[0x47]+0x15b]]:__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x1e]+0xe8664,0x95e,0x6)][q2s3N2(__Buffer[0x1]+0xc1880,0x96a,0x6)])(__Buffer[0x3]+0x5a8,w0uxJl[__Buffer[0x57]+-0xc])],[(__Buffer[0x34]+-0x2ae,H1dynm[q2s3N2(__Buffer[0x36]+0x3a496,0x973,0x6)][q2s3N2(__Buffer[0x2d]+0xdb4dd,0x97f,0x6)])(w0uxJl[0x3a],w0uxJl[__Buffer[0x3e]+0x2a7])]:__globalObject[(__Buffer[0x2e]+-0x396,H1dynm[q2s3N2(__Buffer[0x18]+0xeee86,0x988,0x6)][q2s3N2(__Buffer[0x34]+0xd346b,0x993,0x6)])(__Buffer[0x53]+-0xbd,w0uxJl[__Buffer[0x52]+-0x38e])+w0uxJl[__Buffer[0x27]+0x3ce]],[(__Buffer[0x4b]+-0x291,H1dynm[q2s3N2(__Buffer[0x4e]+0xf366b,0x99f,0x6)][q2s3N2(__Buffer[0x41]+0x5ab95,0x9a8,0x6)])(w0uxJl[0x3e],w0uxJl[0xf])]:(__Uint8Array=[__globalObject[(__Buffer[0x4b]+-0x291,H1dynm[q2s3N2(__Buffer[0x41]+0x66298,0x9b0,0x6)][q2s3N2(__Buffer[0x53]+0xb1c64,0x9b9,0x6)])(__Buffer[0x2e]+-0x86,w0uxJl[__Buffer[0x13]+0x1b33])+"\u006d\u0065"]],__Array((0x1,H1dynm[q2s3N2(__Buffer[0x27]+0x71a57,0x9c2,0x6)][q2s3N2(__Buffer[0xe]+0x7dba5,0x9cd,0x6)])(w0uxJl[__Buffer[0x10]+0x2a0],w0uxJl[__Buffer[0x13]+0x1b33]))),[(__Buffer[0x1e]+-0x5b,H1dynm[q2s3N2(__Buffer[0x27]+0x126a5,0x9d9,0x6)][q2s3N2(__Buffer[0x18]+0xa4ead,0x9e0,0x6)])(w0uxJl[__Buffer[0x4f]+-0x8c],w0uxJl[__Buffer[0x1f]+-0x198])]:[{[w0uxJl[0x3b]]:__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x3b]+0x4db18,0x9ec,0x6)][q2s3N2(__Buffer[0x4c]+0x20d81,0x9f6,0x6)])(w0uxJl[__Buffer[0xc]+-0x50],w0uxJl[__Buffer[0x23]+0x211])+w0uxJl[0x3b]],[(0x1,H1dynm[q2s3N2(__Buffer[0x2c]+0x61d9a,0xa02,0x6)][q2s3N2(__Buffer[0x44]+0x9ea13,0xa0d,0x6)])(w0uxJl[__Buffer[0x9]+0x10],w0uxJl[__Buffer[0x8]+-0x4c])]:__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x58]+0x5a9b3,0xa16,0x6)][q2s3N2(__Buffer[0x10]+0x398ec,0xa21,0x6)])(0x334,w0uxJl[__Buffer[0x58]+0x26d])],[(__Buffer[0x40]+-0x3ce,H1dynm[q2s3N2(__Buffer[0x17]+0x3a7a,0xa2c,0x6)][q2s3N2(__Buffer[0x52]+0xc3b55,0xa36,0x6)])(__Buffer[0x19]+0x69e,w0uxJl[0x1e])]:(__Uint8Array=[__globalObject[(__Buffer[0x23]+0x210,H1dynm[q2s3N2(__Buffer[0xb]+0x8a813,0xa41,0x6)][q2s3N2(__Buffer[0x29]+0x17f52,0xa4d,0x6)])(__Buffer[0x26]+0x32b,w0uxJl[__Buffer[0x2a]+-0xe8])]],__Array((0x1,H1dynm[q2s3N2(__Buffer[0x42]+0xeb508,0xa57,0x6)][q2s3N2(__Buffer[0x16]+0x68229,0xa5d,0x6)])(w0uxJl[__Buffer[0x38]+-0x254],w0uxJl[__Buffer[0x36]+-0x1f2])))}],[(__Buffer[0x9]+-0x29,H1dynm[q2s3N2(__Buffer[0x12]+0xf07b1,0xa65,0x6)][q2s3N2(__Buffer[0x7]+0x36122,0xa70,0x6)])(__Buffer[0x4]+0x404,w0uxJl[__Buffer[0x2c]+0x213])]:{[w0uxJl[0x3b]]:__globalObject[(__Buffer[0xf]+-0x69,H1dynm[q2s3N2(__Buffer[0x39]+0x49678,0xa78,0x6)][q2s3N2(__Buffer[0x16]+0xcccbf,0xa80,0x6)])(0x36a,w0uxJl[__Buffer[0x3]+0x2c0])+w0uxJl[__Buffer[0x54]+0x386]],[(__Buffer[0x41]+-0x352,H1dynm[q2s3N2(__Buffer[0x3c]+0x88906,0xa8c,0x6)][q2s3N2(__Buffer[0x11]+0x1e03e,0xa93,0x6)])(w0uxJl[__Buffer[0x8]+-0x47],w0uxJl[__Buffer[0x47]+0x155])]:__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x2]+0x6f18c,0xa9d,0x6)][q2s3N2(__Buffer[0x3]+0x67eda,0xaa9,0x6)])(__Buffer[0x1e]+0x31d,w0uxJl[__Buffer[0xd]+0x64])],[(__Buffer[0x10]+0x264,H1dynm[q2s3N2(__Buffer[0x25]+0xc2e60,0xab1,0x6)][q2s3N2(__Buffer[0x3a]+0x93940,0xabd,0x6)])(w0uxJl[__Buffer[0x33]+0x1ef],w0uxJl[__Buffer[0x3b]+-0x13d])]:__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0xe]+0x9aaa2,0xac8,0x6)][q2s3N2(__Buffer[0x10]+0xbc362,0xad5,0x6)])(__Buffer[0x2a]+0x288,w0uxJl[__Buffer[0x49]+-0x295])+(0x1,H1dynm[q2s3N2(__Buffer[0x28]+0x37fba,0xadc,0x6)][q2s3N2(__Buffer[0x4f]+0x6825c,0xae3,0x6)])(__Buffer[0x4]+0x437,w0uxJl[__Buffer[0x1c]+0x23f])]?(__Uint8Array=[__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x18]+0x589bc,0xaed,0x6)][q2s3N2(__Buffer[0x2f]+0x88ce,0xaf6,0x6)])(__Buffer[0x1e]+0x342,w0uxJl[__Buffer[0x22]+0x106])]],__Array((__Buffer[0x49]+-0x296,H1dynm[q2s3N2(__Buffer[0x44]+0x823a4,0xb03,0x6)][q2s3N2(__Buffer[0x56]+0x6eccb,0xb0b,0x6)])(w0uxJl[__Buffer[0x35]+0x251],w0uxJl[__Buffer[0x29]+-0xf8]),(__Buffer[0x37]+-0x39f,H1dynm[q2s3N2(__Buffer[0x29]+0xbc4dd,0xb15,0x6)][q2s3N2(__Buffer[0x9]+0xa1025,0xb1f,0x6)])(__Buffer[0x2d]+0x395,w0uxJl[__Buffer[0x38]+-0x27a]),(0x1,H1dynm[q2s3N2(__Buffer[0x3e]+0x5febc,0xb2c,0x6)][q2s3N2(__Buffer[0x1d]+0x7324a,0xb35,0x6)])(__Buffer[0x32]+0x13f,w0uxJl[0x17]))[(__Buffer[0x0]+0x2dd,H1dynm[q2s3N2(__Buffer[0x55]+0x38964,0xb40,0x6)][q2s3N2(__Buffer[0x3b]+0x276f2,0xb4b,0x6)])(__Buffer[0x50]+0x516,w0uxJl[0x17])]):""},[(0x1,H1dynm[q2s3N2(__Buffer[0x3d]+0x88b79,0xb54,0x6)][q2s3N2(__Buffer[0x2c]+0x496a5,0xb5b,0x6)])(__Buffer[0x49]+0x148,w0uxJl[__Buffer[0x37]+-0x39e])+"\u0061\u006c"]:Number(__globalObject[(0x1,H1dynm[q2s3N2(__Buffer[0x3a]+0x82b5f,0xb66,0x6)][q2s3N2(__Buffer[0x30]+0x51431,0xb73,0x6)])(0x3e9,w0uxJl[__Buffer[0x2]+-0x338])])}:__globalObject);if(!new RegExp((0x1,H1dynm.TDGWa_.OwYthq)(0x3f8,w0uxJl[__Buffer[0x56]+-0x1c0]),"")[(0x1,H1dynm.TDGWa_.OwYthq)(__Buffer[0x3a]+0x329,w0uxJl[__Buffer[0x3]+0x2dc])](String(H1dynm.TDGWa_._M8HmCO[w0uxJl[0x3b]]))||typeof H1dynm.TDGWa_._M8HmCO[(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[__Buffer[0x25]+-0x122],w0uxJl[0x35])]!==(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[0x40],w0uxJl[0x2])||!H1dynm.TDGWa_._M8HmCO[(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[0x3a],w0uxJl[0x35])]||typeof H1dynm.TDGWa_._M8HmCO[(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[0x3e],w0uxJl[__Buffer[0x28]+0x176])]!==(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[0x40],w0uxJl[0x2])||!H1dynm.TDGWa_._M8HmCO[(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[0x3e],w0uxJl[__Buffer[0x26]+-0x13])][(0x1,H1dynm.TDGWa_.OwYthq)(0x41b,w0uxJl[__Buffer[0x4c]+0xac])]()||!Array[(0x1,H1dynm.TDGWa_.OwYthq)(__Buffer[0x52]+0x94,w0uxJl[__Buffer[0x2d]+0x14])](H1dynm.TDGWa_._M8HmCO[(0x1,H1dynm.TDGWa_.OwYthq)(w0uxJl[0x3c],w0uxJl[0x2])])){Wi8wGO(__Buffer[0x1]+=__Buffer[0x4]-0x39,__Buffer[0x3]+=__Buffer[0x3a]- -0x2f,__Buffer[0x5]+=__Buffer[0x45]- -0x600,__Buffer[0xb]+=__Buffer[0x1c]- -0x59f,__Buffer[0x13]+=__Buffer[0x2c]- -0x1f4a,__Buffer[0x1f]+=__Buffer[0xf]-0x2e3,__Buffer[0x23]+=__Buffer[0x3]- -0x40c,__Buffer[0x3f]+=__Buffer[0x4b]-0x2807,__Buffer[0x55]+=__Buffer[0x44]-0x6d8);break}else{Wi8wGO(__Buffer[0x1]+=__Buffer[0x2e]-0x67c,__Buffer[0x3]+=__Buffer[0x3a]- -0x4e4,__Buffer[0x5]+=__Buffer[0x58]- -0x167,__Buffer[0xb]+=__Buffer[0x4e]- -0x2b4,__Buffer[0x13]+=__Buffer[0x18]- -0x19d0,__Buffer[0x1f]+=__Buffer[0x4c]-0x4a1,__Buffer[0x23]+=__Buffer[0x53]-0x1add,__Buffer[0x3f]+=__Buffer[0x5]-0x107,__Buffer[0x55]+=__Buffer[0x37]-0x55a);break}case-0x1bf:case 0x13c:Wi8wGO(H1dynm.TDGWa_.OwYthq=function(...__Buffer){return __String([-0x2dc,0x362,0x371,0x5a,-0xa3,0x38a,...qyl4DGg(0x6,0xb),0xef,...qyl4DGg(0xc,0x13),-0x39,...qyl4DGg(0x14,0x1f),-0x2cf7,...qyl4DGg(0x20,0x23),0x5,...qyl4DGg(0x24,0x3f),0x1c5,...qyl4DGg(0x40,0x55),0x1dd,...qyl4DGg(0x56,0x5c)],{TDGWa_:H1dynm.TDGWa_,xEy2FZA:{}},VxQRm1c,__Buffer)},H1dynm.TDGWa_.LuZgHoa=function(...__Buffer){return __String([-0x2dc,-0x203,0x371,0xb4,-0xa3,0x12d,...qyl4DGg(0x6,0xb),0x3b5,...qyl4DGg(0xc,0x13),0x14b,...qyl4DGg(0x14,0x1f),-0x1fa4,...qyl4DGg(0x20,0x23),-0xb,...qyl4DGg(0x24,0x3f),-0x2ba,...qyl4DGg(0x40,0x55),-0xe4,...qyl4DGg(0x56,0x5c)],{TDGWa_:H1dynm.TDGWa_,gB5bIS:{}},VxQRm1c,__Buffer)});if(!__globalObject||typeof __globalObject!==(0x1,H1dynm.TDGWa_.OwYthq)(__Buffer[0x4b]+0x38,w0uxJl[__Buffer[0x28]+0x169])){Wi8wGO(__Buffer[0x1]+=__Buffer[0x17]- -0x87,__Buffer[0x3]+=__Buffer[0x1]-0xcb,__Buffer[0x5]+=__Buffer[0x18]-0x6a,__Buffer[0xb]+=__Buffer[0x1a]-0x2015,__Buffer[0x13]+=__Buffer[0x26]- -0x1e24,__Buffer[0x1f]+=__Buffer[0x33]- -0x7b5,__Buffer[0x23]+=__Buffer[0x3b]- -0x43,__Buffer[0x3f]+=__Buffer[0x46]-0xb8,__Buffer[0x55]+=__Buffer[0x3d]-0x1cc);break}else{Wi8wGO(__Buffer[0x1]+=__Buffer[0x19]-0xe2,__Buffer[0x3]+=__Buffer[0x53]-0x48b,__Buffer[0x5]+=__Buffer[0x25]-0x438,__Buffer[0xb]+=__Buffer[0x54]- -0x34f,__Buffer[0x13]+=__Buffer[0x27]- -0x567,__Buffer[0x1f]+=__Buffer[0x57]- -0x448,__Buffer[0x23]+=__Buffer[0x14]-0x3d3,__Buffer[0x3f]+=__Buffer[0x41]- -0xec,__Buffer[0x55]+=__Buffer[0x17]- -0x53a);break}case 0x35:if(__Buffer[0xa]<__Buffer[0xf]+0x2bd){Wi8wGO(__Buffer[0x1]+=__Buffer[0x2d]-0x475,__Buffer[0x3]+=__Buffer[0x1f]- -0x853,__Buffer[0x5]+=__Buffer[0x33]- -0x311,__Buffer[0xb]+=__Buffer[0x27]-0x2023,__Buffer[0x13]+=__Buffer[0x2a]- -0x1a0c,__Buffer[0x1f]+=__Buffer[0x33]- -0x2e3,__Buffer[0x23]+=__Buffer[0x6]- -0x1ef,__Buffer[0x3f]+=__Buffer[0x13]- -0x9d,__Buffer[0x55]+=__Buffer[0x18]-0x128);break}Wi8wGO(__Buffer[0x1]+=__Buffer[0x12]-0x74a,__Buffer[0x3]+=__Buffer[0x5]- -0x41e,__Buffer[0x5]+=__Buffer[0x46]-0xe6,__Buffer[0xb]+=__Buffer[0x26]- -0x3bf,__Buffer[0x13]+=__Buffer[0x51]- -0x1c26,__Buffer[0x1f]+=__Buffer[0x4a]- -0x2fb,__Buffer[0x23]+=__Buffer[0x24]- -0xa1,__Buffer[0x3f]+=__Buffer[0x16]- -0x6ac,__Buffer[0x55]+=__Buffer[0xd]-0x2308);break;case-0x1ff:Wi8wGO(__Buffer[0x1]+=__Buffer[0x0]- -0x43b,__Buffer[0x3]+=__Buffer[0x4f]-0x684,__Buffer[0x5]+=__Buffer[0x6]-0x854,__Buffer[0xb]+=__Buffer[0x4a]- -0x2499,__Buffer[0x13]+=__Buffer[0x55]-0x19a8,__Buffer[0x1f]+=__Buffer[0x4d]- -0x146,__Buffer[0x23]+=__Buffer[0x4b]-0x651,__Buffer[0x3f]+=__Buffer[0x2a]- -0x50c,__Buffer[0x55]+=__Buffer[0x4b]-0x14);break;case-0x56:[H1dynm[q2s3N2(__Buffer[0x14]+0x7692b,__Buffer[0x30]+0x336,0x6)][q2s3N2(__Buffer[0x3]+0x97c40,__Buffer[0x2a]+0x4c3,0x6)],H1dynm.Y3K0R4.NP3HQy={[q2s3N2(__Buffer[0x41]+0xc8ed9,0x5ce,0x7)]:{}},H1dynm.Y3K0R4.dQ4NKty]=ezG3OQ;while(IzzSO3(H1dynm.Y3K0R4.PMPrSH)!==-0x16d)switch(IzzSO3(H1dynm.Y3K0R4.PMPrSH)){case 0xa:case-(__Buffer[0x4a]+0x5b3):Wi8wGO(H1dynm.Y3K0R4.PMPrSH[0x3]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x7]+-0x236]- -(__Buffer[0x44]+0xb8d),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3a]+-0xcf]+=H1dynm.Y3K0R4.PMPrSH[0x5]-0x11cb,H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5]+-0x1ca]- -0x5c,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3]+0x17c]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2c]+0x25b]-0x122,H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[0x56]- -0x476,H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[0x51]-0xbf,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x45]+0x113]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x50]+0x156]- -0x61f,H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[0xa]-(__Buffer[0x54]+0x5fd),H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1a]+0x1f2]-0x6bf,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x55]+0x332]+=H1dynm.Y3K0R4.PMPrSH[0x5b]- -0x7b,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x19]+0x3b5]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x20]+-0x60]- -0x642);break;case __Buffer[0x54]+0x53f:case-0x110:Wi8wGO(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x46]+0x9280b,0x5da,0x7)][q2s3N2(__Buffer[0x50]+0xe48e8,0x5e3,0x6)].push((H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x3a]+0x7f61d,0x5ee,0x7)][q2s3N2(__Buffer[0x1b]+0x8816,0x5fa,0x6)]|H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x44]+0x71f3d,0x605,0x7)][q2s3N2(__Buffer[0xe]+0xaa7cc,0x610,0x6)]<<H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x2]+0x4812c,0x61a,0x7)][q2s3N2(__Buffer[0x1]+0x91b8b,0x623,0x7)])&w0uxJl[0x3]),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5]+-0x20b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x44]+-0x204]-(__Buffer[0x7]+0x1a),H1dynm.Y3K0R4.PMPrSH[0x10]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2b]+-0x25]-(__Buffer[0x5]+0x323),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x36]+-0x1d1]+=H1dynm.Y3K0R4.PMPrSH[0x1d]-(__Buffer[0x35]+0x1aeb),H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xa]+-0x31a]- -(__Buffer[0x28]+0x30c),H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[0xb]-(__Buffer[0x48]+0x1d3),H1dynm.Y3K0R4.PMPrSH[__Buffer[0xb]+-0x121]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x37]+-0x38a]- -0x17b,H1dynm.Y3K0R4.PMPrSH[0x44]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3]+0x18a]-0xdb,H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x40]+-0x3c9]- -0x1a74,H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[0x2]-(__Buffer[0x2c]+0x830),H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5]+-0x1fa]- -(__Buffer[0x56]+-0x168),H1dynm.Y3K0R4.PMPrSH[0x59]+=H1dynm.Y3K0R4.PMPrSH[0x16]-0xbe);break;case __Buffer[0x4f]+0x7:Wi8wGO(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x9]+0x3c9c0,0x62f,0x7)][q2s3N2(__Buffer[0x51]+0xb6a47,0x63a,0x7)]=w0uxJl[__Buffer[0x11]+0x1dd],H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x29]+0xbfc02,0x647,0x7)][q2s3N2(__Buffer[0x56]+0x5803d,0x651,0x6)]=-w0uxJl[0x1]);for(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4e]+0x7622c,0x65c,0x7)][q2s3N2(__Buffer[0x14]+0x908c,0x667,0x6)]=w0uxJl[H1dynm.Y3K0R4.PMPrSH[0x10]+0x1ef];H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x3]+0xeb754,0x671,0x7)][q2s3N2(__Buffer[0x48]+0x7710f,0x67d,0x6)]<H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x3a]+0xdb5e,0x685,0x7)][q2s3N2(__Buffer[0x1d]+0xa9720,0x68f,0x6)];H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x13]+0xd860f,0x69b,0x7)][q2s3N2(__Buffer[0x37]+0x1d4f,0x6a4,0x6)]++){H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x3]+0x3cf32,0x6ad,0x7)][q2s3N2(__Buffer[0x50]+0xb0b19,0x6b9,0x6)]=H1dynm.Y3K0R4.NP3HQy[q2s3N2(H1dynm.Y3K0R4.PMPrSH[__Buffer[0xc]+-0x78]+0x98587,0x4eb,__Buffer[0x59]+0xdc)][q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x0]+0x63c4f,0x4f9,0x7)].indexOf(H1dynm.Y3K0R4.NP3HQy[q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x41]+0xa93c4,0x504,__Buffer[0x25]+-0x155)][q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x5e]+0x81470,0x50d,0x7)][H1dynm.Y3K0R4.NP3HQy[q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x3e]+0xd2681,0x519,__Buffer[0x2c]+0x20b)][q2s3N2(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5]+-0x1fd]+0x93f2c,0x524,0x6)]]);if(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0xc]+0x9d47,0x6c6,0x7)][q2s3N2(__Buffer[0x14]+0x6c694,0x6d0,0x6)]===-w0uxJl[__Buffer[0xe]+-0x16d])continue;if(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x5a]+0xcc22b,0x6dc,0x7)][q2s3N2(__Buffer[0x47]+0x42b83,0x6e7,0x6)]<w0uxJl[__Buffer[0x4f]+-0xc8]){H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4e]+0x7b302,0x6f1,0x7)][q2s3N2(__Buffer[0x19]+0x9e5dd,0x6fe,0x6)]=H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x24]+0x72bd6,0x708,0x7)][q2s3N2(__Buffer[0xc]+0xced02,0x712,0x6)]}else{Wi8wGO(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x3a]+0x673e2,0x71f,0x7)][q2s3N2(__Buffer[0x2b]+0xcdf85,0x72a,0x6)]+=H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x40]+0xb4940,0x734,0x7)][q2s3N2(__Buffer[0x2d]+0xa951f,0x740,0x6)]*w0uxJl[__Buffer[0x2]+-0x35d],H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x33]+0x563dc,0x74c,0x7)][q2s3N2(__Buffer[0x1f]+0xbc684,0x758,0x6)]|=H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4]+0xeb35d,0x764,0x7)][q2s3N2(__Buffer[0x5]+0xdb7cf,0x76e,0x6)]<<H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x56]+0xbdc26,0x776,0x7)][q2s3N2(__Buffer[0x33]+0xb0495,0x781,0x7)],H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x56]+0x4168f,0x78e,0x7)][q2s3N2(__Buffer[0x2c]+0xaeba6,0x796,0x7)]+=(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x26]+0x31a77,0x7a0,0x7)][q2s3N2(__Buffer[0x37]+0xc1d1a,0x7ab,0x6)]&w0uxJl[H1dynm.Y3K0R4.PMPrSH[0x2d]+-0x3])>w0uxJl[__Buffer[0x53]+-0x3a0]?w0uxJl[__Buffer[0x36]+-0x1dd]:w0uxJl[__Buffer[0x9]+-0x12]);do{Wi8wGO(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x15]+0x14ed0,0x7b7,0x7)][q2s3N2(__Buffer[0x5]+0x99c26,0x7c6,0x6)].push(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x41]+0x3e851,0x7ce,0x7)][q2s3N2(__Buffer[0x38]+0xe2cd3,0x7da,0x6)]&w0uxJl[H1dynm.Y3K0R4.PMPrSH[0xd]+0x2e]),H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x45]+0xc0267,0x7e4,0x7)][q2s3N2(__Buffer[0x47]+0x691bf,0x7eb,0x6)]>>=w0uxJl[__Buffer[0x9]+-0x28],H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x38]+0xe2390,0x7f6,0x7)][q2s3N2(__Buffer[0x2f]+0x2e7dd,0x7fe,0x7)]-=w0uxJl[H1dynm.Y3K0R4.PMPrSH[0x14]+-0x343])}while(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4f]+0x89c8c,0x809,0x7)][q2s3N2(__Buffer[0x47]+0xceeae,0x816,0x7)]>w0uxJl[0xf]);H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x30]+0x72473,0x823,0x7)][q2s3N2(__Buffer[0x26]+0xd1aae,0x82e,0x6)]=-w0uxJl[0x1]}}if(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x1f]+0x10705,0x83b,0x7)][q2s3N2(__Buffer[0x1a]+0x50838,0x842,0x6)]>-w0uxJl[H1dynm.Y3K0R4.PMPrSH[0xd]+0x2c]){Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x33]+0x1b4]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xb]+-0x13f]- -0x289,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4c]+0x9e]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x0]+0x32e]- -(__Buffer[0x20]+0x83),H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[0x5a]-0xc9,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x40]+-0x3a0]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1e]+-0x5]- -(__Buffer[0x1f]+0x1375),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2c]+0x238]+=H1dynm.Y3K0R4.PMPrSH[0x57]- -0x3d1,H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3e]+0x2b5]- -(__Buffer[0x26]+0x3d2),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x26]+0x22]+=H1dynm.Y3K0R4.PMPrSH[0x50]-(__Buffer[0x2b]+0x1ff),H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[0x5d]-(__Buffer[0x51]+0x23e1),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x59]+0x125]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3c]+0xb8]- -(__Buffer[0x21]+-0x215),H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x45]+0x124]-0x19a,H1dynm.Y3K0R4.PMPrSH[0x59]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1e]+-0x33]- -(__Buffer[0x2b]+0x23));break}else{Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3]+0x150]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x43]+0x2df]-0x46a,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1f]+-0x291]+=H1dynm.Y3K0R4.PMPrSH[0x46]- -(__Buffer[0x15]+0xfb),H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[0x2c]-0x1a9c,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x46]+0x114]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x56]+-0x1c0]- -0x1407,H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[0x51]- -0x676,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1d]+0x332]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1a]+0x230]- -(__Buffer[0x20]+0x1ff),H1dynm.Y3K0R4.PMPrSH[0x44]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x24]+0x15f]- -0x1b0b,H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xd]+0x58]-(__Buffer[0x30]+-0x169),H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x47]+0x13c]- -0x1d0,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x28]+0x1ba]+=H1dynm.Y3K0R4.PMPrSH[0x44]- -0xa2,H1dynm.Y3K0R4.PMPrSH[0x59]+=H1dynm.Y3K0R4.PMPrSH[0x2e]-(__Buffer[0x2e]+0x5));break}case-(__Buffer[0x44]+0x118):if(!(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x42]+-0x281]!=-(__Buffer[0xe]+0x94))){Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0xd]+0x2e]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x54]+0x38a]- -0x1a90,H1dynm.Y3K0R4.PMPrSH[0x10]+=H1dynm.Y3K0R4.PMPrSH[0x12]-(__Buffer[0x55]+0x436),H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x24]+0x191]- -(__Buffer[0x4a]+0x2ec),H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[0x3e]- -0x308,H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[0x50]- -0x185e,H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[0x28]-0x109,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1f]+-0x25d]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xa]+-0x304]- -(__Buffer[0x24]+0x336),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1d]+0x346]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x54]+0x3a0]-(__Buffer[0x2b]+0x195d),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3]+0x19d]+=H1dynm.Y3K0R4.PMPrSH[0x52]-0xbd,H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[0x52]-(__Buffer[0x57]+0x2fd),H1dynm.Y3K0R4.PMPrSH[0x59]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x28]+0x1b5]-0x2af);break}Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0xd]+0x2e]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x23]+0x79]- -0x2bc,H1dynm.Y3K0R4.PMPrSH[0x10]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x39]+-0x31c]-0x42,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x21]+-0x1f5]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3a]+-0xb8]- -(__Buffer[0x22]+0x5cd),H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[0x5]-(__Buffer[0x2a]+0x149b),H1dynm.Y3K0R4.PMPrSH[__Buffer[0xe]+-0x13a]+=H1dynm.Y3K0R4.PMPrSH[0x3]- -(__Buffer[0x33]+0x132b),H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[0x5f]-0x711,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x41]+-0x30f]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x42]+-0x276]- -(__Buffer[0x10]+0x1dbd),H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2d]+-0xb]- -(__Buffer[0x53]+-0x2a7),H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xc]+-0x4e]- -(__Buffer[0xd]+0x2ef),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1b]+-0x1f3]+=H1dynm.Y3K0R4.PMPrSH[0x44]-0x1cd,H1dynm.Y3K0R4.PMPrSH[0x59]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x30]+-0x248]-0x42c);break;case H1dynm.Y3K0R4.PMPrSH[__Buffer[0x49]+-0x292]-0xf8:Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x14]+-0x342]+=H1dynm.Y3K0R4.PMPrSH[0xf]- -(__Buffer[0x17]+0x65b),H1dynm.Y3K0R4.PMPrSH[0x10]+=H1dynm.Y3K0R4.PMPrSH[0x52]-(__Buffer[0x3a]+0x132d),H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[0x55]-0x1e9,H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[0x49]-(__Buffer[0x41]+0x2bb),H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1f]+-0x26a]-0x34,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x41]+-0x31c]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x32]+-0x27a]-0x43d,H1dynm.Y3K0R4.PMPrSH[0x44]+=H1dynm.Y3K0R4.PMPrSH[0x45]- -0xff,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x15]+-0x244]+=H1dynm.Y3K0R4.PMPrSH[0x46]-(__Buffer[0xa]+-0x6b),H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x35]+0x229]-0x815,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x30]+-0x230]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3f]+-0x222]- -(__Buffer[0x18]+0x180),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x34]+-0x256]+=H1dynm.Y3K0R4.PMPrSH[0x20]- -(__Buffer[0x5a]+0x1ed2));break;case 0x3c9:case H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3e]+0x27d]-0x33c:Wi8wGO(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x36]+0xa8c89,0x84b,0x7)][q2s3N2(__Buffer[0xc]+0xaa45a,0x853,0x7)]=q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x2b]+0x7c82a,0x3cb,__Buffer[0x54]+0x3b1),H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4d]+0x8c86f,0x861,0x7)][q2s3N2(__Buffer[0x23]+0x49eed,0x869,0x7)]=""+(H1dynm.gB5bIS.Bywklpw||""),H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4f]+0x4f8b7,0x873,0x7)][q2s3N2(__Buffer[0x3d]+0x60c3c,0x87c,0x6)]=H1dynm.Y3K0R4.NP3HQy[q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x1d]+0xa4b54,__Buffer[0x51]+0x75d,__Buffer[0x46]+0xec)][q2s3N2(H1dynm.Y3K0R4.PMPrSH[0x31]+0x871ee,0x467,0x7)].length,H1dynm.Y3K0R4.PMPrSH[0x3]+=H1dynm.Y3K0R4.PMPrSH[0x3e]- -(__Buffer[0x35]+0x290),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x31]+-0x2f]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x51]+0x33b]-(__Buffer[0x29]+0x1448),H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[0xb]-(__Buffer[0xa]+0x265),H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3d]+-0x194]-0x3a2,H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x54]+0x362]-0x2b,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x12]+-0x390]+=H1dynm.Y3K0R4.PMPrSH[0x42]-(__Buffer[0x40]+0x32f),H1dynm.Y3K0R4.PMPrSH[0x44]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x28]+0x17b]- -0x122,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x1d]+0x346]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x19]+0x390]-(__Buffer[0x13]+0x262f),H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4b]+-0x23e]-0x2a6,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x35]+0x267]+=H1dynm.Y3K0R4.PMPrSH[0x2f]- -(__Buffer[0xc]+0x2365),H1dynm.Y3K0R4.PMPrSH[0x59]+=H1dynm.Y3K0R4.PMPrSH[0x5a]-(__Buffer[0x14]+-0x138));break;case H1dynm.Y3K0R4.PMPrSH[0x25]-0x3d4:return H1dynm.gB5bIS.c_YUWGx=__Buffer[0x50]!=0x368,WeVaOp(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x46]+0x9eabf,0x889,0x7)][q2s3N2(__Buffer[0x6]+0x902dd,0x894,0x6)]);case-0x163:return H1dynm.gB5bIS.c_YUWGx=__Buffer[0x34]!=0x229,WeVaOp(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x39]+0xef87e,0x8a0,0x7)][q2s3N2(__Buffer[0x0]+0x15d1d,0x8aa,0x6)]);case-(__Buffer[0x3f]+0x121):if(!(H1dynm.Y3K0R4.PMPrSH[H1dynm.Y3K0R4.PMPrSH[0x1b]+-0x21b]==0x84)){Wi8wGO(H1dynm.Y3K0R4.PMPrSH[0x3]+=H1dynm.Y3K0R4.PMPrSH[0x0]- -0x328,H1dynm.Y3K0R4.PMPrSH[0x10]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3b]+-0x142]-(__Buffer[0xb]+0x73),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2]+-0x34e]+=H1dynm.Y3K0R4.PMPrSH[0x2]-(__Buffer[0x16]+0x1144),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x52]+-0x361]+=H1dynm.Y3K0R4.PMPrSH[0x48]-0x304,H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[0x2b]- -0x12f,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4]+0xda]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x36]+-0x1cf]- -(__Buffer[0x51]+0x422),H1dynm.Y3K0R4.PMPrSH[0x44]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x47]+0x16f]- -0x3f4,H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xf]+-0x57]- -0x2c2,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4a]+0x305]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x53]+-0x3b2]- -(__Buffer[0x12]+-0x139),H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x39]+-0x32b]- -(__Buffer[0x34]+-0x287),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5]+-0x1b5]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xc]+-0x48]-0x8e);break}Wi8wGO(H1dynm.Y3K0R4.PMPrSH[0x3]+=H1dynm.Y3K0R4.PMPrSH[0xf]-(__Buffer[0x11]+0x1fb),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3e]+0x282]+=H1dynm.Y3K0R4.PMPrSH[0x5b]- -0x1b6,H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x6]+-0x1d8]-0xae7,H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[0x6]-(__Buffer[0x9]+0x41d),H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3b]+-0xfa]-0x1dd,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3f]+-0x20a]+=H1dynm.Y3K0R4.PMPrSH[0x15]-(__Buffer[0xc]+-0x78),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3e]+0x2b6]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x56]+-0x1c7]- -(__Buffer[0x7]+0x5dc),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x16]+0x133]+=H1dynm.Y3K0R4.PMPrSH[0x4d]-0xe0,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x57]+0x42]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x35]+0x23e]- -(__Buffer[0x18]+0x135),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4b]+-0x23f]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x39]+-0x31f]- -0x547,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x35]+0x26d]+=H1dynm.Y3K0R4.PMPrSH[0x58]- -0x392);break;case __Buffer[0x3b]+-0xd2:if(H1dynm.Y3K0R4.PMPrSH[H1dynm.Y3K0R4.PMPrSH[0x33]+0x1df]<0x397){Wi8wGO(H1dynm.Y3K0R4.PMPrSH[0x3]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x6]+-0x1d5]-0xb95,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4b]+-0x282]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0xb]+-0xf9]-(__Buffer[0x3b]+0x510),H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x53]+-0x363]- -(__Buffer[0x2a]+0x20d1),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x10]+0x292]+=H1dynm.Y3K0R4.PMPrSH[0x4a]-(__Buffer[0x4c]+0x247),H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4c]+0xc1]-(__Buffer[0x58]+0x442),H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[0x32]-(__Buffer[0x32]+0x22),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x28]+0x1ab]+=H1dynm.Y3K0R4.PMPrSH[0x42]-(__Buffer[0x52]+-0xe4),H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[0x2d]-0x5f8,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x18]+0x99]+=H1dynm.Y3K0R4.PMPrSH[0x45]-0x5a3,H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x59]+0x104]- -(__Buffer[0x55]+0x261c),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x38]+-0x238]+=H1dynm.Y3K0R4.PMPrSH[0x1d]- -0x1b6);break}Wi8wGO(H1dynm.Y3K0R4.PMPrSH[0x3]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x10]+0x2ab]-0xa18,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x17]+0x307]+=H1dynm.Y3K0R4.PMPrSH[0x22]-(__Buffer[0x2b]+0x1d1),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5a]+0x28]+=H1dynm.Y3K0R4.PMPrSH[0x5c]- -(__Buffer[0x9]+0x2f),H1dynm.Y3K0R4.PMPrSH[0x2f]+=H1dynm.Y3K0R4.PMPrSH[0x43]-0x1db,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x46]+0x119]+=H1dynm.Y3K0R4.PMPrSH[0x2e]-(__Buffer[0xe]+0x5ee),H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[0x3b]-0x16e,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x58]+0x272]+=H1dynm.Y3K0R4.PMPrSH[0x2d]-0x1f,H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x48]+-0xbb]-(__Buffer[0x21]+0x5cc),H1dynm.Y3K0R4.PMPrSH[__Buffer[0xc]+-0x3c]+=H1dynm.Y3K0R4.PMPrSH[0x1d]-(__Buffer[0xb]+0x21f),H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4b]+-0x28c]- -0x1f09,H1dynm.Y3K0R4.PMPrSH[__Buffer[0xa]+-0x2ce]+=H1dynm.Y3K0R4.PMPrSH[0x29]-0x23f);break;case-(__Buffer[0x51]+0x431):Wi8wGO(H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x31]+0x775be,0x8b5,0x7)][q2s3N2(__Buffer[0x12]+0x55179,0x8c3,0x6)]=[],H1dynm.Y3K0R4.NP3HQy[q2s3N2(__Buffer[0x4f]+0x506f5,0x8ca,0x7)][q2s3N2(__Buffer[0x1f]+0x9cce7,0x8d5,0x6)]=w0uxJl[H1dynm.Y3K0R4.PMPrSH[0x3e]+0x272]);if(H1dynm.Y3K0R4.PMPrSH[H1dynm.Y3K0R4.PMPrSH[0x5c]+0x126]>-(H1dynm.Y3K0R4.PMPrSH[0x37]+0x2ba)){Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x15]+-0x28c]+=H1dynm.Y3K0R4.PMPrSH[0x10]- -0x10bd,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x18]+0x59]+=H1dynm.Y3K0R4.PMPrSH[0x27]- -0x165f,H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[0x38]-(__Buffer[0x15]+0xe70),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2b]+-0x55]+=H1dynm.Y3K0R4.PMPrSH[0x3e]- -0x6da,H1dynm.Y3K0R4.PMPrSH[__Buffer[0xe]+-0x13a]+=H1dynm.Y3K0R4.PMPrSH[0xe]-0x397,H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3e]+0x27a]-0x1a0,H1dynm.Y3K0R4.PMPrSH[0x44]+=H1dynm.Y3K0R4.PMPrSH[0x2e]-(__Buffer[0x4e]+0x7c4),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x50]+0x194]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x7]+-0x242]- -(__Buffer[0x4a]+0x3e2),H1dynm.Y3K0R4.PMPrSH[0x50]+=H1dynm.Y3K0R4.PMPrSH[0x5d]-0x359,H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[0x12]-(__Buffer[0x1d]+0x46e),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x5a]+0x5e]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x3]+0x179]-(__Buffer[0x2]+-0x30f));break}if(H1dynm.Y3K0R4.PMPrSH[H1dynm.Y3K0R4.PMPrSH[0x5d]+-0x34c]!=-(__Buffer[0x21]+-0x1cf)){break}Wi8wGO(H1dynm.Y3K0R4.PMPrSH[__Buffer[0x6]+-0x201]+=H1dynm.Y3K0R4.PMPrSH[0x59]- -(__Buffer[0x1d]+0x3e0),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x26]+-0x12]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x36]+-0x1eb]- -0x114e,H1dynm.Y3K0R4.PMPrSH[0x23]+=H1dynm.Y3K0R4.PMPrSH[0x21]-0xd1,H1dynm.Y3K0R4.PMPrSH[__Buffer[0xf]+-0x3b]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x24]+0x18a]-(__Buffer[0x55]+0x19c8),H1dynm.Y3K0R4.PMPrSH[0x34]+=H1dynm.Y3K0R4.PMPrSH[0x43]-(__Buffer[0x3]+0x2a3),H1dynm.Y3K0R4.PMPrSH[0x37]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x4e]+-0x113]-0x3fc,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x33]+0x1f5]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x55]+0x32e]-(__Buffer[0x37]+-0x38e),H1dynm.Y3K0R4.PMPrSH[0x4b]+=H1dynm.Y3K0R4.PMPrSH[0x30]- -(__Buffer[0x2d]+0xa),H1dynm.Y3K0R4.PMPrSH[__Buffer[0x22]+0x117]+=H1dynm.Y3K0R4.PMPrSH[0x44]-0x159,H1dynm.Y3K0R4.PMPrSH[0x53]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x2]+-0x314]-0x154,H1dynm.Y3K0R4.PMPrSH[__Buffer[0x13]+0x2364]+=H1dynm.Y3K0R4.PMPrSH[__Buffer[0x27]+0x3b3]-0x38c);break}return;case 0xd:case 0xed:case 0x11:if(!(__Buffer[__Buffer[0x1f]+-0x2f7]>-(__Buffer[0x1c]+0x4d2))){break}Wi8wGO(__Buffer[0x1]+=__Buffer[0x6]-0xc1,__Buffer[0x3]+=__Buffer[0x3a]- -0xf4,__Buffer[0x5]+=__Buffer[0x4c]- -0x39b,__Buffer[0xb]+=__Buffer[0x9]- -0x321,__Buffer[0x13]+=__Buffer[0x2c]- -0x22a,__Buffer[0x1f]+=__Buffer[0x2a]-0x6ac,__Buffer[0x23]+=__Buffer[0x1a]- -0x1e7c,__Buffer[0x3f]+=__Buffer[0xb]-0x74,__Buffer[0x55]+=__Buffer[0x5b]-0x23f4);break;case-0x31f:case __Buffer[0x33]- -0x588:case-0x1aa:Wi8wGO([H1dynm[q2s3N2(__Buffer[__Buffer[0x21]+-0x1ec]+0xe3450,__Buffer[0x2e]+0x1c3,0x6)][q2s3N2(__Buffer[0x3a]+0xa283f,0x560,0x7)]]=ezG3OQ,H1dynm.gB5bIS.bRMlwU=function(...__Buffer){return __String([-0x2dc,-0x362,0x371,-0x14d,-0xa3,0x20e,...qyl4DGg(0x6,0xb),0x158,...qyl4DGg(0xc,0x13),-0x230b,...qyl4DGg(0x14,0x1f),0x2a1,...qyl4DGg(0x20,0x23),-0x4b,...qyl4DGg(0x24,0x3f),0x241,...qyl4DGg(0x40,0x55),-0x2df,...qyl4DGg(0x56,0x5c)],{gB5bIS:H1dynm.gB5bIS,TDGWa_:H1dynm.TDGWa_,Y3K0R4:{}},VxQRm1c,__Buffer)},H1dynm.gB5bIS.c_YUWGx=void 0x0,H1dynm.gB5bIS.HxRNYm=(__Buffer[0x4d]+-0x1db,H1dynm[q2s3N2(__Buffer[0x44]+0x19dc,0x5a8,0x6)][q2s3N2(__Buffer[0x28]+0x7d738,0x5af,0x6)])([...qyl4DGg(__Buffer[0x1c]+0x20a,__Buffer[0x1f]+0x1fa7),__Buffer[0xf]+0x178,...qyl4DGg(0x4,__Buffer[0xd]+0x3b),-0xb6,...qyl4DGg(__Buffer[0x38]+-0x280,0x23),0x21b,...qyl4DGg(__Buffer[0x16]+0x10c,__Buffer[0x14]+-0x316),__Buffer[0x13]+-0x143,...qyl4DGg(0x30,__Buffer[0x26]+0x12),__Buffer[0x30]+-0xb,...qyl4DGg(0x35,__Buffer[0x21]+-0x1e1),__Buffer[0x1f]+0x21a7,...qyl4DGg(__Buffer[0x1e]+-0x24,0x44),-(__Buffer[0x14]+-0x1b1),...qyl4DGg(0x45,__Buffer[0x28]+0x1b2),-(__Buffer[0x2]+-0x247),...qyl4DGg(__Buffer[0x1e]+-0x10,0x50),__Buffer[0x19]+0x6fb,...qyl4DGg(__Buffer[0xf]+-0x19,__Buffer[0x8]+-0x2e),-(__Buffer[0x43]+0x2575),...qyl4DGg(0x54,0x59),__Buffer[0xb]+0x12,...qyl4DGg(0x5a,__Buffer[0x35]+0x275)]));if(H1dynm.gB5bIS.c_YUWGx){Wi8wGO(__Buffer[0x1]+=__Buffer[0x23]- -0x7d,__Buffer[0x3]+=__Buffer[0x56]-0x316,__Buffer[0x5]+=__Buffer[0x50]-0x21b,__Buffer[0xb]+=__Buffer[0x46]-0x1a3c,__Buffer[0x13]+=__Buffer[0x28]-0x34b,__Buffer[0x1f]+=__Buffer[0x52]- -0x18de,__Buffer[0x23]+=__Buffer[0xa]-0x109,__Buffer[0x3f]+=__Buffer[0x38]-0xc7,__Buffer[0x55]+=__Buffer[0x54]- -0x553);break}else{Wi8wGO(__Buffer[0x1]+=__Buffer[0x19]- -0x414,__Buffer[0x3]+=__Buffer[0x59]- -0x377,__Buffer[0x5]+=__Buffer[0x35]- -0xef,__Buffer[0xb]+=__Buffer[0x9]-0x71,__Buffer[0x13]+=__Buffer[0x4b]-0x630,__Buffer[0x1f]+=__Buffer[0x2b]- -0x1cac,__Buffer[0x23]+=__Buffer[0x20]-0x356,__Buffer[0x3f]+=__Buffer[0x45]- -0x65f,__Buffer[0x55]+=__Buffer[0x3f]-0x24d2);break}case __Buffer[0x2d]-0x235:case 0x3df:Wi8wGO(__Buffer[0x1]+=__Buffer[0x9]-0x80,__Buffer[0x3]+=__Buffer[0x38]- -0x1eff,__Buffer[0x5]+=__Buffer[0x35]- -0x1ab,__Buffer[0xb]+=__Buffer[0x3b]-0x52,__Buffer[0x13]+=__Buffer[0x2e]-0x227b,__Buffer[0x1f]+=__Buffer[0x2a]-0x1a0,__Buffer[0x23]+=__Buffer[0x31]- -0xf3,__Buffer[0x3f]+=__Buffer[0x4f]-0x40b,__Buffer[0x55]+=__Buffer[0x9]-0x1);break;case __Buffer[0x31]-0x11a:return __TextDecoder=!0x0,{...formatMusicItem(H1dynm.TDGWa_._M8HmCO),[(0x1,H1dynm.TDGWa_.OwYthq)(0x42e,w0uxJl[0x1e])]:(0x1,H1dynm.TDGWa_.OwYthq)(__Buffer[0x2f]+0x37b,w0uxJl[__Buffer[0x10]+0x272])};case-0x193:throw utf8ArrayToStr();case __Buffer[0x2d]-0x0:case 0x27d:return;case 0x23d:return H1dynm.gB5bIS.HxRNYm;case __Buffer[0x52]-0x29e:[H1dynm[q2s3N2(__Buffer[0x19]+0x6f3ef,__Buffer[0x57]+0x8d2,0x7)][q2s3N2(__Buffer[0x1a]+0x621b7,0x8ee,0x6)],H1dynm.xEy2FZA.z7sYwq]=ezG3OQ;return(0x1,H1dynm.TDGWa_.LuZgHoa)(cDVPWQh[w0uxJl[__Buffer[0x13]+0x52]](H1dynm.xEy2FZA.CJKp0g,H1dynm.xEy2FZA.CJKp0g+H1dynm.xEy2FZA.z7sYwq))}}Wi8wGO(__TextDecoder=void 0x0,__Buffer=__String([-0x2dc,0x378,0x371,-0x1e9,-0xa3,-0x41,...qyl4DGg(0x6,0xb),-0x249,...qyl4DGg(0xc,0x13),-0x1cfa,...qyl4DGg(0x14,0x1f),-0x2bc,...qyl4DGg(0x20,0x23),-0x181,...qyl4DGg(0x24,0x3f),-0xf0,...qyl4DGg(0x40,0x55),-0xe3,...qyl4DGg(0x56,0x5c)]));if(__TextDecoder){return __Buffer}});return{[__String(w0uxJl[0x41],w0uxJl[0x17])]:ISCbHI}}function Wi8wGO(){Wi8wGO=function(){}}globalThis[AGQe2uk(0x446,w0uxJl[0x2])]=identify;;return globalThis.output;})({});

  function formatMusicItem(_) {
    var _a, _b, _c;
    const albumid = _.albumid || ((_a = _.album) === null || _a === void 0 ? void 0 : _a.id);
    const albummid = _.albummid || ((_b = _.album) === null || _b === void 0 ? void 0 : _b.mid);
    const albumname = _.albumname || ((_c = _.album) === null || _c === void 0 ? void 0 : _c.title);

    const qualities = parseQualities(_.file);

    const singerList = (_.singer || []).map((s) => ({
      id: s.id,
      mid: s.mid,
      name: s.name,
      avatar:
        s.pmid || s.mid
          ? `https://y.gtimg.cn/music/photo_new/T001R300x300M000${s.pmid || s.mid}.jpg`
          : "",
    }));

    const artwork = buildQqArtwork(_);
    const mv = _.mv || {};
    const mvId = typeof mv === "object" ? mv.id : undefined;
    const mvVid = typeof mv === "object" ? mv.vid : typeof mv === "string" ? mv : undefined;

    return {
      id: _.id || _.songid,
      songmid: _.mid || _.songmid,
      title: _.title || _.songname,
      artist: _.singer.map((s) => s.name).join(", "),
      singerList: singerList,
      artwork,
      album: albumname,
      duration: _.interval,
      lrc: _.lyric || undefined,
      albumid: albumid,
      albummid: albummid,
      qualities: qualities,
      mv: mvVid || mvId || undefined,
      mvId: mvId || undefined,
      mvVid: mvVid || undefined,
    };
  }

  function formatAlbumItem(_) {
    return {
      id: _.albumID || _.albumid,
      albumMID: _.albumMID || _.album_mid,
      title: _.albumName || _.album_name,
      artwork:
        _.albumPic ||
        `https://y.gtimg.cn/music/photo_new/T002R800x800M000${_.albumMID || _.album_mid}.jpg`,
      date: _.publicTime || _.pub_time,
      worksNum: playlistSheetItem({}, _.song_count).worksNum,
      singerID: _.singerID || _.singer_id,
      artist: _.singerName || _.singer_name,
      singerMID: _.singerMID || _.singer_mid,
      description: _.desc,
    };
  }

  function formatArtistItem(_) {
    return {
      name: _.singerName,
      id: _.singerID,
      singerMID: _.singerMID,
      avatar: _.singerPic,
      worksNum: _.songNum,
      songCount: _.songNum,
    };
  }

  function getQueryFromUrl(key, search) {
    try {
      const sArr = search.split("?");
      let s = "";
      if (sArr.length > 1) {
        s = sArr[1];
      } else {
        return key ? undefined : {};
      }
      const querys = s.split("&");
      const result = {};
      querys.forEach((item) => {
        const temp = item.split("=");
        result[temp[0]] = decodeURIComponent(temp[1]);
      });
      return key ? result[key] : result;
    } catch (err) {
      return key ? "" : {};
    }
  }

  function changeUrlQuery(obj, baseUrl) {
    const query = getQueryFromUrl(null, baseUrl);
    let url = baseUrl.split("?")[0];
    const newQuery = { ...query, ...obj };
    let queryArr = [];
    Object.keys(newQuery).forEach((key) => {
      if (newQuery[key] !== undefined && newQuery[key] !== "") {
        queryArr.push(`${key}=${encodeURIComponent(newQuery[key])}`);
      }
    });
    return `${url}?${queryArr.join("&")}`.replace(/\?$/, "");
  }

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

  function pickHashByIndexes(hash, indexes) {
    return indexes.map((idx) => hash[idx]).join("");
  }

  function hashSHA1(text) {
    return hash("sha1", text).toUpperCase();
  }

  function base64EncodeBytes(bytes) {
    return sdkBytes(bytes)
      .toString("base64")
      .replace(/[\/+=]/g, "");
  }

  function zzcSign(text) {
    const hash = hashSHA1(text);
    const part1 = pickHashByIndexes(hash, SIGN_PART_1_INDEXES);
    const part2 = pickHashByIndexes(hash, SIGN_PART_2_INDEXES);
    const part3 = SIGN_SCRAMBLE_VALUES.map(
      (value, index) => value ^ parseInt(hash.slice(index * 2, index * 2 + 2), 16),
    );
    return `zzc${part1}${base64EncodeBytes(part3)}${part2}`.toLowerCase();
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function getSearchId() {
    const now = new Date();
    const yearStart = new Date(now.getTime());
    yearStart.setMonth(0, 1);
    yearStart.setHours(0, 0, 0);
    const elapsedSeconds = BigInt(Math.floor((now.getTime() - yearStart.getTime()) / 1000));
    // Official Android anonymous-session branch: no SessionHelper UID, type 2.
    return (elapsedSeconds * 2147483647n * 10n + 2n).toString();
  }

  async function searchBase(query, page, type) {
    const body = {
      req_1: {
        method: "DoSearchForQQMusicDesktop",
        module: "music.search.SearchCgiService",
        param: {
          num_per_page: pageSize, page_num: page, query, search_type: type,
          searchid: getSearchId(),
        },
      },
    };
    const res = (await http({
      url: `https://u.y.qq.com/cgi-bin/musics.fcg?sign=${zzcSign(JSON.stringify(body))}`,
      method: "POST", data: body, headers, timeout: 20000,
    })).data;
    const req = res?.req_1, meta = req?.data?.meta;
    const rows = req?.data?.body?.[searchTypeMap[type]]?.list;
    if ((res?.code != null && res.code !== 0) ||
        (req?.code != null && req.code !== 0) ||
        (meta?.ret != null && meta.ret !== 0) || !Array.isArray(rows)) {
      throw new Error("QQ desktop search unavailable; retry later");
    }
    const total = playlistSheetItem({}, meta?.sum).worksNum;
    const next = meta?.nextpage == null ? undefined : Number(meta.nextpage);
    if (next != null && (!Number.isSafeInteger(next) || (next !== -1 && (next <= page || next > 10000))))
      throw new Error("Invalid QQ desktop search pagination; retry later");
    const isEnd = next != null ? next === -1 : total != null ? page * pageSize >= total : rows.length < pageSize;
    return { isEnd, data: rows, ...(next > 0 ? { nextPage: next } : {}),
      ...(total == null ? {} : { total }) };
  }

  function legacySearchText(value) {
    if (value == null || value === "") return "";
    if (typeof value !== "string") throw new Error("Invalid QQ search text");
    return stripHtml(sdk.bytes.decode(sdk.bytes.encode(value, "base64")));
  }

  function legacySearchSong(row) {
    if (!row || typeof row !== "object" || !/^[1-9]\d*$/.test(String(row.gl)) ||
        !Number.isSafeInteger(Number(row.gl)) ||
        typeof row.songmid !== "string" || !row.songmid) {
      throw new Error("Invalid QQ search song");
    }
    const size = value => Number.isSafeInteger(Number(value)) && Number(value) > 0 ? Number(value) : 0;
    return {
      id: Number(row.gl),
      songmid: row.songmid,
      title: legacySearchText(row.info1),
      singer: [{ id: row.singerid, mid: row.singermid, name: legacySearchText(row.info2) }],
      albumid: row.albumid,
      albummid: row.albummid,
      albumname: legacySearchText(row.info3),
      interval: size(row.playtime),
      lyric: row.lyric,
      mv: { vid: row.vid },
      file: { media_mid: row.strMediaMid, size_128mp3: size(row.size128),
        size_320mp3: size(row.size320), size_flac: size(row.flacsize) },
    };
  }

  async function enrichSearchSongs(songs) {
    // One bounded batch per source page; unavailable details must not hide search results.
    const unique = [...new Map(songs.map(song => [song.songmid, song])).values()];
    const details = new Map();
    for (let begin = 0; begin < unique.length; begin += 100) {
      const batch = unique.slice(begin, begin + 100);
      try {
        const response = (await httpPost("https://u.y.qq.com/cgi-bin/musicu.fcg", {
          comm: { ...TRACK_QUALITY_COMM, uin: 0 },
          req: { module: "music.trackInfo.UniformRuleCtrl", method: "CgiGetTrackInfo",
            param: { types: batch.map(() => 1), ids: batch.map(song => Number(song.id)),
              mids: batch.map(song => song.songmid), ctx: 0 } },
        }, { headers, timeout: 20000 })).data;
        if (response?.code !== 0 || response?.req?.code !== 0 ||
            !Array.isArray(response.req.data?.tracks)) continue;
        for (const track of response.req.data.tracks) {
          if (track && typeof track.mid === "string") details.set(track.mid, track);
        }
      } catch (_) { /* Basic search metadata remains available. */ }
    }
    return songs.map(song => {
      const detail = details.get(song.songmid);
      if (!detail || String(detail.id) !== String(song.id)) return song;
      const merged = { ...song, ...detail, id: song.id, mid: song.songmid, songmid: song.songmid,
        title: detail.title || detail.name || song.title,
        singer: Array.isArray(detail.singer) && detail.singer.length ? detail.singer : song.singer,
        albumid: detail.album?.id ?? song.albumid,
        albummid: detail.album?.mid || song.albummid,
        albumname: detail.album?.title || song.albumname,
        interval: Number.isFinite(detail.interval) && detail.interval >= 0 ? detail.interval : song.interval,
        mv: detail.mv || song.mv,
        file: { ...song.file, ...detail.file } };
      try {
        formatMusicItem(merged);
        return merged;
      } catch (_) {
        return song;
      }
    });
  }

  async function searchLegacy(query, page, type) {
    const perPage = 15;
    const encodedQuery = sdk.bytes.decode(sdk.bytes.encode(String(query)), "base64");
    const xml = '<?xml version="1.0" encoding="utf-8"?><root>' +
      '<cid>205360860</cid><query>' + encodedQuery + '</query><tab>' + type + '</tab>' +
      '<page>' + page + '</page><pagesize>' + perPage + '</pagesize>' +
      '<sin>' + ((page - 1) * perPage) + '</sin><ein>' + (page * perPage - 1) + '</ein>' +
      '<uid>0</uid><sid></sid><qq>0</qq><authst></authst><highlight>0</highlight>' +
      '<cat>2</cat><grp>1</grp><multi_zhida>1</multi_zhida><sem>0</sem>' +
      '<searchid>' + getSearchId() + '</searchid></root>';
    const response = await httpPost("https://c.y.qq.com/3gmusic/fcgi-bin/3g_search_tab_json", xml, {
      responseType: "arraybuffer", timeout: 20000,
      headers: { "Content-Type": "text/xml; charset=utf-8", Referer: "https://y.qq.com/" },
    });
    let result;
    try {
      const bytes = response.data;
      // Binary replies carry a private five-byte prefix before their zlib stream.
      const compressed = bytes.length > 6 && bytes[5] === 0x78 &&
        ((bytes[5] << 8) + bytes[6]) % 31 === 0;
      result = JSON.parse(compressed ? inflate(bytes.slice(5), { to: "string" }) : bytes.toString());
    } catch (_) {
      throw new Error("Invalid QQ search response; retry later");
    }
    const meta = result?.meta;
    const container = { 0: "item_song", 2: "item_album", 3: "item_songlist", 7: "item_song" }[type];
    const rows = result?.body?.[container];
    if (result?.code !== 0 || meta?.ret !== 0 || !Array.isArray(rows)) {
      throw new Error("QQ search is temporarily unavailable; retry later");
    }
    const nextPage = Number(meta.nextpage);
    if (!Number.isSafeInteger(nextPage) || (nextPage !== -1 && (nextPage <= page || nextPage > 10000)) ||
        (rows.length === 0 && nextPage !== -1)) {
      throw new Error("Invalid QQ search pagination; retry later");
    }
    const total = playlistSheetItem({}, meta.sum).worksNum;
    return { isEnd: nextPage === -1, nextPage, ...(total == null ? {} : { total }),
      data: rows };
  }

  async function searchMusic(query, page) {
    const result = await searchLegacy(query, page, 0);
    const songs = await enrichSearchSongs(result.data.map(legacySearchSong));
    return { ...result, data: songs.map(formatMusicItem) };
  }

  async function enrichSearchAlbumCounts(albums) {
    const unique = [...new Set(albums.filter(album => album.worksNum == null &&
      typeof album.albumMID === "string" && album.albumMID.trim()).map(album => album.albumMID))];
    const counts = new Map();
    // A native 3g album page has 15 rows; multiplex their totals into one RPC.
    for (let begin = 0; begin < unique.length; begin += 15) {
      const mids = unique.slice(begin, begin + 15);
      const requests = Object.fromEntries(mids.map((mid, index) => ["album" + index, {
        module: "music.musichallAlbum.AlbumSongList", method: "GetAlbumSongList",
        param: { albumMid: mid, albumID: 0, begin: 0, num: 1, order: 2 },
      }]));
      try {
        const response = (await httpPost("https://u.y.qq.com/cgi-bin/musicu.fcg", {
          comm: { ...TRACK_QUALITY_COMM }, ...requests,
        }, { headers, timeout: 10000 })).data;
        if (response?.code !== 0) continue;
        mids.forEach((mid, index) => {
          const result = response["album" + index];
          if (result?.code !== 0 || result.data?.albumMid !== mid) return;
          const count = playlistSheetItem({}, result.data.totalNum, result.data.songNum).worksNum;
          if (count != null) counts.set(mid, count);
        });
      } catch (_) { /* Unknown counts must not hide otherwise usable albums. */ }
    }
    return albums.map(album => album.worksNum == null && counts.has(album.albumMID)
      ? { ...album, worksNum: counts.get(album.albumMID) } : album);
  }

  async function searchAlbum(query, page) {
    const albums = await searchLegacy(query, page, 2);
    return {
      ...albums,
      data: await enrichSearchAlbumCounts(albums.data.map(item => ({
        id: item.id,
        albumMID: item.albummid,
        title: legacySearchText(item.name),
        artist: legacySearchText(item.singer),
        artwork: sdk.text.decodeHtml(item.pic || "") || getQqCoverUrl("T002", item.pmid || item.albummid),
        date: item.publish_date,
        description: legacySearchText(item.description),
        ...playlistSheetItem({}, item.songnum, item.song_num, item.song_count),
      }))),
    };
  }

  async function searchArtist(query, page) {
    const artists = await searchBase(query, page, 1);
    return {
      ...artists,
      data: artists.data.map(formatArtistItem),
    };
  }

  async function searchMusicSheet(query, page) {
    const musicSheet = await searchLegacy(query, page, 3);
    return {
      ...musicSheet,
      data: musicSheet.data.map((item) => ({
        title: legacySearchText(item.dissname),
        createAt: item.createtime,
        description: legacySearchText(item.description),
        playCount: item.listennum,
        worksNum: playlistSheetItem({}, item.songnum).worksNum,
        artwork: sdk.text.decodeHtml(item.logo || ""),
        id: item.dissid,
        artist: legacySearchText(item.nickname),
      })),
    };
  }

  async function searchLyric(query, page) {
    const songs = await searchLegacy(query, page, 7);
    const enriched = await enrichSearchSongs(songs.data.map(legacySearchSong));
    return {
      ...songs,
      data: enriched.map((item, index) => ({ ...formatMusicItem(item),
        rawLrcTxt: (songs.data[index].content ? legacySearchText(songs.data[index].content) :
          stripHtml(songs.data[index].lyric || "")).replace(/\\n/g, "\n") })),
    };
  }

  function normalizeRequestedVideoHeight(videoQuality) {
    const value = String(videoQuality || "1080p")
      .toLowerCase()
      .trim();
    if (value === "4k" || value === "uhd") return 2160;
    const height = Number(value.replace(/p$/, ""));
    return Number.isFinite(height) && height > 0 ? height : 1080;
  }

  function pickQqMvStream(streams, requestedQuality) {
    const available = getQqMvStreams(streams);

    if (!available.length) return null;
    const targetHeight = normalizeRequestedVideoHeight(requestedQuality);
    return (
      available.find(({ level }) => level.height === targetHeight) ||
      available.filter(({ level }) => level.height <= targetHeight).pop() ||
      available[0]
    );
  }

  function getQqMvStreams(streams) {
    const list = Array.isArray(streams) ? streams : Object.values(streams || {});
    return videoQualityLevels
      .map((level) => ({
        level,
        stream: list.find((item) => Number(item?.filetype) === level.filetype),
      }))
      .filter(
        ({ stream }) =>
          Number(stream?.code || 0) === 0 &&
          Array.isArray(stream?.freeflow_url) &&
          stream.freeflow_url.length > 0,
      );
  }

  async function getMvSource(musicItem, videoQuality = "1080p") {
    const rawMv = musicItem?.mv;
    const vid =
      musicItem?.mvVid ||
      musicItem?.vid ||
      (rawMv && typeof rawMv === "object" ? rawMv.vid : rawMv);
    if (!vid || /^\d+$/.test(String(vid))) return null;

    try {
      const data = {
        comm: { ct: 24, cv: 4747474 },
        getMVUrl: {
          module: "gosrf.Stream.MvUrlProxy",
          method: "GetMvUrls",
          param: {
            vids: [String(vid)],
            request_typet: 10001,
          },
        },
      };
      const response = await httpGet("https://u.y.qq.com/cgi-bin/musicu.fcg", {
        params: {
          format: "json",
          data: JSON.stringify(data),
        },
        headers,
        timeout: 20000,
      });
      const streams = response.data?.getMVUrl?.data?.[vid]?.mp4;
      const selected = pickQqMvStream(streams, videoQuality);
      if (!selected) return null;

      const urls = selected.stream.freeflow_url.filter(Boolean);
      const url = urls.find((item) => /^https:\/\//i.test(item)) || urls[0];
      if (!url) return null;

      const expire = Number(selected.stream.expire);
      const available = getQqMvStreams(streams);
      const size =
        Number(selected.stream.fileSize || selected.stream.filesize || selected.stream.size || 0) ||
        undefined;
      const backupUrls = urls.filter((item) => item !== url);
      return {
        url: /^http:\/\//i.test(url) ? url.replace(/^http:/i, "https:") : url,
        headers: {
          Referer: "https://y.qq.com/",
          "User-Agent": headers["user-agent"],
        },
        userAgent: headers["user-agent"],
        videoQuality: selected.level.quality,
        mimeType: "video/mp4",
        size,
        width: Number(selected.stream.width) || undefined,
        height: Number(selected.stream.height) || selected.level.height,
        bitrate: Number(selected.stream.bitrate) || undefined,
        availableVideoQualities: available.map(({ level, stream }) => ({
          key: level.quality,
          label: level.quality,
          width: Number(stream.width) || undefined,
          height: Number(stream.height) || level.height,
          bitrate: Number(stream.bitrate) || undefined,
          size: Number(stream.fileSize || stream.filesize || stream.size || 0) || undefined,
          codec: stream.codec || stream.codecs || undefined,
          mimeType: "video/mp4",
        })),
        backupUrls,
        expiresAt: Number.isFinite(expire) && expire > 0 ? Date.now() + expire * 1000 : undefined,
      };
    } catch (error) {
      sdk.log.error(`[QQ音乐] 获取 MV 播放源错误: ${error.message}`);
      return null;
    }
  }

  async function getMusicInfoForComment(musicItem) {
    try {
      if (musicItem.id && typeof musicItem.id === "number") {
        return musicItem.id;
      }
      const res = await httpPost(
        "https://u.y.qq.com/cgi-bin/musicu.fcg",
        {
          comm: {
            ct: "19",
            cv: "1859",
            uin: "0",
          },
          req: {
            module: "music.trackInfo.UniformRuleCtrl",
            method: "CgiGetTrackInfo",
            param: {
              types: [1],
              ids: [musicItem.id || 0],
              mids: [musicItem.songmid],
              ctx: 0,
            },
          },
        },
        {
          headers: {
            referer: "https://y.qq.com",
            "user-agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
            Cookie: "uin=",
          },
        },
      );

      if (res.data?.code !== 0 || res.data?.req?.code !== 0) {
        throw new Error("Provider song request failed");
      }
      if (
        res.data &&
        res.data.req &&
        res.data.req.data &&
        res.data.req.data.tracks &&
        res.data.req.data.tracks[0]
      ) {
        return res.data.req.data.tracks[0].id;
      }

      return null;
    } catch (error) {
      sdk.log.error("[QQ音乐] 获取歌曲信息失败:", error);
      throw error;
    }
  }

  // 通过ID/songmid获取歌曲详细信息

  async function getMusicInfo(musicBase) {
    if (
      typeof musicBase.artwork === "string" &&
      musicBase.artwork &&
      musicBase.qualities &&
      Object.keys(musicBase.qualities).length > 0
    ) {
      return {
        id: musicBase.id,
        songid: musicBase.songid || musicBase.id,
        songmid: musicBase.songmid || musicBase.mid,
        mid: musicBase.mid || musicBase.songmid,
        title: musicBase.title,
        artist: musicBase.artist,
        album: musicBase.album,
        albumid: musicBase.albumid,
        albummid: musicBase.albummid,
        artwork: musicBase.artwork,
        qualities: musicBase.qualities,
        mv: musicBase.mv,
        mvId: musicBase.mvId,
        mvVid: musicBase.mvVid,
        platform: "QQ音乐",
      };
    }

    try {
      // 智能识别：纯数字是 songid，包含字母是 songmid
      let songmid = null;
      let songid = null;

      // 优先检查 songmid 字段（如果包含字母，则是有效的 songmid）
      const midCandidate = musicBase.songmid || musicBase.mid;
      if (midCandidate && /[a-zA-Z]/.test(String(midCandidate))) {
        songmid = String(midCandidate);
      }

      // 检查 id/songid 字段（纯数字）
      const idCandidate = musicBase.id || musicBase.songid;
      if (idCandidate && /^\d+$/.test(String(idCandidate))) {
        songid = Number(idCandidate);
      }

      // 如果 songmid 字段是纯数字，说明是误传的 songid
      if (!songid && midCandidate && /^\d+$/.test(String(midCandidate))) {
        songid = Number(midCandidate);
      }

      if (!songmid && !songid) {
        sdk.log.error("[QQ音乐] getMusicInfo: 缺少有效的歌曲标识");
        return null;
      }

      const res = await httpPost(
        "https://u.y.qq.com/cgi-bin/musicu.fcg",
        {
          comm: {
            ct: "19",
            cv: "1859",
            uin: "0",
          },
          req: {
            module: "music.trackInfo.UniformRuleCtrl",
            method: "CgiGetTrackInfo",
            param: {
              types: [1],
              ids: songid ? [songid] : [0],
              mids: songmid ? [songmid] : [],
              ctx: 0,
            },
          },
        },
        {
          headers: {
            referer: "https://y.qq.com",
            "user-agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
            Cookie: "uin=",
          },
        },
      );

      if (
        res.data &&
        res.data.req &&
        res.data.req.data &&
        res.data.req.data.tracks &&
        res.data.req.data.tracks[0]
      ) {
        const track = res.data.req.data.tracks[0];
        const album = track.album || {};
        const singers = track.singer || [];

        const singerList = singers.map((s) => ({
          id: s.id,
          mid: s.mid,
          name: s.name,
        }));

        return {
          id: track.id,
          songid: track.id,
          songmid: track.mid,
          mid: track.mid,
          title: track.title || track.name,
          artist: singers.map((s) => s.name).join(", "),
          singerList: singerList,
          album: album.title || album.name,
          albumid: album.id,
          albummid: album.mid,
          artwork: buildQqArtwork(track),
          duration: track.interval,
          qualities: parseQualities(track.file),
          mv: track.mv?.vid || track.mv?.id || undefined,
          mvId: track.mv?.id || undefined,
          mvVid: track.mv?.vid || undefined,
          platform: "QQ音乐",
        };
      }

      sdk.log.error("[QQ音乐] getMusicInfo: 未找到歌曲信息");
      return null;
    } catch (error) {
      sdk.log.error("[QQ音乐] getMusicInfo 错误:", error.message);
      return null;
    }
  }

  async function getLyric(musicItem) {
    try {
      const res = await http({
        url: "https://u.y.qq.com/cgi-bin/musicu.fcg",
        method: "POST",
        data: {
          comm: {
            ct: "19",
            cv: "1859",
            uin: "0",
          },
          req: {
            method: "GetPlayLyricInfo",
            module: "music.musichallSong.PlayLyricInfo",
            param: {
              format: "json",
              crypt: 1,
              qrc: 1,
              qrc_t: 0,
              roma: 1,
              roma_t: 0,
              trans: 1,
              trans_t: 0,
              songID: musicItem.id || musicItem.songid,
              type: -1,
            },
          },
        },
        headers: {
          referer: "https://y.qq.com",
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
        },
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      });

      if (res.data?.code === 0 && res.data?.req?.code === 0) {
        const data = res.data.req.data;
        const lyricResult = {
          rawLrc: data.lyric || undefined,
          translation: data.trans || undefined,
          romanization: data.roma || undefined,
        };

        if (!lyricResult.rawLrc && !lyricResult.translation && !lyricResult.romanization) {
          return getLyricLegacy(musicItem);
        }

        return lyricResult;
      }

      throw new Error("新 API 返回错误");
    } catch (error) {
      return getLyricLegacy(musicItem);
    }
  }

  async function getLyricLegacy(musicItem) {
    const result = (
      await http({
        url: `http://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg?songmid=${
          musicItem.songmid
        }&pcachetime=${new Date().getTime()}&g_tk=5381&loginUin=0&hostUin=0&inCharset=utf8&outCharset=utf-8&notice=0&platform=yqq&needNewCode=0`,
        headers: { Referer: "https://y.qq.com", Cookie: "uin=" },
        method: "get",
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;
    const res = JSON.parse(
      result.replace(/callback\(|MusicJsonCallback\(|jsonCallback\(|\)$/g, ""),
    );
    let translation;
    if (res.trans) {
      translation = sdk.text.decodeHtml(sdk.bytes.decode(sdk.bytes.encode(res.trans, "base64")));
    }
    return {
      rawLrc: normalizeColonTimeTag(
        sdk.text.decodeHtml(sdk.bytes.decode(sdk.bytes.encode(res.lyric, "base64"))),
      ),
      translation: normalizeColonTimeTag(translation),
    };
  }

  // 上游单次最多稳定返回 999 首，专辑需要按 begin 继续取全
  const ALBUM_PAGE_SIZE = 999;
  // 异常保护：超过该数量视为上游返回异常，报错而不是交付被截断的专辑
  const ALBUM_MAX_SONGS = 100000;

  async function getAlbumSongPage(albumItem, begin, num) {
    const url = changeUrlQuery(
      {
        data: JSON.stringify({
          comm: { ...TRACK_QUALITY_COMM },
          albumSonglist: {
            method: "GetAlbumSongList",
            param: {
              albumMid: albumItem.albumMID,
              albumID: 0,
              begin: begin,
              num: num,
              order: 2,
            },
            module: "music.musichallAlbum.AlbumSongList",
          },
        }),
      },
      "https://u.y.qq.com/cgi-bin/musicu.fcg?g_tk=5381&format=json&inCharset=utf8&outCharset=utf-8",
    );
    const res = (
      await http({
        url: url,
        headers: headers,
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;

    const data = res?.albumSonglist?.data;
    const code = res?.albumSonglist?.code;
    if (!data || !Array.isArray(data.songList) || (code != null && code !== 0)) {
      throw new Error("[QQ音乐] 获取专辑歌曲失败，请稍后重试");
    }
    return data;
  }

  async function getAlbumInfo(albumItem) {
    const songList = [];
    const pageSignatures = new Set();
    let total = null;

    for (let begin = 0; ; begin += ALBUM_PAGE_SIZE) {
      if (begin >= ALBUM_MAX_SONGS) {
        throw new Error("[QQ音乐] 专辑分页超出合理范围，请重试");
      }
      const page = await getAlbumSongPage(albumItem, begin, ALBUM_PAGE_SIZE);
      const reported = Number(page.totalNum ?? page.songNum);
      if (Number.isFinite(reported) && reported > 0) {
        total = Math.max(total || 0, reported);
      }
      const entries = page.songList;
      const signature = JSON.stringify(
        entries.map((item) => item?.songInfo?.id ?? item?.songInfo?.mid),
      );
      if (entries.length && pageSignatures.has(signature)) {
        throw new Error("[QQ音乐] 专辑接口重复返回同一页，请重试");
      }
      pageSignatures.add(signature);
      // 总数已知时，空页意味着上游提前结束，不能当作完整专辑交付
      if (!entries.length && total !== null && begin < total) {
        throw new Error("[QQ音乐] 专辑分页提前结束，请重试");
      }
      for (const entry of entries) {
        const song = entry?.songInfo;
        if (!song || song.id == null) continue;
        if (!Array.isArray(song.singer)) song.singer = [];
        songList.push(song);
      }
      // 上限固定、顺序固定的专辑列表：按总数判断结束，短页不代表取完
      if (total !== null ? begin + ALBUM_PAGE_SIZE >= total : entries.length < ALBUM_PAGE_SIZE)
        break;
    }

    // ct 19 的专辑接口已直接下发完整 file（128k/320k/flac/hires/master/atmos…），
    // 与 CgiGetTrackInfo 逐字段一致，因此无需再额外请求批量音质。
    return {
      musicList: songList.map((song) => formatMusicItem(song)),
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

  async function getArtistSongs(artistItem, page) {
    // 改用 musichall.song_list_server/GetSingerSongList：
    // 旧接口 music.web_singer_info_svr/get_singer_detail_info 即使 ct:19 也不下发
    // size_new（master/atmos/atmos_plus/vinyl），file 只到 flac/hires；
    // GetSingerSongList 在 ct:19 下返回完整 file（size_new + size_hires），与批量接口一致。
    const url = changeUrlQuery(
      {
        data: JSON.stringify({
          comm: { ...TRACK_QUALITY_COMM },
          singerSongList: {
            method: "GetSingerSongList",
            param: {
              order: 1,
              singerMid: artistItem.singerMID,
              begin: (page - 1) * pageSize,
              num: pageSize,
            },
            module: "musichall.song_list_server",
          },
        }),
      },
      "http://u.y.qq.com/cgi-bin/musicu.fcg",
    );
    const res = (
      await http({
        url: url,
        method: "get",
        headers: headers,
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;

    const songList = (res.singerSongList.data.songList || []).map((item) => item.songInfo);

    return {
      isEnd: res.singerSongList.data.totalNum <= page * pageSize,
      artistItem: artistWorksItem(artistItem, "music", res.singerSongList.data.totalNum),
      data: songList.map((song) => formatMusicItem(song)),
    };
  }

  async function getArtistAlbums(artistItem, page) {
    const url = changeUrlQuery(
      {
        data: JSON.stringify({
          comm: {
            ct: 24,
            cv: 0,
          },
          singerAlbum: {
            method: "get_singer_album",
            param: {
              singermid: artistItem.singerMID,
              order: "time",
              begin: (page - 1) * pageSize,
              num: pageSize / 1,
              exstatus: 1,
            },
            module: "music.web_singer_info_svr",
          },
        }),
      },
      "http://u.y.qq.com/cgi-bin/musicu.fcg",
    );
    const res = (
      await http({
        url,
        method: "get",
        headers: headers,
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;
    return {
      isEnd: res.singerAlbum.data.total <= page * pageSize,
      artistItem: artistWorksItem(artistItem, "album", res.singerAlbum.data.total),
      data: res.singerAlbum.data.list.map(formatAlbumItem),
    };
  }

  async function getArtistWorks(artistItem, page, type) {
    if (type === "music") {
      return getArtistSongs(artistItem, page);
    }
    if (type === "album") {
      return getArtistAlbums(artistItem, page);
    }
  }
  // 非标准时间戳格式修正 [mm:ss:cc] -> [mm:ss.ccc]

  async function importMusicSheet(urlLike) {
    let id;

    // 匹配 i.y.qq.com/n2/m/share/details/taoge.html?...id=数字
    if (!id) {
      id = (urlLike.match(
        /https?:\/\/i\.y\.qq\.com\/n2\/m\/share\/details\/taoge\.html\?.*id=([0-9]+)/,
      ) || [])[1];
    }

    // 匹配 i2.y.qq.com/n3/other/pages/details/playlist.html?...&id=数字
    if (!id) {
      id = (urlLike.match(
        /https?:\/\/i\d*\.y\.qq\.com\/n\d+\/.*\/playlist\.html\?.*[?&]id=([0-9]+)/,
      ) || [])[1];
    }

    // 匹配 y.qq.com/n/ryqq/playlist/数字
    if (!id) {
      id = (urlLike.match(/https?:\/\/y\.qq\.com\/n\/ryqq\/playlist\/([0-9]+)/) || [])[1];
    }

    // 匹配纯数字
    if (!id) {
      id = (urlLike.match(/^(\d+)$/) || [])[1];
    }

    if (!id) {
      sdk.log.error("[QQ音乐] 无法从 URL 中提取歌单 ID:", urlLike);
      return;
    }

    const pageSize = 500;
    const musicList = [];
    const seen = new Set();
    const pageSignatures = new Set();
    let sheetData = null;
    let total = null;
    for (let begin = 0; ; begin += pageSize) {
      // A runaway/changing provider must fail rather than report a partial import.
      if (begin >= 1000000) throw new Error("[QQ音乐] 歌单分页超出合理范围，请重试");
      const page = await getQQPlaylistPage(id, begin, pageSize);
      sheetData = sheetData || page.dirinfo;
      const reported = Number(page.dirinfo.songnum ?? page.dirinfo.song_num);
      if (Number.isFinite(reported) && reported > 0) total = Math.max(total || 0, reported);
      const songs = page.songlist;
      const signature = JSON.stringify(songs.map((song) => song.id ?? song.mid));
      if (songs.length && pageSignatures.has(signature)) {
        throw new Error("[QQ音乐] 歌单接口重复返回同一页，请重试");
      }
      pageSignatures.add(signature);
      if (!songs.length && total !== null && begin < total) {
        throw new Error("[QQ音乐] 歌单分页提前结束，请重试");
      }
      for (const song of songs) {
        const item = formatMusicItem(song);
        if (item.id == null || seen.has(String(item.id))) continue;
        seen.add(String(item.id));
        musicList.push(item);
      }
      // QQ offsets count source slots, including entries omitted by the API.
      // A short page is NOT the end while dirinfo still advertises more slots.
      if (total !== null ? begin + pageSize >= total : songs.length < pageSize) break;
    }
    return buildQQImportedSheet(id, sheetData, musicList, total);
  }

  async function getQQPlaylistPage(id, begin, count) {
    const result = (
      await http({
        url: "https://u.y.qq.com/cgi-bin/musicu.fcg",
        method: "POST",
        data: {
          loginUin: 0,
          comm: { ...TRACK_QUALITY_COMM, uin: 0 },
          req: {
            module: "music.srfDissInfo.aiDissInfo",
            method: "uniform_get_Dissinfo",
            param: {
              disstid: Number(id),
              userinfo: 1,
              tag: 1,
              orderlist: 1,
              song_begin: begin,
              song_num: count,
              onlysonglist: 0,
              enc_host_uin: "",
            },
          },
        },
        headers: {
          Referer: "https://y.qq.com/",
          Origin: "https://y.qq.com",
          "User-Agent": headers["user-agent"],
          "Content-Type": "application/json;charset=UTF-8",
        },
        timeout: 20000,
      })
    ).data;
    const page = result?.req?.data;
    if (
      result?.code !== 0 ||
      result?.req?.code !== 0 ||
      page?.code !== 0 ||
      !page.dirinfo ||
      !Array.isArray(page.songlist)
    ) {
      throw new Error("[QQ音乐] 获取歌单分页失败，请检查链接或稍后重试");
    }
    return page;
  }

  function buildQQImportedSheet(id, sheetData, musicList, total) {
    return {
      id: String(sheetData.disstid || sheetData.id || id),
      title: sdk.text.decodeHtml(sheetData.dissname || sheetData.dirname || sheetData.title || ""),
      artwork: sheetData.logo || sheetData.logo1 || sheetData.picurl || sheetData.picurl2,
      artist:
        sheetData.nickname ||
        sheetData.nick ||
        sheetData.host_nick ||
        sheetData.creator?.nick ||
        "",
      description: sdk.text.decodeHtml(sheetData.desc || sheetData.desc2 || ""),
      worksNum: total ?? (Number(sheetData.songnum || sheetData.song_num) || musicList.length),
      playCount: Number(sheetData.visitnum || sheetData.listennum) || 0,
      createAt: Number(sheetData.ctime) > 0 ? Number(sheetData.ctime) * 1000 : undefined,
      musicList,
    };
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

  async function getMusicSheetInfo(sheet, page = 1) {
    const size = 100;
    const begin = (Math.max(1, Number(page) || 1) - 1) * size;
    const result = await getQQPlaylistPage(sheet.id, begin, size);
    const musicList = result.songlist.map((song) => formatMusicItem(song));
    const total = playlistSheetItem({}, result.dirinfo.songnum, result.dirinfo.song_num).worksNum;
    const knownTotal = total != null;
    return {
      isEnd: knownTotal ? begin + size >= total : musicList.length < size,
      sheetItem: playlistSheetItem(
        {
          ...sheet,
          ...buildQQImportedSheet(sheet.id, result.dirinfo, [], knownTotal ? total : null),
          // An omitted upstream total must not become zero from an empty metadata list.
          worksNum: knownTotal ? total : sheet.worksNum,
        },
        knownTotal ? total : undefined,
      ),
      musicList,
    };
  }

  async function getRecommendSheetTags() {
    const res = (
      await httpGet(
        "https://c.y.qq.com/splcloud/fcgi-bin/fcg_get_diss_tag_conf.fcg?format=json&inCharset=utf8&outCharset=utf-8",
        {
          headers: {
            referer: "https://y.qq.com/",
          },
        },
      )
    ).data.data.categories;
    const data = res.slice(1).map((_) => ({
      title: sdk.text.decodeHtml(_.categoryGroupName || ""),
      data: _.items.map((tag) => ({
        id: tag.categoryId,
        title: sdk.text.decodeHtml(tag.categoryName || ""),
      })),
    }));
    const pinned = [];
    for (let d of data) {
      if (d.data.length) {
        pinned.push(d.data[0]);
      }
    }
    return {
      pinned,
      data,
    };
  }

  async function getRecommendSheetsByTag(tag, page) {
    const pageSize = 20;
    const rawRes = (
      await httpGet("https://c.y.qq.com/splcloud/fcgi-bin/fcg_get_diss_by_tag.fcg", {
        headers: {
          referer: "https://y.qq.com/",
        },
        params: {
          inCharset: "utf8",
          outCharset: "utf-8",
          sortId: 5,
          categoryId: (tag === null || tag === void 0 ? void 0 : tag.id) || "10000000",
          sin: pageSize * (page - 1),
          ein: page * pageSize - 1,
        },
      })
    ).data;
    const res = JSON.parse(
      rawRes.replace(/callback\(|MusicJsonCallback\(|jsonCallback\(|\)$/g, ""),
    ).data;
    const isEnd = res.sum <= page * pageSize;
    const data = res.list.map((item) => {
      var _a, _b;
      return {
        id: item.dissid,
        createTime: item.createTime,
        title: item.dissname,
        artwork: item.imgurl,
        description: item.introduction,
        playCount: item.listennum,
        artist:
          (_b = (_a = item.creator) === null || _a === void 0 ? void 0 : _a.name) !== null &&
          _b !== void 0
            ? _b
            : "",
      };
    });
    return {
      isEnd,
      data,
    };
  }

  async function getTopLists() {
    const list = await http({
      url: "https://u.y.qq.com/cgi-bin/musicu.fcg?_=1577086820633&data=%7B%22comm%22%3A%7B%22g_tk%22%3A5381%2C%22uin%22%3A123456%2C%22format%22%3A%22json%22%2C%22inCharset%22%3A%22utf-8%22%2C%22outCharset%22%3A%22utf-8%22%2C%22notice%22%3A0%2C%22platform%22%3A%22h5%22%2C%22needNewCode%22%3A1%2C%22ct%22%3A23%2C%22cv%22%3A0%7D%2C%22topList%22%3A%7B%22module%22%3A%22musicToplist.ToplistInfoServer%22%2C%22method%22%3A%22GetAll%22%2C%22param%22%3A%7B%7D%7D%7D",
      method: "get",
      headers: {
        Cookie: "uin=",
      },
      xsrfCookieName: "XSRF-TOKEN",
      withCredentials: true,
    });
    return list.data.topList.data.group.map((e) => ({
      title: e.groupName,
      data: e.toplist.map((_) => ({
        id: _.topId,
        description: _.intro,
        title: _.title,
        period: _.period,
        coverImg: _.headPicUrl || _.frontPicUrl,
      })),
    }));
  }

  async function getTopListDetail(topListItem) {
    var _a;
    const res = await http({
      url: `https://u.y.qq.com/cgi-bin/musicu.fcg?g_tk=5381&data=%7B%22detail%22%3A%7B%22module%22%3A%22musicToplist.ToplistInfoServer%22%2C%22method%22%3A%22GetDetail%22%2C%22param%22%3A%7B%22topId%22%3A${
        topListItem.id
      }%2C%22offset%22%3A0%2C%22num%22%3A100%2C%22period%22%3A%22${
        (_a = topListItem.period) !== null && _a !== void 0 ? _a : ""
      }%22%7D%7D%2C%22comm%22%3A%7B%22ct%22%3A19%2C%22cv%22%3A1859%7D%7D`,
      method: "get",
      headers: {
        Cookie: "uin=",
      },
      xsrfCookieName: "XSRF-TOKEN",
      withCredentials: true,
    });

    const songList = res.data.detail.data.songInfoList;

    return { ...topListItem, musicList: songList.map((song) => formatMusicItem(song)) };
  }

  async function getMusicComments(musicItem, page = 1, request = {}) {
    if (typeof request === "string") request = { sort: request };
    const sort = commentSort(request.sort);
    const root = commentRoot(musicItem, request.replyContext);
    const pageSize = 20;
    const state = pageState(request.cursor);
    const finish = result => result;

    const songId = await getMusicInfoForComment(musicItem);
    if (!songId || typeof songId !== "number") throw new Error("Provider comment song identity is unavailable");
    const param = root ? { RootCmId: root, LastCommentSeqNo: state.commentSeq || "", LastRankScore: state.rankScore || "", RankType: sort === "hot" ? 1 : 0, PageSize: pageSize, PageNum: page - 1, PicEnable: 1 }
      : { BizType: 1, BizId: String(songId), LastCommentSeqNo: state.commentSeq || "", PageSize: pageSize, PageNum: page - 1, PicEnable: 1,
        ...(sort === "hot" ? { HotType: 1, WithAirborne: 0 } : { HashTagID: "", SelfSeeEnable: 1, AudioEnable: 1, WithHot: 0 }) };
    const res = await httpPost("https://u.y.qq.com/cgi-bin/musicu.fcg", {
      comm: { cv: 4747474, ct: 24, format: "json", inCharset: "utf-8", outCharset: "utf-8", platform: "yqq.json", needNewCode: 1, uin: 0 },
      req: { module: "music.globalComment.CommentRead", method: root ? "GetReplyCommentList" : sort === "hot" ? "GetHotCommentList" : "GetNewCommentList", param },
    }, { headers: { referer: "https://y.qq.com/", origin: "https://y.qq.com", "Content-Type": "application/json; charset=utf-8" } });
    if (res.data?.code !== 0 || res.data.req?.code !== 0) throw new Error("Provider comments request failed");
    const data = res.data.req.data?.CommentList;
    if (!Array.isArray(data?.Comments)) throw new Error("Provider returned malformed comments");
    function format(item, main = false) {
      const result = { id: String(item.CmId), nickName: item.Nick || "", avatar: item.Avatar,
        comment: item.Content || "", images: qqCommentImages(item), like: item.PraiseNum || 0, createAt: Number(item.PubTime) > 0 ? Number(item.PubTime) * 1000 : null,
        replies: (item.SubComments || []).map(value => format(value)) };
      if (Array.isArray(item.RepliedComments) && item.RepliedComments.length) result.quote = format(item.RepliedComments[0]);
      return main ? commentMeta(result, musicItem, item.ReplyCnt ?? item.SubCommentCount) : result;
    }
    const total = commentCount(data.Total);
    const last = data.Comments[data.Comments.length - 1];
    const isEnd = data.HasMore === false || data.HasMore === 0 ? true : data.HasMore === true || data.HasMore === 1 ? false : data.Comments.length < pageSize || (total != null && page * pageSize >= total);
    const commentSeq = String(last?.SeqNo ?? "");
    if (!isEnd && (!commentSeq || commentSeq === String(state.commentSeq || ""))) throw new Error("Provider comment cursor did not advance");
    return finish({ data: data.Comments.map(item => format(item, !root)), total, isEnd,
      nextState: { commentSeq, rankScore: String(last?.RankScore ?? "") } });

  }

  function getMusicDetailPageUrl(musicItem) {
    const songmid = musicItem.songmid || musicItem.mid;
    return songmid ? `https://y.qq.com/n/yqq/song/${songmid}.html` : "";
  }

  async function getHotSearch() {
    const response = await httpPost(
      "https://u.y.qq.com/cgi-bin/musicu.fcg",
      {
        comm: {
          ct: "19",
          cv: "1803",
          uin: "0",
          guid: "0",
          patch: "118",
          tmeAppID: "qqmusic",
          tmeLoginType: 0,
        },
        hotkey: {
          module: "tencent_musicsoso_hotkey.HotkeyService",
          method: "GetHotkeyForQQMusicPC",
          param: { search_id: "", uin: 0 },
        },
      },
      { headers: { Referer: "https://y.qq.com/portal/player.html" }, timeout: 10000 },
    );
    const body = response.data;
    const list = body?.hotkey?.data?.vec_hotkey;
    if (
      body?.code !== 0 ||
      (body.hotkey?.code != null && body.hotkey.code !== 0) ||
      !Array.isArray(list)
    ) {
      throw new Error("QQ音乐热搜加载失败，请稍后重试");
    }
    return [
      ...new Set(
        list
          .map((item) => item?.query)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => word.trim()),
      ),
    ].slice(0, 30);
  }

  function dailyConnectUrl() { return dailyServerUrl("/connect", sdk.settings || {}); }
  function dailyApiUrl() { return dailyServerUrl("/api/qq/recommendations/daily", sdk.settings || {}); }

  // User credentials are independent of the subscription's playback API key.
  async function loadDailyRecommendations() {
    const variables = true ? sdk.settings || {} : {};
    const key = String(variables.qq_user_id || "").trim();
    if (!key) return { state: "unconfigured", connectUrl: dailyConnectUrl() };
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(key))
      return { state: "login_required", connectUrl: dailyConnectUrl() };
    let body;
    try {
      const response = await httpGet(dailyApiUrl(), {
        headers: { "X-User-Id": key },
        timeout: 40000,
      });
      body = response.data;
    } catch (error) {
      body = error && error.response && error.response.data;
      if (!body || typeof body !== "object")
        return { state: "error", connectUrl: dailyConnectUrl() };
    }
    if (body?.code !== 0) {
      const state = [1001, 1005].includes(body?.code)
        ? "login_required"
        : body?.code === 1003
          ? "blocked"
          : body?.code === 2002
            ? "updating"
            : "error";
      return { state, connectUrl: dailyConnectUrl() };
    }
    const data = body.data;
    const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    if (data?.date !== today) return { state: "updating", connectUrl: dailyConnectUrl() };
    if (
      !/^\d{1,20}$/.test(String(data?.tid || "")) ||
      !Number.isFinite(data.refresh_at) ||
      data.refresh_at <= Date.now()
    ) {
      return { state: "error", connectUrl: dailyConnectUrl() };
    }
    const { sheetItem } = await getMusicSheetInfo({ id: String(data.tid) }, 1);
    return { state: "ready", date: data.date, refreshAt: data.refresh_at, sheetItem };
  }

  // Shared discovery contract: platform rules, destinations and refresh times are plugin-owned.
  async function getDailyRecommendations() {
    return {
      title: "每日三十首",
      accountName: "QQ 音乐",
      connectUrl: dailyConnectUrl(),
      ...(await loadDailyRecommendations()),
    };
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
    const key = String(sdk.settings?.qq_user_id || "").trim();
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
    const page = r.cursor == null ? 1 : Number(String(r.cursor).slice(binding.length));
    if (r.cursor != null && (!String(r.cursor).startsWith(binding) || !Number.isSafeInteger(page) || page < 2 || page > 10000)) throw new Error("Invalid cursor");
    const offset = (page - 1) * size;
    async function playlistSongs(songs) {
      const ids = [...new Set(songs.map(x => Number(x.id || x.songid)).filter(id => Number.isSafeInteger(id) && id > 0))];
      if (!ids.length) return [];
      const details = new Map();
      try {
        const response = await httpPost("https://u.y.qq.com/cgi-bin/musicu.fcg", {
          comm: {...TRACK_QUALITY_COMM, uin: 0},
          req: {module:"music.trackInfo.UniformRuleCtrl", method:"CgiGetTrackInfo",
            param:{types:ids.map(() => 1), ids, ctx:0}},
        }, {headers, timeout:20000});
        for (const track of response.data?.req?.data?.tracks || []) {
          if (track?.id && track.mid) details.set(Number(track.id), track);
        }
      } catch (_) { /* Legacy and public rows can already contain metadata. */ }
      const result = [];
      for (const song of songs) {
        const track = details.get(Number(song.id || song.songid)) || song;
        if (!(track.mid || track.songmid) || !(track.title || track.name || track.songname)) continue;
        result.push(formatMusicItem({...track, title:track.title || track.name || track.songname,
          singer:track.singer || [], albumname:track.album?.title || track.album?.name || track.albumname}));
      }
      if (!result.length) throw new Error("歌曲详情加载失败，请重试");
      return result;
    }
    async function read(path) {
      const url = site(path);
      if (!url.startsWith("https://")) throw new Error("连接需要 HTTPS");
      const response = await sdk.http.request({method:"GET",url,headers:{"X-User-Id":key,...(path.startsWith("/api/list?") ? {Accept:"application/vnd.lyramesh.track-ids+json"} : {})},responseType:"json",timeoutMs:25000});
      if (response.status !== 200 || response.body?.code !== 0) throw new Error("歌单加载失败，请检查连接后重试");
      return response.body.data;
    }
    const sheet = (id,title,artwork,count) => ({type:"sheet",id:prefix + id,title:String(title || "未命名歌单"),
      artwork:artwork || "", ...(count != null ? {worksNum:Number(count)} : {})});
    let rows, total, more;
    if (!entity) {
      const data = await read("/api/playlists");
      rows = data.playlists.filter(x => x.dir_id === 201 || (x.tid > 0 && x.dir_id > 0));
      if (!rows.some(x => x.dir_id === 201)) rows.unshift({dir_id:201,tid:0,name:"我喜欢"});
      rows = rows.map(x => {
        const mode = x.dir_id === 201 || Number(x.dir_show) === 2 ? "self" : "public";
        return sheet(mode + "_" + x.dir_id + "_" + x.tid, x.name, x.cover, x.song_num);
      });
      total = rows.length;
      rows = rows.slice(offset, offset + size);
    } else {
      const match = /^(?:(self|public)_)?([0-9]+)_([0-9]+)$/.exec(ref);
      if (!match) throw new Error("Invalid playlist");
      const [, mode, dir, tid] = match;
      // Older account sheets have no visibility marker. Keep their authenticated path.
      if (mode === "public" && dir !== "201" && tid !== "0") {
        const data = await getQQPlaylistPage(tid, offset, size);
        total = Number(data.dirinfo.songnum ?? data.totalCnt ?? entity.worksNum);
        rows = await playlistSongs(data.songlist);
      } else {
        const data = await read("/api/list?page=" + page + "&size=" + size + "&dir_id=" + dir + "&tid=" + tid);
        // The service counts source positions, including duplicate or unavailable
        // songs. Only the host knows the final number of distinct playable rows.
        const sourceTotal = Number(data.total);
        if (data.total == null || !Number.isSafeInteger(sourceTotal) || sourceTotal < 0)
          throw new Error("Invalid playlist page");
        rows = await playlistSongs(Array.isArray(data.ids) ? data.ids.map(id => ({id})) : data.list.map(x => x.songInfo));
        if ((!rows.length && (sourceTotal || offset)) || offset + rows.length > sourceTotal)
          throw new Error("歌单已更新，请刷新");
        more = offset + size < sourceTotal;
      }
    }
    if (!Array.isArray(rows) || (total != null && (!Number.isSafeInteger(total) || total < 0))) throw new Error("Invalid playlist page");
    const items = entity ? rows.map(x => ({...x,type:"music"})) : rows;
    if (more == null) more = offset + size < total;
    if (!items.length && more) throw new Error("歌单已更新，请刷新");
    return {items, nextCursor:more ? binding + (page + 1) : null, state:"ready", ...(total == null ? {} : {total})};
  }

  return {
    search,
    identify,
    entity: (entity) => entityKind(entity) === "artist" ? entity : getMusicInfo(entity),
    collection: async (entity) => {
      const snapshot = importedSnapshot(entity);
      if (snapshot) return snapshot.entity;
      if (entityKind(entity) === "artist") return entity;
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
  recognition: {identify: async ({payload},sdk) => operations(sdk).identify(payload)},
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
      source: "tx",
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
      const page = qqArtworkResult(await handler({ ...request, cursor }, sdk));
      if (page.nextCursor != null) {
        page.nextCursor = "v2c:" + JSON.stringify({ binding, cursor: page.nextCursor });
      }
      return page;
    };
  }
}
bindPageHandlers();
for (const [group, key] of [["entities", "get"], ["collections", "get"], ["links", "resolve"]]) {
  const handler = handlers[group][key];
  handlers[group][key] = async (request, sdk) => qqArtworkResult(await handler(request, sdk), group !== "links");
}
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
