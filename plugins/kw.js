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
var d={};function f(a){return typeof _unusedNodeBinary!=="undefined"?_unusedNodeBinary.from(a,"base64"):Uint8Array.from(atob(a),function(b){return b.charCodeAt(0)})}var l=new WeakMap;function n(a,b){this.h=a;this.B=b;this.C=!1;this.F=void 0}function p(a){return a.C?a.F:a.h[a.B]}function r(a){this.S=a;this.l=[];this.prototype={}}function t(a,b,c){this.m=a;this.K=b;this.i=c;this.D=null;this.h=[];this.j=8;this.g=0}function w(a){return a.m[a.h[a.g+5]++]}
function x(a,b,c,e,g){for(var h=b.S,k=a.h,m=a.j,v=10+h.v,u=m+v;k.length<u;)k.push(void 0);for(var q=m;q<u;q++)k[q]=void 0;q=m+10;k[m+5]=h.G;k[m+8]=a.g;k[m+9]=g;k[m+1]=e;k[m+3]=b;k[m+0]=v;k[m+6]=q;typeof d.N==="number"&&(k[m+d.N]=u);k[m+4]=h.o;k[m+2]=c;typeof d.u==="number"&&(k[m+d.u]=h.G);typeof d.A==="number"&&(k[m+d.A]=0);a.j=u;if(c){if(h.U){b=h.o-1;for(e=0;e<b;e++)k[q+e]=e<c.length?c[e]:void 0;k[q+b]=c.slice(b)}else for(b=0;b<c.length&&b<h.v;b++)k[q+b]=c[b];h.o<h.v&&(k[q+h.o]=c)}a.g=m}
function y(a,b,c){b=a.h[b+6]+c;c=a.D||(a.D=[]);return c[b]||(c[b]=new n(a.h,b))}function z(a,b,c){b=b??w(a);c=c??w(a);a=a.K[b];if(!c)return a;if(typeof a==="number")return a^c;if(typeof a!=="string")return a;a=f(a);b="";for(var e=0;e<a.length/2;e++)c=c+2654435769|0,b+=String.fromCharCode((a[e*2]|a[e*2+1]<<8)^(c^c>>>13)&65535);return b}function B(a,b){var c=a.D;if(c){var e=a.h;a=b+e[b+0];for(b=e[b+6];b<a;b++)if(e=c[b])e.F=e.h[e.B],e.C=!0,c[b]=void 0}}
function C(a,b,c,e){for(x(a,b,e,c,0);;){c=a.g;b=a.h;e=a.m;var g=b[c+5];if(g>=e.length)break;b[c+5]=g+1;var h=a.m[g];typeof d.u==="number"&&(b[c+d.u]=(b[c+d.u]+1)%e.length);typeof d.A==="number"&&b[c+d.A]++;typeof d.O==="number"&&(b[c+d.O]=h);typeof d.H==="number"&&(b[c+d.H]=b[c+d.H]^g|0);try{a[h]()}catch(k){c=0;for(e=a.g;e;){if((g=b[e+7])&&g.length>0){c=e;break}B(a,e);a.j=e;e=b[e+8];a.g=e}if(!c)throw k;e=b[c+7].pop();g=b[c+6];e.L!==void 0?(b[g+e.L]=k,b[c+5]=e.T):(b[g+e.P]=e.X,b[g+e.W]=k,b[c+5]=e.R);
a.j=c+b[c+0];a.g=c}if(!a.g)return a.h[0]}}var D=t.prototype;D[35068]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[60829]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[46037]=function(){var a=this.h,b=a[this.g+6],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={set:b,configurable:!0,enumerable:!0};a&&typeof a.get==="function"&&(b.get=a.get);Object.defineProperty(c,e,b)};D[22369]=function(){var a=this.h,b=a[this.g+6];a[b+16]=a[b+1]>>>a[b+17]};D[49047]=function(){var a=this.h,b=a[this.g+6];a[b+16]=a[b+14]|a[b+17]};
D[3456]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[36802]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[13944]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[55834]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[11603]=function(){var a=this.g,b=this.h;b[b[a+6]+1]=p(b[a+3].l[0])};
D[24170]=function(){var a=this.h,b=a[this.g+6];a[b+14]=-a[b+14]};D[37413]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e===a[b+w(this)]};D[4710]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[32525]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[15473]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[32424]=function(){var a=this.h,b=a[this.g+6];a[b+89]=typeof a[b+88]};D[52478]=function(){var a=this.h,b=a[this.g+6];a[b+87]=a[b+1][a[b+14]]};
D[35148]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[46380]=function(){this.h[this.g+5]=2098};
D[65331]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[16919]=function(){this.h[this.g+5]=1581};D[59135]=function(){var a=this.h,b=a[this.g+6];a[b+6]=a[b+0]^a[b+7]};D[32272]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[6246]=function(){var a=this.h,b=a[this.g+6];a[b+87]=a[b+88]};
D[31556]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[16273]=function(){var a=this.h,b=a[this.g+6];a[b+4]=a[b+0]^a[b+1]};D[57632]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[9545]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};D[28918]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[64117]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=~a[b+w(this)]};
D[29736]=function(){var a=this.h,b=a[this.g+6];a[b+85]=-a[b+85]};D[4132]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};D[21301]=function(){var a=this.h,b=a[this.g+6];a[b+88]=a[b+89]!==a[b+16]};
D[19508]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,this.i,c<<1):a[b+c]=e.apply(null,h)};
D[59234]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this)};D[5079]=function(){var a=this.h;a[a[this.g+6]+79]=3};D[27053]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};
D[56942]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[25165]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[1],c[0],c[2]];a[b+c[0]]=a[b+c[1]]!==a[b+c[2]]};D[49212]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[11242]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e in a[b+w(this)]};D[11426]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[a+1];e=w(this);b[c+e]=z(this)};D[9496]=function(){var a=this.h,b=a[this.g+6];a[b+12]-=a[b+6]};D[153]=function(){var a=this.h,b=a[this.g+6];a[b+17]=a[b+1]^a[b+16]};D[22245]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[0],c[2],c[1]];a[b+c[0]]=a[b+c[1]]<<a[b+c[2]]};
D[55960]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[32554]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[64024]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];var h=w(this);if(h===415038282)g=a[b+w(this)];else{g=Array(h);for(var k=0;k<h;k++)g[k]=a[b+w(this)]}(h=e&&l.get(e))?x(this,h,g,this.i,c<<1):a[b+c]=e.apply(null,g)};D[65408]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e!==a[b+w(this)]};D[17595]=function(){var a=this.h,b=a[this.g+6];a[b+85]=!a[b+87]};
D[21128]=function(){var a=this.h,b=a[this.g+6];a[b+86]&=a[b+85]};D[31079]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[9070]=function(){var a=this.g,b=this.h,c=b[b[a+6]+w(this)];B(this,a);var e=b[a+8],g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};
D[18076]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[a+1]};D[33689]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[49963]=function(){var a=this.h;a[a[this.g+6]+79]=6};D[16940]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)],e=[c[0],c[2],c[1]];c=e[0];e=z(this,e[1],e[2]);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};
D[23990]=function(){var a=this.h,b=a[this.g+6];a[b+17]=a[b+19]<<a[b+16]};D[53846]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[62424]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};
D[10893]=function(){var a=this.h,b=a[this.g+6];a[b+12]&=a[b+11]};D[43998]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[54844]=function(){var a=this.g,b=this.h;b[a+5]=b[b[a+6]+6]};D[44126]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=c[1]};
D[54634]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this),g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];e=w(this);var h=w(this),k=Array(h);for(g=0;g<h;g++)k[g]=b[c+w(this)];b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+8];h=b[a+9];h&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);k=a+b[a+0];for(g=a;g<k;g++)b[g]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(h>>1):0]=c};D[4429]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)]};
D[15061]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[47791]=function(){var a=this.h,b=a[this.g+6];a[b+80]+=a[b+86]};D[60478]=function(){var a=this.h,b=a[this.g+6],c=z(this,43,899014315);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+10]=this.i[c]};
D[28827]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[10559]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[18652]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[28539]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)],h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};D[46639]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=w(this);for(var g=Array(e),h=0;h<e;h++)g[h]=a[b+w(this)];a[b+c]=g};
D[7979]=function(){var a=this.g,b=this.h,c=b[b[a+6]+91];B(this,a);var e=b[a+8],g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[22232]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[19316]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[60370]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[47744]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[a+1];e=w(this);b[c+e]=z(this);e=w(this);a=b[c+w(this)];b[c+e]=a<<b[c+w(this)];e=w(this);a=b[c+w(this)];b[c+e]=a|b[c+w(this)];e=w(this);b[c+e]=z(this)};
D[57260]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[62899]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,Object.create(g.prototype||null),c<<1|1):a[b+c]=Reflect.construct(e,h)};D[5289]=function(){var a=this.h;a[a[this.g+6]+79]=4};
D[28254]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};D[15577]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[a+1]};D[27858]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[38657]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[45214]=function(){var a=this.h;a[a[this.g+6]+79]=1};D[34609]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[46870]=function(){var a=this.h,b=a[this.g+6];a[b+4]=a[b+0]<<a[b+7]};D[41447]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[55972]=function(){var a=this.g,b=this.h;b[b[a+6]+75]=p(b[a+3].l[0])};
D[5626]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];var h=w(this);if(h===415038282)g=a[b+w(this)];else{g=Array(h);for(var k=0;k<h;k++)g[k]=a[b+w(this)]}(h=e&&l.get(e))?x(this,h,g,this.i,c<<1):a[b+c]=e.apply(null,g)};
D[1291]=function(){var a=this.g,b=this.h,c=b[a+6],e=[w(this)];c=b[c+e[0]];B(this,a);e=b[a+8];var g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[33667]=function(){var a=this.h,b=a[this.g+6];this.i[z(this)]=a[b+w(this)]};
D[44812]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this)};D[57474]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=!a[b+c[1]]};D[43753]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[20729]=function(){var a=this.h,b=a[this.g+6];a[b+14]*=a[b+13]};D[15167]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[37867]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};
D[63884]=function(){for(var a=this.g,b=this.h,c=b[a+6],e=w(this),g=w(this),h=Array(g),k=0;k<g;k++)h[k]=b[c+w(this)];b[c+e]=h;c=b[c+w(this)];B(this,a);e=b[a+8];g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);h=a+b[a+0];for(k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[110]=function(){var a=this.h,b=a[this.g+6],c=z(this,1,2741221538);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+87]=this.i[c]};
D[24439]=function(){var a=this.g,b=this.h;b[a+5]=b[b[a+6]+w(this)]};D[34315]=function(){var a=this.g,b=this.h;b[b[a+6]+2]=b[a+1]};D[31767]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[8417]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e instanceof a[b+w(this)]};D[51652]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e*a[b+w(this)]};
D[7897]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[15404]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[11974]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[22411]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};D[31436]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e&a[b+w(this)]};
D[58592]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,this.i,c<<1):a[b+c]=e.apply(null,h)};D[11678]=function(){for(var a=this.h,b=a[this.g+6],c=w(this),e=w(this),g=Array(e),h=0;h<e;h++)g[h]=a[b+w(this)];a[b+c]=g};
D[21617]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[54592]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[1],c[2],c[0]];a[b+c[0]]=a[b+c[1]]+a[b+c[2]]};D[32173]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e==a[b+w(this)]};D[15789]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[54257]=function(){var a=this.g,b=this.h;b[a+5]=b[b[a+6]+10]};D[38607]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=typeof a[b+w(this)]};D[25899]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[39735]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[97]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[13938]=function(){var a=this.h,b=a[this.g+6];a[b+89]=a[b+87]!==a[b+12]};D[46874]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this),g=b[c+w(this)],h=w(this);g.M>=g.J.length?b[a+5]=h:b[c+e]=g.J[g.M++]};
D[21283]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[32394]=function(){var a=this.h;throw a[a[this.g+6]+87];};D[7603]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[47169]=function(){var a=this.h,b=a[this.g+6];Reflect.set(a[b+8],a[b+51],a[b+89])};D[62291]=function(){var a=this.h,b=a[this.g+6];a[b+86]*=a[b+85]};D[57716]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[52448]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[17013]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]&a[b+c[2]]};D[14227]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};
D[58249]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[4489]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[43309]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[12626]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[41017]=function(){var a=this.h,b=a[this.g+6];a[b+85]=!a[b+88]};
D[4945]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[48265]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[3466]=function(){debugger};
D[20459]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[9832]=function(){var a=this.h,b=a[this.g+6];a[b+8]=a[b+6]>>>a[b+7]};D[31167]=function(){var a=this.h,b=a[this.g+6];a[b+11]=+a[b+11]};D[8615]=function(){var a=this.h,b=a[this.g+6];a[b+7]=a[b+2]<<a[b+6]};
D[45821]=function(){var a=this.h,b=a[this.g+6];a[b+88]=a[b+89]};D[21305]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=!a[b+w(this)]};D[60360]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=p(b[a+3].l[w(this)])};D[29851]=function(){var a=this.g,b=this.h;b[a+5]=b[b[a+6]+80]};D[24705]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[59892]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this)};
D[16002]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);e=a[b+w(this)];var g=a[b+w(this)],h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};D[48152]=function(){var a=this.h,b=a[this.g+6];a[b+14]=+a[b+14]};D[30803]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=+a[b+w(this)]};
D[63024]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this)};D[9726]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[62144]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)]};D[56572]=function(){var a=this.h,b=a[this.g+6];a[b+85]=!a[b+87]};
D[2001]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e/a[b+w(this)]};D[22601]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>a[b+w(this)]};D[44077]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[59733]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);for(var e=w(this),g={},h=0;h<e;h++){var k=a[b+w(this)],m=a[b+w(this)];g[k]=m}a[b+c]=g};D[64976]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};
D[14942]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]]-a[b+c[2]]};D[23754]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};
D[51662]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[30526]=function(){var a=this.h,b=a[this.g+6],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={get:b,configurable:!0,enumerable:!0};a&&typeof a.set==="function"&&(b.set=a.set);Object.defineProperty(c,e,b)};
D[2291]=function(){var a=this.h,b=a[this.g+6],c=a[b+w(this)],e=a[b+w(this)];a=a[b+w(this)];Reflect.set(c,e,a)};D[12089]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[27530]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[19189]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];var h=w(this);if(h===415038282)g=a[b+w(this)];else{g=Array(h);for(var k=0;k<h;k++)g[k]=a[b+w(this)]}(h=e&&l.get(e))?x(this,h,g,this.i,c<<1):a[b+c]=e.apply(null,g)};D[60909]=function(){var a=this.h,b=a[this.g+6],c=z(this,3,3013798102);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+87]=this.i[c]};
D[64207]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};D[25613]=function(){this.h[this.g+5]=w(this)};
D[42661]=function(){for(var a=this.h,b=a[this.g+6],c=w(this),e=w(this),g={},h=0;h<e;h++){var k=a[b+w(this)],m=a[b+w(this)];g[k]=m}a[b+c]=g};D[44512]=function(){this.h[this.g+5]=1725};D[6980]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};D[35834]=function(){var a=this.h,b=a[this.g+6];a[b+86]*=a[b+85]};D[35747]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)]};
D[9844]=function(){var a=this.h,b=a[this.g+6];a[b+13]=a[b+5]<a[b+14]};D[28857]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<a[b+w(this)]};D[44862]=function(){var a=this.h,b=a[this.g+6];a[b+88]=a[b+1][a[b+15]]};D[64216]=function(){var a=this.h,b=a[this.g+6];a[b+11]=-a[b+11]};D[39649]=function(){var a=this.h,b=a[this.g+6];a[b+6]=~a[b+0]};D[22214]=function(){var a=this.h,b=a[this.g+6];a[b+7]=a[b+0]>>>a[b+6]};
D[11466]=function(){for(var a=this.h,b=a[this.g+6],c=w(this),e=w(this),g={},h=0;h<e;h++){var k=a[b+w(this)],m=a[b+w(this)];g[k]=m}a[b+c]=g;c=w(this);e=a[b+w(this)];g=a[b+w(this)];m=w(this);if(m===415038282)k=a[b+w(this)];else for(k=Array(m),h=0;h<m;h++)k[h]=a[b+w(this)];(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[29417]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];g=a[b+w(this)];var h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};D[17213]=function(){var a=this.h,b=a[this.g+6];a[b+13]=+a[b+13]};D[52599]=function(){var a=this.h,b=a[this.g+6];a[b+88]=a[b+87]+a[b+6]};
D[44636]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[63789]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[48190]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);for(var e=w(this),g=Array(e),h=0;h<e;h++)g[h]=a[b+w(this)];a[b+c]=g};
D[49311]=function(){var a=this.h,b=a[this.g+6];a[b+87]=a[b+45]+a[b+88]};D[53764]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>a[b+w(this)]};D[26602]=function(){var a=this.h;a[a[this.g+6]+10]=z(this,8,0)};D[3045]=function(){var a=this.g,b=this.h,c=b[a+7];c||(b[a+7]=c=[]);c.push({T:w(this),L:w(this)})};D[55583]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this)};
D[31723]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=[];if(e!==null&&e!==void 0){var h=Object.create(null);for(e=Object(e);e!==null;){for(var k=Object.getOwnPropertyNames(e),m=0;m<k.length;m++){var v=k[m];if(!(v in h)){h[v]=!0;var u=Object.getOwnPropertyDescriptor(e,v);u&&u.enumerable&&g.push(v)}}e=Object.getPrototypeOf(e)}}a[b+c]={J:g,M:0}};D[52225]=function(){var a=this.h,b=a[this.g+6];a[b+85]=+a[b+85]};
D[31554]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[52877]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e!=a[b+w(this)]};D[60583]=function(){var a=this.h,b=a[this.g+6];a[b+16]=a[b+7]<a[b+3]};
D[51602]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[c+w(this)];e=w(this);for(var g=w(this),h=Array(g),k=0;k<g;k++)h[k]=b[c+w(this)];b[c+e]=h;c=b[c+w(this)];B(this,a);e=b[a+8];g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);h=a+b[a+0];for(k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[12624]=function(){var a=this.h,b=a[this.g+6],c=z(this,0,747522427);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+88]=this.i[c]};
D[38159]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[35273]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=a[b+c[1]]};D[32029]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};
D[1119]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[6810]=function(){var a=this.h,b=a[this.g+6];a[b+86]-=a[b+80]};D[41430]=function(){var a=this.h,b=a[this.g+6];a[b+17]=a[b+20]^a[b+8]};D[19080]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[a+1];e=w(this);b[c+e]=z(this);e=w(this);a=b[c+w(this)];b[c+e]=a<<b[c+w(this)]};
D[17811]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)]};D[58782]=function(){var a=this.g,b=this.h,c=b[b[a+6]+10];B(this,a);var e=b[a+8],g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[62174]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=delete e[g]};
D[23778]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)],h=w(this);if(h===415038282)var k=a[b+w(this)];else{k=Array(h);for(var m=0;m<h;m++)k[m]=a[b+w(this)]}(h=g&&l.get(g))?x(this,h,k,e,c<<1):a[b+c]=g.apply(e,k)};
D[8181]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=z(this);c=b[c+w(this)];B(this,a);e=b[a+8];var g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[39958]=function(){var a=this.g,b=this.h;b[b[a+6]+5]=b[a+1]};D[58042]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>=a[b+w(this)]};D[48004]=function(){var a=this.h,b=a[this.g+6];a[b+88]=a[b+1][a[b+13]]};
D[57273]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[56799]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[43554]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=w(this)};D[31728]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=-a[b+w(this)]};D[31865]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[51054]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[25164]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this)};
D[3379]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[61727]=function(){var a=this.h,b=a[this.g+6];a[b+4]=a[b+0]<<a[b+6]};D[1683]=function(){var a=this.h,b=a[this.g+6];a[b+86]&=a[b+85]};
D[13363]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this),g=b[c+w(this)];b[c+e]=g+b[c+w(this)];c=b[c+w(this)];B(this,a);e=b[a+8];g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};D[65447]=function(){var a=this.h,b=a[this.g+6];a[b+5]=a[b+87]};
D[16453]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,this.i,c<<1):a[b+c]=e.apply(null,h)};D[30004]=function(){var a=this.h,b=a[this.g+6];a[b+90]=a[b+87]!==a[b+89]};
D[6828]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[17450]=function(){var a=this.g,b=this.h,c=b[a+7];c||(b[a+7]=c=[]);c.push({R:w(this),P:w(this),W:w(this),X:w(this)})};D[44800]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)]};
D[14190]=function(){var a=this.h;a[a[this.g+6]+89]=z(this,12,2412652583)};D[43999]=function(){this.h[this.g+7].pop()};D[19012]=function(){var a=this.h,b=a[this.g+6];a[b+6]=a[b+1]|a[b+7]};D[25615]=function(){var a=this.h,b=a[this.g+6];Reflect.set(a[b+10],a[b+2],a[b+11])};D[25912]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[39178]=function(){var a=this.h,b=a[this.g+6];a[b+15]&=a[b+14]};
D[37430]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[12616]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[13161]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[1656]=function(){var a=this.g,b=this.h;b[b[a+6]+4]=b[a+1]};D[42834]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[49983]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,this.i,c<<1):a[b+c]=e.apply(null,h)};D[8838]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[33029]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[1],c[0],c[2]];a[b+c[0]]=z(this,c[1],c[2])};D[17166]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this),g=w(this);b[c+e]||(b[a+5]=g)};D[19715]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[9486]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[61906]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[25667]=function(){var a=this.g,b=this.h;b[b[a+6]+5]=p(b[a+3].l[0])};D[31323]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=z(this);e=w(this);var g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];e=w(this);var h=w(this),k=Array(h);for(g=0;g<h;g++)k[g]=b[c+w(this)];b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+8];h=b[a+9];h&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);k=a+b[a+0];for(g=a;g<k;g++)b[g]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(h>>1):0]=c};
D[10930]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=Math.pow(e,a[b+w(this)])};
D[5194]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);e=a[b+w(this)];var g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,this.i,c<<1):a[b+c]=e.apply(null,h)};
D[32281]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};D[59543]=function(){var a=this.h,b=a[this.g+6];a[b+4]=~a[b+0]};
D[54710]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);e=a[b+w(this)];var h=w(this);if(h===415038282)g=a[b+w(this)];else{g=Array(h);for(var k=0;k<h;k++)g[k]=a[b+w(this)]}(h=e&&l.get(e))?x(this,h,g,this.i,c<<1):a[b+c]=e.apply(null,g)};
D[41647]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=w(this);for(var g=Array(e),h=0;h<e;h++)g[h]=a[b+w(this)];a[b+c]=g};D[10619]=function(){for(var a=w(this),b=w(this),c=w(this),e=w(this)^a|0,g=b;g<c;g++)e=e+2654435769|0,this.m[a+(g-b)]=(this.m[g]^e^e>>>13)>>>0};D[22565]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=!a[b+w(this)]};
D[61259]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[10830]=function(){var a=this.h,b=a[this.g+6],c=w(this);w(this);a[b+c]=void 0};D[191]=function(){var a=this.g,b=this.h,c=b[b[a+6]+87];B(this,a);var e=b[a+8],g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};
D[18995]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};D[64074]=function(){var a=this.h,b=a[this.g+6];a[b+16]=a[b+17]|a[b+18]};D[38539]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[129]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};
D[12107]=function(){for(var a=this.g,b=this.h,c=b[a+6],e=w(this),g=w(this),h=w(this),k=w(this),m=w(this),v=w(this),u=Array(m),q=0;q<m;q++){var I=w(this),J=w(this);u[q]={V:I,I:J}}g=new r({o:h,v:k,G:g,U:v});for(q=0;q<u.length;q++)h=u[q],h.V?g.l.push(y(this,a,h.I)):g.l.push(b[a+3].l[h.I]);var A=this;a=function(K){return function(){return C(new t(A.m,A.K,A.i),K,this==null?A.i:this,Array.prototype.slice.call(arguments))}}(g);l.set(a,g);a.prototype=g.prototype;b[c+e]=a};
D[48278]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);e=Object.prototype.hasOwnProperty.call(this.i,e)?this.i[e]:void 0;a[b+c]=typeof e};D[30627]=function(){var a=this.g,b=this.h;b[b[a+6]+2]=p(b[a+3].l[0])};D[32142]=function(){var a=this.g,b=this.h,c=b[b[a+6]+19];B(this,a);var e=b[a+8],g=b[a+9];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+1]);for(var h=a+b[a+0],k=a;k<h;k++)b[k]=void 0;this.j=a;this.g=e;b[e?b[e+6]+(g>>1):0]=c};
D[59670]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[4163]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[65178]=function(){var a=this.h,b=a[this.g+6];a[b+88]=a[b+87]};
D[54045]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};D[20373]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e%a[b+w(this)]};D[24623]=function(){var a=this.h,b=a[this.g+6];a[b+87]=a[b+88]+a[b+7]};
D[46389]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[39410]=function(){var a=this.h,b=a[this.g+6];a[b+87]=a[b+1][a[b+11]]};D[54689]=function(){var a=this.h,b=a[this.g+6];a[b+14]-=a[b+10]};D[56154]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};
D[38984]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[611]=function(){var a=this.g,b=this.h;b[b[a+6]+1]=b[a+1]};
D[20107]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[33423]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};D[7515]=function(){var a=this.g,b=this.h;b[a+5]=b[b[a+6]+9]};
D[27366]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[60707]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[37738]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);b[c+e]=b[a+1];e=w(this);b[c+e]=z(this);e=w(this);a=b[c+w(this)];b[c+e]=a<<b[c+w(this)];e=w(this);a=b[c+w(this)];b[c+e]=a|b[c+w(this)]};D[20730]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};D[4087]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e|a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[22113]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[63660]=function(){var a=this.h,b=a[this.g+6];a[b+90]=a[b+88]!==a[b+89]};D[49288]=function(){var a=this.h,b=a[this.g+6];a[b+87]=!a[b+1]};D[55093]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[13842]=function(){var a=this.h;a[a[this.g+6]+89]=z(this,44,454831487)};D[34010]=function(){this.h[this.g+5]=1949};D[20150]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===415038282)var h=a[b+w(this)];else{h=Array(g);for(var k=0;k<g;k++)h[k]=a[b+w(this)]}(g=e&&l.get(e))?x(this,g,h,this.i,c<<1):a[b+c]=e.apply(null,h)};D[59718]=function(){var a=this.h,b=a[this.g+6];a[b+15]-=a[b+9]};
D[8264]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e<<a[b+w(this)]};D[62588]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[12898]=function(){var a=this.h,b=a[this.g+6];a[b+16]=a[b+0]===a[b+15]};
D[36814]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this),g=w(this);b[c+e]&&(b[a+5]=g)};D[32207]=function(){var a=this.h,b=a[this.g+6];a[b+8]=a[b+7]>>>a[b+6]};D[35158]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[60406]=function(){var a=this.h;throw a[a[this.g+6]+w(this)];};
D[349]=function(){var a=this.g,b=this.h,c=b[a+6],e=w(this);a=b[a+3].l[e];b=b[c+w(this)];a.C?a.F=b:a.h[a.B]=b};D[57969]=function(){var a=this.h,b=a[this.g+6],c=w(this),e=a[b+w(this)];a[b+c]=e<=a[b+w(this)]};D[52030]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[47321]=function(){var a=this.h,b=a[this.g+6],c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};D[18256]=function(){var a=this.h,b=a[this.g+6];a[b+5]=a[b+4]|a[b+6]};D[8337]=function(){var a=this.h,b=a[this.g+6],c=[w(this),w(this),w(this)];c=[c[2],c[0],c[1]];a[b+c[0]]=a[b+c[1]][a[b+c[2]]]};D[42251]=function(){var a=this.h,b=a[this.g+6];a[b+6]=~a[b+0]};D[46630]=function(){var a=this.h;a[a[this.g+6]+5]=z(this,42,2443897645)};var E=globalThis;
typeof window!=="undefined"&&(E.window=window,E.document=typeof document!=="undefined"?document:void 0);typeof module!=="undefined"&&(E.module=module,E.exports=typeof exports!=="undefined"?exports:void 0);
for(var F=f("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BAAAAEsAAABNAAAATgAAAE8AAADg5AAATQAAABskep1OAAAAHQEAAE8AAAAHAAAAHAAAAEwAAAAEAAAASwAAAE0AAABOAAAATwAAANU6AABNAAAAYww0+04AAAAnAQAAnrAAAD/DAAAdAAAATAAAAAQAAABLAAAATQAAAE4AAABPAAAA1ToAAE0AAADckhR0TgAAAHAAAAArwwAAP8MAAB4AAABMAAAABAAAAEsAAABNAAAATgAAAE8AAADVOgAATQAAAAhfZTdOAAAAKwEAANcTAAA/wwAAHwAAAEwAAAAEAAAASwAAAE0AAABOAAAATwAAAODkAABNAAAAW9b7A04AAAAuAQAATwAAAAIAAAAgAAAATAAAAAQAAABLAAAATQAAAE4AAABPAAAA1ToAAE0AAABjDDT7TgAAACcBAACesAAAP8MAACEAAABMAAAABAAAAEsAAABNAAAATgAAAE8AAADg5AAATQAAAB4YRipOAAAAMAEAAE8AAAAFAAAAIgAAAEwAAAAEAAAASwAAAE0AAABOAAAATwAAAODkAABNAAAAhIn5+04AAACVAAAATwAAAAsAAAAjAAAATAAAAAQAAABLAAAATQAAAE4AAABPAAAAkSAAAAEAAAAjAAAAWQAAAMosAABaAAAABQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAACAAAAAhAAAAIgAAAFkAAABbAAAAVwAAAFgAAAABAAAAWgAAADRMAAAHAAAAWwAAAE0AAAC9ub6rTgAAADkBAABPAAAACQAAACQAAABMAAAABAAAAEsAAABNAAAATgAAAE8AAADVOgAATQAAAK61lNZOAAAARQEAACvDAAA/wwAAJQAAAEwAAAAEAAAASwAAAE0AAABOAAAATwAAALbVAABXAAAAAAAAACUAAABNAAAAsiPzPU4AAABQAQAATwAAAAsAAAAmAAAATAAAAAQAAABLAAAATQAAAE4AAABPAAAAz/oAAFgAAABXAAAAJgAAAFkAAAACAAAA6b+Ve1oAAABXAAAAWAAAAAEAAABZAAAA4OQAAE0AAACTBaHlTgAAAFsBAABPAAAADgAAACcAAABMAAAABAAAAEsAAABNAAAATgAAAE8AAADVOgAATQAAANfEztdOAAAAbgEAAJ6wAAA/wwAAKAAAAEwAAAAEAAAASwAAAE0AAABOAAAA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"),G=
new Uint32Array(F.length/4),H=0;H<G.length;H++)G[H]=(F[H*4]|F[H*4+1]<<8|F[H*4+2]<<16|F[H*4+3]<<24)>>>0;
C(new t(G,["SJVhe2SPext9t3gt","yD7SUtPVxH0=",2073411577,"D+yyXDkk1avfHDWE","mks1xF1cW8w=","k3gJk4wPGYOCGBKR",615210306,982376258,void 0,"a4wuBHqUWyxavEwk","yYSMDfuc6yTtow==","UQK/mTEOuPoMZpurMD6ySlbGaX5H0lBWQqJ4LnKSa/aXgXAa",-1882314714,"gJAYC4mHGRs=","","QrlA0TZJicIHR5jT","cjFrmYUACvugFwarhCAqqWzRXHlUw6hX","3NHKScDA70ip1xg7mKAUGdBx4Ag=",2005663545,-1114316491,1073613153,-1934787281,987708367,"MviiUTAosaA=","/QSCkwcvmaQ=",-763608326,-997308438,-1812083199,-1093273168,766127852,589925442,1981873140,
-1398760797,-1395045053,1160376370,236642447,-130118549,-529547803,-1864317555,653846106,-156534468,-243413950,"kxsbrrc6ZIabDVPyfRaBozw+hlIR1rF9Ecq0VhW6zS/OmpT2143FHbeGPTK/ny1i2ObaXcfNusaMWtXP8HvN5sQqr70QFcSC+f/hk9cW26KQLerV+Hotz6pbLjeTqhRdh+VydZ+e5QN7h/ESNm2Y5QRlly42u4VHLMtFfWDVRqVFPSiTkRcBg50ONJVTNXatSNtNd1bLKl98xWg1OV3K7CFnKRN9jyQFeYVZDRH9aWeuqxg/21RExb99fM3rVDOj/i+slDj1ro0WHfu0ASufnzVrjvR9Xc7Nh8TkVJDvzWON5Dwthr0iBcKE1//Ra5Uk6rz6LenV7US9zLlTRzTwrKgd/vXDdNCc2Qv+t4QcE2yu5SJUhMwGvJxHEczDfPblGaToPByMogcv/JsMHJSUJRisCdwNdEXMSVxetIo1MFzE7Fp0fhxdjG0EDpRNbGH8RWRK1E08s0RCxER8aewdJG6kFyx6lFMErI1HHJW0EiT632l0hPRkXFbMs7Q4VIXvH2TElBEMwb0MBKiUm//Wa+Qk+rzHTTXEvEQbzK9T9SSzrN0d2fWFBNec7Qvft8EcA22p9RhV2sz/w+NXjeyTfJjlLpWPPFKLlwcB+4psaqW9JW2t0tzwR23DmlwqtcQlE5227Bd3hRtEj101a5VzbSn9MFeO0yo/qkR41XZ9Me1wJ1G7aw9vmywFP41OHbKmQSMz30NzfMV0XVbNTrVlW6zvIHuwljMNu70uFbGSbv82Y6LWML2JTX3Ftnoc74pbGCflqukd/IXsAvSe3jMpp8QiFG2Z9cFa9M7lO4tXxerzfsQV0pWgPjSCnRf38u5u/6X1NedOw9rERw7Kn14lqsYlfJ6Y8iWG8AOLjj8yhqVqbvH6fValyz2+pEoF1np+Y+JqFk+ybA5tgjX2mG0sGkimUCpR3nNKd8YzWnoyeaZSIoPvCXKDhnMCKLpPFn9qe/5mamLWULqmQSnWmnIE7o2jHTb7sgYeL4byCieepis0pqraPk6P+SBC7s7yM+en0eL/fr8RIoqNPj6K4BfG+s1usNnlMelO9cLUd93zpl4FoaMprJ6pCviHzhvVrvU6kqExaaHyDUfGwwe/pFIl6athluouF4K7MA++mhvxk2k/IYW2DTNO32xDa8lHUUwp0KYMG7KPQHtlgWwJMLFtKTVjQP9iUyHHbUHFSUHRd3sv72mbZjdLiVgBYomQcBKfgSMRt4bQJEm7wXpZ8tCkOw+njugUca4JFYGyODWTkmfc4O9ojtHLOZ5A1tjYdx/roCCkqfkx7pjNANt37hPJqK4g69nzUdT4GEDNy6uwkijF4Yl5kZCVGJGDXwjGkEb4i2Ei2PiwKUjq36dIdPCZWQcgnrhOEIqPZACOmBkQF7hoIF5oafBLSKbAQjixUWjYUWBY6F6QFDhugGYYLPAgaAHg2StCsGTYKEB++HJQVahvIBSYixAheKcBOoiyMCuo+WcW+FlQqdkKQKNIedCAdwHg3RgesLcJ1ID1CJF39BvPoBk4vdEzSLzApkf/0+m4xSDk6eRx1IjyAOe7MQ+VmAXhrGnN0O9I80PB34hwO+mxYRgpsLAhG+2PaXuDkBApEaG9KHVTv/8YQ7rIOTGZqTbhb3tc73CbaAcTiXwRG+mAYDrftTN+t1TBaElC8XlZO69jO3KXZQsVgd8JfJFSPxyjVWd680hJb8ETucJOHNuEZyrruB45ia0BD5km8/l3M+ONrgYxptkIQZ36KVfcK+e+zSrLkeJ5r4I2B6+zRC/3Ytn53HHo2utGuEvG37Fq++bAmRkyy7bRA9KPwHKRluoh+bnh1i5K3P8wSsjWOjq1oXjm83KVDzaCiAY3sv8ZOeaJaiTe50tsRnbaVU4X9mFiKa5eMiGWtQJAfn4WLapZPlWqSlYs+mpOc9pfsr0uHeKYZ1DyfB5ognkKRZ5E6rNnOtqprhs6usUGTu7yDlajI/m+FxKPlS1+noogFoO7GS6qWiz23E3rwpZG4bP035BiPObJnTQKwIapG+iP4XrO5sstxr3r1r1Csf8yU7zW/z3FrcUW0XroD+ebuzYFrYIdB+XKchDfr0MaR4fS9m075agaGq+1OyaHlQoIfZEVTaViP2rTYVcQw3VNjtVHtYUuNZtid1mLVx1NhUc1T50s41pnfNOhTEFFf8VwTQH7cWdqK2i/FxXthQV9p4wJF4ujGC+cVHT1o02r3CI3rasl375kFvXCnTMNmoTME9Tv02TF5PAtq72HxDhLvP/AVNOkzT31rbcUv4T8D/eT+TQMrIRdC/T4dMzf/EvnNMLc2m0y5KkUAIybAyKE9AwhfKPlJaTLPPDLcETq/HNMwNUqpNUseZyvdxuMFRxptHU0XJxw7Nt3JtyZTC1ETdRNbFH8WGR6LFG8YARFhE98puwKJGi8YSxHVG/EbUxc3Dc0masjHId0QvS/nRAMmrQCFBrsomQU1ONNC7yixEBUhP8TZIykwj3MjcUE5ISnDwyUzSQprKNd/fTbRMDf/0vSNPbc3W339ckUR4+RAyaXwOyQfe3l41TmPOrLL0ex/DdtmyU+pb4sPpOKBxGDFx2YtRglvVwG66d3N9uzTHO1E9VObU/jFpdUEym/GQWglUd9RusiJ1a7f89nRX/FZk1j3XknpaNEH8VyegVPnRsNVrd4G2fvY3tw1a9NRj2m1gRTr/8CY6OWeD0yjf4GMXub7wCbuSYWrbBdEsXCQtDf17PNJtui4W1c9YcaMI/6O6mW0OrJffjV41LHPtDDwVfG8ihuryXuuq0O3pvrB8aKxx66pTIiv15e8qJHBcKcTjKyiSWkbgD6sJcoCru+GQqUlVl+r+IcVmCyb85zQnr2L25b2jUmk6s+HnOKLQZJnj4yQqZvIlHuXnJaxqlBHTrV1nRqR/5aahmWfDoagoAWL3Kj7xeiyzYksrFZLsalSoXfIaqxJjmannEGhsMCNI6tM+ym7OL4eZbR/0quvo3LB1aB+v9hxhnisvQO4IPId+vy7B69ofopyF4/y9pH3drCLpe5xSHmbvPyoIc1A7W+MBGu6Qxhs+osV6q7tc4sWaDxZGmUohI3l7MNH66CbQkJkXApfadpW1vPhnpDwaJJPjFAp1xjW/80E0uJUgFXiSwRK3up7xBbbzFRyQdBEclscxTfHaOWKAeRswkRgaQYO6+gOzinlei2cSLJmkAVv5XTA2eW4DVpnBHIuPQA2JuEd9DozyDVqSAxtVjww/53zdD3KMmh/BnkkPv47odFCKqwXyjd4dh469DnR47D/8gaULT5KmCVmD8w8otvAKiIJ/AVmPQgCbioUzTIp0A42KpRLDhXoBtoZ/BICBKAczh3kIMYNmC17zFQWjhAwFVYMfBFaFrgc6huMB+YtAEZ+CwQRKh2IBlYQdBZeHDAo0gesLcrHWCh+ACQqxk4gBcIg5M/eODgDFjDsTjIs0A8yMx37Nj5IM+54hGmiEMAkYcxEN+41iH16fZw1Mj1R947r9DQWLXhEGmikCE394P3GIpw0en5Yf8oLbe9W0HPvXh30bWpcSGnqDITNP+LACmJ5TEhqZvgN3uc72dbScF2yWhRQulBY14fWbPfCB2BfQl48SgbS69mO2VXOslVQXbJhVJHv4MjIWdC8RmJWAFhuRwPsZsxZ6fqKVGnyS/B7F4G86V38OIqKaGxPBmgjjz7xZdfK4++PimF0dF+zMLBR+Mzo64dYZr5GXHKmscHvYuqHu5q8+HHWfEy/bbDQzLOhHLr2dShmzrClvEL/P/oCiCWlTk7orDmHnKRzwBCk8Z6MntamuYDapofRYrGBg+amnF39nliSa5iMhNWWMJ+fijWpyo9vkoqMpZG+kqOSgZGslouIeJNZpzyM16rxWjKU15l6g9mCpoYLoi1YALAjk7yu5coIuq+C1Kb1a5+A8qqVxU6g65EGr31KA6MgtwH47PXHuNinOX7XfnKAMajW93O1nro5fmt0zK1lsUDyP//EjiVrj0Mrd3W/Hvwz/da6LbhLQldiOZBc5sfR4ObBg6do20Z5ZNaiK98O5dGbM2UfTjVgSI6v5YTEJdk/UmNeBVstXgvuttDd4LKaF01xUS1SV8P42BnZZMnDWmFHAWLjB/7lmdXK0+9b1VAxQR9FdOjVwkjgqxGFaP1ag2MnAw3+KuBHGNlj/UZXZDMWMeCUwDvz2T85dGt1TzlhKILof+wFB+llD3FrP7U00Piz8RUzLTWLa+d5/QrdLUfGITbNNydlG2W5JdU488vxOdECMy4fTLk/iQVvKULL4Rs/PyNNxSkpAIstNM4dJ/MP1xONBG0D1xL7GJ0L5x2DLKFSxRSbGr8UmRcLHO8NER8xGB8Wuydpx48uawZFFSEXAxWnFg0Uqwb3HJ0sfUzXL3MAjSKUx3slWQkFAqMpzwdhIQLIvyYZC+kqj0GTMzE8UPIz+JUwaTXLcOdifQchNcf2bTfNNed8m3x9LFU8s+tw8NUJ+29fQXlqxTzv8oLyoT+/LdtEyXapAYv3tMmR4jMKl2ZNVSlNh+N6yl3vJwwDbe1OBW+bD7jdlcS00G9fUUq1T59P+uqp0M7RI1HBW+FOA16k0QnbKNN30F1gMU4XcbKFDcVW3vvdnUUFU2NvQJul4kTHP+MYi3VmT0OTYPGxnsC77Bad6WkLR6duQYig+sf1LLBJpPdwG3g9vxa0s8Yu7RWuO38feiWsBKzv/YD35bY8qtt3iWYuiJOvtvRRp7K1F3rJcSi6B6P8zEGtoIIDvi1Lxq+bgz6/ldJygk+ilUa0sl+JOK8lwwyj45UAm36Vm4bmlEmXapn3gFKvcVzXlOyRSY5okPuMHJdBm+OJzoUlr9rR/6TanbWcD4VQnTWR3Ic7q8iEraUMUmahAY2iqYfcqqVJrXZOnKOxhNCys8rsoImDeKtedSWlQqEv4YL9Zbd+t5hRda/stJP0MO/dvLy6VmpIfOq7R7zix8Hu5oAMYS5zyLZbpXzi0fiwhk5jVEg6aV+EOuRlwc76Y5xGUvxgG4wo7A3GbOY3ghBjMk3UWirbCdom14PZ3lJAV6JmzIMp5pjUf9MUSrJVEFxSSTXT3tF72obDLGvCTuB1AhTc1Ufd6MfKQbRMUn5wBpbmS9+u54gF+nscQGJ3wCsv2YTo2gy4aVpAtGduDNP5NvscM/o/KHtKdKwvhiFg0h35pDzKeih2NjVUPb7+UfeyPAwmalG4Kx4JRDOh/8AxIj2Ee75m2Az2OM3QUiPwARIn/FoWJigADhskKEILoCaGUWQyzgaoLFrMfBlSFPAWbhoUELYUGBX6IEQFLhvAFyYYPA3aFcgVahYMHHYT0DH+BFQoi8uoGsYZpB+eFyAaQiZvxYohWAx+K1RCdjzQBRI7tPNeD7gi5kPMJqIFACzi1twqZgsIM6589DdSMPDxkfm0MA4o6El6KJw/wveh8k49JDDGbvh8Wjm0K83TEPD2ANx9ennYNSo/jfNm44AJnm1ESapwiAcp5NTE/+rQArJArGtKCjnt3sy78IYL4GsCQmRTPdRY0zfQLNmSW/BNEmE8EBbZC9ou20RSYkLAWuJVBNov1kjlGYv8blJLsERO1FPSttkZ1/phJFpCbSCNR/683N3u+IsKZCx79ooT7f7AVe1qjkhuqkWEbp+/QPOh/Uyw67LYdb5yG4t25NH7krC3slp0OH1Hu+yoDfeg/8OBHKqGR+unDrz19dLyP6NSufRGr6/IjXmxXMQjpkCCYakMQea/eZVaj/e5Eo+RpfZJXKK9i1ivi8TskYWeIJuemSWJyojvhcqnVZ2+lNCN8Z9MnKuVeJMZlvyR55GBr2KHB6B60tmGtp3Lm62a8IYTofzOlayojQ+hZUFCoJ+Ggrxl5w6Bq7nZTPyj04YwqhHDDLA3vJlzuWKHp+KwAfnm+EOE3qp5beu",
"acZXQlvKc7ZwWnjuP3qWlgwKkoE=",454832703],E),new r({o:0,v:12,G:0}),void 0,null);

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
  sourceId: "kw.v1",
  id: "cc.baka.kw",
  name: "酷我音乐",
  version: "1.2.2",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  cacheControl: "no-cache",
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  supportedQualities: ["128k", "320k", "flac"],
  supportedVideoQualities: ["240p", "360p", "480p", "720p", "1080p"],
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
      key: "kw_user_id",
      name: "酷我连接码",
      hint: "连接酷我账号后，将 kw_ 开头的连接码填入此处；登录入口为所选服务的 /connect?platform=kw",
    },
    { key: "daily_server", name: "每日推荐与歌单服务域名", hint: "留空使用 mc.vsaa.cn，也可选 ms.xianyumusic.cn、qm.xww.ccwu.cc 或 qz.xisb.cn。支持域名或 HTTPS 地址，末尾可带 /。请使用签发连接码的服务。" },
  ],
  hints: {
    importMusicSheet: [
      "已连接酷我账号后，输入 kw-daily 可导入今天的每日推荐",
      "酷我APP：自建歌单-分享-复制试听链接，直接粘贴即可",
      "H5：复制URL并粘贴，或者直接输入纯数字歌单ID即可",
      "导入时间和歌单大小有关，请耐心等待",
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
          ? pageCursor(result.nextZonePosition ?? state.upstreamPage + 1, 0)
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
function kwCommentImages(item) {
  function decode(value) {
    if (typeof value !== "string") return "";
    if (/^https?:\/\//i.test(value.trim())) return value;
    try { return decodeURIComponent(value); } catch (_) { return ""; }
  }
  const thumbnailUrl = commentImageUrl(decode(item.mpic));
  const url = commentImageUrl(decode(item.bpic)) || thumbnailUrl;
  return commentImages([{ url, thumbnailUrl }]);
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
  return { v: 1, provider: "cc.baka.kw", entityId: entity.id, rootId: String(rootId) };
}
function commentRoot(entity, context) {
  if (context == null) return null;
  if (typeof context !== "object" || Array.isArray(context) || context.v !== 1 ||
      context.provider !== "cc.baka.kw" || context.entityId !== entity.id ||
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

  const pageSize = 30;

  const BASE_SUPPORTED_QUALITIES = ["128k", "320k", "flac"];
  const KUWO_MV_HEADERS = {
    Secret: "5470ccb31c2e253cf173fea957bd5e544d0b4f6e54f88190868a0817094e920000224d1a",
    Cookie: "Hm_Iuvt_cdb524f42f23cer9b268564v7y735ewrq2324=w6nWhWQm4y2cTbFFcXi5Xxa3KtXKnjzS",
    Referer: "https://kuwo.cn/",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  };

  const KUWO_MV_API = "https://anymatch.kuwo.cn/mobi.s";
  const KUWO_MV_USER_AGENT =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 19_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.4 Mobile/15E148 Safari/604.1";
  const KUWO_MV_REQUEST_QUALITY = {
    "240p": "MP4L",
    "360p": "MP4",
    "480p": "MP4HV",
    "720p": "MP4UL",
    "1080p": "MP4BD",
  };
  const KUWO_MV_RESPONSE_QUALITY = {
    MP4L: "240p",
    MP4: "360p",
    MP4HV: "480p",
    MP4UL: "720p",
    MP4BD: "1080p",
  };

  function ensureQualities(qualities) {
    const declared = Array.isArray(manifest.supportedQualities)
      ? manifest.supportedQualities
      : BASE_SUPPORTED_QUALITIES;

    const parsed = qualities && typeof qualities === "object" ? qualities : {};

    const result = {};
    for (const q of declared) {
      result[q] = parsed[q] || {};
    }

    return result;
  }

  function artworkShort2Long(albumpicShort) {
    var _a;
    const firstSlashOfAlbum =
      (_a =
        albumpicShort === null || albumpicShort === void 0
          ? void 0
          : albumpicShort.indexOf("/")) !== null && _a !== void 0
        ? _a
        : -1;
    return firstSlashOfAlbum !== -1
      ? `https://img4.kuwo.cn/star/albumcover/1080${albumpicShort.slice(firstSlashOfAlbum)}`
      : undefined;
  }

  function artistPicShort2Long(picShort) {
    if (!picShort) return "";
    // Same shape as album short path, but star/starheads
    const s = String(picShort);
    if (/^https?:\/\//i.test(s)) return s;
    const idx = s.indexOf("/");
    if (idx === -1) return "";
    return `https://img1.kuwo.cn/star/starheads/500${s.slice(idx)}`;
  }

  /** Kuwo multi-artist: ARTIST "A&B", allartistid "id1&id2" (ARTISTID is first only). */
  const KUWO_ARTIST_SPLIT = /\s*[&,，、/／]\s*/;

  function pickKuwoArtistIds(rawId, allArtistId) {
    const all = String(allArtistId || "").trim();
    if (all) {
      return all
        .split(KUWO_ARTIST_SPLIT)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    const one = String(rawId || "").trim();
    if (!one) return [];
    return one
      .split(KUWO_ARTIST_SPLIT)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function buildKuwoSingerList(artistName, artistId, avatar, allArtistId) {
    const rawName = sdk.text.decodeHtml(String(artistName || "")).trim();
    const names = rawName
      ? rawName
          .split(KUWO_ARTIST_SPLIT)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const ids = pickKuwoArtistIds(artistId, allArtistId);

    if (!names.length && !ids.length) {
      return [];
    }

    if (names.length <= 1 && ids.length <= 1) {
      return [
        {
          id: ids[0] || String(artistId || "").trim() || "",
          name: names[0] || rawName || "",
          avatar: avatar || "",
        },
      ];
    }

    const count = Math.max(names.length, ids.length);
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push({
        id: ids[i] || "",
        name: names[i] || "",
        avatar: i === 0 ? avatar || "" : "",
      });
    }
    return list;
  }

  function joinKuwoArtistNames(singerList, fallback) {
    if (Array.isArray(singerList) && singerList.length) {
      return singerList
        .map((s) => s.name)
        .filter(Boolean)
        .join(", ");
    }
    return sdk.text.decodeHtml(String(fallback || ""));
  }

  /** Attach split singerList / artist / artistId onto a song object. */
  function withKuwoArtists(song, artistName, artistId, avatar, allArtistId) {
    const singerList = buildKuwoSingerList(artistName, artistId, avatar || "", allArtistId);
    return {
      ...song,
      artist: joinKuwoArtistNames(singerList, artistName),
      artistId: singerList[0]?.id || artistId,
      singerList,
    };
  }

  function getPicByRid(rid) {
    return httpGet(
      `http://artistpicserver.kuwo.cn/pic.web?corp=kuwo&type=rid_pic&pictype=500&size=500&rid=${rid}`,
      { timeout: 5000 },
    )
      .then((res) => (/^http/.test(res.data) ? res.data : null))
      .catch(() => null);
  }

  function kuwoDetailBatches(ids) {
    const unique = [...new Set(ids.map(id => String(id ?? "").replace(/^MUSIC_/, ""))
      .filter(id => /^[1-9]\d{0,19}$/.test(id)))];
    const batches = [];
    let batch = [], encodedBytes = 0;
    for (const id of unique) {
      const added = id.length + (batch.length ? 3 : 0);
      // GET limit is512KiB;2000 is a tested initial response/memory budget, not an API ID limit.
      if (batch.length && (batch.length >= 2000 || encodedBytes + added > 520000)) {
        batches.push(batch); batch = []; encodedBytes = 0;
      }
      encodedBytes += id.length + (batch.length ? 3 : 0);
      batch.push(id);
    }
    if (batch.length) batches.push(batch);
    return batches;
  }

  async function getKuwoBatchDetails(ids) {
    const details = new Map();
    const batches = kuwoDetailBatches(ids).map(ids => ({ ids, retries: 0 }));
    for (let index = 0; index < batches.length; index++) {
      const { ids: batch } = batches[index];
      try {
        const response = await httpGet("https://musicpay.kuwo.cn/music.pay", {
          params: { ver: "MUSIC_9.1.1.2_BCS2", src: "mbox", op: "query", signver: "new",
            action: "play", ids: batch.join(","), accttype: 1, appuid: 38668888 },
          headers: { "User-Agent": "okhttp/3.10.0" }, timeout: 15000,
        });
        if (!Array.isArray(response.data?.songs)) throw new Error("Invalid Kuwo batch detail response");
        const requested = new Set(batch);
        for (const song of response.data.songs) {
          const id = String(song?.id ?? "").replace(/^MUSIC_/, "");
          if (!requested.has(id)) continue;
          // Keep metadata only; discard authorization/audio payloads before retaining this batch.
          const detail = {};
          for (const key of ["id", "name", "NAME", "songName", "artist", "ARTIST", "artistid", "artistId", "ARTISTID", "allartistid", "ALLARTISTID", "aartistid", "album", "ALBUM", "albumid", "albumId", "ALBUMID", "albumPic", "albumpic", "pic", "duration", "DURATION", "songtime", "song_duration", "formats", "FORMATS", "N_MINFO", "n_minfo", "MINFO", "minfo", "nMInfo", "qualities", "mv", "mvId", "MVID", "mvid", "vid", "mkvrid", "mvpayinfo", "MVPIC", "hts_MVPIC", "web_artistpic_short"])
            if (Object.prototype.hasOwnProperty.call(song, key)) detail[key] = song[key];
          details.set(id, detail);
        }
      } catch (error) {
        const oversized = error == null || error?.name === "InternalError" ||
          /response exceeds|out of memory|allocation|HTTP (?:413|414|431)/i.test(String(error?.message ?? error)) ||
          [413, 414, 431].includes(error?.response?.status);
        if (oversized && batch.length > 64) {
          const middle = Math.ceil(batch.length / 2);
          batches.splice(index + 1, 0, { ids: batch.slice(0, middle), retries: 0 },
            { ids: batch.slice(middle), retries: 0 });
        } else {
          sdk.log.error("[Kuwo] Batch details unavailable");
        }
      }
    }
    return details;
  }

  async function getQualityByMusicId(musicId) {
    const id = String(musicId || "").replace(/^MUSIC_/, "");
    const details = await getKuwoBatchDetails([id]);
    const song = details.get(id);
    return parseKuWoQualityInfo(song?.N_MINFO || song?.n_minfo);
  }

  async function enrichKuwoMusicItems(items) {
    const details = await getKuwoBatchDetails(items.map((item) => item.id));
    return items.map((item) => {
      const song = details.get(String(item.id).replace(/^MUSIC_/, ""));
      if (!song) return item;
      const qualities = parseKuWoQualityInfo(song.N_MINFO || song.n_minfo);
      return {
        ...item,
        artwork: item.artwork || (song.albumPic || song.pic || "").replace("/120/", "/500/"),
        album: item.album || song.album,
        albumId: item.albumId || song.albumid,
        duration: item.duration || Number(song.duration) || undefined,
        qualities: ensureQualities({ ...item.qualities, ...qualities }),
      };
    });
  }

  function formatKuwoPlaylistItem(song) {
    const mvId = normalizeKuwoMvId(song.mvpayinfo?.vid || song.MVID || song.mvid);
    return withKuwoArtists(
      {
        id: String(song.id || song.musicrid || "").replace(/^MUSIC_/, ""),
        artwork: song.albumpic
          ? song.albumpic.replace("/120/", "/500/")
          : song.pic || artworkShort2Long(song.web_albumpic_short),
        title: sdk.text.decodeHtml(song.name || ""),
        album: sdk.text.decodeHtml(song.album || ""),
        albumId: song.albumid,
        formats: song.formats,
        duration: getDurationSeconds(song),
        qualities: ensureQualities(parseKuWoQualityInfo(song.N_MINFO || song.n_minfo)),
        mv: mvId,
        mvId,
      },
      song.artist,
      song.artistid,
      "",
      song.allartistid || song.ALLARTISTID || song.aartistid,
    );
  }

  // 解析酷我音质信息

  function parseKuWoQualityInfo(nMInfo) {
    if (!nMInfo) return {};

    const qualities = {};
    const regExp = /level:(\w+),bitrate:(\d+),format:(\w+),size:([\w.]+)/;

    const infoArr = nMInfo.split(";");
    for (let info of infoArr) {
      const match = info.match(regExp);
      if (match) {
        const [, level, bitrate, format, size] = match;
        const bitrateNum = parseInt(bitrate);

        switch (bitrateNum) {
          case 20900:
            qualities["master"] = {
              size: size.toUpperCase(),
              bitrate: 2304000,
              format: format,
            };
            break;
          case 20501:
            qualities["atmos_plus"] = {
              size: size.toUpperCase(),
              bitrate: 1411000,
              format: format,
            };
            break;
          case 20201:
            qualities["atmos"] = {
              size: size.toUpperCase(),
              bitrate: 1411000,
              format: format,
            };
            break;
          case 4000:
            qualities["hires"] = {
              size: size.toUpperCase(),
              bitrate: 2304000,
              format: format,
            };
            break;
          case 2000:
            qualities["flac"] = {
              size: size.toUpperCase(),
              bitrate: 1411000,
              format: format,
            };
            break;
          case 320:
            qualities["320k"] = {
              size: size.toUpperCase(),
              bitrate: 320000,
              format: format,
            };
            break;
          case 128:
            qualities["128k"] = {
              size: size.toUpperCase(),
              bitrate: 128000,
              format: format,
            };
            break;
        }
      }
    }

    return qualities;
  }

  function getDurationSeconds(item) {
    const rawDuration = item?.duration ?? item?.DURATION ?? item?.songtime ?? item?.song_duration;
    if (rawDuration === undefined || rawDuration === null || rawDuration === "") {
      return undefined;
    }

    const parsedDuration = Number(rawDuration);
    return Number.isFinite(parsedDuration) ? parsedDuration : undefined;
  }

  function normalizeKuwoMvId(candidate) {
    if (typeof candidate !== "string" && typeof candidate !== "number") return undefined;
    const value = String(candidate).trim().replace(/^MV_/, "");
    if (!value || ["0", "-1", "false", "null", "undefined"].includes(value.toLowerCase())) {
      return undefined;
    }
    return value;
  }

  const identify = (function(globalThis){var Ni1UQ1,__globalObject,__TextDecoder,__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr;function qU6Nsp(Ni1UQ1){var __globalObject=(Ni1UQ1|0x0)^0x9e3779b9,__TextDecoder=0x243f6a88|0x0,__Uint8Array=0x6a09e667|0x0,__Buffer;for(__Buffer=0x0;__Buffer<0x13;__Buffer++){EvFcTDQ(__globalObject=__globalObject+(__TextDecoder<<0x7^__TextDecoder>>>0x3)+__Uint8Array|0x0,__globalObject=__globalObject^__globalObject>>>0xf|0x0,__globalObject=__globalObject+(__globalObject<<0xb)|0x0,__TextDecoder=__TextDecoder^(__globalObject<<0x4)+(__globalObject>>>0x9)+__Uint8Array|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x6)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__Uint8Array=__Uint8Array+0x7f4a7c15|0x0)}EvFcTDQ(__globalObject=__globalObject^__TextDecoder|0x0,__globalObject=__globalObject+(__globalObject<<0x3)|0x0,__globalObject=__globalObject^__globalObject>>>0xb|0x0,__globalObject=__globalObject+(__globalObject<<0xf)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x7)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0x11|0x0);return(__globalObject>>>0x0)*0x100000+(__TextDecoder>>>0xc)}var pdvX1Oj=[-0x3b9,0x375,-0x276,-0x3b1,0x30b,-0x90,-0x3af,0x14a,0x218,-0x2be,-0x3d4,-0x353,0x347,0x364,0x6c,-0x29b,0x343,-0x3a1,-0x15f,0x6b,-0x2ef,-0x5d,-0x15c,-0x2d2,-0x37d,0x2a3,0x26e,-0x30,-0x380,0x386,-0x309,0x39e,-0x2eb,0x218,-0x388,0x29,-0x239,-0x364,-0x30e,0x1fd,-0xb3,-0x3b6,0x127,0x29d,0x77,-0x4b,-0x254,-0x311,0x86,-0x31d,-0x3df,-0x27b,-0x21f,0x360,0x239,0x8,0x2b0,-0x5f,0x3b9,0x46,0x24b,-0x1bd,-0x269,-0xd9,-0xb7,0x1e5,-0x236,0x3af,0x122,0x372,-0x26a,0x3b5,-0x190,0x1fb,-0x19c,0x276,-0x43,-0x328,-0x2ed,-0x106,0x113,0x397,-0x4c,-0x308,0x1ce,0x2ce,-0x2e1,0x28a,-0x1fa,0x47,-0x27f,-0x39b,-0x3b1,-0x2e6,0x2c8,0x157,0x382,0x3c,0x218,-0x156,-0x20b,-0x27c,-0x23c,-0x6f,-0x14c,0x196,0x2e7,-0x89,0x15f,-0x100,-0x1cb,0x18c,-0x3e6,-0x259,-0x1ce,0x182,-0x10b,-0x26d,0xbe,0x118,0x3a3,0x89,0x379],wlKBDS2="\x74\x2b\x78\x49\x53\x60\x2d\x76\x72\x46\x63\x3e\x59\x29\x6b\x77\x5a\x49\x2c\x5c\x43\x2c\x4d\x23\x7b\x62\x6e\x55\x2a\x5e\x57\x78\x63\x22\x77\x62\x6f\x72\x39\x6c\x29\x64\x50\x7c\x4b\x65\x6b\x2c\x23\x5c\x44\x76\x6f\x67\x3b\x6d\x47\x5c\x35\x3a\x69\x6c\x57\x7b\x27\x2b\x35\x78\x23\x55\x2f\x63\x69\x64\x6d\x27\x2f\x37\x6a\x6b\x6d\x32\x78\x55\x4d\x5b\x24\x72\x53\x4e\x2f\x34\x74\x44\x6d\x6e\x2b\x7d\x35\x7e\x7e\x33\x56\x7c\x5d\x3b\x40\x42\x50\x69\x30\x3d\x2e\x5b\x5d\x51\x5c\x2b\x70\x5b\x71\x57\x24\x20\x2c\x7e\x75\x2d\x33\x54\x4e\x64\x5a\x73\x2b\x5d\x5b\x62\x2e\x43\x4f\x39\x53\x44\x74\x2b\x7e\x73\x5f\x54\x2b\x3e\x71\x66\x31\x62\x71\x44\x69\x50\x61\x3a\x48\x64\x4e\x24\x47\x21\x77\x6a\x2a\x3c\x39\x31\x57\x54\x6c\x43\x3f\x23\x44\x52\x62\x3d\x43\x74\x51\x62\x5d\x25\x79\x7b\x4a\x4f\x55\x45\x65\x6a\x3c\x69\x60\x7e\x72\x44\x2a\x5a\x74\x54\x7a\x48\x28\x3a\x52\x30\x7c\x65\x2e\x2d\x26\x24\x4e\x42\x7c\x7b\x7c\x7d\x53\x71\x4b\x41\x2d\x4e\x59\x34\x33\x7e\x37\x66\x3a\x69\x2e\x2f\x30\x3a\x2c\x55\x73\x42\x4a\x2c\x68\x23\x58\x69\x3b\x6a\x64\x36\x50\x71\x58\x7c\x4a\x37\x3f\x68\x23\x52\x4f\x78\x38\x23\x54\x5e\x69\x7d\x47\x7a\x71\x4a\x7c\x58\x2e\x6d\x2b\x2e\x30\x6e\x64\x36\x2b\x37\x6e\x4b\x6a\x73\x2c\x52\x7e\x31\x46\x33\x2e\x58\x50\x36\x33\x25\x55\x34\x7b\x37\x4d\x56\x4f\x38\x7e\x37\x4e\x2b\x2d\x53\x36\x6e\x41\x26\x4b\x55\x7d\x63\x55\x59\x3a\x63\x32\x27\x44\x53\x2a\x60\x76\x28\x2f\x41\x74\x5a\x31\x3b\x48\x28\x55\x6f\x7a\x4a\x25\x2b\x2d\x7a\x4b\x5f\x7e\x77\x55\x21\x77\x51\x5d\x4d\x75\x44\x4a\x21\x5b\x5f\x4f\x39\x79\x35\x5f\x77\x2b\x41\x78\x28\x60\x6d\x24\x46\x49\x2b\x69\x55\x51\x44\x2f\x59\x60\x4c\x3f\x6f\x40\x60\x70\x76\x7a\x4f\x59\x21\x59\x6c\x7e\x2a\x50\x57\x49\x69\x63\x5e\x2e\x2d\x65\x5b\x3c\x36\x3b\x7b\x49\x31\x2f\x3c\x2e\x4b\x35\x6f\x43\x6b\x28\x27\x6c\x5c\x79\x68\x4c\x77\x61\x75\x3b\x3c\x55\x5e\x54\x65\x29\x30\x61\x31\x66\x64\x69\x3f\x57\x35\x33\x55\x2e\x46\x28\x49\x3a\x77\x28\x24\x3a\x55\x21\x55\x72\x54\x72\x3a\x61\x38\x23\x2b\x34\x45\x6d\x41\x61\x75\x2a\x34\x5c\x5a\x49\x34\x7b\x22\x3a\x4c\x4d\x2c\x4b\x32\x78\x42\x76\x53\x37\x7c\x5d\x48\x74\x4f\x59\x73\x48\x65\x2b\x70\x7d\x2b\x47\x7b\x44\x62\x34\x44\x4f\x4a\x32\x4e\x2f\x43\x33\x30\x3f\x51\x45\x74\x51\x6a\x3d\x7a\x57\x3f\x53\x62\x5c\x4f\x62\x3f\x78\x46\x47\x45\x32\x25\x61\x33\x60\x4b\x29\x2a\x46\x7b\x42\x59\x42\x29\x73\x4a\x76\x67\x56\x42\x44\x44\x53\x78\x47\x60\x2e\x3b\x20\x53\x31\x4a\x27\x33\x6b\x47\x3e\x3f\x5e\x21\x44\x65\x65\x5f\x26\x32\x63\x7a\x37\x7d\x41\x7c\x29\x63\x45\x37\x44\x52\x52\x6f\x3c\x33\x21\x5f\x72\x5f\x71\x74\x34\x75\x45\x4f\x41\x28\x50\x6c\x2d\x32\x2f\x56\x33\x66\x7b\x38\x6f\x4d\x2a\x4a\x7d\x3e\x2d\x31\x48\x37\x7d\x2a\x30\x3f\x5d\x5b\x5c\x26\x44\x2e\x6e\x7a\x40\x41\x43\x36\x49\x28\x3c\x4e\x26\x4d\x28\x6a\x53\x6a\x25\x68\x28\x4c\x71\x26\x7c\x52\x7b\x68\x36\x41\x57\x50\x5f\x63\x27\x59\x6a\x39\x6c\x2e\x43\x45\x35\x70\x45\x55\x51\x7c\x6c\x2e\x71\x65\x5c\x3f\x5a\x2d\x39\x42\x67\x4d\x2c\x5b\x49\x58\x48\x7a\x57\x29\x26\x5c\x7b\x64\x51\x73\x74\x3a\x68\x5e\x64\x4f\x2c\x40\x3e\x4d\x73\x4d\x33\x44\x5c\x66\x6a\x6f\x5e\x44\x59\x20\x60\x51\x49\x3b\x38\x28\x6a\x6f\x61\x29\x72\x34\x75\x76\x7e\x7c\x75\x6e\x66\x7d\x78\x2b\x6e\x27\x4b\x5a\x79\x41\x46\x72\x64\x23\x25\x55\x39\x68\x29\x4b\x33\x50\x50\x67\x2e\x71\x6e\x39\x56\x57\x71\x2e\x31\x5e\x5b\x7c\x25\x3e\x32\x2d\x48\x71\x67\x52\x79\x4a\x2e\x64\x68\x4d\x2f\x3e\x49\x3d\x37\x2c\x74\x6d\x26\x48\x33\x5c\x31\x7e\x39\x2a\x31\x57\x2e\x79\x22\x3e\x5e\x5d\x3f\x4b\x30\x67\x49\x33\x7d\x27\x28\x2d\x3b\x46\x23\x75\x61\x46\x5c\x5f\x58\x2d\x21\x7e\x49\x55\x57\x62\x49\x3e\x7c\x56\x33\x25\x2f\x5d\x2c\x2f\x42\x77\x5c\x22\x6d\x7c\x39\x4c\x51\x71\x33\x44\x5e\x4c\x5b\x62\x5c\x6e\x49\x5b\x23\x5b\x23\x3e\x4a\x24\x3f\x45\x61\x68\x76\x34\x2a\x46\x4b\x27\x74\x5f\x35\x54\x64\x26\x6c\x40\x22\x32\x36\x45\x2b\x3b\x3f\x7e\x32\x2e\x5f\x37\x34\x4a\x2c\x3a\x20\x5e\x4a\x3a\x51\x47\x49\x37\x73\x53\x46\x6b\x5d\x2f\x4f\x4a\x6f\x2f\x7c\x77\x38\x6c\x52\x75\x2e\x4e\x5d\x3c\x4e\x61\x61\x68\x75\x5e\x2b\x2d\x69\x3d\x57\x5d\x68\x69\x4d\x61\x41\x38\x34\x35\x74\x59\x4b\x6c\x79\x77\x2d\x4e\x5a\x23\x44\x52\x74\x67\x38\x34\x56\x42\x2f\x53\x41\x52\x61\x4d\x5a\x6d\x53\x25\x57\x6b\x2d\x77\x64\x2b\x37\x71\x27\x55\x7a\x62\x2a\x37\x28\x2e\x63\x58\x29\x60\x7e\x31\x56\x36\x72\x4e\x77\x2b\x73\x7b\x56\x31\x41\x4f\x35\x7c\x39\x53\x5c\x63\x70\x58\x4a\x57\x4e\x29\x7d\x6f\x79\x30\x58\x3d\x6f\x3d\x22\x2d\x7b\x53\x22\x23\x38\x50\x50\x21\x33\x43\x7a\x6a\x61\x37\x3b\x28\x5c\x32\x6b\x5e\x53\x70\x75\x72\x48\x37\x4e\x6e\x21\x5f\x21\x32\x3a\x77\x29\x30\x5b\x30\x27\x75\x6b\x59\x56\x3f\x5e\x30\x51\x51\x5e\x64\x56\x76\x2a\x32\x5d\x4a\x5b\x6c\x2c\x51\x2c\x56\x62\x53\x70\x60\x3b\x6d\x63\x76\x41\x5d\x30\x60\x2f\x76\x6d\x6e\x52\x58\x24\x3f\x51\x5f\x63\x65\x26\x42\x64\x47\x31\x6b\x72\x36\x49\x5e\x5a\x53\x46\x45\x4b\x27\x63\x6a\x6d\x3c\x72\x45\x3f\x66\x65\x57\x36\x4f\x61\x6e\x51\x54\x25\x69\x78\x6e\x6f\x5e\x22\x77\x3a\x61\x77\x74\x54\x69\x3d\x2a\x2f\x3d\x55\x71\x75\x30\x68\x6c\x2a\x34\x4d\x7d\x61\x6f\x61\x50\x6d\x6f\x69\x6f\x7c\x32\x6b\x2d\x34\x40\x6a\x23\x63\x20\x2b\x74\x20\x51\x39\x34\x22\x29\x6e\x68\x41\x4a\x44\x51\x2a\x36\x37\x39\x77\x79\x51\x50\x39\x4b\x4f\x58\x62\x7e\x37\x46\x3c\x55\x32\x23\x60\x3b\x5d\x2d\x4d\x24\x76\x6a\x6b\x2b\x28\x45\x42\x63\x41\x42\x5a\x4f\x39\x35\x3d\x4f\x4b\x5b\x3c\x6a\x51\x5f\x31\x56\x36\x4a\x71\x26\x63\x5e\x5a\x76\x7e\x6a\x4f\x3e\x4d\x60\x69\x75\x3a\x4e\x54\x2c\x34\x76\x69\x56\x4d\x2c\x4e\x5c\x24\x52\x7a\x61\x22\x3d\x78\x27\x75\x36\x66\x4c\x75\x79\x61\x71\x75\x3f\x79\x5e\x78\x2b\x6b\x5e\x40\x60\x26\x26\x44\x40\x6e\x2a\x33\x5b\x73\x66\x71\x53\x75\x36\x2b\x28\x78\x67\x6a\x68\x2c\x70\x64\x43\x5a\x39\x21\x46\x3c\x27\x30\x70\x25\x68\x2e\x23\x2a\x29\x37\x5d\x3b\x52\x47\x31\x26\x78\x32\x6b\x3b\x51\x3a\x43\x59\x24\x7e\x53\x49\x23\x35\x6f\x2c\x62\x7d\x49\x79\x35\x2c\x7b\x56\x3e\x20\x59\x73\x79\x3b\x28\x44\x4e\x5c\x7c\x5e\x3b\x26\x5d\x51\x22\x3d\x5e\x52\x64\x6f\x4a\x32\x44\x3f\x7c\x56\x4e\x57\x36\x32\x4b\x66\x5b\x79\x70\x22\x45\x41\x2b\x2e\x67\x38\x6a\x49\x76\x41\x3f\x2d\x5a\x59\x23\x5b\x66\x78\x79\x51\x63\x7b\x52\x20\x66\x2a\x5b\x3e\x75\x4f\x62\x67\x54\x50\x4f\x58\x36\x4c\x65\x7c\x6e\x5e\x67\x71\x4d\x4e\x4e\x64\x51\x59\x3c\x48\x22\x70\x79\x68\x32\x6a\x3f\x59\x4b\x52\x44\x46\x43\x25\x49\x78\x69\x39\x70\x27\x66\x5c\x32\x34\x4b\x3d\x78\x32\x23\x3f\x66\x5a\x76\x75\x5e\x31\x68\x3d\x44\x58\x44\x69\x23\x6c\x6b\x2e\x4a\x67";function r_CWWS(Ni1UQ1,__globalObject,__TextDecoder){for(var __Uint8Array="",__Buffer=0x0;__Buffer<__TextDecoder;__Buffer++){var __String,__Array,utf8ArrayToStr;EvFcTDQ(Ni1UQ1=Ni1UQ1+0x9e3779b9|0x0,__String=((Ni1UQ1^Ni1UQ1>>>0xd)%0x5f+0x5f)%0x5f,__Array=wlKBDS2.charCodeAt(__globalObject+__Buffer)-0x20,utf8ArrayToStr=((__Array-__String)%0x5f+0x5f)%0x5f,__Uint8Array+=String.fromCharCode(utf8ArrayToStr+0x20))}return __Uint8Array}function yaBx6KM(Ni1UQ1){for(var __globalObject=0x0,__TextDecoder=0x0;__TextDecoder<Ni1UQ1.length;__TextDecoder++)__globalObject+=Ni1UQ1[__TextDecoder];return __globalObject}function BOOf_Ui(Ni1UQ1,__globalObject){return pdvX1Oj.slice(Ni1UQ1,__globalObject)}const UDjWjwY=["\u0062",0x0,0x1,0x8,0x58,"\u0061",0x9,0x91,"\x65",0x6f,0x4,0xff,"\u006c\u0065\u006e\u0067\u0074\u0068",0x2,void 0x0,0xb6,"\x64",0x3,0x85,0x3f,0x6,"\x66\x72\x6f\x6d\x43\x6f\x64\x65\x50\x6f\x69\x6e\x74",0x7,0xc,"\u0070\u0075\u0073\u0068",0x7c,0xbe,"\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064",0x5b,0x1fff,0xd,0xe,"\u0073\u006c\u0069\u0063\u0065",0x5,0xf,0xa4,0x22,"\x67",0x6b,0x193,0x400,0xc8,0x1f1,0x30,0x86,0xd4,0x234,0x23a,0x226,0x25d,0x22d,0x2d9,0x2ee,0x2f6,0x304,0xa,0x10];function xMmBTA(...Ni1UQ1){EvFcTDQ(Ni1UQ1[UDjWjwY[0xc]]=UDjWjwY[0x2],Ni1UQ1[UDjWjwY[0x5]]="\x2b\x7c\x59\x30\x7b\x56\x45\x68\x5e\x33\x2e\x77\x51\x3c\x69\x6e\x21\x7d\x75\x48\x47\x38\x35\x2c\x44\x58\x53\x32\x22\x76\x7a\x6f\x3f\x70\x3a\x39\x66\x43\x60\x23\x7e\x61\x73\x78\x34\x62\x6d\x26\x5f\x2a\x49\x79\x40\x72\x25\x4e\x65\x64\x5b\x74\x4a\x5a\x24\x52\x31\x5d\x2f\x4c\x71\x4f\x55\x37\x63\x36\x3e\x6c\x4b\x50\x3b\x3d\x6b\x4d\x57\x42\x28\x41\x67\x54\x6a\x29\x46",Ni1UQ1[UDjWjwY[0x0]]=""+(Ni1UQ1[UDjWjwY[0x1]]||""),Ni1UQ1[UDjWjwY[0x4]]=Ni1UQ1[UDjWjwY[0x0]].length,Ni1UQ1[UDjWjwY[0xa]]=[],Ni1UQ1[UDjWjwY[0x8]]=UDjWjwY[0x1],Ni1UQ1[UDjWjwY[0x9]]=UDjWjwY[0x1],Ni1UQ1[-UDjWjwY[0x7]]=-UDjWjwY[0x2]);for(Ni1UQ1[UDjWjwY[0x3]]=UDjWjwY[0x1];Ni1UQ1[UDjWjwY[0x3]]<Ni1UQ1[UDjWjwY[0x4]];Ni1UQ1[UDjWjwY[0x3]]++){Ni1UQ1[UDjWjwY[0x6]]=Ni1UQ1[UDjWjwY[0x5]].indexOf(Ni1UQ1[UDjWjwY[0x0]][Ni1UQ1[UDjWjwY[0x3]]]);if(Ni1UQ1[UDjWjwY[0x6]]===-UDjWjwY[0x2])continue;if(Ni1UQ1[-UDjWjwY[0x7]]<UDjWjwY[0x1]){Ni1UQ1[-UDjWjwY[0x7]]=Ni1UQ1[UDjWjwY[0x6]]}else{EvFcTDQ(Ni1UQ1[-UDjWjwY[0x7]]+=Ni1UQ1[UDjWjwY[0x6]]*UDjWjwY[0x1c],Ni1UQ1[UDjWjwY[0x8]]|=Ni1UQ1[-UDjWjwY[0x7]]<<Ni1UQ1[UDjWjwY[0x9]],Ni1UQ1[UDjWjwY[0x9]]+=(Ni1UQ1[-UDjWjwY[0x7]]&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[0x1e]:UDjWjwY[0x1f]);do{EvFcTDQ(Ni1UQ1[UDjWjwY[0xa]].push(Ni1UQ1[UDjWjwY[0x8]]&UDjWjwY[0xb]),Ni1UQ1[UDjWjwY[0x8]]>>=UDjWjwY[0x3],Ni1UQ1[UDjWjwY[0x9]]-=UDjWjwY[0x3])}while(Ni1UQ1[UDjWjwY[0x9]]>UDjWjwY[0x16]);Ni1UQ1[-UDjWjwY[0x7]]=-UDjWjwY[0x2]}}if(Ni1UQ1[-UDjWjwY[0x7]]>-UDjWjwY[0x2]){Ni1UQ1[UDjWjwY[0xa]].push((Ni1UQ1[UDjWjwY[0x8]]|Ni1UQ1[-UDjWjwY[0x7]]<<Ni1UQ1[UDjWjwY[0x9]])&UDjWjwY[0xb])}return N_jEp1(Ni1UQ1[UDjWjwY[0xa]])}function XvYgxGl(...__globalObject){__globalObject[UDjWjwY[0xc]]=UDjWjwY[0xd];return xMmBTA(Ni1UQ1[UDjWjwY[0x20]](__globalObject[UDjWjwY[0x1]],__globalObject[UDjWjwY[0x1]]+__globalObject[UDjWjwY[0x2]]))}Ni1UQ1="\u0036\u0052\u0060\u006a\u0048\u0045\u0026\u003e\u0025\u004d\u004a\u002f\u0076\u004a\u003b\u0034\u0068\u0031\u0044\u0045\u002f\u0043\u002b\u0045\u0046\u003e\u004b\u0071\u0059\u0049\u0079\u0066\u002a\u0032\u0036\u006e\u006f\u006c\u0038\u0028\u006e\u007c\u0054\u0021\u006a\u0046\u003b\u0022\u0077\u0075\u0041\u0054\u0049\u0041\u0056\u0022\u007e\u0041\u0029\u006b\u0032\u004b\u0025\u007e\u005a\u0033\u002b\u0033\u0061\u006b\u0072\u007b\u0060\u007a\u0049\u0023\u0035\u0052\u0030\u0056\u006a\u003d\u0058\u007c\u006e\u0022\u0068\u0032\u0030\u0049\u0063\u0043\u005d\u0029\u0074\u0067\u0076\u004c\u0076\u0045\u006e\u003e\u003d\u005d\u006b\u0042\u0057\u0070\u006e\u005f\u0045\u006c\u0077\u002e\u007e\u0036\u006c\u0057\u0051\u0051\u002b\u007c\u003d\u004c\u005e\u005b\u0079\u005d\u0052\u006d\u005b\u0079\u0054\u005a\u006f\u0064\u004d\u0059\u0040\u0045\u0079\u005a\u0037\u0076\u007d\u0045\u0032\u003a\u0067\u0066\u002b\u0023\u0054\u006a\u0026\u0063\u0069\u0031\u0044\u0045\u0058\u006b\u006e\u0057\u0066\u0044\u004e\u005e\u0040\u007d\u0076\u0076\u0076\u0025\u006f\u004a\u002f\u0067\u004a\u003f\u0033\u0047\u0037\u003c\u0039\u0039\u005d\u0038\u002f\u0076\u005a\u0049\u003e\u0036\u002a\u0033\u0021\u0058\u0048\u004f\u0026\u0073\u0058\u0065\u0026\u0026\u0041\u0064\u003b\u0067\u005d\u0059\u0065\u003e\u0078\u002f\u002e\u002e\u0052\u005f\u0044\u0022\u005a\u0071\u007b\u0035\u0075\u0053\u0023\u0024\u0035\u0073\u005f\u0061\u002b\u0055\u0040\u0048\u004b\u002b\u003a\u002e\u0044\u003c\u0047\u005b\u002f\u007c\u0074\u0029\u0065\u0070\u0078\u004d\u002e\u005f\u0051\u004e\u003c\u005a\u007e\u005d\u0053\u007d\u0041\u0040\u005d\u0047\u0031\u003c\u0033\u0062\u0028\u0023\u0047\u003a\u0079\u006a\u0059\u0026\u0077\u0074\u007d\u0049\u006e\u0067\u0047\u0052\u006c\u0033\u007a\u0071\u0079\u0074\u0074\u007d\u0033\u006a\u003d\u0064\u0053\u0060\u0074\u0049\u0024\u006e\u002a\u0044\u0077\u002e\u0061\u0077\u0061\u007c\u007b\u0031\u003f\u0075\u0041\u005d\u0044\u0062\u006c\u0039\u0039\u007d\u002e\u0072\u004d\u0056\u004b\u004d\u004d\u005b\u0046\u0069\u0061\u0074\u0035\u0066\u006e\u0025\u005b\u0021\u0046\u0068\u004f\u005f\u0034\u0034\u005e\u0062\u0075\u0048\u0045\u0077\u0041\u0050\u0022\u0055\u006a\u0022\u0074\u0028\u005d\u0070\u0072\u0065\u0057\u005f\u0031\u004d\u0052\u0070\u0046\u0046\u0023\u0049\u0050\u007b\u0074\u0049\u0043\u0078\u004d\u0077\u0031\u0078\u005d\u005f\u005e\u0028\u007a\u006f\u0076\u0075\u0035\u0022\u007e\u0077\u0078\u0043\u004e\u007e\u0064\u003b\u0040\u003b\u004a\u0026\u0071\u0077\u0056\u0078\u0055\u0058\u0045\u006f\u003c\u005b\u0053\u003a\u0053\u002a\u0048\u002c\u0045\u002e\u0023\u0069\u003c\u0034\u006c\u0034\u005d\u0070\u0047\u0040\u002b\u0024\u0042\u007b\u0025\u003c\u0065\u002e\u0075\u0049\u005a\u0049\u005a\u005a\u0025\u0050\u0030\u0033\u003f\u0047\u0051\u0070\u0047\u0029\u0037\u0030\u0037\u0055\u0073\u006d\u0040\u0061\u002a\u0047\u0024\u0033\u0067\u0036\u003d\u0049\u005a\u005d\u0025\u0073\u0060\u0043\u007a\u0075\u0030\u0049\u0042\u003d\u0056\u0047\u0041\u003f\u003a\u0036\u0073\u0079\u005b\u0022\u0055\u006f\u0061\u0047\u0037\u0074\u005a\u0070\u007e\u0061\u0058\u0055\u0079\u0043\u0077\u003c\u0026\u007a\u004f\u005a\u006f\u0032\u002c\u0068\u0074\u0050\u0030\u002b\u0058\u004e\u0060\u0064\u0069\u007e\u007e\u003a\u003e\u0052\u0060\u0021\u0059\u004d\u0039\u003b\u0025\u003a\u006c\u0050\u005a\u0025\u005d\u0077\u0034\u0073\u0043\u0060\u006b\u0031\u003a\u0036\u002b\u0064\u004d\u0069\u0041\u0075\u004c\u0029\u0047\u0048\u004b\u007b\u0045\u0029\u006f\u0046\u0037\u0041\u005a\u005d\u0025\u0030\u0045\u0022\u005d\u0070\u004c\u0073\u0068\u003b\u0075\u005b\u002f\u0045\u0029\u0046\u0065\u0053\u005e\u0054\u003e\u0071\u0046\u003a\u004d\u0069\u003c\u002a\u005d\u0034\u0023\u002e\u004a\u0061\u0021\u003f\u0031\u0073\u0072\u0076\u0048\u0040\u0024\u0065\u0065\u0077\u0049\u0069\u007e\u0038\u003a\u003e\u0052\u0075\u0041\u0068\u0032\u005e\u005b\u006a\u0028\u003a\u002a\u006d\u003b\u0048\u007e\u0068\u0062\u0067\u004a\u0052\u0061\u002b\u007a\u005d\u004f\u0061\u0029\u006d\u005d\u0050\u007a\u0066\u0047\u0048\u005e\u004b\u0038\u0078\u003e\u007e\u0022\u0069\u003c\u002a\u005d\u0034\u0023\u0052\u0041\u003e\u0048\u002e\u006f\u0029\u007d\u0065\u0048\u002f\u0021\u0025\u0067\u0030\u0045\u0074\u006b\u0051\u0078\u0048\u0025\u0060\u005b\u007d\u006b\u007a\u0028\u0029\u0047\u0033\u0068\u0057\u004c\u0043\u0047\u002f\u006f\u0029\u0030\u0078\u0048\u004c\u0077\u003d\u002f\u0044\u0044\u0078\u007c\u0064\u003a\u0036\u002b\u0062\u0062\u0025\u003a\u0079\u0073\u0074\u007a\u0048\u0041\u007e\u0074\u004d\u006d\u0040\u0042\u007b\u005d\u0077\u004d\u0073\u0043\u0025\u0066\u004f\u0077\u0077\u004f\u007e\u007b\u0022\u0079\u0064\u0042\u006c\u0066\u0055\u0061\u0077\u0036\u003c\u0071\u005d\u0076\u007e\u0048\u0073\u0044\u0053\u0036\u003c\u0071\u005d\u0076\u007e\u006b\u0061\u0062\u007e\u0057\u003a\u0036\u003c\u0071\u005d\u0076\u007e\u0073\u0037\u002a\u0029\u0049\u004a\u0075\u006a\u005b\u002f\u0045\u0029\u0046\u0065\u0049\u0041\u0067\u0057\u002e\u0059\u007c\u006b\u0025\u0021\u0049\u006f\u0046\u007c\u0037\u007e\u002c\u0053\u0055\u0026\u0061\u0075\u0038\u0046\u0054\u0058\u0044\u0028\u0061\u0021\u003f\u0031\u003c\u003f\u006a\u0052\u004e\u006e\u002a\u0025\u0076\u0065\u007a\u0054\u0042\u0045\u0063\u0056\u0052\u0041\u0070\u002e\u0075\u003a\u0044\u007d\u0022\u0077\u003a\u0065\u0045\u0038\u006b\u0048\u0040\u0043\u002f\u0045\u002b\u0034\u007c\u002c\u004d\u007e\u0055\u007b\u0078\u004b\u004e\u0033\u007d\u0077\u0077\u004f\u007e\u007b\u0022\u0033\u0041\u0033\u002b\u003a\u0050\u0072\u007b\u003d\u0062\u0070\u007b\u004f\u007b\u005a\u004c\u003c\u0053\u0045\u0023\u0029\u0077\u0065\u0035\u0041\u0036\u0073\u0060\u0026\u0066\u0049\u0053\u0045\u0023\u0029\u0077\u0065\u002c\u004d\u007b\u002c\u007a\u0053\u0060\u006a\u0036\u002a\u0036\u003c\u0063\u0029\u0052\u003b\u0035\u0041\u0036\u0048\u003f\u0078\u006b\u0025\u0023\u0029\u003d\u0022\u0048\u007e\u002e\u0051\u005b\u0070\u002b\u0059\u0039\u0037\u003d\u0064\u0072\u0069\u0046\u0074\u0024\u0032\u004a\u0038\u002e\u0025\u0057\u0049\u0059\u0078\u0058\u006c\u004b\u0041\u0068\u0034\u0054\u0039\u0043\u004a\u004a\u007a\u0076\u0050\u007a\u006f\u0032\u0065\u0044\u0073\u0044\u0046\u0072\u007a\u0064\u007a\u006f\u004b\u0067\u006d\u006b\u0050\u0031\u0038\u0035\u0043\u004f\u0063\u0069\u0074\u0030\u005a\u0030\u0044\u0053\u0067\u0055\u0067\u0043\u0033\u004d\u0073\u0033\u0065\u0078\u0041\u0079\u0055\u0068\u0036\u0079\u004c\u0041\u0041\u004f\u0036\u0065\u0044\u0077\u0070\u0037\u0074\u0031\u0039\u004c\u0065\u0047\u0071\u0048\u0072\u007a\u0070\u004e\u005a\u0066\u0053\u006c\u004e\u0036\u0063\u007a\u0074\u0050\u0057\u0030\u0061\u0036\u0076\u0073\u0030\u0063\u0031\u0062\u0073\u007a\u0066\u0041\u004d\u0042\u0047\u0039\u0039\u004a\u006f\u007a\u004c\u006e\u0042\u0045\u0075\u0048\u0066\u0078\u0071\u0053\u0047\u006f\u0061\u0031\u006a\u0050\u0078\u0042\u006a\u004b\u0046\u0038\u0067\u006e\u0076\u006c\u0076\u004e\u0030\u006d\u0062\u004b\u0046\u0076\u0071\u004e\u0043\u0045\u0041\u006a\u0077\u0043\u0039\u004b\u0043\u0045\u0072\u0069\u006d\u0061\u0045\u0072\u004c";function XbW1i85(){var Ni1UQ1=[function(){return globalThis},function(){return global},function(){return window},function(){return new Function("\x72\x65\x74\x75\x72\x6e\x20\x74\x68\x69\x73")()}],__globalObject,__TextDecoder,__Uint8Array;EvFcTDQ(__globalObject=void 0x0,__TextDecoder=[]);try{EvFcTDQ(__globalObject=Object,__TextDecoder[UDjWjwY[0x18]]("".__proto__.constructor.name))}catch(e){}d2mqaEg:for(__Uint8Array=UDjWjwY[0x1];__Uint8Array<Ni1UQ1[UDjWjwY[0xc]];__Uint8Array++)try{var __Buffer;__globalObject=Ni1UQ1[__Uint8Array]();for(__Buffer=UDjWjwY[0x1];__Buffer<__TextDecoder[UDjWjwY[0xc]];__Buffer++)if(typeof __globalObject[__TextDecoder[__Buffer]]===UDjWjwY[0x1b])continue d2mqaEg;return __globalObject}catch(e){}return __globalObject||this}EvFcTDQ(__globalObject=XbW1i85()||{},__TextDecoder=__globalObject.TextDecoder,__Uint8Array=__globalObject.Uint8Array,__Buffer=__globalObject._unusedNodeBinary,__String=__globalObject.String||String,__Array=__globalObject.Array||Array,utf8ArrayToStr=function(...Ni1UQ1){EvFcTDQ(Ni1UQ1[UDjWjwY[0xc]]=UDjWjwY[0x1],Ni1UQ1[UDjWjwY[0x19]]=new __Array(0x80),Ni1UQ1[-UDjWjwY[0x1a]]=__String[UDjWjwY[0x15]]||__String.fromCharCode,Ni1UQ1[UDjWjwY[0xf]]=[]);return function(...__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={BCySX1:{}},__Array){while(yaBx6KM(__Uint8Array)!==0x209)switch(yaBx6KM(__Uint8Array)){case 0x7c:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x54]-0x1ce1,__Uint8Array[0x15]+=__Uint8Array[0x2]- -0x458,__Uint8Array[0x1c]+=__Uint8Array[0x3b]- -0x3c7,__Uint8Array[0x28]+=__Uint8Array[0x15]-0x273,__Uint8Array[0x30]+=__Uint8Array[0x9]-0x86,__Uint8Array[0x31]+=__Uint8Array[0x11]- -0x9ad,__Uint8Array[0x32]+=__Uint8Array[0x1a]- -0x3c7,__Uint8Array[0x3a]+=__Uint8Array[0x38]-0xe9,__Uint8Array[0x3e]+=__Uint8Array[0x3c]- -0x279,__Uint8Array[0x49]+=__Uint8Array[0x39]- -0x4f5);break;case __Uint8Array[0xf]!=-0x3d8&&__Uint8Array[0x15]-0xef:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x11]- -0x30f,__Uint8Array[0x15]+=__Uint8Array[0x46]- -0xf2,__Uint8Array[0x1c]+=__Uint8Array[0x49]- -0x19,__Uint8Array[0x28]+=__Uint8Array[0x35]-0x170c,__Uint8Array[0x30]+=__Uint8Array[0x21]-0x5ee,__Uint8Array[0x31]+=__Uint8Array[0x10]- -0x22,__Uint8Array[0x32]+=__Uint8Array[0x7]- -0x2fc,__Uint8Array[0x3a]+=__Uint8Array[0x34]- -0x725,__Uint8Array[0x3e]+=__Uint8Array[0x42]- -0x375,__Uint8Array[0x49]+=__Uint8Array[0x31]- -0x257);break;case 0x1fd:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x3a]- -0x26d,__Uint8Array[0x15]+=__Uint8Array[0x4d]- -0x538,__Uint8Array[0x1c]+=__Uint8Array[0x2e]-0x175c,__Uint8Array[0x28]+=__Uint8Array[0x9]- -0x3e,__Uint8Array[0x30]+=__Uint8Array[0x2f]- -0x1a2,__Uint8Array[0x31]+=__Uint8Array[0x33]- -0x91c,__Uint8Array[0x32]+=__Uint8Array[0x2a]- -0x2f6,__Uint8Array[0x3a]+=__Uint8Array[0x4b]- -0x24c,__Uint8Array[0x3e]+=__Uint8Array[0x8]- -0x114,__Uint8Array[0x49]+=__Uint8Array[0x47]- -0xdd);break;case-0x117:case 0x39f:case-0x14d:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x6]- -0x349,__Uint8Array[0x15]+=__Uint8Array[0x39]- -0x1ce,__Uint8Array[0x1c]+=__Uint8Array[0x2b]-0xf25,__Uint8Array[0x28]+=__Uint8Array[0x53]-0x1b,__Uint8Array[0x30]+=__Uint8Array[0x37]-0x50b,__Uint8Array[0x31]+=__Uint8Array[0x3a]- -0x352,__Uint8Array[0x32]+=__Uint8Array[0x38]- -0x3c5,__Uint8Array[0x3a]+=__Uint8Array[0x3e]- -0x4ff,__Uint8Array[0x3e]+=__Uint8Array[0x10]-0x2ca,__Uint8Array[0x49]+=__Uint8Array[0x4c]- -0x616);break;case __Uint8Array[0x33]- -0x349:case 0x20d:EvFcTDQ(__globalObject[UDjWjwY[0x11]]=__globalObject[UDjWjwY[__Uint8Array[0x26]+0x30f]][UDjWjwY[0xc]],Ni1UQ1[UDjWjwY[0xf]][UDjWjwY[0xc]]=UDjWjwY[__Uint8Array[0x1d]+-0x385]);for(__globalObject[UDjWjwY[__Uint8Array[0x3e]+-0x5f]]=UDjWjwY[__Uint8Array[0x1b]+0x31];__globalObject[UDjWjwY[0x10]]<__globalObject[UDjWjwY[__Uint8Array[0x0]+0x3ca]];){EvFcTDQ(__globalObject[UDjWjwY[__Uint8Array[0x49]+0x357]]=__globalObject[UDjWjwY[0x1]][__globalObject[UDjWjwY[0x10]]++],__globalObject[UDjWjwY[__Uint8Array[0x8]+-0x20b]]<=0x7f?__globalObject[UDjWjwY[0x12]]=__globalObject[UDjWjwY[0xd]]:__globalObject[UDjWjwY[0xd]]<=__Uint8Array[0x2a]+-0x48?__globalObject[UDjWjwY[0x12]]=(__globalObject[UDjWjwY[0xd]]&0x1f)<<UDjWjwY[__Uint8Array[0x2e]+0x268]|__globalObject[UDjWjwY[0x1]][__globalObject[UDjWjwY[__Uint8Array[0x51]+-0x387]]++]&UDjWjwY[__Uint8Array[0x1a]+-0x25b]:__globalObject[UDjWjwY[__Uint8Array[0x2e]+0x261]]<=__Uint8Array[0x1c]+0xe2?__globalObject[UDjWjwY[0x12]]=(__globalObject[UDjWjwY[0xd]]&UDjWjwY[__Uint8Array[0x54]+-0x1ac])<<UDjWjwY[__Uint8Array[0x3e]+-0x58]|(__globalObject[UDjWjwY[__Uint8Array[0x43]+-0x3ae]][__globalObject[UDjWjwY[0x10]]++]&UDjWjwY[0x13])<<UDjWjwY[0x14]|__globalObject[UDjWjwY[__Uint8Array[0x46]+0x26b]][__globalObject[UDjWjwY[0x10]]++]&UDjWjwY[0x13]:__String[UDjWjwY[0x15]]?__globalObject[UDjWjwY[__Uint8Array[0x45]+-0x360]]=(__globalObject[UDjWjwY[__Uint8Array[0x1d]+-0x379]]&UDjWjwY[0x16])<<0x12|(__globalObject[UDjWjwY[__Uint8Array[0x4a]+0x19d]][__globalObject[UDjWjwY[0x10]]++]&UDjWjwY[__Uint8Array[0x2c]+-0x64])<<UDjWjwY[__Uint8Array[0x21]+-0x201]|(__globalObject[UDjWjwY[__Uint8Array[0xb]+0x354]][__globalObject[UDjWjwY[__Uint8Array[0x9]+0x2ce]]++]&UDjWjwY[0x13])<<UDjWjwY[0x14]|__globalObject[UDjWjwY[__Uint8Array[0x19]+-0x2a2]][__globalObject[UDjWjwY[__Uint8Array[0x2]+0x286]]++]&UDjWjwY[__Uint8Array[0x4]+-0x2f8]:(__globalObject[UDjWjwY[0x12]]=UDjWjwY[__Uint8Array[0x10]+-0x330],__globalObject[UDjWjwY[__Uint8Array[0x51]+-0x387]]+=UDjWjwY[0x11]),Ni1UQ1[UDjWjwY[0xf]][UDjWjwY[0x18]](Ni1UQ1[UDjWjwY[__Uint8Array[0x1f]+-0x385]][__globalObject[UDjWjwY[0x12]]]||(Ni1UQ1[UDjWjwY[0x19]][__globalObject[UDjWjwY[__Uint8Array[0x48]+0x1a2]]]=Ni1UQ1[-UDjWjwY[__Uint8Array[0x22]+0x3a2]](__globalObject[UDjWjwY[0x12]]))))}return __TextDecoder=!0x0,Ni1UQ1[UDjWjwY[__Uint8Array[0x24]+0x248]][r_CWWS(__Uint8Array[0x5]+0x33c9,0x0,0x4)]("");case-0x213:case 0x178:EvFcTDQ(__globalObject[UDjWjwY[__Uint8Array[0x22]+0x394]]=UDjWjwY[__Uint8Array[0x2e]+0x256],__globalObject[UDjWjwY[__Uint8Array[0x15]+-0xd8]]=UDjWjwY[0xe],__globalObject[UDjWjwY[__Uint8Array[0x4f]+0x113]]=UDjWjwY[0xe]);if(!(__Uint8Array[0xa]<-0x74)){EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x2b]-0x51e,__Uint8Array[0x15]+=__Uint8Array[0x4b]-0x2b3,__Uint8Array[0x1c]+=__Uint8Array[0x25]- -0x612,__Uint8Array[0x28]+=__Uint8Array[0xd]-0x710,__Uint8Array[0x30]+=__Uint8Array[0x3e]- -0xf6,__Uint8Array[0x31]+=__Uint8Array[0x4e]- -0x112,__Uint8Array[0x32]+=__Uint8Array[0x3c]-0x71d,__Uint8Array[0x3a]+=__Uint8Array[0x26]- -0xf5,__Uint8Array[0x3e]+=__Uint8Array[0x4f]- -0x2f2,__Uint8Array[0x49]+=__Uint8Array[0x38]- -0x6ed);break}EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x2e]- -0x56e,__Uint8Array[0x15]+=__Uint8Array[0x2e]- -0xbf,__Uint8Array[0x1c]+=__Uint8Array[0x2]- -0x1d3,__Uint8Array[0x28]+=__Uint8Array[0x30]- -0x12fc,__Uint8Array[0x30]+=__Uint8Array[0x55]- -0x9f,__Uint8Array[0x31]+=__Uint8Array[0x1]-0x8b2,__Uint8Array[0x32]+=__Uint8Array[0x24]- -0x1db,__Uint8Array[0x3a]+=__Uint8Array[0x3b]-0xa,__Uint8Array[0x3e]+=__Uint8Array[0x26]- -0x1a9,__Uint8Array[0x49]+=__Uint8Array[0x32]-0xebd);break;case __Uint8Array[0x16]-0x2d:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x43]-0x9c3,__Uint8Array[0x15]+=__Uint8Array[0x41]-0x4ad,__Uint8Array[0x1c]+=__Uint8Array[0x40]- -0x13e,__Uint8Array[0x28]+=__Uint8Array[0x3d]-0xb73,__Uint8Array[0x30]+=__Uint8Array[0x2c]-0x71,__Uint8Array[0x31]+=__Uint8Array[0x42]- -0x10d,__Uint8Array[0x32]+=__Uint8Array[0x3e]- -0x151,__Uint8Array[0x3a]+=__Uint8Array[0x45]-0xf0,__Uint8Array[0x3e]+=__Uint8Array[0x1a]- -0xcc,__Uint8Array[0x49]+=__Uint8Array[0x33]- -0x12d7);break;case-0x42:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x30]- -0x216,__Uint8Array[0x15]+=__Uint8Array[0x48]- -0x1cd,__Uint8Array[0x1c]+=__Uint8Array[0x2d]-0x263,__Uint8Array[0x28]+=__Uint8Array[0x4]- -0xa1,__Uint8Array[0x30]+=__Uint8Array[0xe]-0x336,__Uint8Array[0x31]+=__Uint8Array[0x3a]- -0x15e,__Uint8Array[0x32]+=__Uint8Array[0x0]- -0x88b,__Uint8Array[0x3a]+=__Uint8Array[0x4d]- -0x541,__Uint8Array[0x3e]+=__Uint8Array[0x1f]-0x58a,__Uint8Array[0x49]+=__Uint8Array[0x47]-0xd52);break;case-0x1b9:case 0xe7:EvFcTDQ(__Uint8Array[0xf]+=__Uint8Array[0x1e]- -0x1fd0,__Uint8Array[0x15]+=__Uint8Array[0x3]- -0x2ca,__Uint8Array[0x1c]+=__Uint8Array[0x52]-0x328,__Uint8Array[0x28]+=__Uint8Array[0xc]-0x20a,__Uint8Array[0x30]+=__Uint8Array[0xc]-0x1dfd,__Uint8Array[0x31]+=__Uint8Array[0xf]-0x1e4f,__Uint8Array[0x32]+=__Uint8Array[0x22]-0x55,__Uint8Array[0x3a]+=__Uint8Array[0x25]- -0x7f1,__Uint8Array[0x3e]+=__Uint8Array[0x1b]-0xf3,__Uint8Array[0x49]+=__Uint8Array[0x23]- -0x57f);break}}EvFcTDQ(__TextDecoder=void 0x0,__Uint8Array=__Buffer([...BOOf_Ui(0x0,0xf),-0x157,...BOOf_Ui(0x10,0x15),0xea,...BOOf_Ui(0x16,0x1c),0xb0,...BOOf_Ui(0x1d,0x28),0x9,...BOOf_Ui(0x29,0x30),-0x25f,0x2f5,0x3d4,...BOOf_Ui(0x33,0x3a),0x296,...BOOf_Ui(0x3b,0x3e),0x1d4,...BOOf_Ui(0x3f,0x49),0x7fd,...BOOf_Ui(0x4a,0x57)]));if(__TextDecoder){return __Uint8Array}}}());function N_jEp1(...Ni1UQ1){Ni1UQ1[UDjWjwY[0xc]]=UDjWjwY[0x2];return typeof __TextDecoder!==UDjWjwY[0x1b]&&__TextDecoder?(new __TextDecoder).decode(new __Uint8Array(Ni1UQ1[UDjWjwY[0x1]])):typeof __Buffer!==UDjWjwY[0x1b]&&__Buffer?__Buffer.from(Ni1UQ1[UDjWjwY[0x1]]).toString("\u0075\u0074\u0066\u002d\u0038"):utf8ArrayToStr(Ni1UQ1[UDjWjwY[0x1]])}function xyvKRjp(...__globalObject){__globalObject[UDjWjwY[0xc]]=UDjWjwY[0x11];function __TextDecoder(__globalObject){var __TextDecoder="\x33\x67\x53\x4f\x49\x2e\x34\x38\x5b\x5a\x37\x7d\x7c\x32\x77\x6d\x26\x64\x73\x41\x54\x63\x5f\x4a\x31\x48\x62\x71\x3c\x65\x30\x22\x46\x55\x70\x2f\x3a\x4e\x61\x6e\x68\x2c\x42\x47\x50\x4d\x59\x7a\x66\x4b\x2b\x3f\x7b\x29\x36\x57\x69\x52\x75\x5d\x7e\x6b\x72\x24\x5e\x23\x25\x6f\x6a\x21\x3d\x4c\x74\x3b\x6c\x2a\x44\x3e\x43\x56\x78\x40\x79\x58\x35\x28\x45\x76\x60\x51\x39",__Uint8Array,Ni1UQ1,__Buffer,__String,__Array,utf8ArrayToStr,qU6Nsp;EvFcTDQ(__Uint8Array=""+(__globalObject||""),Ni1UQ1=__Uint8Array.length,__Buffer=[],__String=UDjWjwY[0x1],__Array=UDjWjwY[0x1],utf8ArrayToStr=-UDjWjwY[0x2]);for(qU6Nsp=UDjWjwY[0x1];qU6Nsp<Ni1UQ1;qU6Nsp++){var pdvX1Oj=__TextDecoder.indexOf(__Uint8Array[qU6Nsp]);if(pdvX1Oj===-UDjWjwY[0x2])continue;if(utf8ArrayToStr<UDjWjwY[0x1]){utf8ArrayToStr=pdvX1Oj}else{EvFcTDQ(utf8ArrayToStr+=pdvX1Oj*UDjWjwY[0x1c],__String|=utf8ArrayToStr<<__Array,__Array+=(utf8ArrayToStr&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[0x1e]:UDjWjwY[0x1f]);do{EvFcTDQ(__Buffer.push(__String&UDjWjwY[0xb]),__String>>=UDjWjwY[0x3],__Array-=UDjWjwY[0x3])}while(__Array>UDjWjwY[0x16]);utf8ArrayToStr=-UDjWjwY[0x2]}}if(utf8ArrayToStr>-UDjWjwY[0x2]){__Buffer.push((__String|utf8ArrayToStr<<__Array)&UDjWjwY[0xb])}return N_jEp1(__Buffer)}function __Uint8Array(__globalObject,__Uint8Array){return __TextDecoder(Ni1UQ1[UDjWjwY[0x20]](__globalObject,__globalObject+__Uint8Array))}switch(__globalObject[UDjWjwY[0x1]]){case __Uint8Array(0xdc,UDjWjwY[0x3]):return __globalObject[UDjWjwY[0x2]]*__globalObject[UDjWjwY[0xd]]}}function Mr1sls(){}async function identify(__globalObject){function __TextDecoder(__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={X2UmlV:{}},__String){while(yaBx6KM(__Uint8Array)!==0x2c3)switch(yaBx6KM(__Uint8Array)){case __Uint8Array[0x5a]- -0x529:if(!(__Uint8Array[__Uint8Array[0x2a]+-0x103]!=-0x124)){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0xc]-0x176,__Uint8Array[0x1b]+=__Uint8Array[0x1]-0x1f8c,__Uint8Array[0x1c]+=__Uint8Array[0x43]-0x174,__Uint8Array[0x21]+=__Uint8Array[0x52]-0x210,__Uint8Array[0x3c]+=__Uint8Array[0x27]-0x12c,__Uint8Array[0x48]+=__Uint8Array[0x2a]-0x6b,__Uint8Array[0x4f]+=__Uint8Array[0x28]-0x1ea,__Uint8Array[0x50]+=__Uint8Array[0x2d]-0x48d,__Uint8Array[0x52]+=__Uint8Array[0x15]- -0x21fb);break}EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x18]- -0x50b,__Uint8Array[0x1b]+=__Uint8Array[0x10]-0x2568,__Uint8Array[0x1c]+=__Uint8Array[0x3a]-0x2bc,__Uint8Array[0x21]+=__Uint8Array[0x51]-0x256,__Uint8Array[0x3c]+=__Uint8Array[0x24]- -0x32b,__Uint8Array[0x48]+=__Uint8Array[0x42]- -0x918,__Uint8Array[0x4f]+=__Uint8Array[0x2f]- -0x12a9,__Uint8Array[0x50]+=__Uint8Array[0x1]-0x2a7,__Uint8Array[0x52]+=__Uint8Array[0x48]- -0x61);break;case-0x297:case-0x294:return __TextDecoder=!0x0,N_jEp1(__Buffer.X2UmlV.kTdsZ0c);case-0x1be:case-0x300:EvFcTDQ(__Buffer.X2UmlV.kTdsZ0c.push((__Buffer.X2UmlV.FF4HAL|__Buffer.X2UmlV.k0sE2T<<__Buffer.X2UmlV.Ejz4zUL)&UDjWjwY[__Uint8Array[0xc]+-0x33c]),__Uint8Array[0x3]+=__Uint8Array[0x21]-0x198,__Uint8Array[0x1b]+=__Uint8Array[0x34]- -0x445,__Uint8Array[0x1c]+=__Uint8Array[0x2f]-0xbc,__Uint8Array[0x21]+=__Uint8Array[0x1e]- -0x3e0,__Uint8Array[0x3c]+=__Uint8Array[0x56]- -0x20f8,__Uint8Array[0x48]+=__Uint8Array[0x31]- -0x35a,__Uint8Array[0x4f]+=__Uint8Array[0x30]- -0x194,__Uint8Array[0x50]+=__Uint8Array[0x42]-0x1f86,__Uint8Array[0x52]+=__Uint8Array[0x57]-0x51);break;case __Uint8Array[0x50]-0x2912:EvFcTDQ(__Buffer.X2UmlV.Ejz4zUL=UDjWjwY[__Uint8Array[0x0]+0x3ba],__Buffer.X2UmlV.k0sE2T=-UDjWjwY[0x2],__Uint8Array[0x3]+=__Uint8Array[0x5d]- -0x6f2,__Uint8Array[0x1b]+=__Uint8Array[0x3c]-0x5f8,__Uint8Array[0x1c]+=__Uint8Array[0x12]- -0x4e2,__Uint8Array[0x21]+=__Uint8Array[0x5b]- -0x6cf,__Uint8Array[0x3c]+=__Uint8Array[0x16]- -0xf1,__Uint8Array[0x48]+=__Uint8Array[0x0]- -0x911,__Uint8Array[0x4f]+=__Uint8Array[0x46]- -0x164e,__Uint8Array[0x50]+=__Uint8Array[0x2a]-0x26e6,__Uint8Array[0x52]+=__Uint8Array[0x4b]- -0x24e);break;case __Uint8Array[0x22]- -0x3ad:for(__Buffer.X2UmlV._Y4pGrT=UDjWjwY[__Uint8Array[0x1b]+0x36d];__Buffer.X2UmlV._Y4pGrT<__Buffer.X2UmlV.MFAcmn;__Buffer.X2UmlV._Y4pGrT++){__Buffer.X2UmlV.OHVy8KV=__Buffer[r_CWWS(__Uint8Array[0x1f]+0x25abd,0x187,0x6)][r_CWWS(__Uint8Array[0xa]+0xaa12e,0x191,0x7)].indexOf(__Buffer[r_CWWS(__Uint8Array[0x5d]+0xa0a31,0x19d,0x6)][r_CWWS(__Uint8Array[0x8]+0xdea22,0x1a6,0x6)][__Buffer[r_CWWS(__Uint8Array[0x5b]+0x65b40,0x1af,0x6)][r_CWWS(__Uint8Array[0x28]+0x73d93,0x1b9,0x7)]]);if(__Buffer.X2UmlV.OHVy8KV===-UDjWjwY[__Uint8Array[0x43]+-0x3ad])continue;if(__Buffer.X2UmlV.k0sE2T<UDjWjwY[0x1]){__Buffer.X2UmlV.k0sE2T=__Buffer.X2UmlV.OHVy8KV}else{EvFcTDQ(__Buffer.X2UmlV.k0sE2T+=__Buffer.X2UmlV.OHVy8KV*UDjWjwY[__Uint8Array[0x11]+0x3bd],__Buffer.X2UmlV.FF4HAL|=__Buffer.X2UmlV.k0sE2T<<__Buffer.X2UmlV.Ejz4zUL,__Buffer.X2UmlV.Ejz4zUL+=(__Buffer.X2UmlV.k0sE2T&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[__Uint8Array[0x4c]+0x61]:UDjWjwY[__Uint8Array[0x55]+-0x2af]);do{EvFcTDQ(__Buffer.X2UmlV.kTdsZ0c.push(__Buffer.X2UmlV.FF4HAL&UDjWjwY[__Uint8Array[0x32]+0x3ea]),__Buffer.X2UmlV.FF4HAL>>=UDjWjwY[0x3],__Buffer.X2UmlV.Ejz4zUL-=UDjWjwY[0x3])}while(__Buffer.X2UmlV.Ejz4zUL>UDjWjwY[0x16]);__Buffer.X2UmlV.k0sE2T=-UDjWjwY[0x2]}}if(__Buffer.X2UmlV.k0sE2T>-UDjWjwY[0x2]){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x1e]- -0x12e,__Uint8Array[0x1b]+=__Uint8Array[0x20]- -0x6b8,__Uint8Array[0x1c]+=__Uint8Array[0x35]-0x26d,__Uint8Array[0x21]+=__Uint8Array[0x1]-0x5df,__Uint8Array[0x3c]+=__Uint8Array[0x33]-0x390,__Uint8Array[0x48]+=__Uint8Array[0x35]-0x72e,__Uint8Array[0x4f]+=__Uint8Array[0x51]-0x1982,__Uint8Array[0x50]+=__Uint8Array[0x4d]- -0x2151,__Uint8Array[0x52]+=__Uint8Array[0x3e]- -0x1a6);break}else{EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x2d]-0x281,__Uint8Array[0x1b]+=__Uint8Array[0x4e]- -0x8e0,__Uint8Array[0x1c]+=__Uint8Array[0x20]- -0x11,__Uint8Array[0x21]+=__Uint8Array[0x53]- -0x175,__Uint8Array[0x3c]+=__Uint8Array[0xe]- -0x17a0,__Uint8Array[0x48]+=__Uint8Array[0x37]-0x399,__Uint8Array[0x4f]+=__Uint8Array[0x0]-0x1018,__Uint8Array[0x50]+=__Uint8Array[0x2d]-0x348,__Uint8Array[0x52]+=__Uint8Array[0xf]- -0x411);break}case-0x385:case __Uint8Array[0x11]- -0x1f8:EvFcTDQ(__Buffer.X2UmlV.kTdsZ0c=[],__Buffer.X2UmlV.FF4HAL=UDjWjwY[__Uint8Array[0xe]+-0x6b],__Uint8Array[0x3]+=__Uint8Array[0x24]- -0x27b,__Uint8Array[0x1b]+=__Uint8Array[0xb]- -0x68a,__Uint8Array[0x1c]+=__Uint8Array[0x56]- -0x48e,__Uint8Array[0x21]+=__Uint8Array[0x55]-0x682,__Uint8Array[0x3c]+=__Uint8Array[0x1c]-0x1e79,__Uint8Array[0x48]+=__Uint8Array[0x2a]-0xe8,__Uint8Array[0x4f]+=__Uint8Array[0x5c]-0x62,__Uint8Array[0x50]+=__Uint8Array[0x51]- -0x25d7,__Uint8Array[0x52]+=__Uint8Array[0x47]-0x8c5);break;case-0x1b2:case-0x2ec:EvFcTDQ(__Buffer.X2UmlV.a44vgUt=r_CWWS(__Uint8Array[0x25]+0xef653,0x7a,0x5b),__Buffer.X2UmlV.QiUfxy=""+(__globalObject||""),__Buffer.X2UmlV.MFAcmn=__Buffer[r_CWWS(__Uint8Array[0x34]+0x1bdec,0xff,0x6)][r_CWWS(__Uint8Array[0x1e]+0x5ba1d,0x109,0x6)].length,__Uint8Array[0x3]+=__Uint8Array[0x16]-0x2ad,__Uint8Array[0x1b]+=__Uint8Array[0x43]-0x1b3c,__Uint8Array[0x1c]+=__Uint8Array[0x39]- -0x51,__Uint8Array[0x21]+=__Uint8Array[0x43]-0x321,__Uint8Array[0x3c]+=__Uint8Array[0x38]- -0x1cf3,__Uint8Array[0x48]+=__Uint8Array[0x5d]-0x317,__Uint8Array[0x4f]+=__Uint8Array[0x41]-0x12e,__Uint8Array[0x50]+=__Uint8Array[0x2c]- -0xf8,__Uint8Array[0x52]+=__Uint8Array[0x4e]- -0x37a);break;case __Uint8Array[0x5c]- -0x121:case-0x164:case-0x389:EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x53]- -0x205,__Uint8Array[0x1b]+=__Uint8Array[0x50]- -0x235b,__Uint8Array[0x1c]+=__Uint8Array[0x51]-0x455,__Uint8Array[0x21]+=__Uint8Array[0x3d]-0x1e7f,__Uint8Array[0x3c]+=__Uint8Array[0x21]- -0x1ff,__Uint8Array[0x48]+=__Uint8Array[0x3]-0xfe,__Uint8Array[0x4f]+=__Uint8Array[0x50]- -0x3e8,__Uint8Array[0x50]+=__Uint8Array[0x29]- -0x821,__Uint8Array[0x52]+=__Uint8Array[0x58]-0x252);break;case 0x36a:case __Uint8Array[0x40]- -0x49b:case 0x14f:return __TextDecoder=!0x0,N_jEp1(__Buffer.X2UmlV.kTdsZ0c)}}EvFcTDQ(__TextDecoder=void 0x0,__Uint8Array=__Buffer([...BOOf_Ui(0x0,0x3),0x16f,...BOOf_Ui(0x4,0x1b),0x13b3,-0x324,...BOOf_Ui(0x1d,0x21),0x303,...BOOf_Ui(0x22,0x3c),0x38a,...BOOf_Ui(0x3d,0x48),0x39f,...BOOf_Ui(0x49,0x4f),0x254,-0x176,0x397,0x1d7,...BOOf_Ui(0x53,0x5f)]));if(__TextDecoder){return __Uint8Array}}function __Uint8Array(...__globalObject){__globalObject[UDjWjwY[0xc]]=UDjWjwY[0xd];return __TextDecoder(Ni1UQ1[UDjWjwY[0x20]](__globalObject[UDjWjwY[0x1]],__globalObject[UDjWjwY[0x1]]+__globalObject[UDjWjwY[0x2]]))}const __Buffer=(__globalObject=__Uint8Array(0xec,UDjWjwY[0x3])+__Uint8Array(0xfb,UDjWjwY[0x3])+__Uint8Array(0x106,UDjWjwY[0x3])+__Uint8Array(0x112,UDjWjwY[0xa]))=>{function __TextDecoder(__globalObject){var __TextDecoder="\x22\x42\x47\x45\x62\x24\x2a\x31\x46\x5a\x68\x64\x3b\x7e\x3c\x32\x69\x58\x75\x4c\x4e\x73\x7c\x57\x4a\x4b\x2e\x5b\x35\x6c\x4d\x56\x7d\x50\x23\x29\x65\x44\x67\x3a\x38\x76\x43\x72\x5f\x2f\x5e\x26\x3f\x71\x48\x78\x5d\x40\x77\x4f\x59\x28\x41\x74\x21\x6b\x60\x34\x51\x6f\x49\x37\x36\x6a\x25\x55\x6e\x61\x52\x66\x3e\x53\x54\x7b\x30\x2c\x63\x33\x79\x7a\x2b\x3d\x6d\x39\x70",__Buffer,__Uint8Array,__String,__Array,utf8ArrayToStr,qU6Nsp,pdvX1Oj;EvFcTDQ(__Buffer=""+(__globalObject||""),__Uint8Array=__Buffer.length,__String=[],__Array=UDjWjwY[0x1],utf8ArrayToStr=UDjWjwY[0x1],qU6Nsp=-UDjWjwY[0x2]);for(pdvX1Oj=UDjWjwY[0x1];pdvX1Oj<__Uint8Array;pdvX1Oj++){var wlKBDS2=__TextDecoder.indexOf(__Buffer[pdvX1Oj]);if(wlKBDS2===-UDjWjwY[0x2])continue;if(qU6Nsp<UDjWjwY[0x1]){qU6Nsp=wlKBDS2}else{EvFcTDQ(qU6Nsp+=wlKBDS2*UDjWjwY[0x1c],__Array|=qU6Nsp<<utf8ArrayToStr,utf8ArrayToStr+=(qU6Nsp&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[0x1e]:UDjWjwY[0x1f]);do{EvFcTDQ(__String.push(__Array&UDjWjwY[0xb]),__Array>>=UDjWjwY[0x3],utf8ArrayToStr-=UDjWjwY[0x3])}while(utf8ArrayToStr>UDjWjwY[0x16]);qU6Nsp=-UDjWjwY[0x2]}}if(qU6Nsp>-UDjWjwY[0x2]){__String.push((__Array|qU6Nsp<<utf8ArrayToStr)&UDjWjwY[0xb])}return N_jEp1(__String)}function __Buffer(...__globalObject){__globalObject[UDjWjwY[0xc]]=UDjWjwY[0xd];return __TextDecoder(Ni1UQ1[UDjWjwY[0x20]](__globalObject[UDjWjwY[0x1]],__globalObject[UDjWjwY[0x1]]+__globalObject[UDjWjwY[0x2]]))}return Object[__Buffer(0x117,UDjWjwY[0x3])](new Error(__Buffer(0x124,0x1e)),{[__Buffer(0x146,UDjWjwY[0x21])]:__globalObject})},__String=_recognitionPrepare(sdk,__globalObject,formEncode);let __Array;try{function utf8ArrayToStr(__globalObject){var __TextDecoder="\x5b\x64\x56\x62\x54\x78\x47\x48\x4e\x79\x74\x42\x3f\x71\x45\x4f\x55\x72\x53\x7e\x3b\x61\x7c\x59\x21\x75\x58\x3a\x35\x68\x23\x65\x34\x7a\x32\x5a\x66\x46\x41\x2a\x67\x77\x6c\x5f\x44\x57\x3d\x40\x24\x4b\x22\x6f\x37\x6e\x30\x26\x25\x69\x70\x5d\x4d\x7b\x6d\x33\x38\x6b\x43\x63\x7d\x60\x2f\x5e\x2b\x76\x31\x28\x39\x73\x52\x2e\x36\x3c\x2c\x51\x4a\x49\x29\x3e\x6a\x4c\x50",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,qU6Nsp,pdvX1Oj;EvFcTDQ(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=UDjWjwY[0x1],utf8ArrayToStr=UDjWjwY[0x1],qU6Nsp=-UDjWjwY[0x2]);for(pdvX1Oj=UDjWjwY[0x1];pdvX1Oj<__Buffer;pdvX1Oj++){var wlKBDS2=__TextDecoder.indexOf(__Uint8Array[pdvX1Oj]);if(wlKBDS2===-UDjWjwY[0x2])continue;if(qU6Nsp<UDjWjwY[0x1]){qU6Nsp=wlKBDS2}else{EvFcTDQ(qU6Nsp+=wlKBDS2*UDjWjwY[0x1c],__Array|=qU6Nsp<<utf8ArrayToStr,utf8ArrayToStr+=(qU6Nsp&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[0x1e]:UDjWjwY[0x1f]);do{EvFcTDQ(__String.push(__Array&UDjWjwY[0xb]),__Array>>=UDjWjwY[0x3],utf8ArrayToStr-=UDjWjwY[0x3])}while(utf8ArrayToStr>UDjWjwY[0x16]);qU6Nsp=-UDjWjwY[0x2]}}if(qU6Nsp>-UDjWjwY[0x2]){__String.push((__Array|qU6Nsp<<utf8ArrayToStr)&UDjWjwY[0xb])}return N_jEp1(__String)}function qU6Nsp(...__globalObject){__globalObject[UDjWjwY[0xc]]=UDjWjwY[0xd];return utf8ArrayToStr(Ni1UQ1[UDjWjwY[0x20]](__globalObject[UDjWjwY[0x1]],__globalObject[UDjWjwY[0x1]]+__globalObject[UDjWjwY[0x2]]))}__Array=await sdk[qU6Nsp(0x14e,UDjWjwY[0x21])][qU6Nsp(0x159,UDjWjwY[0x6])](__String)}catch(_){throw __Buffer()}if(__Array?.status===0x1ad){throw __Buffer(__Uint8Array(0x164,UDjWjwY[0x22]))}if(__Array?.status===0x191||__Array?.status===UDjWjwY[0x27]){function pdvX1Oj(...__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={wie9thN:{}},__String){while(yaBx6KM(__Uint8Array)!==0x70)switch(yaBx6KM(__Uint8Array)){case __Uint8Array[0x2b]-0x4fd:for(__globalObject[UDjWjwY[__Uint8Array[0xd]+-0x361]]=UDjWjwY[0x1];__globalObject[UDjWjwY[0x3]]<__globalObject[UDjWjwY[__Uint8Array[0x4d]+0x34c]];__globalObject[UDjWjwY[0x3]]++){__globalObject[UDjWjwY[0x6]]=__globalObject[UDjWjwY[0x5]].indexOf(__globalObject[UDjWjwY[__Uint8Array[0x41]+-0x1c2]][__globalObject[UDjWjwY[0x3]]]);if(__globalObject[UDjWjwY[0x6]]===-UDjWjwY[0x2])continue;if(__globalObject[UDjWjwY[0x25]]<UDjWjwY[0x1]){__globalObject[UDjWjwY[__Uint8Array[0x23]+-0x4]]=__globalObject[UDjWjwY[__Uint8Array[0x17]+0x2d8]]}else{EvFcTDQ(__globalObject[UDjWjwY[0x25]]+=__globalObject[UDjWjwY[0x6]]*UDjWjwY[__Uint8Array[0x48]+0x2ab],__globalObject[UDjWjwY[__Uint8Array[0x1d]+-0x360]]|=__globalObject[UDjWjwY[0x25]]<<__globalObject[UDjWjwY[__Uint8Array[0x31]+0x331]],__globalObject[UDjWjwY[__Uint8Array[0x24]+0x24d]]+=(__globalObject[UDjWjwY[__Uint8Array[0x4c]+0x68]]&UDjWjwY[__Uint8Array[0x24]+0x256])>UDjWjwY[0x4]?UDjWjwY[0x1e]:UDjWjwY[0x1f]);do{EvFcTDQ(__globalObject[UDjWjwY[0xa]].push(__globalObject[UDjWjwY[__Uint8Array[0x38]+-0x28a]]&UDjWjwY[0xb]),__globalObject[UDjWjwY[0x26]]>>=UDjWjwY[__Uint8Array[0x47]+-0x3b2],__globalObject[UDjWjwY[0x14]]-=UDjWjwY[__Uint8Array[0x44]+-0x11f])}while(__globalObject[UDjWjwY[0x14]]>UDjWjwY[0x16]);__globalObject[UDjWjwY[__Uint8Array[0x3d]+0x1e2]]=-UDjWjwY[__Uint8Array[0x3]+-0xd2]}}if(__globalObject[UDjWjwY[__Uint8Array[0x38]+-0x28b]]>-UDjWjwY[__Uint8Array[0x32]+0x3e1]){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x1d]-0x557,__Uint8Array[0x6]+=__Uint8Array[0x39]-0x92,__Uint8Array[0x9]+=__Uint8Array[0x4c]- -0x584,__Uint8Array[0xf]+=__Uint8Array[0xc]- -0x1f,__Uint8Array[0x22]+=__Uint8Array[0x18]- -0x417,__Uint8Array[0x34]+=__Uint8Array[0x16]- -0xb15,__Uint8Array[0x3a]+=__Uint8Array[0x49]-0xda9,__Uint8Array[0x48]+=__Uint8Array[0x3a]- -0x1a3,__Uint8Array[0x4e]+=__Uint8Array[0x20]-0x1f4);break}else{EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x47]-0x18a,__Uint8Array[0x6]+=__Uint8Array[0xd]-0x386,__Uint8Array[0x9]+=__Uint8Array[0x10]-0xf4,__Uint8Array[0xf]+=__Uint8Array[0x5]- -0x517,__Uint8Array[0x22]+=__Uint8Array[0xc]-0xa1,__Uint8Array[0x34]+=__Uint8Array[0x4e]-0x5fa,__Uint8Array[0x3a]+=__Uint8Array[0x10]-0xb34,__Uint8Array[0x48]+=__Uint8Array[0x13]- -0x2e,__Uint8Array[0x4e]+=__Uint8Array[0x42]-0x14b);break}case 0x112:case 0xe:case __Uint8Array[0x26]- -0x66d:if(__Uint8Array[0x11]==-0x17a){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x14]- -0x8fc,__Uint8Array[0x6]+=__Uint8Array[0x42]- -0x68d,__Uint8Array[0x9]+=__Uint8Array[0x43]-0x304,__Uint8Array[0xf]+=__Uint8Array[0x4a]- -0x70d,__Uint8Array[0x22]+=__Uint8Array[0x3e]-0x123a,__Uint8Array[0x34]+=__Uint8Array[0x20]-0xdc,__Uint8Array[0x3a]+=__Uint8Array[0x1e]- -0x983,__Uint8Array[0x48]+=__Uint8Array[0xa]- -0x125,__Uint8Array[0x4e]+=__Uint8Array[0x2d]-0x2d5);break}EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x46]- -0x877,__Uint8Array[0x6]+=__Uint8Array[0x2f]- -0x768,__Uint8Array[0x9]+=__Uint8Array[0x27]-0x152,__Uint8Array[0xf]+=__Uint8Array[0x6]- -0x417,__Uint8Array[0x22]+=__Uint8Array[0x5]-0x1413,__Uint8Array[0x34]+=__Uint8Array[0x47]-0x77c,__Uint8Array[0x3a]+=__Uint8Array[0x13]- -0x60f,__Uint8Array[0x48]+=__Uint8Array[0x3e]-0x46,__Uint8Array[0x4e]+=__Uint8Array[0x3]-0x61f);break;case __Uint8Array[0x0]- -0x12a:case 0x397:EvFcTDQ(__globalObject[UDjWjwY[__Uint8Array[0x1b]+0x44]]=UDjWjwY[0x1],__globalObject[UDjWjwY[0x25]]=-UDjWjwY[0x2],__Uint8Array[0x3]+=__Uint8Array[0x34]-0x5b9,__Uint8Array[0x6]+=__Uint8Array[0x28]- -0x37b,__Uint8Array[0x9]+=__Uint8Array[0x38]-0x6b1,__Uint8Array[0xf]+=__Uint8Array[0x2b]-0x4b1,__Uint8Array[0x22]+=__Uint8Array[0x10]-0x771,__Uint8Array[0x34]+=__Uint8Array[0x4a]-0xec,__Uint8Array[0x3a]+=__Uint8Array[0x2a]- -0xa60,__Uint8Array[0x48]+=__Uint8Array[0x45]-0x64d,__Uint8Array[0x4e]+=__Uint8Array[0x43]-0x47);break;case __Uint8Array[0x3]- -0x372:case 0x154:for(__globalObject[UDjWjwY[0x3]]=UDjWjwY[0x1];__globalObject[UDjWjwY[0x3]]<__globalObject[UDjWjwY[__Uint8Array[0x10]+-0x31f]];__globalObject[UDjWjwY[0x3]]++){__globalObject[UDjWjwY[0x6]]=__globalObject[UDjWjwY[0x5]].indexOf(__globalObject[UDjWjwY[0x23]][__globalObject[UDjWjwY[0x3]]]);if(__globalObject[UDjWjwY[0x6]]===-UDjWjwY[__Uint8Array[0x18]+0x37f])continue;if(__globalObject[UDjWjwY[__Uint8Array[0x2d]+0x70]]<UDjWjwY[0x1]){__globalObject[UDjWjwY[__Uint8Array[0x20]+0x310]]=__globalObject[UDjWjwY[__Uint8Array[0x30]+-0x80]]}else{EvFcTDQ(__globalObject[UDjWjwY[0x25]]+=__globalObject[UDjWjwY[__Uint8Array[0x11]+0x3a7]]*UDjWjwY[__Uint8Array[0x37]+0x14],__globalObject[UDjWjwY[__Uint8Array[0x20]+0x311]]|=__globalObject[UDjWjwY[0x25]]<<__globalObject[UDjWjwY[0x14]],__globalObject[UDjWjwY[__Uint8Array[0x27]+-0x1e9]]+=(__globalObject[UDjWjwY[0x25]]&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[__Uint8Array[0x4c]+0x61]:UDjWjwY[0x1f]);do{EvFcTDQ(__globalObject[UDjWjwY[0xa]].push(__globalObject[UDjWjwY[__Uint8Array[0x45]+-0x34c]]&UDjWjwY[__Uint8Array[0x16]+0x167]),__globalObject[UDjWjwY[0x26]]>>=UDjWjwY[0x3],__globalObject[UDjWjwY[0x14]]-=UDjWjwY[__Uint8Array[0x44]+-0x11f])}while(__globalObject[UDjWjwY[0x14]]>UDjWjwY[0x16]);__globalObject[UDjWjwY[0x25]]=-UDjWjwY[__Uint8Array[0x11]+0x3a3]}}if(__globalObject[UDjWjwY[__Uint8Array[0x5]+0xb5]]>-UDjWjwY[__Uint8Array[0x15]+0x5f]){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x42]- -0x3cf,__Uint8Array[0x6]+=__Uint8Array[0x37]- -0x10f,__Uint8Array[0x9]+=__Uint8Array[0x48]- -0x1f3,__Uint8Array[0xf]+=__Uint8Array[0x21]- -0x64,__Uint8Array[0x22]+=__Uint8Array[0x47]-0x44e,__Uint8Array[0x34]+=__Uint8Array[0x1]-0xc89,__Uint8Array[0x3a]+=__Uint8Array[0x3]- -0x33c,__Uint8Array[0x48]+=__Uint8Array[0x43]-0x529,__Uint8Array[0x4e]+=__Uint8Array[0x18]- -0x2ca);break}else{EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x25]- -0x8f9,__Uint8Array[0x6]+=__Uint8Array[0x3f]- -0x2bf,__Uint8Array[0x9]+=__Uint8Array[0x27]-0x381,__Uint8Array[0xf]+=__Uint8Array[0x20]- -0x688,__Uint8Array[0x22]+=__Uint8Array[0x7]- -0x29,__Uint8Array[0x34]+=__Uint8Array[0x17]-0x1227,__Uint8Array[0x3a]+=__Uint8Array[0x42]- -0x832,__Uint8Array[0x48]+=__Uint8Array[0x17]- -0x161,__Uint8Array[0x4e]+=__Uint8Array[0x3]-0x254);break}case 0x288:case 0x2b4:case __Uint8Array[0x36]- -0x6f:EvFcTDQ(__globalObject[UDjWjwY[__Uint8Array[0x1f]+-0x38a]]=UDjWjwY[__Uint8Array[0x9]+-0x2fe],__globalObject[UDjWjwY[__Uint8Array[0x2f]+0x336]]=-UDjWjwY[__Uint8Array[0xb]+0x355],__Uint8Array[0x3]+=__Uint8Array[0x4]- -0x144,__Uint8Array[0x6]+=__Uint8Array[0x14]- -0x54d,__Uint8Array[0x9]+=__Uint8Array[0x6]-0x61f,__Uint8Array[0xf]+=__Uint8Array[0x44]-0x746,__Uint8Array[0x22]+=__Uint8Array[0x32]-0xfb9,__Uint8Array[0x34]+=__Uint8Array[0x39]- -0xf5,__Uint8Array[0x3a]+=__Uint8Array[0x38]- -0xa3e,__Uint8Array[0x48]+=__Uint8Array[0x33]- -0x36a,__Uint8Array[0x4e]+=__Uint8Array[0x20]- -0x722);break;case 0x2db:case-0x123:case-0x225:__globalObject[UDjWjwY[0xa]].push((__globalObject[UDjWjwY[__Uint8Array[0x2c]+-0x51]]|__globalObject[UDjWjwY[0x25]]<<__globalObject[UDjWjwY[0x14]])&UDjWjwY[__Uint8Array[0x30]+-0x7b]);if(!(__Uint8Array[__Uint8Array[0x3c]+-0x20e]!=__Uint8Array[0xa]+0x789)){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x7]-0x320,__Uint8Array[0x6]+=__Uint8Array[0x28]- -0x47,__Uint8Array[0x9]+=__Uint8Array[0x44]-0x25f,__Uint8Array[0xf]+=__Uint8Array[0x31]- -0x134,__Uint8Array[0x22]+=__Uint8Array[0x3b]- -0x474,__Uint8Array[0x34]+=__Uint8Array[0x0]-0x444,__Uint8Array[0x3a]+=__Uint8Array[0xa]- -0x1b3,__Uint8Array[0x48]+=__Uint8Array[0x32]- -0x135f,__Uint8Array[0x4e]+=__Uint8Array[0x46]- -0x4b);break}EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x1a]- -0x18e,__Uint8Array[0x6]+=__Uint8Array[0x1d]-0x2b7,__Uint8Array[0x9]+=__Uint8Array[0x38]-0x5a2,__Uint8Array[0xf]+=__Uint8Array[0x7]-0x29,__Uint8Array[0x22]+=__Uint8Array[0x48]- -0x40b,__Uint8Array[0x34]+=__Uint8Array[0xd]-0xf49,__Uint8Array[0x3a]+=__Uint8Array[0x39]- -0x41c,__Uint8Array[0x48]+=__Uint8Array[0x18]- -0x386,__Uint8Array[0x4e]+=__Uint8Array[0x2c]- -0xe7);break;case-0x3e0:return __TextDecoder=!0x0,N_jEp1(__globalObject[UDjWjwY[0xa]]);case __Uint8Array[0x4e]-0x1c8:EvFcTDQ(__globalObject[UDjWjwY[__Uint8Array[0x33]+0x287]]=UDjWjwY[0x2],__globalObject[UDjWjwY[0x5]]=r_CWWS(__Uint8Array[0x3c]+0x64ed0,0x1c3,0x5b),__globalObject[UDjWjwY[__Uint8Array[0x24]+0x25c]]=""+(__globalObject[UDjWjwY[0x1]]||""),__globalObject[UDjWjwY[0x24]]=__globalObject[UDjWjwY[0x23]].length,__globalObject[UDjWjwY[0xa]]=[],__globalObject[UDjWjwY[__Uint8Array[0xf]+0x33a]]=UDjWjwY[__Uint8Array[0x2d]+0x4c],__Uint8Array[0x3]+=__Uint8Array[0x3c]-0x711,__Uint8Array[0x6]+=__Uint8Array[0x39]-0xf1,__Uint8Array[0x9]+=__Uint8Array[0x32]- -0xa61,__Uint8Array[0xf]+=__Uint8Array[0x3b]- -0x6a7,__Uint8Array[0x22]+=__Uint8Array[0x43]- -0x10a9,__Uint8Array[0x34]+=__Uint8Array[0x12]- -0x272,__Uint8Array[0x3a]+=__Uint8Array[0x42]-0x22a,__Uint8Array[0x48]+=__Uint8Array[0x39]-0x132c,__Uint8Array[0x4e]+=__Uint8Array[0x4d]-0xa1);break;case-0x335:if(__Uint8Array[__Uint8Array[0x46]+0x2a8]>-(__Uint8Array[0x9]+0x21a)){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x3f]-0x135a,__Uint8Array[0x6]+=__Uint8Array[0x4]-0x5b6,__Uint8Array[0x9]+=__Uint8Array[0x24]- -0x44a,__Uint8Array[0xf]+=__Uint8Array[0x46]- -0x3a7,__Uint8Array[0x22]+=__Uint8Array[0x0]- -0x9d5,__Uint8Array[0x34]+=__Uint8Array[0x2f]- -0x9e3,__Uint8Array[0x3a]+=__Uint8Array[0x10]-0x390,__Uint8Array[0x48]+=__Uint8Array[0xc]- -0x6a2,__Uint8Array[0x4e]+=__Uint8Array[0x27]-0x152);break}EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x42]-0x1027,__Uint8Array[0x6]+=__Uint8Array[0x4b]-0x4b5,__Uint8Array[0x9]+=__Uint8Array[0x33]- -0x5c9,__Uint8Array[0xf]+=__Uint8Array[0x2a]- -0x1ff,__Uint8Array[0x22]+=__Uint8Array[0x19]-0x141,__Uint8Array[0x34]+=__Uint8Array[0x3b]- -0xe89,__Uint8Array[0x3a]+=__Uint8Array[0x12]- -0x333,__Uint8Array[0x48]+=__Uint8Array[0x2a]-0x6be,__Uint8Array[0x4e]+=__Uint8Array[0x24]- -0x503);break;case 0x28c:__globalObject[UDjWjwY[0xa]].push((__globalObject[UDjWjwY[0x26]]|__globalObject[UDjWjwY[0x25]]<<__globalObject[UDjWjwY[0x14]])&UDjWjwY[__Uint8Array[0x2d]+0x56]);if(!(__Uint8Array[__Uint8Array[0xc]+-0x30a]!=__Uint8Array[0x26]+0x6c3)){EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x46]-0x66,__Uint8Array[0x6]+=__Uint8Array[0x4]-0xdc,__Uint8Array[0x9]+=__Uint8Array[0x3]- -0x2aa,__Uint8Array[0xf]+=__Uint8Array[0x1f]-0x1c88,__Uint8Array[0x22]+=__Uint8Array[0x27]- -0x21a,__Uint8Array[0x34]+=__Uint8Array[0x4a]- -0x7f8,__Uint8Array[0x3a]+=__Uint8Array[0x49]-0x1e7,__Uint8Array[0x48]+=__Uint8Array[0x41]- -0xed2,__Uint8Array[0x4e]+=__Uint8Array[0x44]-0x4c8);break}EvFcTDQ(__Uint8Array[0x3]+=__Uint8Array[0x21]- -0xea,__Uint8Array[0x6]+=__Uint8Array[0x17]- -0x63c,__Uint8Array[0x9]+=__Uint8Array[0xd]-0x542,__Uint8Array[0xf]+=__Uint8Array[0x1f]-0x197e,__Uint8Array[0x22]+=__Uint8Array[0x47]-0x24c,__Uint8Array[0x34]+=__Uint8Array[0x4e]- -0x1fe,__Uint8Array[0x3a]+=__Uint8Array[0x3e]- -0x85b,__Uint8Array[0x48]+=__Uint8Array[0xc]-0x207,__Uint8Array[0x4e]+=__Uint8Array[0xa]- -0x3ab);break}}EvFcTDQ(__TextDecoder=void 0x0,__Uint8Array=__Buffer([...BOOf_Ui(0x0,0x3),0x14b,...BOOf_Ui(0x4,0x6),0x6e,...BOOf_Ui(0x7,0x9),-0x383,...BOOf_Ui(0xa,0xf),-0x314,...BOOf_Ui(0x10,0x22),-0x23d,...BOOf_Ui(0x23,0x34),-0x5a,...BOOf_Ui(0x35,0x3a),0x20d,...BOOf_Ui(0x3b,0x48),0x100d,...BOOf_Ui(0x49,0x4e),0x360]));if(__TextDecoder){return __Uint8Array}}function wlKBDS2(__globalObject,__TextDecoder){return pdvX1Oj(Ni1UQ1[UDjWjwY[0x20]](__globalObject,__globalObject+__TextDecoder))}throw __Buffer(wlKBDS2(0x17a,UDjWjwY[0x3])+wlKBDS2(0x188,UDjWjwY[0x3])+UDjWjwY[0x10])}if(__Array?.status!==UDjWjwY[0x29]||typeof __Array[__Uint8Array(UDjWjwY[0x27],UDjWjwY[0x21])]!==__Uint8Array(0x19b,UDjWjwY[0x3])||__Array[__Uint8Array(UDjWjwY[0x27],UDjWjwY[0x21])][__Uint8Array(0x1a7,UDjWjwY[0x3])]>xyvKRjp(__Uint8Array(0x1b4,UDjWjwY[0x3]),UDjWjwY[0xa],UDjWjwY[0x28])*UDjWjwY[0x28]){throw __Buffer()}let xMmBTA;try{function XvYgxGl(__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={QS0HeU:{}},__String){while(yaBx6KM(__Uint8Array)!==-0x2e8)switch(yaBx6KM(__Uint8Array)){case __Uint8Array[0x49]-0x639:case-0xf1:if(__Uint8Array[0x4d]==0x2b4){EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x44]-0x388,__Uint8Array[0x15]+=__Uint8Array[0xd]- -0x304,__Uint8Array[0x22]+=__Uint8Array[0x2b]-0x272,__Uint8Array[0x28]+=__Uint8Array[0x38]-0x98,__Uint8Array[0x3b]+=__Uint8Array[0xb]-0x1a9b,__Uint8Array[0x3e]+=__Uint8Array[0x2e]- -0x646,__Uint8Array[0x42]+=__Uint8Array[0x3e]-0x92,__Uint8Array[0x49]+=__Uint8Array[0x45]-0x8c3,__Uint8Array[0x4c]+=__Uint8Array[0x53]- -0x4d2,__Uint8Array[0x52]+=__Uint8Array[0x46]- -0x1d4,__Uint8Array[0x55]+=__Uint8Array[0x5]- -0x1b07);break}EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x20]- -0xf9,__Uint8Array[0x15]+=__Uint8Array[0x51]-0x1af,__Uint8Array[0x22]+=__Uint8Array[0x4d]- -0x485,__Uint8Array[0x28]+=__Uint8Array[0x56]- -0x256,__Uint8Array[0x3b]+=__Uint8Array[0x2]-0x1908,__Uint8Array[0x3e]+=__Uint8Array[0x39]- -0x37c,__Uint8Array[0x42]+=__Uint8Array[0x56]- -0x1cb6,__Uint8Array[0x49]+=__Uint8Array[0x2a]-0x7a4,__Uint8Array[0x4c]+=__Uint8Array[0xa]- -0x9d8,__Uint8Array[0x52]+=__Uint8Array[0x56]-0xc9,__Uint8Array[0x55]+=__Uint8Array[0x4e]- -0x620);break;case __Uint8Array[0xb]- -0x2af:case-0x16f:EvFcTDQ(__Buffer.QS0HeU.DT7O02=__Buffer[r_CWWS(__Uint8Array[0x1a]+0x79557,0x311,0x6)][r_CWWS(__Uint8Array[0x4e]+0xca272,0x31b,0x6)].length,__Buffer.QS0HeU.mrXRn8=[]);if(__Uint8Array[0x43]==-(__Uint8Array[0x48]+0x23c)){EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x29]- -0x891,__Uint8Array[0x15]+=__Uint8Array[0x17]-0x4b2,__Uint8Array[0x22]+=__Uint8Array[0x54]-0x4f5,__Uint8Array[0x28]+=__Uint8Array[0x57]-0xd6,__Uint8Array[0x3b]+=__Uint8Array[0x21]-0x1d9,__Uint8Array[0x3e]+=__Uint8Array[0x4a]-0x274,__Uint8Array[0x42]+=__Uint8Array[0x7]-0x5be,__Uint8Array[0x49]+=__Uint8Array[0xf]- -0x25f,__Uint8Array[0x4c]+=__Uint8Array[0x16]- -0x1e9,__Uint8Array[0x52]+=__Uint8Array[0x1d]- -0x1f77,__Uint8Array[0x55]+=__Uint8Array[0x2c]-0x1a28);break}EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x4d]- -0x3f2,__Uint8Array[0x15]+=__Uint8Array[0x0]- -0x315,__Uint8Array[0x22]+=__Uint8Array[0x5b]- -0x163,__Uint8Array[0x28]+=__Uint8Array[0x5a]- -0x1360,__Uint8Array[0x3b]+=__Uint8Array[0x31]- -0x995,__Uint8Array[0x3e]+=__Uint8Array[0x2c]-0xe3,__Uint8Array[0x42]+=__Uint8Array[0x5b]- -0x41c,__Uint8Array[0x49]+=__Uint8Array[0x23]-0xd9,__Uint8Array[0x4c]+=__Uint8Array[0x1]-0x156,__Uint8Array[0x52]+=__Uint8Array[0x14]- -0x520,__Uint8Array[0x55]+=__Uint8Array[0x9]-0x17c7);break;case 0x2a8:return __TextDecoder=!0x0,N_jEp1(__Buffer.QS0HeU.mrXRn8);case __Uint8Array[0x2a]-0x259:EvFcTDQ(__Buffer.QS0HeU.dbfsNMy=r_CWWS(__Uint8Array[0x14]+0x864f8,0x28f,0x5b),__Buffer.QS0HeU.HggQxu=""+(__globalObject||""));if(!(__Uint8Array[0x25]==-0x364)){EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x4d]- -0x3f0,__Uint8Array[0x15]+=__Uint8Array[0x1e]-0x1e65,__Uint8Array[0x22]+=__Uint8Array[0x5b]- -0x59c,__Uint8Array[0x28]+=__Uint8Array[0x43]-0x243,__Uint8Array[0x3b]+=__Uint8Array[0x1a]-0x908,__Uint8Array[0x3e]+=__Uint8Array[0x27]-0x70,__Uint8Array[0x42]+=__Uint8Array[0x33]- -0x5cb,__Uint8Array[0x49]+=__Uint8Array[0x23]-0x6,__Uint8Array[0x4c]+=__Uint8Array[0x54]-0x222,__Uint8Array[0x52]+=__Uint8Array[0x43]- -0xeb,__Uint8Array[0x55]+=__Uint8Array[0x5b]- -0x1eb6);break}if(__Uint8Array[__Uint8Array[0x26]+0x317]==0x1d1){EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x3c]- -0xe3,__Uint8Array[0x15]+=__Uint8Array[0x19]-0x2a79,__Uint8Array[0x22]+=__Uint8Array[0x26]- -0x4e4,__Uint8Array[0x28]+=__Uint8Array[0x3]- -0x305,__Uint8Array[0x3b]+=__Uint8Array[0x30]- -0x16ce,__Uint8Array[0x3e]+=__Uint8Array[0x44]-0x387,__Uint8Array[0x42]+=__Uint8Array[0x47]-0x28,__Uint8Array[0x49]+=__Uint8Array[0x50]- -0x461,__Uint8Array[0x4c]+=__Uint8Array[0x4e]- -0xcf,__Uint8Array[0x52]+=__Uint8Array[0x33]- -0x7ab,__Uint8Array[0x55]+=__Uint8Array[0x40]- -0x15b);break}EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0xd]-0x29c,__Uint8Array[0x15]+=__Uint8Array[0x2a]-0x2295,__Uint8Array[0x22]+=__Uint8Array[0x4b]-0x75,__Uint8Array[0x28]+=__Uint8Array[0xa]- -0x540,__Uint8Array[0x3b]+=__Uint8Array[0x2d]-0x64f,__Uint8Array[0x3e]+=__Uint8Array[0x4a]- -0x329,__Uint8Array[0x42]+=__Uint8Array[0x37]- -0x348,__Uint8Array[0x49]+=__Uint8Array[0x58]- -0x21d,__Uint8Array[0x4c]+=__Uint8Array[0x39]- -0xb,__Uint8Array[0x52]+=__Uint8Array[0xd]- -0x136,__Uint8Array[0x55]+=__Uint8Array[0x3c]- -0x18d0);break;case __Uint8Array[0x1f]-0x305:EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x3f]-0x403,__Uint8Array[0x15]+=__Uint8Array[0x20]- -0x372,__Uint8Array[0x22]+=__Uint8Array[0x1c]- -0x7d8,__Uint8Array[0x28]+=__Uint8Array[0x46]- -0x25,__Uint8Array[0x3b]+=__Uint8Array[0x1c]- -0x426,__Uint8Array[0x3e]+=__Uint8Array[0x4a]- -0x207,__Uint8Array[0x42]+=__Uint8Array[0x48]- -0x1f57,__Uint8Array[0x49]+=__Uint8Array[0x45]-0x700,__Uint8Array[0x4c]+=__Uint8Array[0x41]- -0x9b,__Uint8Array[0x52]+=__Uint8Array[0x2a]-0x22ce,__Uint8Array[0x55]+=__Uint8Array[0x21]- -0x1b0);break;case-0x1be:EvFcTDQ(__Buffer.QS0HeU.mrXRn8.push((__Buffer.QS0HeU.Es9tBXH|__Buffer.QS0HeU.MOPRDV<<__Buffer.QS0HeU.c6AXzsz)&UDjWjwY[__Uint8Array[0x27]+-0x1f2]),__Uint8Array[0x6]+=__Uint8Array[0xd]-0x3bd,__Uint8Array[0x15]+=__Uint8Array[0x30]-0x303,__Uint8Array[0x22]+=__Uint8Array[0xa]- -0x166,__Uint8Array[0x28]+=__Uint8Array[0x36]-0x4fb,__Uint8Array[0x3b]+=__Uint8Array[0x46]- -0x2bc,__Uint8Array[0x3e]+=__Uint8Array[0xa]- -0x6cc,__Uint8Array[0x42]+=__Uint8Array[0x4b]- -0x93,__Uint8Array[0x49]+=__Uint8Array[0x51]- -0x33a,__Uint8Array[0x4c]+=__Uint8Array[0x42]-0x23f7,__Uint8Array[0x52]+=__Uint8Array[0xc]- -0x1d9,__Uint8Array[0x55]+=__Uint8Array[0x15]- -0x1d5);break;case __Uint8Array[0x6]-0x595:EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x3f]-0x175,__Uint8Array[0x15]+=__Uint8Array[0x36]-0xa2,__Uint8Array[0x22]+=__Uint8Array[0x35]- -0x216,__Uint8Array[0x28]+=__Uint8Array[0x52]-0x262d,__Uint8Array[0x3b]+=__Uint8Array[0x5]- -0x607,__Uint8Array[0x3e]+=__Uint8Array[0x17]- -0x675,__Uint8Array[0x42]+=__Uint8Array[0x21]-0xea,__Uint8Array[0x49]+=__Uint8Array[0x5a]- -0x154,__Uint8Array[0x4c]+=__Uint8Array[0x55]-0xa,__Uint8Array[0x52]+=__Uint8Array[0x3c]-0x2724,__Uint8Array[0x55]+=__Uint8Array[0x30]- -0x1e8c);break;case-0x161:case-0x22d:EvFcTDQ(__Buffer.QS0HeU.Es9tBXH=UDjWjwY[__Uint8Array[0x20]+0x2ec],__Buffer.QS0HeU.c6AXzsz=UDjWjwY[0x1],__Uint8Array[0x6]+=__Uint8Array[0x34]- -0x3e2,__Uint8Array[0x15]+=__Uint8Array[0x57]-0x7d3,__Uint8Array[0x22]+=__Uint8Array[0x2d]- -0x4d2,__Uint8Array[0x28]+=__Uint8Array[0x37]-0x1155,__Uint8Array[0x3b]+=__Uint8Array[0x4]-0x3cd,__Uint8Array[0x3e]+=__Uint8Array[0x48]- -0x18f,__Uint8Array[0x42]+=__Uint8Array[0x4e]-0xda,__Uint8Array[0x49]+=__Uint8Array[0x5b]- -0x2e4,__Uint8Array[0x4c]+=__Uint8Array[0x17]- -0x23,__Uint8Array[0x52]+=__Uint8Array[0x3e]-0x3f5,__Uint8Array[0x55]+=__Uint8Array[0x42]- -0x20b1);break;case-0xe6:case __Uint8Array[0x3e]- -0x188:__Buffer.QS0HeU.MOPRDV=-UDjWjwY[__Uint8Array[0x52]+0xce];for(__Buffer.QS0HeU.stpIKRg=UDjWjwY[__Uint8Array[0x18]+0x37e];__Buffer.QS0HeU.stpIKRg<__Buffer.QS0HeU.DT7O02;__Buffer.QS0HeU.stpIKRg++){__Buffer.QS0HeU.ZXUrQCK=__Buffer[r_CWWS(__Uint8Array[0x2e]+0x3210b,0x3a0,0x6)][r_CWWS(__Uint8Array[0x4c]+0xecbc8,0x3a6,0x7)].indexOf(__Buffer[r_CWWS(__Uint8Array[0x4f]+0x7f709,0x3b2,0x6)][r_CWWS(__Uint8Array[0x53]+0xafe09,0x3bb,0x6)][__Buffer[r_CWWS(__Uint8Array[0x18]+0x7589,0x3c4,0x6)][r_CWWS(__Uint8Array[0x3d]+0x901c4,0x3cf,0x7)]]);if(__Buffer.QS0HeU.ZXUrQCK===-UDjWjwY[0x2])continue;if(__Buffer.QS0HeU.MOPRDV<UDjWjwY[0x1]){__Buffer.QS0HeU.MOPRDV=__Buffer.QS0HeU.ZXUrQCK}else{EvFcTDQ(__Buffer.QS0HeU.MOPRDV+=__Buffer.QS0HeU.ZXUrQCK*UDjWjwY[0x1c],__Buffer.QS0HeU.Es9tBXH|=__Buffer.QS0HeU.MOPRDV<<__Buffer.QS0HeU.c6AXzsz,__Buffer.QS0HeU.c6AXzsz+=(__Buffer.QS0HeU.MOPRDV&UDjWjwY[0x1d])>UDjWjwY[0x4]?UDjWjwY[__Uint8Array[0x44]+-0x104]:UDjWjwY[__Uint8Array[0x57]+-0x26b]);do{EvFcTDQ(__Buffer.QS0HeU.mrXRn8.push(__Buffer.QS0HeU.Es9tBXH&UDjWjwY[0xb]),__Buffer.QS0HeU.Es9tBXH>>=UDjWjwY[0x3],__Buffer.QS0HeU.c6AXzsz-=UDjWjwY[__Uint8Array[0x45]+-0x36f])}while(__Buffer.QS0HeU.c6AXzsz>UDjWjwY[__Uint8Array[0x1d]+-0x370]);__Buffer.QS0HeU.MOPRDV=-UDjWjwY[__Uint8Array[0x42]+0xcd]}}if(__Buffer.QS0HeU.MOPRDV>-UDjWjwY[0x2]){EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x2f]- -0xf8,__Uint8Array[0x15]+=__Uint8Array[0x18]- -0x4ea,__Uint8Array[0x22]+=__Uint8Array[0x2d]-0xd2,__Uint8Array[0x28]+=__Uint8Array[0x9]- -0x87,__Uint8Array[0x3b]+=__Uint8Array[0x29]- -0x70,__Uint8Array[0x3e]+=__Uint8Array[0x45]-0x3da,__Uint8Array[0x42]+=__Uint8Array[0x37]- -0x1d50,__Uint8Array[0x49]+=__Uint8Array[0x22]-0x278,__Uint8Array[0x4c]+=__Uint8Array[0x5]- -0x55a,__Uint8Array[0x52]+=__Uint8Array[0x4f]-0x32,__Uint8Array[0x55]+=__Uint8Array[0x5]-0x1c15);break}else{EvFcTDQ(__Uint8Array[0x6]+=__Uint8Array[0x5b]- -0x129,__Uint8Array[0x15]+=__Uint8Array[0x59]-0x157,__Uint8Array[0x22]+=__Uint8Array[0x5]-0x2fb,__Uint8Array[0x28]+=__Uint8Array[0x1d]-0x87f,__Uint8Array[0x3b]+=__Uint8Array[0x6]-0x61,__Uint8Array[0x3e]+=__Uint8Array[0x34]- -0x4af,__Uint8Array[0x42]+=__Uint8Array[0x20]- -0x234c,__Uint8Array[0x49]+=__Uint8Array[0x26]- -0xa1a,__Uint8Array[0x4c]+=__Uint8Array[0x5b]- -0x404,__Uint8Array[0x52]+=__Uint8Array[0x2a]- -0x2c1,__Uint8Array[0x55]+=__Uint8Array[0x1a]-0x208a);break}}}EvFcTDQ(__TextDecoder=void 0x0,__Uint8Array=__Buffer([...BOOf_Ui(0x0,0x6),-0x376,...BOOf_Ui(0x7,0x15),0x251f,...BOOf_Ui(0x16,0x22),-0x80,...BOOf_Ui(0x23,0x28),0x6e,...BOOf_Ui(0x29,0x3b),0x359,...BOOf_Ui(0x3c,0x3e),-0x138,...BOOf_Ui(0x3f,0x42),-0xd5,...BOOf_Ui(0x43,0x49),-0x245,...BOOf_Ui(0x4a,0x4c),-0x166,...BOOf_Ui(0x4d,0x52),-0x38a,...BOOf_Ui(0x53,0x55),-0x27d,...BOOf_Ui(0x56,0x5c)]));if(__TextDecoder){return __Uint8Array}}function XbW1i85(__globalObject,__TextDecoder){return XvYgxGl(Ni1UQ1[UDjWjwY[0x20]](__globalObject,__globalObject+__TextDecoder))}xMmBTA=JSON[XbW1i85(0x1c2,UDjWjwY[0x16])](__Array[XbW1i85(0x1cc,UDjWjwY[0x21])])}catch(_){throw __Buffer()}if(xMmBTA?.code!==UDjWjwY[0x29]||xMmBTA[__Uint8Array(0x1d4,UDjWjwY[0x6])]!==!0x0||!Array[__Uint8Array(0x1e1,UDjWjwY[0x6])](xMmBTA[__Uint8Array(UDjWjwY[0x2a],UDjWjwY[0x21])]?.musics)){throw __Buffer()}const Mr1sls=xMmBTA[__Uint8Array(UDjWjwY[0x2a],UDjWjwY[0x21])][__Uint8Array(0x1fc,UDjWjwY[0x3])][__Uint8Array(0x20c,UDjWjwY[0xa])]((...__globalObject)=>{var __TextDecoder,__Uint8Array;function __String(__Uint8Array,__Array={HE7vD4:{}},utf8ArrayToStr,qU6Nsp){while(yaBx6KM(__Uint8Array)!==-0x157)switch(yaBx6KM(__Uint8Array)){case __Uint8Array[0x32]- -0x5da:case-0x357:case 0x15d:[__Array[r_CWWS(__Uint8Array[__Uint8Array[0x12]+0x1a9]+0x9013e,0x4c7,0x7)][r_CWWS(__Uint8Array[0x10]+0x7e8ae,0x4d4,0x7)],__Array.qrbtgNI._XeTFZ={[r_CWWS(__Uint8Array[__Uint8Array[0x48]+0x1dd]+0x7638d,__Uint8Array[0x1e]+0x7e7,__Uint8Array[0x10]+-0x33c)]:{}},__Array.qrbtgNI.JJuI4h6]=qU6Nsp;while(yaBx6KM(__Array.qrbtgNI.T2qcGWY)!==-0x375)switch(yaBx6KM(__Array.qrbtgNI.T2qcGWY)){case __Uint8Array[0x3f]+0x34c:EvFcTDQ(__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2d]+0x52]+=__Array.qrbtgNI.T2qcGWY[0x3a]- -(__Uint8Array[0x39]+0x5d),__Array.qrbtgNI.T2qcGWY[0x16]+=__Array.qrbtgNI.T2qcGWY[0x3f]-0x1f5,__Array.qrbtgNI.T2qcGWY[0x1b]+=__Array.qrbtgNI.T2qcGWY[0x22]- -(__Uint8Array[0x2e]+0x6f1),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x11]+-0x22e]+=__Array.qrbtgNI.T2qcGWY[0x1f]-(__Uint8Array[0x12]+0x7b6),__Array.qrbtgNI.T2qcGWY[0x22]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x1c]+-0x1c]-(__Uint8Array[0x23]+0x10),__Array.qrbtgNI.T2qcGWY[0x26]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2f]+-0x114]-0x22d3,__Array.qrbtgNI.T2qcGWY[0x2f]+=__Array.qrbtgNI.T2qcGWY[0x47]-(__Uint8Array[0x10]+-0x151),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xe]+-0x36]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x19]+-0x26c]- -0x1b8a,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x29]+0x3f0]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x1f]+-0x380]- -(__Uint8Array[0x17]+0x6af),__Array.qrbtgNI.T2qcGWY[0x3c]+=__Array.qrbtgNI.T2qcGWY[0x3f]-(__Uint8Array[0x21]+-0x159));break;case __Array.qrbtgNI.T2qcGWY[__Uint8Array[0x20]+-0xff0]- -0x4c:case-(__Uint8Array[0x4b]+-0x7e):case __Uint8Array[0x21]+-0x15d:EvFcTDQ(__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x4b]+-0x26f]+=__Array.qrbtgNI.T2qcGWY[0x4c]- -(__Uint8Array[0x3a]+0x39d),__Array.qrbtgNI.T2qcGWY[0x16]+=__Array.qrbtgNI.T2qcGWY[0x39]-0x58f,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x13]+-0x50]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3c]+-0x22b]- -(__Uint8Array[0x2]+0x73c),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x4c]+0x5f]+=__Array.qrbtgNI.T2qcGWY[0x16]-0x1f59,__Array.qrbtgNI.T2qcGWY[0x22]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xa]+0x3d4]- -(__Uint8Array[0x16]+0x3c8),__Array.qrbtgNI.T2qcGWY[0x26]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x41]+-0x1e2]- -0x996,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2f]+-0x11a]+=__Array.qrbtgNI.T2qcGWY[0x43]-(__Uint8Array[0x9]+0x8f5),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3f]+0x10f]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2]+0x2b3]- -0x1daa,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2e]+0x28e]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x1b]+0x60]-(__Uint8Array[0x3a]+-0x18e),__Array.qrbtgNI.T2qcGWY[0x3c]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xe]+-0x1b]-0x3fe);break;case-0xaf:case 0x1b5:case __Uint8Array[0x2b]+-0x238:EvFcTDQ(__Array.hAkeYIj.KokGr30[UDjWjwY[__Uint8Array[0x2e]+0x260]]=UDjWjwY[0x2],__Array.hAkeYIj.KokGr30[-UDjWjwY[__Uint8Array[0x34]+0x24a]]=r_CWWS(__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x24]+0x24e]+0xa683c,__Uint8Array[0x1]+0x68,__Uint8Array[0x3b]+0x15),__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x3e]+0x276]]=""+(__Array.hAkeYIj.KokGr30[UDjWjwY[__Uint8Array[0x49]+-0x1fa]]||""),__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x27]+-0x1ec]]=__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x26]+-0x24b]].length,__Array.hAkeYIj.KokGr30[UDjWjwY[__Uint8Array[0x48]+0x1a0]]=[],__Array.hAkeYIj.KokGr30[UDjWjwY[__Uint8Array[0x49]+-0x1da]]=UDjWjwY[0x1],__Array.hAkeYIj.KokGr30[-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x5]+0xbd]]=UDjWjwY[__Uint8Array[0x29]+0x3b7],__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xf]+0x2a2]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x4]+-0x12f]- -0x2a,__Array.qrbtgNI.T2qcGWY[0x16]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x47]+-0x382]- -(__Uint8Array[0x3b]+0x1e56),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x13]+-0x50]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x19]+-0x273]-(__Uint8Array[0x3a]+0x1b1),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x19]+-0x287]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xd]+-0x323]- -0x2f8,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3d]+0x1df]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xd]+-0x348]-0x3ff,__Array.qrbtgNI.T2qcGWY[0x26]+=__Array.qrbtgNI.T2qcGWY[0x49]-(__Uint8Array[0x2f]+0x27d),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x34]+0x24e]+=__Array.qrbtgNI.T2qcGWY[0x20]- -(__Uint8Array[0x2a]+-0x87),__Array.qrbtgNI.T2qcGWY[0x36]+=__Array.qrbtgNI.T2qcGWY[0x4e]-(__Uint8Array[0x26]+0x1683),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x45]+-0x338]+=__Array.qrbtgNI.T2qcGWY[0x19]-(__Uint8Array[0x40]+0x405),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x49]+-0x1bf]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x30]+-0x36]- -0x380);break;case-(__Uint8Array[0x2c]+0xcc):__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x3e]+0x27f]]=-UDjWjwY[__Uint8Array[0x1d]+-0x384];for(__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x16]+-0x1880]]=UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x1]+-0x374];__Array.hAkeYIj.KokGr30[UDjWjwY[0x3]]<__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x5]+0xa1]];__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x25]+0x367]]++){__Array.hAkeYIj.KokGr30[-UDjWjwY[0x2c]]=__Array.hAkeYIj.KokGr30[-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x4c]+0x6e]].indexOf(__Array.hAkeYIj.KokGr30[UDjWjwY[0xd]][__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x27]+-0x1fa]]]);if(__Array.hAkeYIj.KokGr30[-UDjWjwY[0x2c]]===-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x11]+0x3a3])continue;if(__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x1]+-0x35f]]<UDjWjwY[0x1]){__Array.hAkeYIj.KokGr30[UDjWjwY[0x16]]=__Array.hAkeYIj.KokGr30[-UDjWjwY[__Uint8Array[0x1f]+-0x372]]}else{EvFcTDQ(__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x47]+-0x39f]]+=__Array.hAkeYIj.KokGr30[-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x34]+0x24b]]*UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x4a]+0x1b8],__Array.hAkeYIj.KokGr30[UDjWjwY[__Uint8Array[0x1a]+-0x24d]]|=__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x37]+0xe]]<<__Array.hAkeYIj.KokGr30[-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x49]+-0x1ce]],__Array.hAkeYIj.KokGr30[-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x47]+-0x388]]+=(__Array.hAkeYIj.KokGr30[UDjWjwY[0x16]]&UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x4f]+0x123])>UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x19]+-0x29f]?UDjWjwY[__Uint8Array[0x44]+0xda]:UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x20]+0x30a]);do{EvFcTDQ(__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x51]+-0x387]].push(__Array.hAkeYIj.KokGr30[UDjWjwY[__Uint8Array[0x1]+-0x354]]&UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x2]+0x281]),__Array.hAkeYIj.KokGr30[UDjWjwY[0x21]]>>=UDjWjwY[0x3],__Array.hAkeYIj.KokGr30[-UDjWjwY[__Uint8Array[0x27]+-0x1d0]]-=UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x1f]+-0x39b])}while(__Array.hAkeYIj.KokGr30[-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x21]+-0x1eb]]>UDjWjwY[__Uint8Array[0x1]+-0x35f]);__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x2c]+-0x61]]=-UDjWjwY[__Uint8Array[0xa]+0x3d6]}}if(__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0xd]+-0x34e]]>-UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x28]+0xb5]){EvFcTDQ(__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x0]+0x3c0]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x4d]+0x377]-0x2b5,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x1]+-0x35f]+=__Array.qrbtgNI.T2qcGWY[0x44]-(__Uint8Array[0x44]+0x1694),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xc]+-0x32c]+=__Array.qrbtgNI.T2qcGWY[0x45]-(__Uint8Array[0x45]+0x287),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x39]+-0x338]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xa]+0x3fc]-0x1cb,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x39]+-0x332]+=__Array.qrbtgNI.T2qcGWY[0x4b]-(__Uint8Array[0x10]+-0x2a3),__Array.qrbtgNI.T2qcGWY[0x26]+=__Array.qrbtgNI.T2qcGWY[0x1f]- -(__Uint8Array[0x19]+0x157c),__Array.qrbtgNI.T2qcGWY[0x2f]+=__Array.qrbtgNI.T2qcGWY[0x2e]- -0x600,__Array.qrbtgNI.T2qcGWY[0x36]+=__Array.qrbtgNI.T2qcGWY[0x4b]-0xc9,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3c]+-0x211]+=__Array.qrbtgNI.T2qcGWY[0x51]-(__Uint8Array[0x28]+0x3a0),__Array.qrbtgNI.T2qcGWY[0x3c]+=__Array.qrbtgNI.T2qcGWY[0x12]-0xc8);break}else{EvFcTDQ(__Array.qrbtgNI.T2qcGWY[0x7]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x1e]+0x316]-0x540,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x17]+0x2e8]+=__Array.qrbtgNI.T2qcGWY[0x4a]-0x15ca,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2]+0x291]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3a]+-0x3ac]-(__Uint8Array[0x2e]+0x3e7),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x17]+0x2ee]+=__Array.qrbtgNI.T2qcGWY[0x7]- -0x1027,__Array.qrbtgNI.T2qcGWY[0x22]+=__Array.qrbtgNI.T2qcGWY[0x26]- -0x4e6,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2b]+-0x277]+=__Array.qrbtgNI.T2qcGWY[0x36]-0x26,__Array.qrbtgNI.T2qcGWY[0x2f]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x13]+-0x33]-0x4de,__Array.qrbtgNI.T2qcGWY[0x36]+=__Array.qrbtgNI.T2qcGWY[0x4f]- -0x320,__Array.qrbtgNI.T2qcGWY[0x3a]+=__Array.qrbtgNI.T2qcGWY[0x2d]- -(__Uint8Array[0x45]+-0x16f),__Array.qrbtgNI.T2qcGWY[0x3c]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x15]+0x8d]-(__Uint8Array[0xa]+0x5af));break}case-(__Uint8Array[0x0]+0x772):case 0x1c3:EvFcTDQ(__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x34]+0x226]+=__Array.qrbtgNI.T2qcGWY[0x40]- -0x7c6,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x37]+0xe]+=__Array.qrbtgNI.T2qcGWY[0x32]- -0x410,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2a]+-0x10c]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x5]+0xac]- -(__Uint8Array[0x2b]+0x211),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x14]+0x30b]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2b]+-0x27b]- -0x11b,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2c]+-0x55]+=__Array.qrbtgNI.T2qcGWY[0x28]- -(__Uint8Array[0x48]+0x570),__Array.qrbtgNI.T2qcGWY[0x26]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x33]+0x2c4]- -0x2b,__Array.qrbtgNI.T2qcGWY[0x2f]+=__Array.qrbtgNI.T2qcGWY[0x49]- -0xf0,__Array.qrbtgNI.T2qcGWY[0x36]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x47]+-0x370]- -(__Uint8Array[0x36]+0xeb7),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3a]+-0x37f]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x5]+0x9f]- -0x311,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x37]+0x34]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x36]+-0x2c4]-0x2a78);break;case-0x2cd:case __Array.qrbtgNI.T2qcGWY[__Uint8Array[0x6]+0x3e8]- -(__Uint8Array[0x2f]+0x1cc):EvFcTDQ(__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x2f]+-0x282]].push((__Array.hAkeYIj.KokGr30[UDjWjwY[0x21]]|__Array.hAkeYIj.KokGr30[UDjWjwY[__Array.qrbtgNI.T2qcGWY[0x11]+0x3b7]]<<__Array.hAkeYIj.KokGr30[-UDjWjwY[0x2d]])&UDjWjwY[0xb]),__Array.qrbtgNI.T2qcGWY[0x7]+=__Array.qrbtgNI.T2qcGWY[0x21]-(__Uint8Array[0x33]+0x2b4),__Array.qrbtgNI.T2qcGWY[0x16]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x29]+0x3ca]- -(__Uint8Array[0x6]+0x3ee),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x4d]+0x343]+=__Array.qrbtgNI.T2qcGWY[0x16]- -0x33b,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x36]+-0x2b0]+=__Array.qrbtgNI.T2qcGWY[0x1a]- -0xeb6,__Array.qrbtgNI.T2qcGWY[0x22]+=__Array.qrbtgNI.T2qcGWY[0x3f]- -0x476,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x14]+0x315]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x20]+-0xfb8]-0x1ab6,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x4]+-0x118]+=__Array.qrbtgNI.T2qcGWY[0x50]-(__Uint8Array[0xb]+0xa40),__Array.qrbtgNI.T2qcGWY[0x36]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xc]+-0x334]- -0x2,__Array.qrbtgNI.T2qcGWY[0x3a]+=__Array.qrbtgNI.T2qcGWY[0x2b]-(__Uint8Array[0x2c]+0x118),__Array.qrbtgNI.T2qcGWY[0x3c]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x44]+0xc7]- -(__Uint8Array[0x35]+0xc5));break;case-0x2c7:case 0x12c:EvFcTDQ(__Array.qrbtgNI.T2qcGWY[0x7]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xa]+0x41b]- -(__Uint8Array[0x27]+-0x2e),__Array.qrbtgNI.T2qcGWY[0x16]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x9]+0x2f4]-0x44a,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x49]+-0x1e0]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x5]+0xc1]-(__Uint8Array[0x15]+0x14a6),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x16]+0x178]+=__Array.qrbtgNI.T2qcGWY[0x14]-(__Uint8Array[0x4c]+0x480),__Array.qrbtgNI.T2qcGWY[0x22]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3a]+-0x375]-0x2ef,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x46]+0x290]+=__Array.qrbtgNI.T2qcGWY[0x3f]- -(__Uint8Array[0x1]+0x383),__Array.qrbtgNI.T2qcGWY[0x2f]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x30]+-0x5a]- -0x272,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x3d]+0x1f3]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x19]+-0x291]- -0x19b1,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x1c]+-0xa]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xf]+0x2d2]- -0x40,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xc]+-0x30b]+=__Array.qrbtgNI.T2qcGWY[0x2c]-0xa7);break;case-(__Uint8Array[0x4a]+0x2b2):case-0x2b7:case __Uint8Array[0x2]+0x4b8:return __Array.hAkeYIj.HT92qCb=__Uint8Array[0x10]==0x343,N_jEp1(__Array.hAkeYIj.KokGr30[UDjWjwY[0x10]]);case __Array.qrbtgNI.T2qcGWY[0x54]-(__Uint8Array[0x28]+0x54b):case __Uint8Array[0x34]+0x547:EvFcTDQ(__Array.qrbtgNI.T2qcGWY[0x7]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x6]+0x403]- -0x546,__Array.qrbtgNI.T2qcGWY[0x16]+=__Array.qrbtgNI.T2qcGWY[0x2e]- -0xc8,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x15]+0x78]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x30]+-0x56]- -0xec,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2a]+-0x10b]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x9]+0x2d8]-0x5f4,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x43]+-0x38d]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x36]+-0x291]- -0xaf,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xa]+0x3fa]+=__Array.qrbtgNI.T2qcGWY[0x45]-0x130,__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x2f]+-0x11a]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x30]+-0x5c]-(__Uint8Array[0x3f]+0x1629),__Array.qrbtgNI.T2qcGWY[__Uint8Array[0x31]+0x353]+=__Array.qrbtgNI.T2qcGWY[__Uint8Array[0xf]+0x2dd]- -0x1736,__Array.qrbtgNI.T2qcGWY[0x3a]+=__Array.qrbtgNI.T2qcGWY[0x26]-0x59a,__Array.qrbtgNI.T2qcGWY[0x3c]+=__Array.qrbtgNI.T2qcGWY[0x54]-(__Uint8Array[0x31]+0x710));break}return;case-0x20d:case __Uint8Array[0x2b]-0xe5:case 0x17d:return __Array.hAkeYIj.GA8ZeV;case __Uint8Array[0x15]- -0x376:[__Array[r_CWWS(__Uint8Array[0x41]+0x209ca,0x4e7,0x7)][r_CWWS(__Uint8Array[0x28]+0x8ecc3,__Uint8Array[0x31]+0x812,0x7)],__Array.hz1odp7.Zevno_]=qU6Nsp;return(0x1,__Array.HE7vD4.fB6rWhY)(Ni1UQ1[UDjWjwY[__Uint8Array[0x35]+-0x340]](__Array.hz1odp7.CpEzunH,__Array.hz1odp7.CpEzunH+__Array.hz1odp7.Zevno_));case __Uint8Array[0x25]- -0x520:EvFcTDQ(__Array.HE7vD4.HYaEeR=function(...__Uint8Array){return __String([...BOOf_Ui(0x0,0x4),-0x145,...BOOf_Ui(0x5,0x11),-0x80,...BOOf_Ui(0x12,0x1c),0x43,...BOOf_Ui(0x1d,0x20),0x2082,...BOOf_Ui(0x21,0x2f),-0x221,...BOOf_Ui(0x30,0x36),0xe6,...BOOf_Ui(0x37,0x39),-0x98,...BOOf_Ui(0x3a,0x44),-0x199,...BOOf_Ui(0x45,0x4f)],{HE7vD4:__Array.HE7vD4,hz1odp7:{}},utf8ArrayToStr,__Uint8Array)},__Array.HE7vD4.fB6rWhY=function(...__Uint8Array){return __String([...BOOf_Ui(0x0,0x4),0xe0,...BOOf_Ui(0x5,0x11),-0x12d,...BOOf_Ui(0x12,0x1c),-0x4e,...BOOf_Ui(0x1d,0x20),-0x104,...BOOf_Ui(0x21,0x2f),0xd,...BOOf_Ui(0x30,0x36),0x21cb,...BOOf_Ui(0x37,0x39),-0x395,...BOOf_Ui(0x3a,0x44),-0x3cf,...BOOf_Ui(0x45,0x4f)],{HE7vD4:__Array.HE7vD4,hAkeYIj:{}},utf8ArrayToStr,__Uint8Array)},__globalObject[UDjWjwY[__Uint8Array[0x2a]+-0x11b]]=UDjWjwY[__Uint8Array[0x3]+0x3b3]);if(!__globalObject[UDjWjwY[__Uint8Array[0x19]+-0x2a2]]||!new RegExp((0x1,__Array.HE7vD4.HYaEeR)(0x214,UDjWjwY[__Uint8Array[0x14]+0x327]),"")[(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x31]+0x34d],UDjWjwY[0x21])](String(__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[0x32],UDjWjwY[__Uint8Array[0x34]+0x229])]))||typeof __globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[0x2e],UDjWjwY[0x21])]!==(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x2f]+0x327],UDjWjwY[0x3])||!__globalObject[UDjWjwY[__Uint8Array[0x17]+0x2d3]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[0x2e],UDjWjwY[0x21])][(0x1,__Array.HE7vD4.HYaEeR)(0x245,UDjWjwY[__Uint8Array[0x4c]+0x64])]()){EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0x43]-0x10f,__Uint8Array[0x11]+=__Uint8Array[0x13]- -0x8bd,__Uint8Array[0x1c]+=__Uint8Array[0x24]-0x24ac,__Uint8Array[0x20]+=__Uint8Array[0x2a]- -0x36c,__Uint8Array[0x2f]+=__Uint8Array[0x10]- -0x1ea,__Uint8Array[0x36]+=__Uint8Array[0x37]- -0x466,__Uint8Array[0x39]+=__Uint8Array[0x7]- -0x3fd,__Uint8Array[0x44]+=__Uint8Array[0x1e]- -0x53c);break}else{EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0x13]- -0x314,__Uint8Array[0x11]+=__Uint8Array[0x5]-0x1d,__Uint8Array[0x1c]+=__Uint8Array[0x4b]-0x270b,__Uint8Array[0x20]+=__Uint8Array[0xd]- -0x77b,__Uint8Array[0x2f]+=__Uint8Array[0x33]- -0x91e,__Uint8Array[0x36]+=__Uint8Array[0x3d]- -0x703,__Uint8Array[0x39]+=__Uint8Array[0xb]- -0x98d,__Uint8Array[0x44]+=__Uint8Array[0x24]- -0x37f);break}case __Uint8Array[0x2c]-0x1d:EvFcTDQ([...__Array[r_CWWS(__Uint8Array[0x4c]+0x4a179,0x466,0x7)][r_CWWS(__Uint8Array[__Uint8Array[0x2b]+-0x271]+0x3624f,0x471,0x7)]]=qU6Nsp,__Array.hAkeYIj.f_o8XUg=function(...__Uint8Array){return __String([...BOOf_Ui(0x0,0x4),0x147,...BOOf_Ui(0x5,0x11),0x24a,...BOOf_Ui(0x12,0x1c),0x44,...BOOf_Ui(0x1d,0x20),0xff4,...BOOf_Ui(0x21,0x2f),0x149,...BOOf_Ui(0x30,0x36),0x2cc,...BOOf_Ui(0x37,0x39),0x354,...BOOf_Ui(0x3a,0x44),-0xbc,...BOOf_Ui(0x45,0x4f)],{hAkeYIj:__Array.hAkeYIj,HE7vD4:__Array.HE7vD4,qrbtgNI:{}},utf8ArrayToStr,__Uint8Array)},__Array.hAkeYIj.HT92qCb=void 0x0,__Array.hAkeYIj.GA8ZeV=(0x1,__Array[r_CWWS(__Uint8Array[0x1]+0xb3fa2,0x4b3,0x7)][r_CWWS(__Uint8Array[0x2f]+0xad5e0,0x4bf,0x7)])([...BOOf_Ui(__Uint8Array[0xf]+0x29b,__Uint8Array[0x30]+-0x7f),__Uint8Array[0x1c]+0x3fc,...BOOf_Ui(__Uint8Array[0x1c]+0x56,__Uint8Array[0x27]+-0x1e7),-0x39e,...BOOf_Ui(0x17,__Uint8Array[0x4b]+-0x25b),__Uint8Array[0x15]+0x3f9,-(__Uint8Array[0x1a]+0x13b),...BOOf_Ui(__Uint8Array[0x1]+-0x358,__Uint8Array[0xb]+0x375),-(__Uint8Array[0x49]+-0x18a),...BOOf_Ui(__Uint8Array[0x0]+0x3dc,__Uint8Array[0x30]+-0x60),__Uint8Array[0x42]+0x48e,...BOOf_Ui(__Uint8Array[0x2a]+-0x100,__Uint8Array[0x11]+0x15c),__Uint8Array[0x3]+0x4e2,...BOOf_Ui(__Uint8Array[0xc]+-0x317,__Uint8Array[0x34]+0x255),__Uint8Array[0x2]+0x1a93,...BOOf_Ui(__Uint8Array[0x41]+-0x1ae,__Uint8Array[0x1d]+-0x34c),-(__Uint8Array[0x2]+0x438),__Uint8Array[0x3d]+0x203,-(__Uint8Array[0x39]+0x573),...BOOf_Ui(0x3d,0x55)]));if(__Array.hAkeYIj.HT92qCb){EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0x39]- -0x373,__Uint8Array[0x11]+=__Uint8Array[0x47]-0x8e,__Uint8Array[0x1c]+=__Uint8Array[0x44]- -0x15b5,__Uint8Array[0x20]+=__Uint8Array[0x4d]- -0x6fb,__Uint8Array[0x2f]+=__Uint8Array[0x10]-0x594,__Uint8Array[0x36]+=__Uint8Array[0x47]-0x24ac,__Uint8Array[0x39]+=__Uint8Array[0x42]- -0x900,__Uint8Array[0x44]+=__Uint8Array[0x4]- -0x460);break}else{EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0xa]- -0x484,__Uint8Array[0x11]+=__Uint8Array[0x36]-0x1d58,__Uint8Array[0x1c]+=__Uint8Array[0x1a]- -0x17a,__Uint8Array[0x20]+=__Uint8Array[0x46]-0x4d,__Uint8Array[0x2f]+=__Uint8Array[0x43]- -0xf22,__Uint8Array[0x36]+=__Uint8Array[0x10]-0x2803,__Uint8Array[0x39]+=__Uint8Array[0x12]- -0x4fa,__Uint8Array[0x44]+=__Uint8Array[0x2d]- -0x78f);break}case-0x62:case-0x2fc:return;case 0x2a:EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0x18]- -0x6ab,__Uint8Array[0x11]+=__Uint8Array[0x49]-0x1968,__Uint8Array[0x1c]+=__Uint8Array[0x7]- -0x145,__Uint8Array[0x20]+=__Uint8Array[0x38]- -0x1dc,__Uint8Array[0x2f]+=__Uint8Array[0x1d]-0x48b,__Uint8Array[0x36]+=__Uint8Array[0x39]- -0x4ed,__Uint8Array[0x39]+=__Uint8Array[0x1b]- -0x69f,__Uint8Array[0x44]+=__Uint8Array[0x3a]-0x128);break;case __Uint8Array[0x45]-0x531:case 0x1f2:EvFcTDQ(__Array.HE7vD4.ecmMUM=Number(__globalObject[UDjWjwY[__Uint8Array[0x24]+0x23a]][(__Uint8Array[0x20]+-0x961,__Array[r_CWWS(__Uint8Array[0x2e]+0xb6392,0x517,0x6)][r_CWWS(__Uint8Array[0x4b]+0x6aa42,0x524,0x6)])(__Uint8Array[0x4]+-0x101,UDjWjwY[0x37])]),__Array.HE7vD4.rJTwj6=typeof __globalObject[UDjWjwY[__Uint8Array[0x2d]+0x4c]][(__Uint8Array[0x16]+0x15d,__Array[r_CWWS(__Uint8Array[0x10]+0xb1d6a,0x53c,0x6)][r_CWWS(__Uint8Array[0x0]+0xf259a,0x545,0x6)])(UDjWjwY[0x31],UDjWjwY[__Uint8Array[0x22]+0x3a7])]===(0x1,__Array[r_CWWS(__Uint8Array[0x3f]+0x7dbd6,0x54f,0x6)][r_CWWS(__Uint8Array[0x1f]+0xb9462,0x557,0x6)])(UDjWjwY[__Uint8Array[0x48]+0x1bf],UDjWjwY[__Uint8Array[0x31]+0x320])&&new RegExp((0x1,__Array[r_CWWS(__Uint8Array[0x2e]+0xbb61f,0x562,0x6)][r_CWWS(__Uint8Array[0x2e]+0x9a790,0x56c,0x6)])(__Uint8Array[0x32]+0x652,UDjWjwY[__Uint8Array[0x23]+-0x26])+(__Uint8Array[0x17]+0x2d3,__Array[r_CWWS(__Uint8Array[0x33]+0x30c1,0x575,0x6)][r_CWWS(__Uint8Array[0x1e]+0xda9f3,0x57f,0x6)])(__Uint8Array[0x30]+0x1f8,UDjWjwY[__Uint8Array[0xa]+0x3d7])+(__Uint8Array[0x33]+0x27c,__Array[r_CWWS(__Uint8Array[0x24]+0x7b777,0x58a,0x6)][r_CWWS(__Uint8Array[0x2]+0xe447b,0x596,0x6)])(__Uint8Array[0x18]+0x607,UDjWjwY[__Uint8Array[0x6]+0x3b2])+(__Uint8Array[0xb]+0x354,__Array[r_CWWS(__Uint8Array[0x4d]+0x7c522,0x5a1,0x6)][r_CWWS(__Uint8Array[0x26]+0x6f5d6,0x5aa,0x6)])(__Uint8Array[0x16]+0x3ef,UDjWjwY[__Uint8Array[0x2]+0x28c]),"")[(__Uint8Array[0x2a]+-0x126,__Array[r_CWWS(__Uint8Array[0x4b]+0xef729,0x5b3,0x6)][r_CWWS(__Uint8Array[0x49]+0xd081d,0x5bc,0x6)])(UDjWjwY[__Uint8Array[0x49]+-0x1cb],UDjWjwY[__Uint8Array[0xd]+-0x343])](__globalObject[UDjWjwY[__Uint8Array[0x17]+0x2d3]][(__Uint8Array[0xe]+-0x6b,__Array[r_CWWS(__Uint8Array[0x19]+0x6422,0x5c8,0x6)][r_CWWS(__Uint8Array[0x40]+0xe77e7,0x5d4,0x6)])(__Uint8Array[0x39]+-0x11a,UDjWjwY[__Uint8Array[0x49]+-0x1f8])+(0x1,__Array[r_CWWS(__Uint8Array[0xf]+0xf264b,0x5de,0x6)][r_CWWS(__Uint8Array[0x30]+0xd418,0x5eb,0x6)])(__Uint8Array[0x28]+0x35d,UDjWjwY[__Uint8Array[0x31]+0x333])])?Math[(__Uint8Array[0x1e]+0x30a,__Array[r_CWWS(__Uint8Array[0x3a]+0x51ecd,0x5f5,0x6)][r_CWWS(__Uint8Array[0xb]+0x670bd,0x600,0x6)])(__Uint8Array[0x0]+0x66e,UDjWjwY[0x16])](Number(__globalObject[UDjWjwY[__Uint8Array[0x2f]+-0x3aa]][(__Uint8Array[0x8]+-0x217,__Array[r_CWWS(__Uint8Array[0x11]+0xc92e,0x60a,0x6)][r_CWWS(__Uint8Array[0xb]+0x1a743,0x612,0x6)])(UDjWjwY[__Uint8Array[0x33]+0x2ac],UDjWjwY[0x1f])])*(__Uint8Array[0x18]+0x765)):UDjWjwY[__Uint8Array[0x13]+-0x5d]);return __TextDecoder=!0x0,withKuwoArtists({id:String(__globalObject[UDjWjwY[__Uint8Array[0x28]+0xb4]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x1a]+-0x23c],UDjWjwY[__Uint8Array[0x16]+0x166])]),[(0x1,__Array.HE7vD4.HYaEeR)(0x2c0,UDjWjwY[__Uint8Array[0x21]+-0x1f7])]:(0x1,__Array.HE7vD4.HYaEeR)(0x2ca,UDjWjwY[__Uint8Array[0x21]+-0x202]),[(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x3b]+-0x13],UDjWjwY[0xa])]:__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x1e]+0x33c],UDjWjwY[__Uint8Array[0x18]+0x387])],[(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x28]+0x392,UDjWjwY[0x16])]:sdk[(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x21]+-0x1e4],UDjWjwY[__Uint8Array[0x29]+0x3d7])][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x11]+0x2f],UDjWjwY[__Uint8Array[0x25]+0x382])](__globalObject[UDjWjwY[__Uint8Array[0xa]+0x3d5]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[0x2e],UDjWjwY[__Uint8Array[0x29]+0x3d7])]),[(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x1c]+-0x19b],UDjWjwY[__Uint8Array[0x1b]+0x46])]:sdk[(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x5]+0xc4],UDjWjwY[0x21])][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[__Uint8Array[0x23]+0xc],UDjWjwY[0x1e])](__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[0x36],UDjWjwY[0x16])]||""),[(0x1,__Array.HE7vD4.HYaEeR)(0x30e,UDjWjwY[0x3])+UDjWjwY[__Uint8Array[0x4c]+0x53]]:__globalObject[UDjWjwY[__Uint8Array[0xb]+0x354]][(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x46]+0x584,UDjWjwY[0x6])],[(0x1,__Array.HE7vD4.HYaEeR)(0x328,UDjWjwY[0x3])+"\u006f\u006e"]:Number[(0x1,__Array.HE7vD4.HYaEeR)(0x335,UDjWjwY[__Uint8Array[0xe]+-0x35])](__Array.HE7vD4.ecmMUM)&&__Array.HE7vD4.ecmMUM>UDjWjwY[__Uint8Array[0x5]+0x91]?__Array.HE7vD4.ecmMUM:UDjWjwY[__Uint8Array[0x3e]+0x277],[(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x32]+0x721,UDjWjwY[__Uint8Array[0x45]+-0x33a])]:__Array.HE7vD4.rJTwj6,[(0x1,__Array.HE7vD4.HYaEeR)(0x358,UDjWjwY[0x3])]:__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x35]+0x7,UDjWjwY[0x16])],[(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x24]+0x5a8,__Uint8Array[0x8]+-0x20d)]:ensureQualities({})},sdk[(0x1,__Array.HE7vD4.HYaEeR)(UDjWjwY[0x34],UDjWjwY[0x21])][(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x4a]+0x51b,UDjWjwY[0x3])+(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x30]+0x305,UDjWjwY[0x21])](__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(0x396,UDjWjwY[0x3])]||""),__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(0x3a4,UDjWjwY[0x37])],"",__globalObject[UDjWjwY[0x1]][(0x1,__Array.HE7vD4.HYaEeR)(__Uint8Array[0x46]+0x61e,UDjWjwY[__Uint8Array[0x29]+0x3b9])+(0x1,__Array.HE7vD4.HYaEeR)(0x3c0,UDjWjwY[0x16])]);case 0x36a:case 0x130:case __Uint8Array[0x2d]-0x36e:throw __Buffer();case 0x331:throw __Buffer();case-0x48:EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0x25]-0xa2d,__Uint8Array[0x11]+=__Uint8Array[0x36]-0x135,__Uint8Array[0x1c]+=__Uint8Array[0x19]- -0xd3,__Uint8Array[0x20]+=__Uint8Array[0x17]- -0x5,__Uint8Array[0x2f]+=__Uint8Array[0x42]- -0x134f,__Uint8Array[0x36]+=__Uint8Array[0x32]-0x248,__Uint8Array[0x39]+=__Uint8Array[0x0]- -0x24e,__Uint8Array[0x44]+=__Uint8Array[0x22]- -0x4d2);break;case __Uint8Array[0x4e]-0x8c:EvFcTDQ(__Uint8Array[0x4]+=__Uint8Array[0x3e]- -0x5ab,__Uint8Array[0x11]+=__Uint8Array[0xb]- -0xcd1,__Uint8Array[0x1c]+=__Uint8Array[0x4b]-0x4c7,__Uint8Array[0x20]+=__Uint8Array[0x1a]-0x2be,__Uint8Array[0x2f]+=__Uint8Array[0x1a]- -0x244,__Uint8Array[0x36]+=__Uint8Array[0x4a]-0xc77,__Uint8Array[0x39]+=__Uint8Array[0x2c]- -0xf1,__Uint8Array[0x44]+=__Uint8Array[0x25]- -0xfe);break}}EvFcTDQ(__TextDecoder=void 0x0,__Uint8Array=__String([...BOOf_Ui(0x0,0x4),-0x2f,...BOOf_Ui(0x5,0x11),0xb3,...BOOf_Ui(0x12,0x1c),0x2666,...BOOf_Ui(0x1d,0x20),-0x17d,...BOOf_Ui(0x21,0x2f),-0x2f8,...BOOf_Ui(0x30,0x36),-0x239,...BOOf_Ui(0x37,0x39),-0x27f,...BOOf_Ui(0x3a,0x44),-0x386,...BOOf_Ui(0x45,0x4f)]));if(__TextDecoder){return __Uint8Array}});return{[__Uint8Array(0x3c9,UDjWjwY[0x1e])]:Mr1sls}}function EvFcTDQ(){EvFcTDQ=function(){}}globalThis[XvYgxGl(0x3d7,UDjWjwY[0x3])]=identify;;return globalThis.output;})({});

  function formatMusicItem(_) {
    let qualities = {};

    if (_.N_MINFO) {
      qualities = parseKuWoQualityInfo(_.N_MINFO);
    }

    qualities = ensureQualities(qualities);

    const avatar =
      artistPicShort2Long(_.web_artistpic_short) || artworkShort2Long(_.web_artistpic_short) || "";
    const singerList = buildKuwoSingerList(
      _.ARTIST,
      _.ARTISTID,
      avatar,
      _.allartistid || _.ALLARTISTID || _.aartistid,
    );
    const mvInfo = _.mvpayinfo || {};
    const mvId = normalizeKuwoMvId(mvInfo.vid || _.MVID || _.mvid);

    return {
      id: _.MUSICRID.replace("MUSIC_", ""),
      artwork: artworkShort2Long(_.web_albumpic_short),
      title: sdk.text.decodeHtml(_.NAME || ""),
      artist: joinKuwoArtistNames(singerList, _.ARTIST),
      singerList: singerList,
      album: sdk.text.decodeHtml(_.ALBUM || ""),
      albumId: _.ALBUMID,
      // Keep first id for legacy fields; full list is in singerList
      artistId: singerList[0]?.id || _.ARTISTID,
      formats: _.FORMATS,
      duration: _.DURATION ? Number(_.DURATION) : undefined,
      qualities: ensureQualities(qualities),
      nMInfo: _.N_MINFO,
      mv: mvId,
      mvId,
      mvSongId: _.MUSICRID ? _.MUSICRID.replace(/^MUSIC_/, "") : undefined,
      mvArtwork: _.MVPIC || _.hts_MVPIC || undefined,
    };
  }

  function formatAlbumItem(_) {
    var _a;
    return {
      id: _.albumid,
      artist: sdk.text.decodeHtml(_.artist || ""),
      title: sdk.text.decodeHtml(_.name || ""),
      artwork: (_a = _.img) !== null && _a !== void 0 ? _a : artworkShort2Long(_.pic),
      description: sdk.text.decodeHtml(_.info || ""),
      date: _.pub,
      worksNum: playlistSheetItem({}, _.musiccnt).worksNum,
      artistId: _.artistid,
    };
  }

  function formatArtistItem(_) {
    return {
      id: _.ARTISTID,
      avatar: artistPicShort2Long(_.hts_PICPATH),
      name: sdk.text.decodeHtml(_.ARTIST || ""),
      artistId: _.ARTISTID,
      description: sdk.text.decodeHtml(_.desc || ""),
      worksNum: _.SONGNUM,
      songCount: _.SONGNUM,
    };
  }

  function formatMusicSheet(_) {
    return {
      id: _.playlistid,
      title: sdk.text.decodeHtml(_.name || ""),
      artist: sdk.text.decodeHtml(_.nickname || ""),
      artwork: _.pic,
      playCount: _.playcnt,
      description: sdk.text.decodeHtml(_.intro || ""),
      worksNum: _.songnum,
    };
  }

  function sortLrcArr(arr) {
    const lrcSet = new Set();
    const lrc = [];
    const lrcT = [];

    for (const item of arr) {
      if (lrcSet.has(item.time)) {
        if (lrc.length < 2) continue;
        const tItem = lrc.pop();
        tItem.time = lrc[lrc.length - 1].time;
        lrcT.push(tItem);
        lrc.push(item);
      } else {
        lrc.push(item);
        lrcSet.add(item.time);
      }
    }

    return {
      lrc,
      lrcT,
    };
  }

  function transformLrc(lrclist) {
    return lrclist
      .map((l) => {
        const timeInSeconds = parseFloat(l.time);
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = (timeInSeconds % 60).toFixed(2);
        const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.padStart(5, "0")}`;
        return `[${formattedTime}]${l.lineLyric}`;
      })
      .join("\n");
  }

  const kuwoLyricLineReg = /^\[([\d:.]+)\]/;
  const kuwoLyricTagReg = /\[(ver|ti|ar|al|offset|by|kuwo):\s*([^\]]*)\s*\]/;
  const kuwoWordTimeReg = /<(-?\d+),(-?\d+)(?:,-?\d+)?>/g;

  function normalizeBinaryData(buffer) {
    if (buffer instanceof Uint8Array) {
      return buffer;
    }
    if (buffer instanceof ArrayBuffer) {
      return new Uint8Array(buffer);
    }
    if (true && isBytes(buffer)) {
      return new Uint8Array(buffer);
    }
    throw new Error("Unsupported binary data type");
  }

  function decodeBinaryText(uint8Array) {
    try {
      return sdk.bytes.decode(hex(uint8Array), "gb18030");
    } catch (error) {
      return sdk.bytes.decode(hex(uint8Array), "utf-8");
    }
  }

  function findKuwoHeaderEnd(bytes) {
    for (let i = 0; i < bytes.length - 3; i++) {
      if (
        bytes[i] === 0x0d &&
        bytes[i + 1] === 0x0a &&
        bytes[i + 2] === 0x0d &&
        bytes[i + 3] === 0x0a
      ) {
        return i + 4;
      }
    }
    return -1;
  }

  function decodeKuwoNewLyricPayload(buffer, isGetLyricx) {
    const payloadBytes = normalizeBinaryData(buffer);
    const headerEnd = findKuwoHeaderEnd(payloadBytes);
    if (headerEnd < 0) {
      throw new Error("Kuwo lyric header not found");
    }

    const inflated = inflate(payloadBytes.subarray(headerEnd));
    if (!isGetLyricx) {
      return decodeBinaryText(inflated);
    }

    const base64Payload = sdkBytes(inflated).toString("utf8").trim();
    const encrypted = sdkBytes(base64Payload, "base64");
    const key = sdkBytes("yeelion");
    const output = zeroBytes(encrypted.length);

    for (let i = 0; i < encrypted.length; i++) {
      output[i] = encrypted[i] ^ key[i % key.length];
    }

    return decodeBinaryText(output);
  }

  function parseKuwoTimeToSeconds(timeText) {
    const parts = String(timeText || "").split(":");
    let result = 0;
    for (const part of parts) {
      result = result * 60 + parseFloat(part);
    }
    return Number.isFinite(result) ? result : 0;
  }

  function formatWordLrcTimestamp(seconds) {
    let totalMs = Math.max(0, Math.round(seconds * 1000));
    const minutes = Math.floor(totalMs / 60000);
    totalMs -= minutes * 60000;
    const wholeSeconds = Math.floor(totalMs / 1000);
    const ms = totalMs - wholeSeconds * 1000;

    return `[${minutes.toString().padStart(2, "0")}:${wholeSeconds
      .toString()
      .padStart(2, "0")}.${ms.toString().padStart(3, "0")}]`;
  }

  function formatWordTimeTag(seconds) {
    return formatWordLrcTimestamp(seconds).replace("[", "<").replace("]", ">");
  }

  function stripKuwoWordTags(text) {
    return (text || "").replace(kuwoWordTimeReg, "");
  }

  function splitKuwoLyricLines(lines) {
    const lineSet = new Set();
    const mainLines = [];
    const translationLines = [];

    for (const item of lines) {
      if (lineSet.has(item.time)) {
        if (mainLines.length < 2) {
          continue;
        }
        const translationItem = mainLines.pop();
        translationItem.time = mainLines[mainLines.length - 1].time;
        translationLines.push(translationItem);
        mainLines.push(item);
      } else {
        mainLines.push(item);
        lineSet.add(item.time);
      }
    }

    return {
      mainLines,
      translationLines,
    };
  }

  function parseKuwoRichLyric(rawLyric) {
    const tags = [];
    const lines = [];

    for (const rawLine of String(rawLyric || "").split(/\r\n|\r|\n/)) {
      const line = rawLine.trim();
      if (!line) {
        continue;
      }

      const timeMatch = kuwoLyricLineReg.exec(line);
      if (timeMatch) {
        let time = timeMatch[1];
        if (/\.\d\d$/.test(time)) {
          time += "0";
        }
        lines.push({
          time,
          text: line.slice(timeMatch[0].length).trim(),
        });
        continue;
      }

      if (kuwoLyricTagReg.test(line)) {
        tags.push(line);
      }
    }

    const { mainLines, translationLines } = splitKuwoLyricLines(lines);
    return {
      tags,
      mainLines,
      translationLines,
    };
  }

  function resolveKuwoWordTiming(rawStart, rawEnd, offset1, offset2) {
    const startBase = Math.max(1, offset1 || 1);
    const endBase = Math.max(1, offset2 || 1);
    const startValue = Number(rawStart);
    const endValue = Number(rawEnd);

    let startMs = Math.abs((startValue + endValue) / (startBase * 2));
    let endMs = Math.abs((startValue - endValue) / (endBase * 2)) + startMs;

    if (!Number.isFinite(startMs)) {
      startMs = 0;
    }
    if (!Number.isFinite(endMs)) {
      endMs = startMs + 1;
    }

    startMs = Math.max(0, startMs);
    endMs = Math.max(startMs + 1, endMs);

    return {
      startMs,
      endMs,
    };
  }

  function convertKuwoLineToWordLrc(line, offset1, offset2) {
    const matches = Array.from((line.text || "").matchAll(kuwoWordTimeReg));
    if (!matches.length) {
      return `${formatWordLrcTimestamp(parseKuwoTimeToSeconds(line.time))}${stripKuwoWordTags(line.text)}`;
    }

    const lineStartSeconds = parseKuwoTimeToSeconds(line.time);
    const words = [];

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const nextIndex = i + 1 < matches.length ? matches[i + 1].index : line.text.length;
      const text = line.text.slice(match.index + match[0].length, nextIndex);
      if (!text) {
        continue;
      }

      const timing = resolveKuwoWordTiming(match[1], match[2], offset1, offset2);
      if (words.length > 0 && timing.startMs < words[words.length - 1].endMs) {
        words[words.length - 1].endMs = timing.startMs;
      }

      words.push({
        text,
        startMs: timing.startMs,
        endMs: timing.endMs,
      });
    }

    if (!words.length) {
      return `${formatWordLrcTimestamp(lineStartSeconds)}${stripKuwoWordTags(line.text)}`;
    }

    const parts = words.map(
      (word) => `${formatWordTimeTag(lineStartSeconds + word.startMs / 1000)}${word.text}`,
    );
    parts.push(formatWordTimeTag(lineStartSeconds + words[words.length - 1].endMs / 1000));
    return `${formatWordLrcTimestamp(lineStartSeconds)}${parts.join("")}`;
  }

  function buildKuwoWordLyric(rawLyric) {
    const parsed = parseKuwoRichLyric(rawLyric);
    let offset1 = 1;
    let offset2 = 1;

    const kuwoTag = parsed.tags.find((tag) => tag.startsWith("[kuwo:"));
    if (kuwoTag) {
      const match = kuwoTag.match(/\[kuwo:\s*([0-7]+)\s*\]/i);
      if (match) {
        const value = parseInt(match[1], 8);
        const nextOffset1 = Math.trunc(value / 10);
        const nextOffset2 = Math.trunc(value % 10);
        if (nextOffset1 > 0 && nextOffset2 > 0) {
          offset1 = nextOffset1;
          offset2 = nextOffset2;
        }
      }
    }

    const outputTags = parsed.tags.filter((tag) => !tag.startsWith("[kuwo:"));
    const rawLines = parsed.mainLines.map((line) =>
      convertKuwoLineToWordLrc(line, offset1, offset2),
    );
    const translationLines = parsed.translationLines.map(
      (line) =>
        `${formatWordLrcTimestamp(parseKuwoTimeToSeconds(line.time))}${stripKuwoWordTags(line.text)}`,
    );

    return {
      rawLrc: [...outputTags, ...rawLines].join("\n"),
      translation: translationLines.length
        ? [...outputTags, ...translationLines].join("\n")
        : undefined,
    };
  }

  function buildParams(id, isGetLyricx) {
    try {
      let params = `user=12345,web,web,web&requester=localhost&req=1&rid=MUSIC_${id}`;
      if (isGetLyricx) params += "&lrcx=1";

      const key = "yeelion";
      const keyLen = key.length;

      const keyBytes = sdkBytes(key);
      const paramsBytes = sdkBytes(params);

      const output = new Uint8Array(paramsBytes.length);
      for (let i = 0; i < paramsBytes.length; i++) {
        output[i] = paramsBytes[i] ^ keyBytes[i % keyLen];
      }

      if (typeof btoa !== "undefined") {
        return btoa(String.fromCharCode.apply(null, output));
      } else if (true) {
        return sdkBytes(output).toString("base64");
      } else {
        const base64Chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        let result = "";
        for (let i = 0; i < output.length; i += 3) {
          const a = output[i];
          const b = i + 1 < output.length ? output[i + 1] : 0;
          const c = i + 2 < output.length ? output[i + 2] : 0;

          result += base64Chars[(a >> 2) & 0x3f];
          result += base64Chars[((a << 4) | (b >> 4)) & 0x3f];
          result += i + 1 < output.length ? base64Chars[((b << 2) | (c >> 6)) & 0x3f] : "=";
          result += i + 2 < output.length ? base64Chars[c & 0x3f] : "=";
        }
        return result;
      }
    } catch (error) {
      sdk.log.error("[酷我] buildParams 失败:", error);
      throw error;
    }
  }

  async function searchMusic(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          client: "kt",
          all: query,
          pn: page - 1,
          rn: pageSize,
          uid: 2574109560,
          ver: "kwplayer_ar_8.5.4.2",
          vipver: 1,
          ft: "music",
          cluster: 0,
          strategy: 2012,
          encoding: "utf8",
          rformat: "json",
          vermerge: 1,
          mobi: 1,
        },
      })
    ).data;
    const songs = res.abslist.map(formatMusicItem);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: songs,
    };
  }

  async function searchAlbum(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          all: query,
          ft: "album",
          itemset: "web_2013",
          client: "kt",
          pn: page - 1,
          rn: pageSize,
          rformat: "json",
          encoding: "utf8",
          pcjson: 1,
        },
      })
    ).data;
    const albums = res.albumlist.map(formatAlbumItem);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: albums,
    };
  }

  async function searchArtist(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          all: query,
          ft: "artist",
          itemset: "web_2013",
          client: "kt",
          pn: page - 1,
          rn: pageSize,
          rformat: "json",
          encoding: "utf8",
          pcjson: 1,
        },
      })
    ).data;
    const artists = res.abslist.map(formatArtistItem);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: artists,
    };
  }

  async function searchMusicSheet(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          all: query,
          ft: "playlist",
          itemset: "web_2013",
          client: "kt",
          pn: page - 1,
          rn: pageSize,
          rformat: "json",
          encoding: "utf8",
          pcjson: 1,
        },
      })
    ).data;
    const musicSheets = res.abslist.map(formatMusicSheet);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: musicSheets,
    };
  }

  async function searchLyric(query, page) {
    const res = await searchMusic(query, page);
    return {
      isEnd: res.isEnd,
      data: res.data,
    };
  }

  function parseKuwoMvResponse(payload) {
    if (typeof payload !== "string") return {};

    return payload.split(/\r?\n/).reduce((result, line) => {
      const separatorIndex = line.indexOf("=");
      if (separatorIndex <= 0) return result;

      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim();
      if (key) result[key] = value;
      return result;
    }, {});
  }

  function getKuwoMvId(musicItem) {
    const candidates = [musicItem?.mvId, musicItem?.mv, musicItem?.mvid, musicItem?.mvVid];
    for (const candidate of candidates) {
      const value = normalizeKuwoMvId(candidate);
      if (value) return value;
    }
    return null;
  }

  function getKuwoSongId(musicItem) {
    const candidate =
      musicItem?.mvSongId ||
      musicItem?.songId ||
      (typeof musicItem?.id === "string" ? musicItem.id.replace(/^MUSIC_/, "") : musicItem?.id);
    if (typeof candidate !== "string" && typeof candidate !== "number") return null;
    const value = String(candidate).trim();
    return value && value !== "0" ? value : null;
  }

  async function requestKuwoMvSourceByVid(mvId, musicItem, videoQuality) {
    const normalizedQuality = String(videoQuality || "1080p")
      .trim()
      .toLowerCase();
    const requestQuality =
      KUWO_MV_REQUEST_QUALITY[normalizedQuality] || KUWO_MV_REQUEST_QUALITY["1080p"];
    const response = await httpGet(KUWO_MV_API, {
      params: {
        f: "web",
        prod: "kwplayer_ar_12.1.6.0",
        corp: "kuwo",
        newver: 3,
        vipver: "12.1.6.0",
        source: "kwplayer_ar_12.1.6.0_40.apk",
        p2p: 1,
        approval: false,
        allpay: 1,
        notrace: 0,
        vipMode: 0,
        type: "get_url_by_vid",
        vid: mvId,
        quality: requestQuality,
        secureScreen: 1,
        short_mv: 1,
        p2pid: 1,
        h265: 1,
      },
      headers: {
        "User-Agent": KUWO_MV_USER_AGENT,
        "Accept-Encoding": "gzip",
      },
      timeout: 20000,
      transformResponse: [(value) => value],
    });
    const source = parseKuwoMvResponse(response.data);
    if (!source.url) return null;

    const responseQuality = String(source.quality || requestQuality)
      .trim()
      .toUpperCase()
      .replace(/^S(?=MP4)/, "");
    const actualQuality =
      KUWO_MV_RESPONSE_QUALITY[responseQuality] || responseQuality || normalizedQuality;
    const bitrateKbps = Number(source.bitrate);

    return {
      // 应用内视频代理负责加载接口返回的 HTTP CDN 地址，避免区域节点 HTTPS 握手失败。
      url: source.url,
      headers: {
        Referer: "https://kuwo.cn/",
        "User-Agent": KUWO_MV_USER_AGENT,
      },
      userAgent: KUWO_MV_USER_AGENT,
      videoQuality: actualQuality,
      mimeType: String(source.format).toLowerCase() === "mp4" ? "video/mp4" : undefined,
      bitrate: Number.isFinite(bitrateKbps) && bitrateKbps > 0 ? bitrateKbps * 1000 : undefined,
      availableVideoQualities: [
        {
          key: actualQuality,
          label: actualQuality,
          height: { "240p": 240, "360p": 360, "480p": 480, "720p": 720, "1080p": 1080 }[
            actualQuality
          ],
          mimeType: "video/mp4",
        },
      ],
      duration: Number(musicItem.duration) > 0 ? Number(musicItem.duration) : undefined,
    };
  }

  async function requestKuwoLegacyMvSource(songId, musicItem) {
    if (!songId) return null;
    const response = await httpGet("https://kuwo.cn/api/v1/www/music/playUrl", {
      params: {
        mid: songId,
        type: "mv",
        httpsStatus: 1,
      },
      headers: KUWO_MV_HEADERS,
      timeout: 20000,
    });
    const url = response.data?.data?.url;
    if (!url) return null;

    return {
      url: String(url),
      headers: {
        Referer: "https://kuwo.cn/",
        "User-Agent": KUWO_MV_HEADERS["User-Agent"],
      },
      userAgent: KUWO_MV_HEADERS["User-Agent"],
      videoQuality: "360p",
      mimeType: "video/mp4",
      availableVideoQualities: [
        {
          key: "360p",
          label: "360p",
          height: 360,
          mimeType: "video/mp4",
        },
      ],
      duration: Number(musicItem.duration) > 0 ? Number(musicItem.duration) : undefined,
    };
  }

  async function getMvSource(musicItem, videoQuality = "1080p") {
    const mvId = getKuwoMvId(musicItem);
    const songId = getKuwoSongId(musicItem);
    if (!mvId && !songId) return null;

    if (mvId) {
      try {
        const source = await requestKuwoMvSourceByVid(mvId, musicItem, videoQuality);
        if (source) return source;
      } catch (error) {
        sdk.log.error(`[酷我] 通过 VID 获取 MV 播放源错误: ${error.message}`);
      }
    }

    try {
      return await requestKuwoLegacyMvSource(songId, musicItem);
    } catch (error) {
      sdk.log.error(`[酷我] 获取 MV 备用播放源错误: ${error.message}`);
      return null;
    }
  }

  async function getMusicInfo(musicBase) {
    const identity = musicBase.id ?? musicBase.rid;
    const rid = String(identity ?? "").replace(/^MUSIC_/, "");
    if (!/^\d+$/.test(rid)) return null;

    const details = await getKuwoBatchDetails([rid]);
    const info = details.get(rid);
    // A pay authorization row can contain only id/audio/token; it is not song metadata.
    const name = info?.name || info?.songName;
    if (!info || typeof name !== "string" || !name.trim()) return null;
    const minfo = info.N_MINFO ?? info.n_minfo ?? info.MINFO ?? info.minfo;
    const qualities = typeof minfo === "string"
      ? parseKuWoQualityInfo(minfo.replace(/(^|;)(?=bitrate:)/g, "$1level:0,"))
      : {};
    const mvId = normalizeKuwoMvId(info.mvpayinfo?.vid ?? info.MVID ?? info.mvid ?? info.mkvrid ?? musicBase.mvId ?? musicBase.mv);
    return withKuwoArtists({
      id: identity,
      title: sdk.text.decodeHtml(name),
      album: sdk.text.decodeHtml(info.album || ""),
      albumId: info.albumid ?? info.albumId,
      artwork: (info.albumPic ?? info.albumpic ?? info.pic ?? musicBase.artwork ?? "").replace(/\/120\//, "/500/"),
      duration: getDurationSeconds(info),
      qualities,
      nMInfo: typeof minfo === "string" ? minfo : undefined,
      formats: info.formats,
      mv: mvId,
      mvId,
      mvSongId: rid,
      mvArtwork: info.MVPIC || info.hts_MVPIC || musicBase.mvArtwork,
    }, sdk.text.decodeHtml(info.artist || ""), info.artistid ?? info.artistId, "",
       info.allartistid || info.ALLARTISTID || info.aartistid);
  }

  async function getLyric(musicItem) {
    const songId = musicItem.id;

    // 优先尝试逐字歌词（lrcx=1）
    try {
      const richParams = buildParams(songId, true);
      const res = await httpGet(`http://newlyric.kuwo.cn/newlyric.lrc?${richParams}`, {
        responseType: "arraybuffer",
        timeout: 10000,
      });

      const decodedLyric = decodeKuwoNewLyricPayload(res.data, true);
      const richLyric = buildKuwoWordLyric(decodedLyric);
      if (richLyric.rawLrc && /\[\d{2}:\d{2}\.\d{3}\]/.test(richLyric.rawLrc)) {
        return richLyric;
      }
    } catch (error) {
      sdk.log.error(`[酷我] 新歌词逐字接口获取失败: ${error.message}`);
    }

    // 回退到普通歌词（lrcx=0）
    try {
      const plainParams = buildParams(songId, false);
      const res = await httpGet(`http://newlyric.kuwo.cn/newlyric.lrc?${plainParams}`, {
        responseType: "arraybuffer",
        timeout: 10000,
      });

      const decodedLyric = decodeKuwoNewLyricPayload(res.data, false);
      if (decodedLyric && /\[\d{2}:\d{2}/.test(decodedLyric)) {
        return { rawLrc: decodedLyric };
      }
    } catch (error) {
      sdk.log.error(`[酷我] 新歌词普通接口获取失败: ${error.message}`);
    }

    // 最后回退到旧歌词接口
    try {
      const res = (
        await httpGet("http://m.kuwo.cn/newh5/singles/songinfoandlrc", {
          params: {
            musicId: songId,
            httpStatus: 1,
          },
        })
      ).data;

      if (res.status === 200 && res.data && res.data.lrclist) {
        const list = res.data.lrclist;

        if (!list || list.length === 0) return { rawLrc: "" };

        const lrcInfo = sortLrcArr(list);

        return {
          rawLrc: transformLrc(lrcInfo.lrc),
          translation: lrcInfo.lrcT.length > 0 ? transformLrc(lrcInfo.lrcT) : undefined,
        };
      }
    } catch (error) {
      sdk.log.error(`[酷我] 旧歌词接口获取失败: ${error.message}`);
    }

    return { rawLrc: "" };
  }

  async function getAlbumInfo(albumItem) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          pn: 0,
          rn: 100,
          albumid: albumItem.id,
          stype: "albuminfo",
          sortby: 0,
          alflac: 1,
          show_copyright_off: 1,
          pcmp4: 1,
          encoding: "utf8",
          plat: "pc",
          thost: "search.kuwo.cn",
          vipver: "MUSIC_9.1.1.2_BCS2",
          devid: "38668888",
          newver: 1,
          pcjson: 1,
        },
      })
    ).data;
    const songs = res.musiclist.map((_) => {
      var _a;

      const qualities = parseKuWoQualityInfo(_.n_minfo || _.N_MINFO);
      const normalizedQualities = ensureQualities(qualities);
      const singerList = buildKuwoSingerList(
        _.artist,
        _.artistid,
        "",
        _.allartistid || _.ALLARTISTID || _.aartistid,
      );

      return {
        id: _.id,
        artwork: (_a = albumItem.artwork) !== null && _a !== void 0 ? _a : res.img,
        title: sdk.text.decodeHtml(_.name || ""),
        artist: joinKuwoArtistNames(singerList, _.artist),
        singerList,
        album: sdk.text.decodeHtml(_.album || ""),
        albumId: albumItem.id,
        artistId: singerList[0]?.id || _.artistid,
        formats: _.formats,
        duration: getDurationSeconds(_),
        qualities: normalizedQualities,
        nMInfo: _.n_minfo || _.N_MINFO,
      };
    });
    return {
      musicList: songs,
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

  async function getArtistMusicWorks(artistItem, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          pn: page - 1,
          rn: pageSize,
          artistid: artistItem.id,
          stype: "artist2music",
          sortby: 0,
          alflac: 1,
          show_copyright_off: 1,
          pcmp4: 1,
          encoding: "utf8",
          plat: "pc",
          thost: "search.kuwo.cn",
          vipver: "MUSIC_9.1.1.2_BCS2",
          devid: "38668888",
          newver: 1,
          pcjson: 1,
        },
      })
    ).data;
    const songs = res.musiclist.map((_) => {
      const qualities = parseKuWoQualityInfo(_.n_minfo || _.N_MINFO);
      const normalizedQualities = ensureQualities(qualities);

      return withKuwoArtists(
        {
          id: _.musicrid,
          artwork: artworkShort2Long(_.web_albumpic_short),
          title: sdk.text.decodeHtml(_.name || ""),
          album: sdk.text.decodeHtml(_.album || ""),
          albumId: _.albumid,
          formats: _.formats,
          duration: getDurationSeconds(_),
          qualities: normalizedQualities,
          nMInfo: _.n_minfo || _.N_MINFO,
        },
        _.artist,
        _.artistid,
        "",
        _.allartistid || _.ALLARTISTID || _.aartistid,
      );
    });
    return {
      isEnd: (+res.pn + 1) * pageSize >= +res.total,
      artistItem: artistWorksItem(artistItem, "music", res.total),
      data: songs,
    };
  }

  async function getArtistAlbumWorks(artistItem, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          pn: page - 1,
          rn: pageSize,
          artistid: artistItem.id,
          stype: "albumlist",
          sortby: 1,
          alflac: 1,
          show_copyright_off: 1,
          pcmp4: 1,
          encoding: "utf8",
          plat: "pc",
          thost: "search.kuwo.cn",
          vipver: "MUSIC_9.1.1.2_BCS2",
          devid: "38668888",
          newver: 1,
          pcjson: 1,
        },
      })
    ).data;
    const albums = res.albumlist.map(formatAlbumItem);
    return {
      isEnd: (+res.pn + 1) * pageSize >= +res.total,
      artistItem: artistWorksItem(artistItem, "album", res.total),
      data: albums,
    };
  }

  async function getArtistInfo(artistItem = {}) {
    const id = String(artistItem.id || artistItem.artistId || "");
    if (!/^[1-9]\d*$/.test(id)) return artistItem;
    const response = await httpGet("https://search.kuwo.cn/r.s", {
      params: { stype: "artistinfo", artistid: id, pcjson: 1, encoding: "utf8" }, timeout: 10000,
    });
    const raw = response.data;
    if (!raw || typeof raw !== "object" || typeof raw.name !== "string") {
      throw new Error("Provider artist details unavailable");
    }
    const avatar = artistPicShort2Long(raw.pic) || artistItem.avatar || "";
    return { ...artistItem, id, name: sdk.text.decodeHtml(raw.name || artistItem.name || ""), avatar,
      ...artistWorksItem({}, "music", raw.musicnum),
      ...artistWorksItem({}, "album", raw.albumnum),
    };
  }

  async function getArtistWorks(artistItem, page, type) {
    if (type === "music") {
      return getArtistMusicWorks(artistItem, page);
    } else if (type === "album") {
      return getArtistAlbumWorks(artistItem, page);
    }
  }

  // 新接口 - pl3_getlist (完整数据：音质+封面)
  async function getMusicSheetResponseByIdV2(id, page, pagesize = 80) {
    const timestamp = Math.floor(Date.now() / 1000);
    const uid = Math.floor(Math.random() * 100000000);
    const sid = Math.floor(Math.random() * 100000000);
    const devid = Math.floor(Math.random() * 100000000);
    const sig = Math.floor(Math.random() * 2000000000);

    return (
      await httpGet(`http://nplserver.kuwo.cn/pl.svc`, {
        params: {
          op: "pl3_getlist",
          pid: id,
          pn: page - 1,
          rn: pagesize,
          encode: "utf-8",
          plat: "pc",
          corp: "kuwo",
          uid: uid,
          sid: sid,
          devid: devid,
          prod: "MUSIC_9.6.0.0_W1",
          ttime: timestamp,
          sig: sig,
          source: "kwmusic_web_1.exe",
        },
      })
    ).data;
  }

  // 老接口 - getlistinfo (兼容旧版，数据不全)
  async function getMusicSheetResponseById(id, page, pagesize = 50) {
    return (
      await httpGet(`https://nplserver.kuwo.cn/pl.svc`, {
        params: {
          op: "getlistinfo",
          pid: id,
          pn: page - 1,
          rn: pagesize,
          encode: "utf8",
          keyset: "pl2012",
          vipver: "MUSIC_9.1.1.2_BCS2",
          newver: 1,
        },
      })
    ).data;
  }

  async function importMusicSheet(urlLike) {
    if (isDailyUrl(urlLike)) {
      const result = await readDailyMusicSheet(urlLike);
      return { ...result.sheetItem, musicList: result.musicList };
    }
    if (isDailySheet(urlLike)) {
      const result = await getMusicSheetInfo({ id: "kw-daily" }, 1);
      return { ...result.sheetItem, musicList: result.musicList };
    }
    var _a, _b, _c, _d, _e;
    let id;
    let fullUrl = null;
    let isNewApiUrl = false;

    // 优先匹配完整的 pl3_getlist URL（包含所有认证参数）
    if (!id && urlLike.includes('nplserver.kuwo.cn/pl.svc') && urlLike.includes('op=pl3_getlist')) {
      const match = urlLike.match(/[?&]pid=(\d+)/);
      if (match) {
        id = match[1];
        fullUrl = urlLike;
        isNewApiUrl = true;
      }
    }

    // 匹配老接口 URL 或其他 nplserver URL
    if (!id) {
      id =
        (_a = urlLike.match(/nplserver\.kuwo\.cn\/pl\.svc\?.*[?&]pid=(\d+)/)) ===
          null || _a === void 0
          ? void 0
          : _a[1];
    }

    // 修正原有的正则（www/kuwo 改为 www\.kuwo）
    if (!id) {
      id =
        (_b = urlLike.match(
          /https?:\/\/(?:www\.|m\.)kuwo\.cn\/(?:newh5app\/)?playlist_detail\/(\d+)(?=[/?#]|$)/i
        )) === null || _b === void 0
          ? void 0
          : _b[1];
    }

    if (!id) {
      id =
        (_c = urlLike.match(/https?:\/\/m\.kuwo\.cn\/h5app\/playlist\/(\d+)/)) ===
          null || _c === void 0
          ? void 0
          : _c[1];
    }

    if (!id) {
      id =
        (_d = urlLike.match(/^\s*(\d+)\s*$/)) === null || _d === void 0
          ? void 0
          : _d[1];
    }

    if (!id) {
      return;
    }

    let page = 1;
    let totalPage = Infinity;
    const pageSignatures = new Set();
    let musicList = [];
    let sheetInfo = null;

    // 如果用户提供了完整的 pl3_getlist URL，直接使用（优先）
    let useNewApi = isNewApiUrl;
    let userProvidedUrl = fullUrl;

    while (page <= totalPage) {
      if (page > 10000) throw new Error("[酷我] 歌单分页超出合理范围，请重试");
      try {
        let data;

        if (useNewApi && userProvidedUrl) {
          // Preserve the first account URL verbatim; only advance pn on later pages.
          const setPage = (source, key, value) => {
            const expression = new RegExp("([?&])" + key + "=[^&#]*");
            return expression.test(source)
              ? source.replace(expression, (_, separator) => separator + key + "=" + value)
              : source.replace(/(#.*)?$/, (_, fragment) => (source.includes("?") ? "&" : "?") + key + "=" + value + (fragment || ""));
          };
          const requestUrl = page === 1 ? userProvidedUrl : setPage(userProvidedUrl, "pn", String(page - 1));
          data = (await httpGet(requestUrl)).data;
        } else if (useNewApi) {
          // 回退：自己生成参数
          data = await getMusicSheetResponseByIdV2(id, page, 80);
        } else {
          // 老接口
          data = await getMusicSheetResponseById(id, page, 80);
        }

        // 新接口错误处理
        if (useNewApi && data.errcode !== 0) {
          if (isNewApiUrl) throw new Error("[Kuwo] This account playlist link is unavailable; refresh its link in Kuwo and retry");
          sdk.log.debug('[酷我] 新接口失败，回退到老接口');
          useNewApi = false;
          userProvidedUrl = null;
          page = 1;
          musicList = [];
          sheetInfo = null;
          totalPage = Infinity;
          pageSignatures.clear();
          continue;
        }

        // 新接口从 data.info 中取数据
        const responseData = useNewApi ? data.info : data;
        if (Array.isArray(responseData?.songlist) && !Array.isArray(responseData.musiclist || responseData.musicList)) {
          throw new Error("[Kuwo] This is a radio collection; use a music playlist link instead");
        }
        if (!responseData || !Array.isArray(responseData.musiclist || responseData.musicList)) {
          throw new Error('[酷我] 歌单分页数据异常');
        }
        if (!sheetInfo) {
          sheetInfo = responseData.playlistinfo || responseData.playlistInfo || responseData;
        }
        const songs = responseData.musiclist || responseData.musicList;
        const total = Number(responseData.total);
        const nativePages = Number(data.pagenum);
        if (useNewApi && Number.isSafeInteger(nativePages) && nativePages >= 1) {
          totalPage = nativePages;
          if (data.pn != null && Number(data.pn) !== page - 1) throw new Error("[Kuwo] Playlist pagination changed; retry the import");
        } else {
          totalPage = Number.isFinite(total) && total >= 0 ? Math.ceil(total / 80) : Infinity;
        }
        const signature = JSON.stringify(songs.map(song => song.id ?? song.musicrid ?? song.MUSICRID));
        if (songs.length && pageSignatures.has(signature)) throw new Error('[酷我] 歌单分页重复');
        pageSignatures.add(signature);
        if (!songs.length && page <= totalPage && totalPage !== Infinity) throw new Error('[酷我] 歌单分页提前结束');
        if (totalPage === Infinity && songs.length < 80) totalPage = page;

        musicList = musicList.concat(
          songs.map((_) => {
            const qualities = parseKuWoQualityInfo(_.N_MINFO || _.n_minfo);
            const normalizedQualities = ensureQualities(qualities);

            return withKuwoArtists(
              {
                id: String(_.id || _.musicrid || _.MUSICRID || "").replace(/^MUSIC_/, ""),
                artwork: _.albumpic
                  ? _.albumpic.replace('/120/', '/500/')
                  : artworkShort2Long(_.web_albumpic_short),
                title: sdk.text.decodeHtml(_.name || _.FSONGNAME || ""),
                album: sdk.text.decodeHtml(_.album || _.FALBUM || ""),
                albumId: _.albumid,
                formats: _.formats,
                duration: getDurationSeconds(_),
                qualities: normalizedQualities,
                nMInfo: _.N_MINFO || _.n_minfo,
              },
              _.artist || _.FARTIST,
              _.artistid,
              "",
              _.allartistid || _.ALLARTISTID || _.aartistid
            );
          })
        );
      } catch (error) {
        // 新接口失败，回退到老接口
        if (useNewApi) {
          if (isNewApiUrl) throw new Error(String(error?.message || "").startsWith("[Kuwo]") ? error.message : "[Kuwo] Account playlist import could not complete; refresh its link and retry");
          sdk.log.debug('[酷我] 新接口异常，回退到老接口:', error.message);
          useNewApi = false;
          userProvidedUrl = null;
          page = 1;
          musicList = [];
          sheetInfo = null;
          totalPage = Infinity;
          pageSignatures.clear();
          continue;
        }
        throw error;
      }

      ++page;
    }

    if (musicList.some(song => !/^\d+$/.test(song.id))) throw new Error("[Kuwo] Playlist contains an invalid track identity; retry the import");
    const uniqueMusicList = [...new Map(musicList.map(song => [song.id, song])).values()];

    return {
      id: String(sheetInfo?.id || sheetInfo?.pid || id),
      title: sdk.text.decodeHtml(sheetInfo?.name || sheetInfo?.title || ""),
      artwork: sheetInfo?.pic || sheetInfo?.image || sheetInfo?.cover || sheetInfo?.pic300,
      artist: sheetInfo?.uname || sheetInfo?.username || sheetInfo?.userName || sheetInfo?.nickname || "",
      description: sdk.text.decodeHtml(sheetInfo?.info || sheetInfo?.intro || sheetInfo?.description || ""),
      worksNum: Number(sheetInfo?.total) || musicList.length,
      playCount: Number(sheetInfo?.playcnt || sheetInfo?.playCount) || 0,
      musicList: await enrichKuwoMusicItems(uniqueMusicList),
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

  function getMusicSheetInfo(sheet, page) {
    if (isDailySheet(sheet?.id)) {
      if (page > 1) return Promise.resolve({ isEnd: true, musicList: [] });
      return loadDailyMusicSheet();
    }
    return getMusicSheetResponseById(sheet.id, page, pageSize).then((res) => {
      return enrichKuwoMusicItems(res.musiclist.map(formatKuwoPlaylistItem)).then((musicList) => {
        return {
          isEnd: page * pageSize >= res.total,
          sheetItem: playlistSheetItem(sheet, res.total),
          musicList: musicList,
        };
      });
    });
  }

  async function getRecommendSheetTags() {
    const res = (
      await httpGet(
        `https://wapi.kuwo.cn/api/pc/classify/playlist/getTagList?cmd=rcm_keyword_playlist&user=0&prod=kwplayer_pc_9.0.5.0&vipver=9.0.5.0&source=kwplayer_pc_9.0.5.0&loginUid=0&loginSid=0&appUid=76039576`,
      )
    ).data.data;
    const data = res
      .map((group) => ({
        title: group.name,
        data: group.data.map((_) => ({
          id: _.id,
          digest: _.digest,
          title: _.name,
        })),
      }))
      .filter((item) => item.data.length);
    const pinned = [
      {
        id: "1848",
        title: "翻唱",
        digest: "10000",
      },
      {
        id: "621",
        title: "网络",
        digest: "10000",
      },
      {
        title: "伤感",
        digest: "10000",
        id: "146",
      },
      {
        title: "欧美",
        digest: "10000",
        id: "35",
      },
    ];
    return {
      data,
      pinned,
    };
  }

  // Zone feeds mix albums, artists and ads with stale playlist links.
  // Probe one row only for these feeds. Ordinary category pages carry counts.
  async function zonePlaylists(groups, position, limit) {
    const seen = new Set();
    const cards = [];
    for (const group of groups) {
      for (const item of group.list || []) {
        const id = String(item?.id || "");
        if (!/^[1-9]\d*$/.test(id) || seen.has(id)) continue;
        if (!item.type && String(item.digest) !== "8") continue;
        if (item.type && item.type !== "songlist") continue;
        seen.add(id);
        cards.push(item);
      }
    }
    const data = [];
    let failures = 0;
    // The zone endpoint returns every card at once. Resume at the next
    // unexamined card, even when some links were removed upstream.
    let index = position - 1;
    const target = Math.min(limit, 20);
    while (index < cards.length && data.length < target) {
      const slice = cards.slice(index, index + Math.min(4, target - data.length));
      index += slice.length;
      const batch = await Promise.all(slice.map(async (item) => {
        let info;
        try {
          info = await getMusicSheetResponseById(item.id, 1, 1);
        } catch (_) {
          failures++;
          return null;
        }
        if (String(info?.id) !== String(item.id) || !info.musiclist?.length) return null;
        return playlistSheetItem({
          id: item.id,
          title: info.title || item.name,
          artist: info.uname || item.uname || "",
          artwork: item.img || info.pic,
          playCount: info.listencnt || 0,
          createUserId: info.uid || 0,
        }, info.total);
      }));
      data.push(...batch.filter(Boolean));
    }
    if (!data.length && failures) throw new Error("酷我歌单暂时无法加载，请重试");
    return { data, isEnd: index >= cards.length, nextZonePosition: index + 1 };
  }

  async function getRecommendSheetsByTag(tag = {}, page, limit) {
    const pageSize = 20;
    let res;
    if (tag.id) {
      if (String(tag.digest) === "10000") {
        res = (
          await httpGet(
            `https://wapi.kuwo.cn/api/pc/classify/playlist/getTagPlayList?loginUid=0&loginSid=0&appUid=76039576&pn=${
              page - 1
            }&id=${tag.id}&rn=${pageSize}`,
          )
        ).data.data;
      } else {
        const groups = (
          await httpGet(
            `https://mobileinterfaces.kuwo.cn/er.s?type=get_pc_qz_data&f=web&id=${tag.id}&prod=pc`,
          )
        ).data;
        return zonePlaylists(groups, page, limit);
      }
    } else {
      res = (
        await httpGet(
          `https://wapi.kuwo.cn/api/pc/classify/playlist/getRcmPlayList?loginUid=0&loginSid=0&appUid=76039576&&pn=${
            page - 1
          }&rn=${pageSize}&order=hot`,
        )
      ).data.data;
    }
    const isEnd = page * pageSize >= res.total;
    return {
      isEnd,
      data: res.data.map((_) => ({
        title: _.name,
        artist: _.uname,
        id: _.id,
        artwork: _.img,
        playCount: _.listencnt,
        createUserId: _.uid,
      })),
    };
  }

  async function getTopLists() {
    const result = (await httpGet("http://wapi.kuwo.cn/api/pc/bang/list")).data.child;
    return result.map((e) => ({
      title: e.disname,
      data: e.child.map((_) => {
        var _a, _b;
        return {
          id: _.sourceid,
          coverImg:
            (_b = (_a = _.pic5) !== null && _a !== void 0 ? _a : _.pic2) !== null && _b !== void 0
              ? _b
              : _.pic,
          title: _.name,
          description: _.intro,
        };
      }),
    }));
  }

  async function getTopListDetail(topListItem, page = 1) {
    const sourceSize = 100;
    const { data } = await httpGet("https://kbangserver.kuwo.cn/ksong.s", {
      params: {
        from: "pc", fmt: "json", pn: page - 1, rn: sourceSize,
        type: "bang", data: "content", id: topListItem.id,
        show_copyright_off: 0, pcmp4: 1, isbang: 1, userid: 0, httpStatus: 1,
      },
    });
    if (!Array.isArray(data?.musiclist) || data.musiclist.length > sourceSize) {
      throw new Error("Kuwo chart response is unavailable; retry this chart");
    }
    const total = playlistSheetItem({}, data.num).worksNum;
    const offset = (page - 1) * sourceSize;
    if (total != null && data.musiclist.length !== Math.min(sourceSize, Math.max(0, total - offset))) {
      throw new Error("Kuwo chart page is incomplete; retry this chart");
    }
    const musicList = await enrichKuwoMusicItems(data.musiclist.map(formatKuwoPlaylistItem));
    return {
      musicList,
      isEnd: total == null ? data.musiclist.length < sourceSize : offset + data.musiclist.length >= total,
      ...(total == null ? {} : { total }),
      sheetItem: playlistSheetItem({ ...topListItem }, total),
    };
  }

  async function getMusicComments(musicItem, page = 1, request = {}) {
    if (typeof request === "string") request = { sort: request };
    const sort = commentSort(request.sort);
    const root = commentRoot(musicItem, request.replyContext);
    const pageSize = 20;
    const state = pageState(request.cursor);
    const finish = result => result;

    const res = await httpGet("https://ncomment.kuwo.cn/com.s", { params: {
      f: "web", type: root ? "get_child_comment" : sort === "hot" ? "get_rec_comment" : "get_comment", aapiver: 1,
      prod: "kwplayer_ar_10.5.2.0", digest: 15, sid: musicItem.id, start: pageSize * (page - 1), msgflag: 1, count: pageSize, newver: 3, uid: 0,
      ...(root ? { pcid: root } : {}),
    }, headers: { "User-Agent": "Dalvik/2.1.0 (Linux; U; Android 9;)" } });
    if (String(res.data?.code) !== "200") throw new Error("Provider comments request failed");
    // The current child endpoint returns ordinary comments; older services expose child_comments directly.
    const rows = root ? res.data.comments || res.data.child_comments : sort === "hot" ? res.data.hot_comments : res.data.comments;
    if (!Array.isArray(rows)) throw new Error("Provider returned malformed comments");
    function format(item, main = false) {
      const result = { id: String(item.id), nickName: item.u_name || "", avatar: item.u_pic, comment: item.msg || "", images: kwCommentImages(item), like: item.like_num,
        createAt: Number(item.time) > 0 ? Number(item.time) * 1000 : null, replies: (item.child_comments || []).map(value => format(value)) };
      const quote = item.parent_comment || item.reply;
      if (quote) { result.quote = format(quote); delete result.quote.replies; }
      return main ? commentMeta(result, musicItem, item.child_comment_count == null ? item.child_comments_count : item.child_comment_count) : result;
    }
    const total = commentCount(root ? res.data.comments_counts == null ? res.data.child_comment_count == null ? res.data.child_comments_count : res.data.child_comment_count : res.data.comments_counts : sort === "hot" ? res.data.hot_comments_counts : res.data.comments_counts);
    return finish({ data: rows.map(item => format(item, !root)), total,
      isEnd: rows.length < pageSize || (total != null && page * pageSize >= total) });

  }

  function getMusicDetailPageUrl(musicItem) {
    const songId = musicItem.songmid || musicItem.mid || musicItem.id;
    return songId ? `http://www.kuwo.cn/play_detail/${songId}` : "";
  }

  async function getHotSearch() {
    const response = await httpGet("https://hotword.kuwo.cn/hotword.s", {
      params: {
        prod: "kwplayer_ar_9.3.0.1",
        corp: "kuwo",
        newver: 2,
        vipver: "9.3.0.1",
        source: "kwplayer_ar_9.3.0.1_40.apk",
        p2p: 1,
        notrace: 0,
        uid: 0,
        plat: "kwplayer_ar",
        rformat: "json",
        encoding: "utf8",
        tabid: 1,
      },
      headers: { "User-Agent": "Dalvik/2.1.0 (Linux; U; Android 9;)" },
      timeout: 10000,
    });
    const body = response.data;
    if (body?.status !== "ok" || !Array.isArray(body.tagvalue)) {
      throw new Error("酷我音乐热搜加载失败，请稍后重试");
    }
    return [
      ...new Set(
        body.tagvalue
          .map((item) => item?.key)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => word.trim()),
      ),
    ].slice(0, 30);
  }

  function getPluginSiteUrl(path) {
    return dailyServerUrl(path, kwVariables());
  }
  function kwVariables() {
    return true ? sdk.settings || {} : {};
  }

  function dailyErrorState(code) {
    return [1001, 1004, 1005].includes(Number(code)) ? "login_required" : "error";
  }
  function isDailySheet(value) {
    return /^kw-daily(?:-\d{4}-\d{2}-\d{2})?$/.test(String(value || "").trim());
  }
  function isDailyUrl(value) {
    if (typeof value !== "string") return false;
    const match = value.match(
      /^https:\/\/wapi\.kuwo\.cn\/openapi\/v1\/recommend\/daily\/main\?([^\s#]{1,4096})$/,
    );
    if (!match) return false;
    try {
      const pairs = match[1].split("&").map((pair) => {
        const split = pair.indexOf("=");
        return [
          decodeURIComponent(pair.slice(0, split)),
          decodeURIComponent(pair.slice(split + 1)),
        ];
      });
      return ["loginUid", "loginSid"].every((key) => {
        const values = pairs.filter((pair) => pair[0] === key);
        return (
          values.length === 1 && /^\d{1,128}$/.test(values[0][1]) && /[1-9]/.test(values[0][1])
        );
      });
    } catch {
      return false;
    }
  }
  function dailyFailure(state) {
    const error = new Error(
      ["login_required", "unconfigured"].includes(state)
        ? "请先连接酷我账号"
        : "每日推荐暂不可用，请稍后重试",
    );
    error.dailyState = state;
    return error;
  }
  function dailyCover(value) {
    return typeof value === "string" && /^https?:\/\/(?:[a-z0-9-]+\.)*kuwo\.cn\//i.test(value)
      ? value.replace(/^http:/i, "https:").split(/[?#]/)[0]
      : "";
  }
  function formatDailyMusicItem(item) {
    const data = item.data && typeof item.data === "object" ? item.data : item.musicdata || {};
    const mvId = normalizeKuwoMvId(data.vid || data.mvpayinfo?.vid);
    const id = String(data.rid || "");
    return withKuwoArtists(
      {
        id,
        title: sdk.text.decodeHtml(String(data.name || item.title || "")),
        album: sdk.text.decodeHtml(String(data.album || "")),
        albumId: data.albumid,
        duration: getDurationSeconds({ duration: item.duration ?? data.duration }),
        artwork: dailyCover(item.img || data.img || item.musicdata?.img),
        formats: data.format || data.formats,
        nMInfo: data.n_minfo,
        qualities: ensureQualities(parseKuWoQualityInfo(data.n_minfo || data.minfo)),
        mv: mvId,
        mvId,
        mvSongId: id,
      },
      data.artist,
      data.artistid,
      "",
    );
  }
  // The direct URL is used only for this request; playlist objects never retain it.
  async function readDailyMusicSheet(url, metadata = {}) {
    if (!isDailyUrl(url)) throw dailyFailure("error");
    let payload;
    try {
      payload = (
        await httpGet(url, {
          timeout: 20000,
          maxRedirects: 0,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Mobile Safari/537.36/ kuwopage",
          },
        })
      ).data;
    } catch {
      throw dailyFailure("error");
    }
    const group = Array.isArray(payload?.child)
      ? payload.child.find((item) => Array.isArray(item?.child))
      : null;
    if (!group) throw dailyFailure("error");
    const seen = new Set();
    const musicList = group.child
      .filter((item) => {
        const data = item?.data && typeof item.data === "object" ? item.data : item?.musicdata;
        const id = String(data?.rid || "");
        if (!/^[1-9]\d{0,23}$/.test(id) || !(data?.name || item?.title) || seen.has(id))
          return false;
        seen.add(id);
        return true;
      })
      .slice(0, 30)
      .map(formatDailyMusicItem);
    if (!musicList.length) throw dailyFailure("updating");
    const date = metadata.date || new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    // baseImg is the native page's decorative background, not playlist artwork.
    const artwork = musicList.find((item) => item.artwork)?.artwork || "";
    const description = `酷我音乐为你推荐的 ${musicList.length} 首歌曲，每日更新。`;
    return {
      isEnd: true,
      date,
      refreshAt: metadata.refresh_at,
      sheetItem: {
        id: "kw-daily-" + date,
        title: "每日三十首",
        artist: "酷我音乐",
        artwork,
        coverImg: artwork,
        description,
        worksNum: musicList.length,
        musicList,
      },
      musicList,
    };
  }
  async function loadDailyMusicSheet() {
    const key = String(kwVariables().kw_user_id || "").trim();
    if (!key) throw dailyFailure("unconfigured");
    if (!/^kw_[a-f0-9]{48}$/.test(key)) throw dailyFailure("login_required");
    try {
      const response = await httpGet(
        getPluginSiteUrl("/api/kw/recommendations/daily"),
        {
          headers: { "X-User-Id": key },
          timeout: 60000,
        },
      );
      const body = response.data;
      if (body?.code !== 0) throw dailyFailure(dailyErrorState(body?.code));
      const data = body.data;
      const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
      if (
        data?.date !== today ||
        !Number.isFinite(data.refresh_at) ||
        data.refresh_at <= Date.now()
      )
        throw dailyFailure("updating");
      return await readDailyMusicSheet(data.url, data);
    } catch (error) {
      throw error?.dailyState ? error : dailyFailure(dailyErrorState(error?.response?.data?.code));
    }
  }
  async function getDailyRecommendations() {
    const base = {
      title: "每日三十首",
      accountName: "酷我音乐",
      connectUrl: getPluginSiteUrl("/connect") + "?platform=kw",
    };
    try {
      const result = await getMusicSheetInfo({ id: "kw-daily" }, 1);
      return {
        ...base,
        state: "ready",
        date: result.date,
        refreshAt: result.refreshAt,
        sheetItem: result.sheetItem,
        musicList: result.musicList,
      };
    } catch (error) {
      return { ...base, state: error?.dailyState || "error" };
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
    if (typeof musicItem.id === "string") {
      musicItem = { ...musicItem, id: musicItem.id.replace("MUSIC_", "") };
    }
    const songQualities = ensureQualities(musicItem.qualities);
    if (!songQualities[quality]) {
      const available = Object.keys(songQualities);
      if (available.length)
        quality = available.includes("flac")
          ? "flac"
          : available.includes("320k")
            ? "320k"
            : available[0];
    }
    try {
      const result = await requestMusicUrl(musicItem, quality, sdk);
      return typeof result === "string" ? { url: result, quality } : result;
    } catch (error) {
      sdk.log.error(`[酷我] API获取播放链接失败: ${error.message}`);
      return null;
    }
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
    const key = String(sdk.settings?.kw_user_id || "").trim();
    const site = path => dailyServerUrl(path, sdk.settings || {});
    if (!key) {
      if (entity) throw new Error("请先连接账号");
      return {state:"unconfigured",connectUrl:site("/connect"),items:[],nextCursor:null};
    }
    const scope = sdk.crypto.hash("sha256",sdk.bytes.encode(site("/") + key,"utf8")).slice(0,24);
    const prefix = "library-" + scope + "-";
    const ref = entity ? String(entity.id).slice(prefix.length) : "";
    if (entity && (!String(entity.id).startsWith(prefix) || !/^[A-Za-z0-9_-]{1,128}$/.test(ref))) throw new Error("账号已切换，请刷新歌单");
    const size = Math.min(r.limit || 30,80);
    const binding = prefix + ref + ":" + size + ":";
    const page = r.cursor == null ? 1 : Number(String(r.cursor).slice(binding.length));
    if (r.cursor != null && (!String(r.cursor).startsWith(binding) || !Number.isSafeInteger(page) || page < 2 || page > 10000)) throw new Error("Invalid cursor");
    const offset = (page - 1) * size;
    async function read(path) {
      const url = site(path);
      if (!url.startsWith("https://")) throw new Error("连接需要 HTTPS");
      const response = await sdk.http.request({method:"GET",url,headers:{"X-User-Id":key},responseType:"json",timeoutMs:25000});
      if (response.status !== 200 || response.body?.code !== 0) throw new Error("歌单加载失败，请检查连接后重试");
      return response.body.data;
    }
    const sheet = (id,title,artwork,count) => ({type:"sheet",id:prefix + id,title:String(title || "未命名歌单"),
      artwork:artwork || "", ...(count != null ? {worksNum:Number(count)} : {})});
    let rows, total, more;
    // Reuse the connected account. Never persist the direct URL or session fields.
    const data = await read("/api/kw/recommendations/daily");
    const q = new URL(data.url).searchParams;
    const uid = q.get("loginUid"), sid = q.get("loginSid"), devid = q.get("appuid");
    if (![uid, sid, devid].every(x => /^[0-9]+$/.test(x || ""))) throw new Error("请重新连接酷我音乐");
    const params = new URLSearchParams({op:entity ? "pl3_getlist" : "pl3_getuserlists",
      uid, devid, encode:"utf-8", plat:"ar", corp:"kuwo", prod:q.get("prod"), source:q.get("source"),
      ttime:String(Date.now())});
    if (entity) {
      if (!/^[0-9]+$/.test(ref)) throw new Error("Invalid playlist");
      params.set("pid",ref);
      params.set("pn",String(page - 1));
      params.set("rn",String(size));
      params.set("sig","0");
    } else params.set("recommend","1");
    const result = await sdk.http.request({method:"GET",url:"https://nplserver.kuwo.cn/pl.svc?" + params,
      headers:{Cookie:"uid=" + uid + "; sid=" + sid + "; appuid=" + devid + "; apiversion=52"},
      timeoutMs:15000,responseType:"json"});
    const body = result.body;
    if (result.status !== 200 || Number(body?.errcode) !== 0) throw new Error("酷我歌单暂不可用");
    if (!entity) {
      rows = body.plist.filter(x => Number(x.hidden || 0) === 0 && ["GENERAL","MYFAVORITE"].includes(x.type))
        .map(x => sheet(x.id,x.title,x.pic,x.musicnum));
      total = rows.length;
      rows = rows.slice(offset,offset + size);
    } else {
      total = Number(body.info.total);
      rows = body.info.musiclist.map(x => formatDailyMusicItem({data:{...x,
        rid:String(x.id || x.musicrid || "").replace(/^MUSIC_/,""),img:x.pic || x.albumpic}}));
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
    entity: (entity) => entityKind(entity) === "artist" ? getArtistInfo(entity) : getMusicInfo(entity),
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
      pageResult(
        await operations(sdk).playlists(request.tag, pageNumber(request.cursor), pageLimit(request)),
        request,
      ),
    hotSearch: async (request, sdk) => sliceResult(await operations(sdk).hotSearch(), request),
    daily: async (request, sdk) => dailyResult(await operations(sdk).daily(), request),
  },
  media: {
    prepare: async ({ entity, quality }) => ({
      protocol: "lx",
      source: "kw",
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
