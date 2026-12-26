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
var d={};function f(a){return typeof _unusedNodeBinary!=="undefined"?_unusedNodeBinary.from(a,"base64"):Uint8Array.from(atob(a),function(b){return b.charCodeAt(0)})}var h=new WeakMap;function q(a,b){this.h=a;this.A=b;this.B=!1;this.D=void 0}function r(a){return a.B?a.D:a.h[a.A]}function t(a){this.T=a;this.l=[];this.prototype={}}function u(a,b,c){this.m=a;this.J=b;this.i=c;this.C=null;this.h=[];this.j=4;this.g=0}function w(a){return a.m[a.h[a.g+9]++]}
function x(a,b,c,e,g){for(var k=b.T,l=a.h,m=a.j,n=11+k.v,v=m+n;l.length<v;)l.push(void 0);for(var p=m;p<v;p++)l[p]=void 0;p=m+11;l[m+9]=k.F;l[m+1]=a.g;l[m+4]=g;l[m+7]=e;l[m+6]=b;l[m+3]=n;l[m+10]=p;typeof d.N==="number"&&(l[m+d.N]=v);typeof d.P==="number"&&(l[m+d.P]=k.o);typeof d.M==="number"&&(l[m+d.M]=c);typeof d.u==="number"&&(l[m+d.u]=k.F);l[m+8]=0;a.j=v;if(c){if(k.V){b=k.o-1;for(e=0;e<b;e++)l[p+e]=e<c.length?c[e]:void 0;l[p+b]=c.slice(b)}else for(b=0;b<c.length&&b<k.v;b++)l[p+b]=c[b];k.o<k.v&&
(l[p+k.o]=c)}a.g=m}function y(a,b,c){b=a.h[b+10]+c;c=a.C||(a.C=[]);return c[b]||(c[b]=new q(a.h,b))}function z(a,b,c){b=b??w(a);c=c??w(a);a=a.J[b];if(!c)return a;if(typeof a==="number")return a^c;if(typeof a!=="string")return a;a=f(a);b="";for(var e=0;e<a.length/2;e++)c=c+2654435769|0,b+=String.fromCharCode((a[e*2]|a[e*2+1]<<8)^(c^c>>>13)&65535);return b}function B(a,b){var c=a.C;if(c){var e=a.h;a=b+e[b+3];for(b=e[b+10];b<a;b++)if(e=c[b])e.D=e.h[e.A],e.B=!0,c[b]=void 0}}
function C(a,b,c,e){for(x(a,b,e,c,0);;){c=a.g;b=a.h;e=a.m;var g=b[c+9];if(g>=e.length)break;b[c+9]=g+1;var k=a.m[g];typeof d.u==="number"&&(b[c+d.u]=(b[c+d.u]+1)%e.length);b[c+8]++;typeof d.O==="number"&&(b[c+d.O]=k);typeof d.G==="number"&&(b[c+d.G]=b[c+d.G]^g|0);try{a[k]()}catch(l){c=0;for(e=a.g;e;){if((g=b[e+0])&&g.length>0){c=e;break}B(a,e);a.j=e;e=b[e+1];a.g=e}if(!c)throw l;e=b[c+0].pop();g=b[c+10];e.K!==void 0?(b[g+e.K]=l,b[c+9]=e.U):(b[g+e.R]=e.Y,b[g+e.X]=l,b[c+9]=e.S);a.j=c+b[c+3];a.g=c}if(!a.g)return a.h[0]}}
var D=u.prototype;D[30361]=function(){var a=this.h,b=a[this.g+10];a[b+109]&=a[b+108]};D[38]=function(){var a=this.h,b=a[this.g+10];a[b+13]=-a[b+13]};D[16981]=function(){for(var a=w(this),b=w(this),c=w(this),e=w(this)^a|0,g=b;g<c;g++)e=e+2654435769|0,this.m[a+(g-b)]=(this.m[g]^e^e>>>13)>>>0};D[41409]=function(){var a=this.h,b=a[this.g+10];a[b+6]=a[b+1]|a[b+7]};
D[15985]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=z(this);c=b[c+w(this)];B(this,a);e=b[a+1];var g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};
D[8874]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[11659]=function(){var a=this.h,b=a[this.g+10];a[b+16]=a[b+19]^a[b+8]};D[45779]=function(){var a=this.h,b=a[this.g+10];a[b+108]=+a[b+108]};D[10542]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};
D[51317]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e<a[b+w(this)]};D[45099]=function(){var a=this.h,b=a[this.g+10];a[b+5]=a[b+0]^a[b+4]};D[51182]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[48794]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)]};
D[63944]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this)};D[24654]=function(){var a=this.g,b=this.h;b[a+9]=b[b[a+10]+w(this)]};D[64016]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=!a[b+w(this)]};D[37786]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e*a[b+w(this)]};D[18783]=function(){var a=this.h,b=a[this.g+10];a[b+108]=!a[b+111]};
D[64356]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[20082]=function(){var a=this.h,b=a[this.g+10],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={set:b,configurable:!0,enumerable:!0};a&&typeof a.get==="function"&&(b.get=a.get);Object.defineProperty(c,e,b)};D[57541]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+112]};D[3891]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[25512]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[21318]=function(){var a=this.h,b=a[this.g+10];a[b+17]-=a[b+12]};D[52130]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[55766]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=b[c+w(this)];e=w(this);b[c+e]=z(this);e=w(this);for(var g=w(this),k={},l=0;l<g;l++){var m=b[c+w(this)],n=b[c+w(this)];k[m]=n}b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+1];g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);k=a+b[a+3];for(l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};D[17830]=function(){var a=this.h,b=a[this.g+10];a[b+113]=a[b+111]%a[b+112]};
D[8452]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};
D[52746]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);e=a[b+w(this)];var g=a[b+w(this)],k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[46573]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e===a[b+w(this)]};D[59371]=function(){var a=this.h,b=a[this.g+10];a[b+4]=~a[b+1]};
D[14200]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this)};D[55490]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[7422]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[35397]=function(){var a=this.h;a[a[this.g+10]+103]=5};D[57519]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e in a[b+w(this)]};
D[50618]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=!a[b+w(this)]};D[33993]=function(){var a=this.h,b=a[this.g+10];a[b+5]=a[b+110]};D[15681]=function(){this.h[this.g+9]=2557};D[14772]=function(){var a=this.g,b=this.h;b[b[a+10]+2]=b[a+7]};D[53176]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[59181]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[1996]=function(){var a=this.h,b=a[this.g+10];a[b+15]=a[b+1]>>>a[b+16]};D[64743]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>a[b+w(this)]};D[43001]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=b[a+7]};D[36726]=function(){var a=this.h,b=a[this.g+10];a[b+110]=a[b+111]};
D[35519]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[42345]=function(){var a=this.h,b=a[this.g+10];a[b+13]=+a[b+13]};D[16153]=function(){var a=this.g,b=this.h;b[b[a+10]+99]=r(b[a+6].l[0])};D[25147]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e|a[b+w(this)]};D[2576]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=+a[b+w(this)]};
D[62018]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[60978]=function(){var a=this.h;throw a[a[this.g+10]+110];};D[39720]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};D[54269]=function(){var a=this.h,b=a[this.g+10];a[b+11]&=a[b+10]};
D[46938]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[6223]=function(){var a=this.h,b=a[this.g+10];a[b+15]=a[b+7]<a[b+3]};D[1610]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this),w(this)];c=[c[2],c[1],c[0]];a[b+c[0]]=z(this,c[1],c[2])};D[8826]=function(){this.h[this.g+9]=w(this)};
D[27845]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=z(this);e=w(this);for(var g=w(this),k={},l=0;l<g;l++){var m=b[c+w(this)],n=b[c+w(this)];k[m]=n}b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+1];g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);k=a+b[a+3];for(l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};D[62613]=function(){var a=this.h;a[a[this.g+10]+103]=6};D[18580]=function(){var a=this.h,b=a[this.g+10];a[b+5]=a[b+0]>>>a[b+4]};
D[19306]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[38308]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};D[54430]=function(){var a=this.h,b=a[this.g+10];a[b+16]=a[b+1]^a[b+15]};
D[49138]=function(){var a=this.h,b=a[this.g+10],c=a[b+w(this)],e=a[b+w(this)];a=a[b+w(this)];Reflect.set(c,e,a)};D[33841]=function(){var a=this.h;a[a[this.g+10]+103]=4};D[48653]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=!a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[52553]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[26013]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this),w(this)],e=[c[0],c[2],c[1]];c=e[0];e=z(this,e[1],e[2]);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[14938]=function(){var a=this.h,b=a[this.g+10],c=z(this,0,458135063);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+111]=this.i[c]};
D[34776]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,Object.create(g.prototype||null),c<<1|1):a[b+c]=Reflect.construct(e,k)};D[11951]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=~a[b+w(this)]};
D[22556]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[23E3]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[46920]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g]};D[53097]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)]};D[8660]=function(){var a=this.h,b=a[this.g+10];a[b+104]+=a[b+109]};D[15761]=function(){var a=this.h,b=a[this.g+10];a[b+16]=a[b+18]<<a[b+15]};
D[32787]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this)};D[51198]=function(){var a=this.h,b=a[this.g+10];a[b+5]=a[b+8]>>>a[b+4]};D[24458]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[44798]=function(){var a=this.g,b=this.h,c=b[b[a+10]+110];B(this,a);var e=b[a+1],g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};D[10832]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=a[b+c[1]]};
D[31996]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[38288]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};
D[35502]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[9072]=function(){var a=this.g,b=this.h;b[b[a+10]+2]=r(b[a+6].l[1])};D[17654]=function(){var a=this.h,b=a[this.g+10];a[b+114]=a[b+8]/a[b+113]};
D[46866]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[37079]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[12423]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[26305]=function(){var a=this.g,b=this.h,c=b[b[a+10]+10];B(this,a);var e=b[a+1],g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};D[45108]=function(){var a=this.h,b=a[this.g+10];a[b+109]-=a[b+104]};
D[36282]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[52295]=function(){var a=this.h,b=a[this.g+10];a[b+114]=a[b+7]+a[b+12]};D[34863]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[7416]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>a[b+w(this)]};D[22839]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[23339]=function(){var a=this.h;throw a[a[this.g+10]+w(this)];};
D[3201]=function(){var a=this.h,b=a[this.g+10];a[b+113]=a[b+111]!==a[b+112]};D[4038]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=!a[b+w(this)]};D[28088]=function(){var a=this.h,b=a[this.g+10];a[b+16]=+a[b+16]};D[57247]=function(){var a=this.h,b=a[this.g+10];a[b+113]=a[b+114]*a[b+111]};D[21806]=function(){var a=this.h,b=a[this.g+10];a[b+14]&=a[b+13]};D[27770]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e<<a[b+w(this)]};
D[12068]=function(){var a=this.h,b=a[this.g+10];a[b+15]=a[b+13]|a[b+16]};D[4143]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[60417]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};
D[40696]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[56576]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[63049]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[34591]=function(){var a=this.h,b=a[this.g+10];a[b+108]=!a[b+110]};
D[53810]=function(){var a=this.g,b=this.h,c=b[b[a+10]+w(this)];B(this,a);var e=b[a+1],g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};
D[14079]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=[];if(e!==null&&e!==void 0){var k=Object.create(null);for(e=Object(e);e!==null;){for(var l=Object.getOwnPropertyNames(e),m=0;m<l.length;m++){var n=l[m];if(!(n in k)){k[n]=!0;var v=Object.getOwnPropertyDescriptor(e,n);v&&v.enumerable&&g.push(n)}}e=Object.getPrototypeOf(e)}}a[b+c]={I:g,L:0}};
D[39882]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[23819]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};D[37688]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[12805]=function(){var a=this.h,b=a[this.g+10];a[b+114]=a[b+111]*a[b+113]};D[13653]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this),w(this)];c=[c[2],c[1],c[0]];a[b+c[0]]=a[b+c[1]]+a[b+c[2]]};D[56351]=function(){var a=this.g,b=this.h;b[b[a+10]+1]=b[a+7]};D[2554]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=delete e[g]};
D[63013]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[31666]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[2341]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e<=a[b+w(this)]};
D[4300]=function(){var a=this.h,b=a[this.g+10];a[b+112]=a[b+115]+a[b+6]};D[33305]=function(){var a=this.h,b=a[this.g+10];a[b+109]&=a[b+108]};D[586]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+112]!==a[b+18]};D[56620]=function(){var a=this.h,b=a[this.g+10];a[b+14]-=a[b+9]};D[11197]=function(){var a=this.g,b=this.h;b[a+9]=b[b[a+10]+12]};D[28204]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e!==a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[15092]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=w(this);for(var g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};D[43669]=function(){var a=this.h,b=a[this.g+10];a[b+113]=a[b+112]+a[b+115]};D[20506]=function(){var a=this.h,b=a[this.g+10];a[b+11]-=a[b+6]};
D[39625]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[44114]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[17169]=function(){var a=this.h;a[a[this.g+10]+10]=z(this,12,0)};
D[52291]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[37306]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};
D[4418]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[38378]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this)};D[56134]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this),g=b[c+w(this)],k=w(this);g.L>=g.I.length?b[a+9]=k:b[c+e]=g.I[g.L++]};
D[50792]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};D[58592]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[7E3]=function(){var a=this.h,b=a[this.g+10],c=z(this,5,3906745426);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+110]=this.i[c]};D[17344]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[23167]=function(){var a=this.h,b=a[this.g+10];a[b+5]=a[b+4]|a[b+6]};
D[43698]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[28528]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=typeof a[b+w(this)]};D[35992]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+112]>a[b+113]};D[47930]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=Math.pow(e,a[b+w(this)])};
D[25207]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[15235]=function(){this.h[this.g+9]=2092};D[3752]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e instanceof a[b+w(this)]};
D[8710]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[3581]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[49194]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[60321]=function(){this.h[this.g+9]=2411};D[29670]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[52757]=function(){for(var a=this.g,b=this.h,c=b[a+10],e=w(this),g=w(this),k=w(this),l=w(this),m=w(this),n=w(this),v=Array(m),p=0;p<m;p++){var I=w(this),J=w(this);v[p]={W:I,H:J}}g=new t({o:k,v:l,F:g,V:n});for(p=0;p<v.length;p++)k=v[p],k.W?g.l.push(y(this,a,k.H)):g.l.push(b[a+6].l[k.H]);var A=this;a=function(K){return function(){return C(new u(A.m,A.J,A.i),K,this==null?A.i:this,Array.prototype.slice.call(arguments))}}(g);h.set(a,g);a.prototype=g.prototype;b[c+e]=a};
D[62770]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[60212]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[20481]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e&a[b+w(this)]};
D[62865]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+1][a[b+15]]};D[30276]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this),w(this)];c=[c[2],c[1],c[0]];a[b+c[0]]=a[b+c[1]]*a[b+c[2]]};D[44972]=function(){var a=this.h;throw a[a[this.g+10]+110];};D[31120]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[44424]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[9376]=function(){var a=this.g,b=this.h,c=b[a+10],e=[w(this)];c=b[c+e[0]];B(this,a);e=b[a+1];var g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};
D[24699]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};D[30513]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);a=b[a+6].l[e];b=b[c+w(this)];a.B?a.D=b:a.h[a.A]=b};
D[48343]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[49602]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=r(b[a+6].l[w(this)])};D[3477]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e!==a[b+w(this)]};
D[12377]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[30556]=function(){var a=this.h,b=a[this.g+10];a[b+112]=typeof a[b+111]};D[57931]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e!==a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[21524]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);e=a[b+w(this)];var k=w(this);if(k===4140016210)g=a[b+w(this)];else{g=Array(k);for(var l=0;l<k;l++)g[l]=a[b+w(this)]}(k=e&&h.get(e))?x(this,k,g,this.i,c<<1):a[b+c]=e.apply(null,g)};D[48383]=function(){var a=this.h,b=a[this.g+10],c=w(this);w(this);a[b+c]=void 0};
D[23959]=function(){var a=this.h,b=a[this.g+10],c=z(this,46,1475907245);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+10]=this.i[c]};D[64636]=function(){var a=this.h;a[a[this.g+10]+112]=z(this,19,920330331)};D[22698]=function(){var a=this.h,b=a[this.g+10];Reflect.set(a[b+11],a[b+71],a[b+112])};
D[5723]=function(){var a=this.h,b=a[this.g+10],c=a[b+w(this)],e=a[b+w(this)];b=a[b+w(this)];a=Object.getOwnPropertyDescriptor(c,e);b={get:b,configurable:!0,enumerable:!0};a&&typeof a.set==="function"&&(b.set=a.set);Object.defineProperty(c,e,b)};D[23906]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};D[48844]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[52320]=function(){var a=this.g,b=this.h;b[a+9]=b[b[a+10]+6]};D[53158]=function(){var a=this.h,b=a[this.g+10];a[b+10]=+a[b+10]};D[58537]=function(){var a=this.h,b=a[this.g+10],c=z(this,0,458135063);if(!(c in this.i))throw new ReferenceError(`${c} is not defined`);a[b+110]=this.i[c]};D[57021]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[380]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=w(this);for(var g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};D[12268]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[36822]=function(){this.h[this.g+9]=2230};
D[35451]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};D[43170]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this)};D[55466]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=-a[b+w(this)]};
D[63599]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[18390]=function(){var a=this.g,b=this.h;b[b[a+10]+4]=b[a+7]};D[17180]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[36464]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[38891]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[54844]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[43773]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};
D[20193]=function(){var a=this.g,b=this.h,c=b[b[a+10]+22];B(this,a);var e=b[a+1],g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};D[18895]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+110]};D[18946]=function(){var a=this.h,b=a[this.g+10];a[b+113]=a[b+110]!==a[b+112]};
D[55985]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=!a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[48298]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[56632]=function(){var a=this.h,b=a[this.g+10];a[b+110]=a[b+1][a[b+13]]};D[46527]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+1][a[b+17]]};
D[22204]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this),g=b[c+w(this)];b[c+e]=g>>>b[c+w(this)];e=w(this);b[c+e]=b[c+w(this)];e=w(this);b[c+e]=z(this);e=w(this);var k=w(this),l={};for(g=0;g<k;g++){var m=b[c+w(this)],n=b[c+w(this)];l[m]=n}b[c+e]=l;c=b[c+w(this)];B(this,a);e=b[a+1];k=b[a+4];k&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);l=a+b[a+3];for(g=a;g<l;g++)b[g]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(k>>1):0]=c};
D[20634]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[10286]=function(){for(var a=this.h,b=a[this.g+10],c=w(this),e=w(this),g=Array(e),k=0;k<e;k++)g[k]=a[b+w(this)];a[b+c]=g};D[2082]=function(){var a=this.g,b=this.h,c=b[b[a+10]+114];B(this,a);var e=b[a+1],g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);for(var k=a+b[a+3],l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};
D[24302]=function(){var a=this.h,b=a[this.g+10];a[b+110]=a[b+1][a[b+16]]};D[56711]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)]};D[63908]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);e=Object.prototype.hasOwnProperty.call(this.i,e)?this.i[e]:void 0;a[b+c]=typeof e};
D[40140]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[39294]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};
D[53792]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};D[1137]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};
D[53283]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[58803]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e!=a[b+w(this)]};
D[21905]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)],g=a[b+w(this)],k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[32601]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};
D[43914]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[52456]=function(){for(var a=this.h,b=a[this.g+10],c=w(this),e=w(this),g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};D[20465]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e!==a[b+w(this)]};
D[55049]=function(){var a=this.g,b=this.h;b[a+9]=b[b[a+10]+9]};D[58068]=function(){var a=this.h;a[a[this.g+10]+5]=z(this,45,3406334478)};D[49254]=function(){var a=this.h,b=a[this.g+10];a[b+108]=-a[b+108]};D[11083]=function(){var a=this.h,b=a[this.g+10];a[b+4]=a[b+0]^a[b+5]};D[11736]=function(){var a=this.h,b=a[this.g+10];a[b+110]=a[b+112]%a[b+113]};D[6475]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[38882]=function(){var a=this.h,b=a[this.g+10];a[b+10]=-a[b+10]};D[28360]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this),w(this)];c=[c[1],c[2],c[0]];a[b+c[0]]=a[b+c[1]]&a[b+c[2]]};D[30633]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=b[a+7];e=w(this);b[c+e]=z(this)};D[54180]=function(){debugger};D[8889]=function(){var a=this.h,b=a[this.g+10];a[b+15]=a[b+16]|a[b+17]};
D[21553]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e-a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};
D[23611]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];g=a[b+w(this)];var k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[31453]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[48455]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[32764]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[46246]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);e=a[b+w(this)];a[b+c]=e+a[b+w(this)]};
D[40533]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this),w(this)];c=[c[0],c[2],c[1]];a[b+c[0]]=a[b+c[1]][a[b+c[2]]]};D[13301]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this),g=w(this);b[c+e]&&(b[a+9]=g)};D[47302]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);for(var e=w(this),g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};
D[60011]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[14806]=function(){this.h[this.g+0].pop()};D[55312]=function(){var a=this.h,b=a[this.g+10];Reflect.set(a[b+10],a[b+2],a[b+11])};D[38220]=function(){var a=this.g,b=this.h;b[a+9]=b[b[a+10]+104]};
D[4841]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[53325]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);for(var e=w(this),g={},k=0;k<e;k++){var l=a[b+w(this)],m=a[b+w(this)];g[l]=m}a[b+c]=g};D[62693]=function(){var a=this.h,b=a[this.g+10];a[b+7]=a[b+2]<<a[b+6]};
D[22932]=function(){var a=this.h,b=a[this.g+10];a[b+6]=a[b+4]>>>a[b+5]};D[60466]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)],k=w(this);if(k===4140016210)var l=a[b+w(this)];else{l=Array(k);for(var m=0;m<k;m++)l[m]=a[b+w(this)]}(k=g&&h.get(g))?x(this,k,l,e,c<<1):a[b+c]=g.apply(e,l)};D[19217]=function(){var a=this.h,b=a[this.g+10];a[b+112]=a[b+110]!==a[b+14]};
D[37366]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[2103]=function(){var a=this.g,b=this.h;b[b[a+10]+7]=r(b[a+6].l[0])};
D[65118]=function(){for(var a=this.g,b=this.h,c=b[a+10],e=w(this),g=w(this),k={},l=0;l<g;l++){var m=b[c+w(this)],n=b[c+w(this)];k[m]=n}b[c+e]=k;c=b[c+w(this)];B(this,a);e=b[a+1];g=b[a+4];g&1&&(typeof c!=="object"||c===null)&&(c=b[a+7]);k=a+b[a+3];for(l=a;l<k;l++)b[l]=void 0;this.j=a;this.g=e;b[e?b[e+10]+(g>>1):0]=c};
D[58082]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);e=a[b+w(this)];var g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};D[29956]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=!a[b+c[1]]};
D[63747]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[10787]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};D[54359]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this)};
D[7614]=function(){var a=this.g,b=this.h,c=b[a+0];c||(b[a+0]=c=[]);c.push({S:w(this),R:w(this),X:w(this),Y:w(this)})};D[46215]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[43016]=function(){var a=this.h;a[a[this.g+10]+103]=11};
D[58669]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e-a[b+w(this)]};D[16033]=function(){var a=this.h,b=a[this.g+10];a[b+110]=!a[b+1]};D[16025]=function(){var a=this.h,b=a[this.g+10];a[b+111]=a[b+110]>a[b+113]};D[2994]=function(){var a=this.g,b=this.h;b[b[a+10]+3]=b[a+7]};
D[24168]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=w(this)};D[14879]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e==a[b+w(this)]};
D[6391]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this);c=w(this);var e=a[b+w(this)],g=w(this);if(g===4140016210)var k=a[b+w(this)];else{k=Array(g);for(var l=0;l<g;l++)k[l]=a[b+w(this)]}(g=e&&h.get(e))?x(this,g,k,this.i,c<<1):a[b+c]=e.apply(null,k)};
D[37382]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[1096]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this)};
D[37957]=function(){var a=this.h,b=a[this.g+10],c=[w(this),w(this)];c=[c[1],c[0]];a[b+c[0]]=c[1]};D[9589]=function(){var a=this.h,b=a[this.g+10];this.i[z(this)]=a[b+w(this)]};D[22335]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[1715]=function(){var a=this.g,b=this.h,c=b[a+0];c||(b[a+0]=c=[]);c.push({U:w(this),K:w(this)})};
D[30889]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];var g=a[b+w(this)];a[b+c]=e[g]};D[23007]=function(){var a=this.g,b=this.h;b[b[a+10]+8]=r(b[a+6].l[0])};D[9878]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e%a[b+w(this)]};
D[38946]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[60957]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];g=a[b+w(this)];a[b+c]=e[g]};
D[44765]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};D[63972]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[20119]=function(){var a=this.h,b=a[this.g+10];a[b+109]*=a[b+108]};
D[20835]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)]};D[56366]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)],g=a[b+w(this)];a[b+c]=e[g];c=w(this);a[b+c]=w(this);c=w(this);a[b+c]=w(this)};
D[57300]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);a[b+c]=a[b+w(this)];c=w(this);e=z(this);if(!(e in this.i))throw new ReferenceError(`${e} is not defined`);a[b+c]=this.i[e]};D[57184]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=w(this)};D[56074]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this);b[c+e]=b[a+7]};
D[26672]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);var e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)];c=w(this);e=a[b+w(this)];a[b+c]=e^a[b+w(this)]};D[32062]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e^a[b+w(this)];c=w(this);a[b+c]=z(this)};D[56768]=function(){var a=this.h,b=a[this.g+10];a[b+19]=a[b+1]===a[b+18]};D[50017]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e/a[b+w(this)]};
D[10578]=function(){var a=this.g,b=this.h,c=b[a+10],e=w(this),g=w(this);b[c+e]||(b[a+9]=g)};D[8895]=function(){var a=this.h;a[a[this.g+10]+112]=z(this,47,3092456521)};D[43519]=function(){var a=this.h,b=a[this.g+10];a[b+12]=a[b+5]<a[b+13]};D[43890]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this)};D[49228]=function(){var a=this.h,b=a[this.g+10];a[b+4]=a[b+1]<<a[b+6]};
D[31525]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=a[b+w(this)];c=w(this);var e=a[b+w(this)];a[b+c]=e+a[b+w(this)];c=w(this);a[b+c]=z(this);c=w(this);e=a[b+w(this)];a[b+c]=e>>>a[b+w(this)]};D[39140]=function(){var a=this.h,b=a[this.g+10];a[b+6]=~a[b+0]};D[19380]=function(){var a=this.h,b=a[this.g+10],c=w(this);a[b+c]=z(this);c=w(this);a[b+c]=a[b+w(this)]};D[10544]=function(){var a=this.h,b=a[this.g+10];a[b+4]=~a[b+1]};
D[50685]=function(){var a=this.h,b=a[this.g+10],c=w(this),e=a[b+w(this)];a[b+c]=e>=a[b+w(this)]};D[16637]=function(){var a=this.h,b=a[this.g+10];a[b+109]*=a[b+108]};D[55703]=function(){var a=this.h,b=a[this.g+10];a[b+108]=!a[b+111]};var E=globalThis;typeof window!=="undefined"&&(E.window=window,E.document=typeof document!=="undefined"?document:void 0);typeof module!=="undefined"&&(E.module=module,E.exports=typeof exports!=="undefined"?exports:void 0);
for(var F=f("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"),G=
new Uint32Array(F.length/4),H=0;H<G.length;H++)G[H]=(F[H*4]|F[H*4+1]<<8|F[H*4+2]<<16|F[H*4+3]<<24)>>>0;
C(new u(G,["ssMANI2s3d3TZcb0",1348803561,-2020131943,1548578076,-1649558899,"0pb8DRy9gxY=","it4upZ01CZ2LCgqH","HR2ypAIrkd8=",1516539939,1000034408,"7VjC8NdPz8O0OCix",1212541743,void 0,"MqeKEz+PqgQyhQ==","p1w5zJd3FNw=","","dFhO4EhoRhBYiE4A","ohk74bVmOtPzT9ZC1MbaURz5jWYEq5g/","JtGoSS7BiUo716I7Nq+yGvJxygk=",920330330,2012757769,1358210598,"cCohvh8qmVYD+mFC",810428321,519062145,-377790644,"pqoD3kxGqsI=","GCaTuh4OhJs=",1401550794,574832475,1903607331,-626782941,-1333920247,-388945796,1058082789,201506525,
1828083290,-584656697,-1277959912,1439493593,1867826459,858636197,-986963550,-73072516,-876371877,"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",
"gblPIUBvQPNEl0QDD7m/ERnpjn4=",-1202504951],E),new t({o:0,v:12,F:0}),void 0,null);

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
  sourceId: "kg.v1",
  id: "cc.baka.kg",
  name: "酷狗音乐",
  version: "1.2.0",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  cacheControl: "no-cache",
  primaryKey: ["id", "album_id", "album_audio_id"],
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  supportedQualities: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"],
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
      key: "kg_user_id",
      name: "用户 ID",
      hint: "在所选服务的 /connect 选择酷狗登录并复制连接码，用于每日推荐和平台歌单。",
    },
    { key: "daily_server", name: "每日推荐与歌单服务域名", hint: "留空使用 mc.vsaa.cn，也可选 ms.xianyumusic.cn、qm.xww.ccwu.cc 或 qz.xisb.cn。支持域名或 HTTPS 地址，末尾可带 /。请使用签发连接码的服务。" },
  ],
  hints: {
    importMusicSheet: [
      "支持酷狗新版 gcid 歌单分享链接，也可输入纯数字酷狗码。",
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
function commentReplyContext(entity, rootId, childrenId, mixsongId) {
  return { v: 1, provider: "cc.baka.kg", entityId: entity.id, rootId: String(rootId), childrenId, mixsongId };
}
function commentRoot(entity, context) {
  if (context == null) return null;
  if (typeof context !== "object" || Array.isArray(context) || context.v !== 1 ||
      context.provider !== "cc.baka.kg" || context.entityId !== entity.id ||
      typeof context.rootId !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(context.rootId) ||
      typeof context.childrenId !== "string" || !/^[1-9]\d{0,19}$/.test(context.childrenId) ||
      typeof context.mixsongId !== "string" || !/^[1-9]\d{0,19}$/.test(context.mixsongId) ||
      Object.keys(context).some(key => !["v", "provider", "entityId", "rootId", "childrenId", "mixsongId"].includes(key))) {
    throw new Error("Comment reply context does not match this provider or entity scope");
  }
  return context.rootId;
}
function commentMeta(item, entity, total, childrenId, mixsongId) {
  const count = commentCount(total);
  if (count != null) item.replyCount = count;
  if (item.id != null && (count == null || count > 0) && /^[1-9]\d{0,19}$/.test(childrenId) && /^[1-9]\d{0,19}$/.test(mixsongId)) {
    item.replyContext = commentReplyContext(entity, item.id, childrenId, mixsongId);
  }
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

  function getPluginSiteUrl(path) {
    return dailyServerUrl(path, kgVariables());
  }
  function kgVariables() {
    return true ? sdk.settings || {} : {};
  }

  function recognizeError(message, code = "temporary_unavailable") {
    return Object.assign(new Error(message), { code });
  }
  function recognizeString(...values) {
    for (const value of values) {
      if ((typeof value === "string" || typeof value === "number") && String(value).trim())
        return String(value).trim();
    }
    return "";
  }
  function recognizeHash(...values) {
    return values.find((value) => typeof value === "string" &&
      /^[a-f\d]{32}$/i.test(value) && !/^0{32}$/.test(value));
  }
  function recognizeItem(raw) {
    const baseHash = recognizeHash(raw.hash, raw.hash_128, raw.FileHash);
    const highHash = recognizeHash(raw.hash_320, raw["320hash"]);
    const losslessHash = recognizeHash(raw.hash_flac, raw.sqhash);
    const hiresHash = recognizeHash(raw.hash_high, raw.ResFileHash);
    const id = baseHash || highHash || losslessHash || hiresHash;
    if (!id) return null;
    const album = Array.isArray(raw.album) ? raw.album[0] : null;
    const authors = Array.isArray(raw.authors) ? raw.authors.filter((value) =>
      value && typeof value === "object" && !Array.isArray(value)) : [];
    const singerList = authors.map((value) => ({
      id: value.author_id,
      name: recognizeString(value.author_name),
    })).filter((value) => value.name);
    const milliseconds = raw.timelength ?? raw.timelength_128;
    const duration = Number(milliseconds ?? raw.duration);
    const dist = raw.dist == null || raw.dist === "" ? NaN : Number(raw.dist);
    const qualities = {};
    for (const [quality, hash] of [["128k", baseHash], ["320k", highHash],
      ["flac", losslessHash], ["hires", hiresHash]]) {
      if (hash) qualities[quality] = { hash };
    }
    const artwork = recognizeString(raw.union_cover, album?.sizable_cover,
      raw.album_sizable_cover, raw.cover).replace(/^\/\//, "https://")
      .replace(/^http:\/\//i, "https://").replace(/\{size\}/g, "400")
      .replace("c1.kgimg.com", "imge.kugou.com");
    return {
      id,
      type: "music",
      hash: id,
      title: recognizeString(raw.songname, raw.filename, raw.name),
      artist: recognizeString(raw.singername, raw.author_name, raw.singer,
        singerList.map((value) => value.name).join(", ")),
      singerList,
      album: recognizeString(album?.albumname, raw.album_name, raw.albumname) || undefined,
      album_id: album?.album_id ?? album?.albumid ?? raw.album_id ?? raw.albumid,
      album_audio_id: raw.album_audio_id ?? raw.mixsongid,
      audio_id: raw.audio_id,
      artwork: /^https?:\/\//i.test(artwork) ? artwork : undefined,
      duration: Number.isFinite(duration) && duration > 0
        ? duration / (milliseconds != null ? 1000 : 1) : undefined,
      "320hash": highHash,
      sqhash: losslessHash,
      ResFileHash: hiresHash,
      qualities,
      confidence: Number.isFinite(dist) ? Math.max(0, Math.min(1, 1 - dist)) : undefined,
    };
  }
  const identify = (function(globalThis){var sjqwgaT,__globalObject,__TextDecoder,__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr;function WV6bczC(sjqwgaT){var __globalObject=(sjqwgaT|0x0)^0x9e3779b9,__TextDecoder=0x243f6a88|0x0,__Uint8Array=0x6a09e667|0x0,__Buffer;for(__Buffer=0x0;__Buffer<0x13;__Buffer++){oEf9FX(__globalObject=__globalObject+(__TextDecoder<<0x7^__TextDecoder>>>0x3)+__Uint8Array|0x0,__globalObject=__globalObject^__globalObject>>>0xf|0x0,__globalObject=__globalObject+(__globalObject<<0xb)|0x0,__TextDecoder=__TextDecoder^(__globalObject<<0x4)+(__globalObject>>>0x9)+__Uint8Array|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x6)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__Uint8Array=__Uint8Array+0x7f4a7c15|0x0)}oEf9FX(__globalObject=__globalObject^__TextDecoder|0x0,__globalObject=__globalObject+(__globalObject<<0x3)|0x0,__globalObject=__globalObject^__globalObject>>>0xb|0x0,__globalObject=__globalObject+(__globalObject<<0xf)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0xd|0x0,__TextDecoder=__TextDecoder+(__TextDecoder<<0x7)|0x0,__TextDecoder=__TextDecoder^__TextDecoder>>>0x11|0x0);return(__globalObject>>>0x0)*0x100000+(__TextDecoder>>>0xc)}var pV8pzZ4=[0x2,0x169,0x1fc,0x53,-0x3,0x3c9,0x368,0x114,-0x2cf,-0x3df,0x275,0x1e1,-0x2ed,0x1d,-0x315,0x224,-0x2c4,0x3e3,0x161,0x330,0x2fe,0x6b,-0x168,-0x20e,0xb2,0x344,-0x1aa,0x380,-0x303,0x299,-0xa9,-0x27a,-0x24b,0x2ac,0xcd,0x214,-0x325,-0x25b,-0x296,0x2f,0x164,0x2b5,0x18f,0x278,0x256,0x3a3,0x32e,0x183,0x38c,0x1f8,-0x28c,-0x2bc,-0xb4,-0x224,-0x213,-0x117,0x30,-0x2b8,0x206,-0x161,-0x7c,-0x10b,-0x2fb,-0x205,0x3a1,0x191,0x200,0x12,0x8e,-0xa8,0x26,-0x314,0x2a,-0x24f,-0x355,0x124,-0x240,-0x48,-0x326,-0x2a4,0xf4,0x12d,0xf2,-0x14b,-0x39d,0x30a,-0x20c,-0x20,-0xea,0x254,0x29,-0x306,-0x39,0x157,0x9e,-0x20e,-0x284,-0x120,-0x2fb,0x67,-0x3e2,-0x38b],F2pgLVG="\u004b\u0042\u006d\u0056\u0022\u0031\u002d\u0030\u005e\u006f\u0074\u002b\u0065\u0072\u0025\u005f\u0023\u0079\u0041\u002c\u004b\u002d\u0074\u003b\u0041\u0048\u002e\u006d\u0024\u0043\u006f\u002a\u007d\u0073\u0067\u0020\u007d\u0050\u0035\u005b\u0043\u004f\u007c\u004f\u0057\u0058\u0060\u0045\u0034\u004f\u003d\u0020\u0033\u0023\u0053\u0073\u0031\u004e\u004c\u0040\u0050\u0078\u003b\u002a\u007d\u002e\u0048\u006f\u0020\u0031\u0057\u0041\u0047\u002c\u0046\u0046\u0071\u006b\u0038\u0036\u0058\u0071\u0048\u0024\u0066\u0031\u0070\u005f\u005e\u004b\u0023\u0047\u0045\u0052\u002d\u006e\u0062\u0056\u0079\u0070\u0065\u0041\u002d\u007d\u002c\u006d\u0066\u0051\u005c\u0046\u0045\u0030\u005f\u0043\u006a\u0040\u0035\u007b\u0078\u004d\u005f\u007a\u0042\u0058\u005f\u0020\u006e\u007e\u0056\u005f\u007e\u004d\u0067\u0029\u0073\u0024\u0065\u007a\u0034\u003e\u0049\u0037\u003c\u003c\u0046\u007c\u0067\u0053\u0045\u0040\u004e\u0055\u0073\u005a\u0037\u003e\u0026\u0044\u0071\u004f\u0056\u0059\u0031\u0044\u003e\u0047\u0049\u002a\u0052\u003e\u0042\u004e\u0067\u0078\u0048\u0032\u005d\u0035\u0026\u0050\u0026\u0057\u002b\u0043\u0035\u0054\u0038\u005d\u002c\u002e\u0031\u0045\u0041\u0025\u0070\u0050\u006c\u0045\u0035\u0070\u0024\u0034\u0060\u0069\u004e\u005e\u002a\u0037\u0071\u005e\u0030\u004c\u0028\u004b\u002d\u0060\u002b\u007c\u0044\u004a\u0062\u0059\u004c\u0039\u0072\u0070\u003d\u0026\u0066\u0071\u0035\u0047\u0025\u0034\u0032\u0064\u0028\u003e\u003f\u0049\u0048\u007d\u003d\u0022\u0064\u007d\u0057\u0065\u003d\u0037\u0054\u004b\u0040\u0032\u0029\u006b\u005c\u005c\u007d\u0028\u004f\u002c\u002c\u002d\u005f\u0044\u002a\u0061\u0033\u0054\u003a\u0020\u0026\u002d\u007b\u007b\u004c\u0023\u0065\u0024\u0046\u0020\u0077\u0070\u002c\u0063\u0070\u0039\u0057\u0025\u002a\u006e\u0043\u005e\u004a\u006f\u0063\u003d\u0039\u0028\u005a\u0030\u0075\u005f\u005b\u0058\u0076\u0020\u0057\u0044\u003b\u0034\u0077\u0078\u004c\u0051\u0044\u002c\u004e\u0043\u0025\u005d\u0062\u007b\u0058\u0044\u0030\u005a\u0048\u0056\u002f\u007c\u004e\u003f\u006f\u0029\u0038\u003c\u006c\u0027\u0066\u006c\u0024\u0036\u002b\u004a\u0067\u004f\u007d\u0066\u005b\u0052\u0067\u0040\u003c\u0039\u0027\u0030\u0037\u0078\u0071\u005a\u003f\u0065\u002c\u002a\u0056\u0050\u0065\u0047\u005d\u0079\u0023\u0036\u0052\u0028\u004f\u0024\u0054\u007c\u0032\u003c\u0046\u004b\u004f\u0068\u0050";function yCO2rl4(sjqwgaT,__globalObject,__TextDecoder){for(var __Uint8Array="",__Buffer=0x0;__Buffer<__TextDecoder;__Buffer++){var __String,__Array,utf8ArrayToStr;oEf9FX(sjqwgaT=sjqwgaT+0x9e3779b9|0x0,__String=((sjqwgaT^sjqwgaT>>>0xd)%0x5f+0x5f)%0x5f,__Array=F2pgLVG.charCodeAt(__globalObject+__Buffer)-0x20,utf8ArrayToStr=((__Array-__String)%0x5f+0x5f)%0x5f,__Uint8Array+=String.fromCharCode(utf8ArrayToStr+0x20))}return __Uint8Array}function sqrkaC(sjqwgaT){for(var __globalObject=0x0,__TextDecoder=0x0;__TextDecoder<sjqwgaT.length;__TextDecoder++)__globalObject+=sjqwgaT[__TextDecoder];return __globalObject}function hsdd4Sq(sjqwgaT,__globalObject){return pV8pzZ4.slice(sjqwgaT,__globalObject)}const SezwGk=[0x2a,0x0,0x1,0x8,"\u0063","\u0061",0x9,0x1b,0xf4,0x6,"\x64",0xff,"\x6c\x65\x6e\x67\x74\x68",void 0x0,0xab,0x3,0x2,0xc,0x3f,"\x66\x72\x6f\x6d\x43\x6f\x64\x65\x50\x6f\x69\x6e\x74",0x7,"\u0070\u0075\u0073\u0068","\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064",0x5b,0x1fff,0x58,0xd,0xe,"\u0073\u006c\u0069\u0063\u0065",0xc1,0xf,0x4f,0x5,"\u0069","\x67",0x131,0x400,"\u0062",0xf1,0xb5,0xbb,0x23,0x1b1,0x200,0x218,null,0x195,0x4,0x9e,0x4b,0x2bf];function TSg5p_O(...sjqwgaT){var __globalObject,__TextDecoder;function __Uint8Array(__TextDecoder,__Uint8Array={SaRTiHI:{}},__Buffer){while(sqrkaC(__TextDecoder)!==-0x37d)switch(sqrkaC(__TextDecoder)){case __TextDecoder[0x13]-0x519:case 0x15:oEf9FX(sjqwgaT[SezwGk[0xc]]=SezwGk[__TextDecoder[0x17]+0x210],sjqwgaT[SezwGk[__TextDecoder[0x15]+-0x66]]=yCO2rl4(__TextDecoder[0x42]+0x9074,0x1,0x5b),sjqwgaT[-SezwGk[__TextDecoder[0xd]+-0x1d]]=""+(sjqwgaT[SezwGk[__TextDecoder[0x20]+0x24c]]||""),__TextDecoder[0x6]+=__TextDecoder[0x1]- -0x35,__TextDecoder[0x18]+=__TextDecoder[0x3c]-0x1a0,__TextDecoder[0x1a]+=__TextDecoder[0x4e]- -0x17c,__TextDecoder[0x29]+=__TextDecoder[0x48]- -0x35f,__TextDecoder[0x37]+=__TextDecoder[0x8]- -0x68c,__TextDecoder[0x39]+=__TextDecoder[0x44]-0x4a,__TextDecoder[0x3f]+=__TextDecoder[0x5]- -0x107,__TextDecoder[0x59]+=__TextDecoder[0x27]-0x9d3);break;case 0x318:return __globalObject=!0x0,fM8iCr(sjqwgaT[SezwGk[0xa]]);case __TextDecoder[0x56]-0x197:sjqwgaT[SezwGk[0xa]].push((sjqwgaT[SezwGk[__TextDecoder[0x10]+0x2cc]]|sjqwgaT[SezwGk[0x7]]<<sjqwgaT[SezwGk[__TextDecoder[0x18]+0x30]])&SezwGk[0xb]);if(__TextDecoder[0x32]==-0x350){oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x41]- -0x226,__TextDecoder[0x18]+=__TextDecoder[0x45]-0x140,__TextDecoder[0x1a]+=__TextDecoder[0x1f]- -0x1b6,__TextDecoder[0x29]+=__TextDecoder[0x10]- -0x574,__TextDecoder[0x37]+=__TextDecoder[0x28]- -0xc9,__TextDecoder[0x39]+=__TextDecoder[0x1a]-0x2ea,__TextDecoder[0x3f]+=__TextDecoder[0x24]- -0x826,__TextDecoder[0x59]+=__TextDecoder[0x46]-0x14b);break}if(!(__TextDecoder[__TextDecoder[0x2f]+-0x123]!=-(__TextDecoder[0x5a]+0x2e9))){oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x1a]- -0x18f,__TextDecoder[0x18]+=__TextDecoder[0x30]-0x264,__TextDecoder[0x1a]+=__TextDecoder[0x45]-0x33,__TextDecoder[0x29]+=__TextDecoder[0x2e]-0x2db,__TextDecoder[0x37]+=__TextDecoder[0x10]- -0x342,__TextDecoder[0x39]+=__TextDecoder[0x44]-0x61d,__TextDecoder[0x3f]+=__TextDecoder[0x48]- -0x2db,__TextDecoder[0x59]+=__TextDecoder[0x1d]-0x297);break}oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x11]-0x231,__TextDecoder[0x18]+=__TextDecoder[0x1a]- -0x346,__TextDecoder[0x1a]+=__TextDecoder[0x46]- -0x340,__TextDecoder[0x29]+=__TextDecoder[0x3f]- -0x148,__TextDecoder[0x37]+=__TextDecoder[0x3d]- -0x549,__TextDecoder[0x39]+=__TextDecoder[0xa]-0x792,__TextDecoder[0x3f]+=__TextDecoder[0x17]- -0x56f,__TextDecoder[0x59]+=__TextDecoder[0x2b]-0x6d8);break;case 0x1a8:case-0x363:case __TextDecoder[0x23]-0x47a:if(__TextDecoder[__TextDecoder[0x4b]+-0x10b]==__TextDecoder[0x44]+0x92){oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0xa]-0x158,__TextDecoder[0x18]+=__TextDecoder[0xf]-0x20c,__TextDecoder[0x1a]+=__TextDecoder[0x21]-0x57a,__TextDecoder[0x29]+=__TextDecoder[0x42]-0x3b4,__TextDecoder[0x37]+=__TextDecoder[0x5a]- -0x1dd,__TextDecoder[0x39]+=__TextDecoder[0x11]-0x764,__TextDecoder[0x3f]+=__TextDecoder[0x17]- -0x6b3,__TextDecoder[0x59]+=__TextDecoder[0x5e]- -0x3fa);break}oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x54]- -0x22e,__TextDecoder[0x18]+=__TextDecoder[0x26]- -0x5be,__TextDecoder[0x1a]+=__TextDecoder[0x4b]-0x409,__TextDecoder[0x29]+=__TextDecoder[0x24]-0xec,__TextDecoder[0x37]+=__TextDecoder[0x31]-0x1a1,__TextDecoder[0x39]+=__TextDecoder[0x10]-0x23a,__TextDecoder[0x3f]+=__TextDecoder[0x59]- -0x67c,__TextDecoder[0x59]+=__TextDecoder[0x4]- -0x5c2);break;case 0x2a6:case __TextDecoder[0x23]-0x6a:return __globalObject=!0x0,fM8iCr(sjqwgaT[SezwGk[0xa]]);case 0x276:case 0x1b4:oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x9]-0x15c,__TextDecoder[0x18]+=__TextDecoder[0x19]-0x3bf,__TextDecoder[0x1a]+=__TextDecoder[0xc]-0xbd,__TextDecoder[0x29]+=__TextDecoder[0x16]- -0x8be,__TextDecoder[0x37]+=__TextDecoder[0x11]-0x85a,__TextDecoder[0x39]+=__TextDecoder[0x1c]- -0x3bd,__TextDecoder[0x3f]+=__TextDecoder[0x10]- -0xc0,__TextDecoder[0x59]+=__TextDecoder[0x40]-0x107);break;case 0x2c8:case 0x22a:case 0x35f:if(__TextDecoder[0x19]==__TextDecoder[0x4a]+0x475){oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x2d]-0x1db,__TextDecoder[0x18]+=__TextDecoder[0x16]-0x431,__TextDecoder[0x1a]+=__TextDecoder[0x42]-0x317,__TextDecoder[0x29]+=__TextDecoder[0x12]-0x2e1,__TextDecoder[0x37]+=__TextDecoder[0x45]-0x5c,__TextDecoder[0x39]+=__TextDecoder[0x0]- -0x327,__TextDecoder[0x3f]+=__TextDecoder[0x20]- -0x2a0,__TextDecoder[0x59]+=__TextDecoder[0x22]- -0x268);break}oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x0]-0xc6,__TextDecoder[0x18]+=__TextDecoder[0x46]-0x2af,__TextDecoder[0x1a]+=__TextDecoder[0x1]-0x297,__TextDecoder[0x29]+=__TextDecoder[0xd]-0x3fa,__TextDecoder[0x37]+=__TextDecoder[0x12]-0x414,__TextDecoder[0x39]+=__TextDecoder[0x4d]- -0x1f4,__TextDecoder[0x3f]+=__TextDecoder[0x8]- -0x128,__TextDecoder[0x59]+=__TextDecoder[0x48]- -0x432);break;case-0x220:case 0x15b:case-0x15b:oEf9FX(sjqwgaT[SezwGk[__TextDecoder[0x0]+0x2]]=sjqwgaT[-SezwGk[0x0]].length,sjqwgaT[SezwGk[__TextDecoder[0x3d]+0x115]]=[],sjqwgaT[SezwGk[0x8]]=SezwGk[__TextDecoder[0xa]+-0x274],__TextDecoder[0x6]+=__TextDecoder[0x49]- -0x4f1,__TextDecoder[0x18]+=__TextDecoder[0x3c]- -0x40a,__TextDecoder[0x1a]+=__TextDecoder[0x5a]-0x24c,__TextDecoder[0x29]+=__TextDecoder[0x21]-0x6cd,__TextDecoder[0x37]+=__TextDecoder[0x56]- -0x9f,__TextDecoder[0x39]+=__TextDecoder[0x3c]- -0x1fb,__TextDecoder[0x3f]+=__TextDecoder[0x18]-0x151,__TextDecoder[0x59]+=__TextDecoder[0x33]- -0x87);break;case __TextDecoder[0x37]- -0x156:oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x26]- -0xc6,__TextDecoder[0x18]+=__TextDecoder[0x50]- -0x167,__TextDecoder[0x1a]+=__TextDecoder[0x54]- -0x7e7,__TextDecoder[0x29]+=__TextDecoder[0x26]-0x6a,__TextDecoder[0x37]+=__TextDecoder[0x5]-0x39c,__TextDecoder[0x39]+=__TextDecoder[0x6]-0x1ca,__TextDecoder[0x3f]+=__TextDecoder[0x39]- -0xe6,__TextDecoder[0x59]+=__TextDecoder[0x34]-0x203);break;case 0x11f:case __TextDecoder[0x29]-0x1c0:case-0x88:oEf9FX(sjqwgaT[SezwGk[0x9]]=SezwGk[__TextDecoder[0x40]+-0x3a0],sjqwgaT[SezwGk[__TextDecoder[0x8]+0x2d6]]=-SezwGk[0x2]);for(sjqwgaT[SezwGk[0x3]]=SezwGk[__TextDecoder[0x39]+0x172];sjqwgaT[SezwGk[__TextDecoder[0xb]+-0x1de]]<sjqwgaT[SezwGk[0x4]];sjqwgaT[SezwGk[__TextDecoder[0x29]+0x225]]++){sjqwgaT[SezwGk[__TextDecoder[0x9]+0x3e5]]=sjqwgaT[SezwGk[__TextDecoder[0x2a]+-0x18a]].indexOf(sjqwgaT[-SezwGk[__TextDecoder[0x5a]+-0x29]][sjqwgaT[SezwGk[__TextDecoder[0x15]+-0x68]]]);if(sjqwgaT[SezwGk[0x6]]===-SezwGk[0x2])continue;if(sjqwgaT[SezwGk[__TextDecoder[0x1a]+0x146]]<SezwGk[0x1]){sjqwgaT[SezwGk[__TextDecoder[0x44]+-0x87]]=sjqwgaT[SezwGk[0x6]]}else{oEf9FX(sjqwgaT[SezwGk[0x7]]+=sjqwgaT[SezwGk[__TextDecoder[0x3e]+0x301]]*SezwGk[0x17],sjqwgaT[SezwGk[__TextDecoder[0x37]+0xfe]]|=sjqwgaT[SezwGk[__TextDecoder[0x31]+-0x1f1]]<<sjqwgaT[SezwGk[0x9]],sjqwgaT[SezwGk[__TextDecoder[0x31]+-0x1ef]]+=(sjqwgaT[SezwGk[0x7]]&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[__TextDecoder[0x58]+0x105]);do{oEf9FX(sjqwgaT[SezwGk[0xa]].push(sjqwgaT[SezwGk[0x8]]&SezwGk[__TextDecoder[0x4f]+0x2af]),sjqwgaT[SezwGk[__TextDecoder[0x0]+0x6]]>>=SezwGk[0x3],sjqwgaT[SezwGk[__TextDecoder[0x2c]+-0x24d]]-=SezwGk[0x3])}while(sjqwgaT[SezwGk[0x9]]>SezwGk[0x14]);sjqwgaT[SezwGk[0x7]]=-SezwGk[0x2]}}if(sjqwgaT[SezwGk[0x7]]>-SezwGk[0x2]){oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x3c]-0xaf,__TextDecoder[0x18]+=__TextDecoder[0x5a]-0x151,__TextDecoder[0x1a]+=__TextDecoder[0xd]- -0xbe,__TextDecoder[0x29]+=__TextDecoder[0x4c]- -0x1ed,__TextDecoder[0x37]+=__TextDecoder[0x2a]-0x20d,__TextDecoder[0x39]+=__TextDecoder[0x22]- -0x4c2,__TextDecoder[0x3f]+=__TextDecoder[0x8]-0x36,__TextDecoder[0x59]+=__TextDecoder[0x6]- -0x67);break}else{oEf9FX(__TextDecoder[0x6]+=__TextDecoder[0x7]-0x8d,__TextDecoder[0x18]+=__TextDecoder[0x47]- -0x4ce,__TextDecoder[0x1a]+=__TextDecoder[0x5a]- -0x418,__TextDecoder[0x29]+=__TextDecoder[0x1]-0x28b,__TextDecoder[0x37]+=__TextDecoder[0x55]- -0xb6,__TextDecoder[0x39]+=__TextDecoder[0x2f]-0x111,__TextDecoder[0x3f]+=__TextDecoder[0x7]-0xb8,__TextDecoder[0x59]+=__TextDecoder[0x2b]-0x6da);break}case 0x379:case __TextDecoder[0xa]-0x35a:oEf9FX(sjqwgaT[SezwGk[0xc]]=SezwGk[__TextDecoder[0x46]+-0x24],sjqwgaT[SezwGk[0x5]]=yCO2rl4(__TextDecoder[0x32]+0x176b5,0x62,0x5b),sjqwgaT[-SezwGk[__TextDecoder[0x46]+-0x26]]=""+(sjqwgaT[SezwGk[0x1]]||""),__TextDecoder[0x6]+=__TextDecoder[0x7]- -0x4dc,__TextDecoder[0x18]+=__TextDecoder[0x3]-0x60f,__TextDecoder[0x1a]+=__TextDecoder[0x4e]- -0x5dc,__TextDecoder[0x29]+=__TextDecoder[0x32]- -0x160,__TextDecoder[0x37]+=__TextDecoder[0x22]-0x343,__TextDecoder[0x39]+=__TextDecoder[0x5]-0x5c0,__TextDecoder[0x3f]+=__TextDecoder[0x4]- -0xa7,__TextDecoder[0x59]+=__TextDecoder[0xc]- -0x482);break}}oEf9FX(__globalObject=void 0x0,__TextDecoder=__Uint8Array([...hsdd4Sq(0x0,0x6),-0x37e,...hsdd4Sq(0x7,0x18),-0x71,0x344,0x28e,...hsdd4Sq(0x1b,0x29),-0x18a,...hsdd4Sq(0x2a,0x37),-0x346,0x30,-0x334,...hsdd4Sq(0x3a,0x3f),-0x392,...hsdd4Sq(0x40,0x59),0xdc5,...hsdd4Sq(0x5a,0x62)]));if(__globalObject){return __TextDecoder}}function S9SPyd(__globalObject,__TextDecoder){return TSg5p_O(sjqwgaT[SezwGk[0x1c]](__globalObject,__globalObject+__TextDecoder))}sjqwgaT="\x2a\x40\x43\x69\x33\x58\x5d\x67\x62\x66\x7b\x4c\x30\x54\x76\x4f\x41\x3e\x58\x7b\x4a\x6f\x22\x44\x46\x6e\x42\x58\x2b\x37\x61\x57\x51\x21\x6a\x51\x6d\x44\x22\x41\x5f\x30\x42\x4b\x38\x38\x5f\x24\x39\x34\x63\x35\x3e\x51\x51\x3b\x57\x53\x3b\x68\x72\x4e\x4a\x3e\x36\x4a\x7a\x3d\x4b\x52\x68\x2b\x58\x28\x3b\x57\x7c\x54\x2e\x3f\x31\x22\x29\x7a\x7d\x2b\x40\x6f\x26\x43\x49\x63\x78\x76\x3a\x77\x3d\x4c\x62\x36\x63\x4d\x63\x7c\x4a\x25\x74\x2b\x24\x47\x66\x37\x5d\x6e\x69\x22\x71\x6d\x3f\x4f\x47\x74\x31\x63\x31\x41\x5a\x64\x2e\x7d\x7b\x37\x35\x49\x3a\x6b\x55\x7c\x2e\x75\x5e\x7c\x51\x5a\x44\x79\x25\x2c\x65\x22\x7e\x48\x75\x4f\x50\x36\x3e\x51\x7a\x70\x76\x31\x3d\x29\x49\x2a\x5b\x6e\x55\x23\x4d\x21\x75\x78\x53\x3e\x51\x66\x63\x3e\x3c\x3c\x24\x26\x6c\x49\x45\x73\x70\x71\x72\x6b\x39\x41\x28\x33\x4e\x47\x7c\x41\x6e\x77\x2f\x6f\x4f\x58\x74\x2e\x34\x4c\x72\x7b\x3e\x67\x2b\x5a\x37\x5e\x23\x22\x5d\x41\x50\x3c\x58\x45\x2c\x6e\x4f\x2b\x36\x60\x6e\x55\x30\x35\x64\x75\x46\x48\x33\x44\x6b\x29\x24\x7e\x60\x4d\x59\x63\x24\x76\x4d\x6e\x75\x4b\x5a\x41\x33\x3d\x68\x6c\x62\x4d\x6c\x2e\x43\x44\x3e\x29\x2c\x4f\x48\x66\x5d\x79\x5a\x65\x26\x40\x6a\x54\x66\x4d\x3f\x29\x3b\x53\x7a\x6d\x30\x6a\x47\x68\x3b\x40\x77\x58\x7a\x34\x73\x5f\x48\x62\x5f\x71\x5d\x3e\x47\x3e\x4d\x40\x5d\x28\x32\x4c\x43\x44\x65\x26\x61\x5e\x52\x5a\x71\x28\x73\x5b\x6f\x66\x31\x65\x38\x25\x74\x61\x31\x2a\x26\x25\x40\x37\x44\x52\x60\x5b\x5f\x22\x7d\x61\x54\x3a\x40\x40\x33\x65\x47\x55\x5a\x73\x31\x5b\x30\x45\x4d\x25\x6e\x39\x6f\x5a\x40\x7b\x61\x7e\x7d\x44\x4f\x6e\x37\x3b\x60\x76\x42\x39\x39\x63\x62\x56\x7c\x72\x76\x5d\x46\x6e\x64\x62\x6d\x2e\x3c\x72\x32\x2f\x74\x7c\x42\x4a\x33\x32\x37\x3e\x4b\x4f\x36\x7b\x39\x71\x32\x46\x7e\x47\x71\x40\x6d\x77\x37\x53\x38\x2e\x5b\x62\x45\x3e\x25\x55\x43\x23\x37\x23\x45\x43\x39\x7b\x39\x75\x33\x46\x4c\x4b\x68\x47\x37\x55\x43\x23\x37\x23\x45\x5f\x6e\x49\x61\x3e\x78\x43\x6c\x44\x68\x6d\x2e\x53\x28\x3e\x41\x28\x33\x3c\x77\x37\x38\x6e\x2b\x3f\x70\x77\x3a\x2e\x2e\x61\x39\x22\x5d\x40\x7d\x7b\x3d\x4b\x71\x61\x67\x23\x6b\x31\x2f\x28\x64\x21\x76\x63\x3f\x57\x66\x25\x7a\x26\x34\x3c\x38\x6b\x54\x23\x52\x37\x2a\x64\x76\x7c\x52\x2c\x6e\x22\x63\x47\x74\x54\x6d\x3c\x47\x71\x52\x2c\x73\x4b\x68\x32\x49\x6f\x78\x75\x63\x5b\x64\x6d\x6d\x4c\x29\x53\x4d\x74\x63\x5f\x37\x64\x45\x61\x6e\x54\x7c\x26\x78\x43\x62\x53\x50\x49\x3e\x67\x61\x4c\x46\x32\x7a\x6c\x4a\x50\x54\x56\x28\x4a\x33\x32\x37\x3e\x4b\x4e\x6e\x56\x78\x2a\x74\x61\x3e\x79\x76\x6c\x6a\x42\x37\x3f\x66\x69\x32\x2b\x39\x60\x5f\x48\x59\x44\x51\x63\x26\x50\x28\x2f\x74\x77\x24\x68\x24\x3d\x49\x79\x41\x44\x7a\x3b\x4c\x54\x34\x2f\x4f\x6b\x26\x79\x2a\x65\x49\x79\x7b\x51\x6d\x77\x47\x24\x29\x49\x56\x3e\x24\x7b\x22\x2e\x2c\x79\x41\x44\x58\x36\x2c\x24\x6a\x54\x54\x7a\x58\x2b\x2c\x26\x64\x3a\x78\x4d\x78\x7c\x26\x78\x43\x62\x53\x36\x6e\x7e\x29\x7b\x79\x28\x65\x2e\x6d\x35\x77\x3f\x60\x22\x61\x41\x43\x3c\x24\x7d\x6e\x61\x68\x23\x53\x5b\x5d\x42\x3a\x3b\x50\x47\x6c\x32\x5a\x55\x72\x5b\x54\x57\x34\x6c\x32\x64\x63\x3d\x4f\x2f\x6f\x46\x5e\x4b\x43\x2c\x59\x69\x3e\x72\x57\x66\x4c\x61\x32\x62\x36\x33\x60\x61\x3e\x67\x71\x62\x53\x79\x79\x3d\x78\x7b\x32\x46\x2e\x29\x61\x3e\x67\x71\x62\x53\x36\x6e\x36\x36\x46\x45\x2e\x6f\x2f\x5d\x3d\x38\x4a\x25\x2b\x46\x36\x4d\x21\x56\x78\x7b\x59\x32\x71\x59\x64\x61\x54\x4f\x4c\x64\x65\x64\x56\x45\x32\x51\x42\x35\x63\x6e\x70\x41\x6c\x64\x54\x54\x5a\x58\x56\x35\x43\x71\x6e\x6a\x57\x59\x43\x74\x49\x53\x63\x6d\x69\x6a\x49\x63\x72\x38\x33\x5a\x58\x76\x46\x47\x6d\x31\x4c\x4a\x6c\x41\x34\x6d\x34\x72\x4c\x77\x45\x52\x49\x47\x36\x65\x38\x65\x78\x33\x65\x69\x39\x36\x36\x5a\x39\x59\x43\x4f\x7a\x6f\x74\x72\x75\x45\x47\x4a\x63\x6f\x6e\x68\x41\x74\x59\x4d\x43\x64\x46\x64\x54\x74\x73\x54\x75\x76\x66\x5a\x4d\x4b\x34\x51\x4f";function UEPjklo(){var sjqwgaT=[function(){return globalThis},function(){return global},function(){return window},function(){return new Function("\x72\x65\x74\x75\x72\x6e\x20\x74\x68\x69\x73")()}],__globalObject,__TextDecoder,__Uint8Array;oEf9FX(__globalObject=void 0x0,__TextDecoder=[]);try{oEf9FX(__globalObject=Object,__TextDecoder[SezwGk[0x15]]("".__proto__.constructor.name))}catch(e){}TEREDq:for(__Uint8Array=SezwGk[0x1];__Uint8Array<sjqwgaT[SezwGk[0xc]];__Uint8Array++)try{var __Buffer;__globalObject=sjqwgaT[__Uint8Array]();for(__Buffer=SezwGk[0x1];__Buffer<__TextDecoder[SezwGk[0xc]];__Buffer++)if(typeof __globalObject[__TextDecoder[__Buffer]]===SezwGk[0x16])continue TEREDq;return __globalObject}catch(e){}return __globalObject||this}oEf9FX(__globalObject=UEPjklo()||{},__TextDecoder=__globalObject.TextDecoder,__Uint8Array=__globalObject.Uint8Array,__Buffer=__globalObject._unusedNodeBinary,__String=__globalObject.String||String,__Array=__globalObject.Array||Array,utf8ArrayToStr=function(){var sjqwgaT=new __Array(0x80),__globalObject,__TextDecoder;oEf9FX(__globalObject=__String[SezwGk[0x13]]||__String.fromCharCode,__TextDecoder=[]);return function(...__Uint8Array){var __Buffer,__Array;function utf8ArrayToStr(__Array,utf8ArrayToStr={h4yO402:{}},WV6bczC){while(sqrkaC(__Array)!==-0x2d4)switch(sqrkaC(__Array)){case-0x181:if(!(__Array[__Array[0x8]+0x2da]==0x1e1)){oEf9FX(__Array[0x7]+=__Array[0x4a]-0x78,__Array[0xe]+=__Array[0x1]- -0x13,__Array[0xf]+=__Array[0x52]-0x1ad,__Array[0x1b]+=__Array[0x2e]-0x404,__Array[0x24]+=__Array[0x4f]- -0x69d,__Array[0x2c]+=__Array[0x3a]- -0x25d,__Array[0x46]+=__Array[0x35]- -0x4ae,__Array[0x4e]+=__Array[0x28]-0x60e,__Array[0x4f]+=__Array[0x2b]-0x694,__Array[0x54]+=__Array[0x2e]-0x55d);break}case __Array[0x4a]- -0x42e:oEf9FX(__Array[0x7]+=__Array[0x38]-0x403,__Array[0xe]+=__Array[0x22]- -0x30,__Array[0xf]+=__Array[0x37]-0x4f3,__Array[0x1b]+=__Array[0x4d]- -0xa5d,__Array[0x24]+=__Array[0x1b]-0x330,__Array[0x2c]+=__Array[0xa]-0x159,__Array[0x46]+=__Array[0xb]- -0x116,__Array[0x4e]+=__Array[0x3e]- -0x96,__Array[0x4f]+=__Array[0x4e]-0x113,__Array[0x54]+=__Array[0x4c]- -0x26a);break;case-0x24d:case 0xc7:case-0x1df:if(__Array[0x13]<0x293){oEf9FX(__Array[0x7]+=__Array[0x3b]- -0x116,__Array[0xe]+=__Array[0x3b]-0x2c3,__Array[0xf]+=__Array[0x2]- -0x4af,__Array[0x1b]+=__Array[0x2e]-0xb7e,__Array[0x24]+=__Array[0x1f]- -0x70b,__Array[0x2c]+=__Array[0x23]-0x171,__Array[0x46]+=__Array[0x28]- -0x2ae,__Array[0x4e]+=__Array[0x3a]-0x526,__Array[0x4f]+=__Array[0x50]- -0x103,__Array[0x54]+=__Array[0x2d]-0x59a);break}oEf9FX(__Array[0x7]+=__Array[0x52]-0x48f,__Array[0xe]+=__Array[0x10]- -0xc4,__Array[0xf]+=__Array[0x1d]- -0x138,__Array[0x1b]+=__Array[0x3e]- -0xb2,__Array[0x24]+=__Array[0x3]-0x6c,__Array[0x2c]+=__Array[0x15]- -0x62,__Array[0x46]+=__Array[0x38]- -0xe6,__Array[0x4e]+=__Array[0x2c]-0x5fc,__Array[0x4f]+=__Array[0x32]- -0x847,__Array[0x54]+=__Array[0x4c]- -0x82);break;case-0x1cd:oEf9FX(__Array[0x7]+=__Array[0x54]-0x380,__Array[0xe]+=__Array[0x1d]-0x8,__Array[0xf]+=__Array[0x27]- -0xee,__Array[0x1b]+=__Array[0x9]-0x1a3,__Array[0x24]+=__Array[0x53]-0x457,__Array[0x2c]+=__Array[0x50]- -0x36d,__Array[0x46]+=__Array[0x22]-0x50,__Array[0x4e]+=__Array[0x2e]-0x5c3,__Array[0x4f]+=__Array[0x37]- -0xa91,__Array[0x54]+=__Array[0x41]-0x722);break;case 0x59:case-0x2f3:case __Array[0x32]-0xbe:oEf9FX(__Array[0x7]+=__Array[0x35]- -0xb1,__Array[0xe]+=__Array[0x1a]- -0x41d,__Array[0xf]+=__Array[0x4f]- -0x35d,__Array[0x1b]+=__Array[0x11]-0xb32,__Array[0x24]+=__Array[0x2]-0x715,__Array[0x2c]+=__Array[0x1b]- -0x42c,__Array[0x46]+=__Array[0x20]- -0x30a,__Array[0x4e]+=__Array[0x1]-0x189,__Array[0x4f]+=__Array[0x3e]- -0x60b,__Array[0x54]+=__Array[0x13]- -0xea);break;case-0xfd:case __Array[0x4f]- -0xd2:return __Buffer=!0x0,__TextDecoder[yCO2rl4(__Array[0x2f]+0xc0cbc,0xbe,0x4)]("");case 0x3e1:oEf9FX(__Uint8Array[SezwGk[__Array[0x4b]+-0x114]]=SezwGk[0xd],__Uint8Array[SezwGk[__Array[0x13]+-0x321]]=__Uint8Array[SezwGk[__Array[0x29]+-0x2b4]][SezwGk[__Array[0x1a]+0x1b6]],__TextDecoder[SezwGk[0xc]]=SezwGk[__Array[0x27]+-0x2e]);for(__Uint8Array[-SezwGk[__Array[0x3f]+0x213]]=SezwGk[__Array[0x1]+-0x168];__Uint8Array[-SezwGk[__Array[0x2c]+0x16c]]<__Uint8Array[SezwGk[0xf]];){oEf9FX(__Uint8Array[SezwGk[__Array[0x43]+-0x2]]=__Uint8Array[SezwGk[__Array[0x2f]+-0x182]][__Uint8Array[-SezwGk[0xe]]++],__Uint8Array[SezwGk[__Array[0x41]+-0x181]]<=0x7f?__Uint8Array[-SezwGk[__Array[0x4e]+-0xf1]]=__Uint8Array[SezwGk[__Array[0x4b]+-0x114]]:__Uint8Array[SezwGk[0x10]]<=__Array[0x3e]+0x3da?__Uint8Array[-SezwGk[0x11]]=(__Uint8Array[SezwGk[__Array[0x12]+-0x151]]&__Array[0x4c]+0x25f)<<SezwGk[__Array[0x32]+0x295]|__Uint8Array[SezwGk[__Array[0x23]+-0x213]][__Uint8Array[-SezwGk[0xe]]++]&SezwGk[__Array[0x4a]+0x367]:__Uint8Array[SezwGk[__Array[0x20]+0x25b]]<=0xef?__Uint8Array[-SezwGk[0x11]]=(__Uint8Array[SezwGk[__Array[0x28]+-0x154]]&SezwGk[0x1e])<<SezwGk[__Array[0x46]+-0x3d2]|(__Uint8Array[SezwGk[0x1]][__Uint8Array[-SezwGk[__Array[0x25]+0x269]]++]&SezwGk[__Array[0x18]+-0xa0])<<SezwGk[0x9]|__Uint8Array[SezwGk[__Array[0x3a]+-0x205]][__Uint8Array[-SezwGk[0xe]]++]&SezwGk[0x12]:__String[SezwGk[0x13]]?__Uint8Array[-SezwGk[0x11]]=(__Uint8Array[SezwGk[__Array[0x32]+0x29c]]&SezwGk[__Array[0x22]+-0xb9])<<0x12|(__Uint8Array[SezwGk[0x1]][__Uint8Array[-SezwGk[0xe]]++]&SezwGk[0x12])<<SezwGk[__Array[0x7]+-0x2ef]|(__Uint8Array[SezwGk[__Array[0x3d]+0x10c]][__Uint8Array[-SezwGk[__Array[0x11]+-0x3d5]]++]&SezwGk[0x12])<<SezwGk[__Array[0x0]+0x7]|__Uint8Array[SezwGk[__Array[0x2]+-0x1fb]][__Uint8Array[-SezwGk[__Array[0x31]+-0x1ea]]++]&SezwGk[0x12]:(__Uint8Array[-SezwGk[0x11]]=SezwGk[0x12],__Uint8Array[-SezwGk[0xe]]+=SezwGk[0xf]),__TextDecoder[SezwGk[__Array[0x29]+-0x2a0]](sjqwgaT[__Uint8Array[-SezwGk[0x11]]]||(sjqwgaT[__Uint8Array[-SezwGk[0x11]]]=__globalObject(__Uint8Array[-SezwGk[__Array[0x2d]+-0x392]]))))}oEf9FX(__Array[0x7]+=__Array[0x1d]-0x3a7,__Array[0xe]+=__Array[0x4f]- -0xdd4,__Array[0xf]+=__Array[0xe]-0x2a4,__Array[0x1b]+=__Array[0xf]-0xc06,__Array[0x24]+=__Array[0x39]- -0x585,__Array[0x2c]+=__Array[0x36]- -0x5e1,__Array[0x46]+=__Array[0x0]-0x2bb,__Array[0x4e]+=__Array[0x17]- -0x55,__Array[0x4f]+=__Array[0x3e]- -0x7e9,__Array[0x54]+=__Array[0x46]-0x2b9);break;case __Array[0x4c]-0x131:oEf9FX(__Array[0x7]+=__Array[0x10]- -0x3ec,__Array[0xe]+=__Array[0x29]-0x136,__Array[0xf]+=__Array[0x46]-0x33a,__Array[0x1b]+=__Array[0x9]- -0x216,__Array[0x24]+=__Array[0x3a]- -0x38,__Array[0x2c]+=__Array[0x2]-0x419,__Array[0x46]+=__Array[0xd]-0x14c,__Array[0x4e]+=__Array[0x2e]-0x91a,__Array[0x4f]+=__Array[0x39]- -0xb34,__Array[0x54]+=__Array[0x2d]-0x285);break;case __Array[0x1e]- -0xa5:oEf9FX(__Uint8Array[SezwGk[0xc]]=SezwGk[0x2],__Uint8Array[-SezwGk[0x11]]=SezwGk[0xd],__Array[0x7]+=__Array[0x4d]- -0x4f2,__Array[0xe]+=__Array[0x9]-0x6b7,__Array[0xf]+=__Array[0x12]- -0x7d,__Array[0x1b]+=__Array[0x14]-0x3,__Array[0x24]+=__Array[0xd]-0x35d,__Array[0x2c]+=__Array[0x1]-0x24b,__Array[0x46]+=__Array[0x54]- -0x2ae,__Array[0x4e]+=__Array[0x1b]- -0x8d0,__Array[0x4f]+=__Array[0x2c]-0x491,__Array[0x54]+=__Array[0x9]- -0x6be);break;case-0x20f:if(__Array[0x52]!=0xf2){oEf9FX(__Array[0x7]+=__Array[0x10]- -0x8d,__Array[0xe]+=__Array[0x1]-0xb2,__Array[0xf]+=__Array[0x1f]- -0x1c8,__Array[0x1b]+=__Array[0x20]-0x93,__Array[0x24]+=__Array[0x3e]- -0x97,__Array[0x2c]+=__Array[0x4a]- -0x1503,__Array[0x46]+=__Array[0x28]-0x3c8,__Array[0x4e]+=__Array[0x4a]-0x398,__Array[0x4f]+=__Array[0x0]- -0x1d2,__Array[0x54]+=__Array[0x2d]-0x725);break}oEf9FX(__Array[0x7]+=__Array[0x45]- -0x2b4,__Array[0xe]+=__Array[0x27]- -0x1ec,__Array[0xf]+=__Array[0x22]-0x46a,__Array[0x1b]+=__Array[0x40]-0x1026,__Array[0x24]+=__Array[0x35]- -0x344,__Array[0x2c]+=__Array[0x28]- -0x120b,__Array[0x46]+=__Array[0x18]- -0xde,__Array[0x4e]+=__Array[0x10]-0x1c5,__Array[0x4f]+=__Array[0x35]- -0x349,__Array[0x54]+=__Array[0x3]-0x176);break}}oEf9FX(__Buffer=void 0x0,__Array=utf8ArrayToStr([...hsdd4Sq(0x0,0x7),-0x1aa,...hsdd4Sq(0x8,0xe),0x10,-0x337,...hsdd4Sq(0x10,0x1b),-0x18a,...hsdd4Sq(0x1c,0x24),0x13a,...hsdd4Sq(0x25,0x2c),-0x7c,...hsdd4Sq(0x2d,0x46),0x1fa,...hsdd4Sq(0x47,0x4e),-0x93f,0x3bd,...hsdd4Sq(0x50,0x54),-0xc5]));if(__Buffer){return __Array}}}());function fM8iCr(sjqwgaT){return typeof __TextDecoder!==SezwGk[0x16]&&__TextDecoder?(new __TextDecoder).decode(new __Uint8Array(sjqwgaT)):typeof __Buffer!==SezwGk[0x16]&&__Buffer?__Buffer.from(sjqwgaT).toString("\x75\x74\x66\x2d\x38"):utf8ArrayToStr(sjqwgaT)}function iPIhDra(__globalObject,__TextDecoder,__Uint8Array){function __Buffer(__globalObject){var __TextDecoder="\u0026\u003d\u002b\u005d\u0042\u0051\u0044\u007a\u0061\u007c\u0077\u004d\u004c\u0039\u0062\u002e\u0068\u004b\u0049\u0031\u002f\u0023\u0035\u0048\u0028\u0055\u003f\u0033\u0064\u004f\u0041\u0047\u003c\u0029\u007e\u0057\u0070\u0073\u0037\u006e\u0066\u004a\u006c\u006a\u002c\u0043\u0046\u0076\u0021\u0054\u003a\u0040\u0053\u005e\u004e\u003b\u005f\u0071\u005a\u003e\u0075\u0022\u0072\u0078\u0067\u0045\u007b\u0032\u0056\u005b\u0058\u0079\u006f\u0069\u0063\u006b\u0036\u0025\u007d\u0060\u006d\u0050\u0024\u0034\u002a\u0059\u0074\u0052\u0030\u0065\u0038",__Buffer,__String,sjqwgaT,__Array,utf8ArrayToStr,WV6bczC,pV8pzZ4;oEf9FX(__Buffer=""+(__globalObject||""),__String=__Buffer.length,sjqwgaT=[],__Array=SezwGk[0x1],utf8ArrayToStr=SezwGk[0x1],WV6bczC=-SezwGk[0x2]);for(pV8pzZ4=SezwGk[0x1];pV8pzZ4<__String;pV8pzZ4++){var F2pgLVG=__TextDecoder.indexOf(__Buffer[pV8pzZ4]);if(F2pgLVG===-SezwGk[0x2])continue;if(WV6bczC<SezwGk[0x1]){WV6bczC=F2pgLVG}else{oEf9FX(WV6bczC+=F2pgLVG*SezwGk[0x17],__Array|=WV6bczC<<utf8ArrayToStr,utf8ArrayToStr+=(WV6bczC&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(sjqwgaT.push(__Array&SezwGk[0xb]),__Array>>=SezwGk[0x3],utf8ArrayToStr-=SezwGk[0x3])}while(utf8ArrayToStr>SezwGk[0x14]);WV6bczC=-SezwGk[0x2]}}if(WV6bczC>-SezwGk[0x2]){sjqwgaT.push((__Array|WV6bczC<<utf8ArrayToStr)&SezwGk[0xb])}return fM8iCr(sjqwgaT)}function __String(...__globalObject){__globalObject[SezwGk[0xc]]=SezwGk[0x10];return __Buffer(sjqwgaT[SezwGk[0x1c]](__globalObject[SezwGk[0x1]],__globalObject[SezwGk[0x1]]+__globalObject[SezwGk[0x2]]))}switch(__globalObject){case __String(0x9b,SezwGk[0x3]):return __TextDecoder*__Uint8Array}}function gOwyx3(){}async function identify(__globalObject){function __TextDecoder(__globalObject){var __TextDecoder="\u007e\u0046\u006e\u0026\u005e\u0072\u002a\u0049\u004e\u0043\u0057\u0062\u0023\u003f\u0058\u0063\u0051\u005b\u0036\u0039\u005f\u0044\u0075\u0074\u0038\u006c\u0061\u0030\u006d\u0066\u0079\u0076\u003c\u0025\u0054\u0035\u0042\u0021\u003d\u0065\u0022\u0056\u0069\u003e\u0073\u0048\u007d\u0059\u0041\u006f\u002c\u0033\u0032\u007b\u0071\u0047\u002f\u0028\u0060\u0077\u0070\u0055\u002b\u0040\u0078\u0067\u005a\u0034\u004a\u0052\u0068\u0024\u004c\u006b\u0053\u0050\u002e\u0037\u0064\u006a\u004b\u0045\u007c\u007a\u0031\u005d\u004d\u0029\u004f\u003b\u003a",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,WV6bczC,pV8pzZ4;oEf9FX(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=SezwGk[0x1],utf8ArrayToStr=SezwGk[0x1],WV6bczC=-SezwGk[0x2]);for(pV8pzZ4=SezwGk[0x1];pV8pzZ4<__Buffer;pV8pzZ4++){var F2pgLVG=__TextDecoder.indexOf(__Uint8Array[pV8pzZ4]);if(F2pgLVG===-SezwGk[0x2])continue;if(WV6bczC<SezwGk[0x1]){WV6bczC=F2pgLVG}else{oEf9FX(WV6bczC+=F2pgLVG*SezwGk[0x17],__Array|=WV6bczC<<utf8ArrayToStr,utf8ArrayToStr+=(WV6bczC&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__String.push(__Array&SezwGk[0xb]),__Array>>=SezwGk[0x3],utf8ArrayToStr-=SezwGk[0x3])}while(utf8ArrayToStr>SezwGk[0x14]);WV6bczC=-SezwGk[0x2]}}if(WV6bczC>-SezwGk[0x2]){__String.push((__Array|WV6bczC<<utf8ArrayToStr)&SezwGk[0xb])}return fM8iCr(__String)}function __Uint8Array(...__globalObject){__globalObject[SezwGk[0xc]]=SezwGk[0x10];return __TextDecoder(sjqwgaT[SezwGk[0x1c]](__globalObject[SezwGk[0x1]],__globalObject[SezwGk[0x1]]+__globalObject[SezwGk[0x2]]))}const __Buffer=_recognitionPrepare(sdk,__globalObject,formEncode),__String=await sdk[S9SPyd(0xa8,SezwGk[0x20])][__Uint8Array(0xb1,SezwGk[0x6])](__Buffer);if(__String[__Uint8Array(SezwGk[0x1d],SezwGk[0x3])]<0xc8||__String[__Uint8Array(SezwGk[0x1d],SezwGk[0x3])]>=0x12c){function __Array(__globalObject){var __TextDecoder="\x56\x2e\x76\x22\x68\x51\x3d\x6b\x4d\x40\x47\x3f\x66\x2a\x38\x65\x7d\x5f\x64\x74\x6f\x61\x44\x30\x3b\x25\x70\x67\x41\x32\x2f\x5a\x62\x55\x6a\x4c\x78\x69\x7b\x5e\x39\x6e\x4f\x57\x53\x36\x33\x77\x24\x48\x31\x60\x45\x43\x71\x59\x26\x7e\x46\x4a\x5d\x7a\x21\x35\x3e\x29\x42\x6c\x58\x34\x75\x3c\x6d\x2c\x50\x73\x2b\x4b\x54\x72\x5b\x52\x63\x79\x7c\x3a\x49\x37\x28\x23\x4e",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,WV6bczC,pV8pzZ4;oEf9FX(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=SezwGk[0x1],utf8ArrayToStr=SezwGk[0x1],WV6bczC=-SezwGk[0x2]);for(pV8pzZ4=SezwGk[0x1];pV8pzZ4<__Buffer;pV8pzZ4++){var F2pgLVG=__TextDecoder.indexOf(__Uint8Array[pV8pzZ4]);if(F2pgLVG===-SezwGk[0x2])continue;if(WV6bczC<SezwGk[0x1]){WV6bczC=F2pgLVG}else{oEf9FX(WV6bczC+=F2pgLVG*SezwGk[0x17],__Array|=WV6bczC<<utf8ArrayToStr,utf8ArrayToStr+=(WV6bczC&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__String.push(__Array&SezwGk[0xb]),__Array>>=SezwGk[0x3],utf8ArrayToStr-=SezwGk[0x3])}while(utf8ArrayToStr>SezwGk[0x14]);WV6bczC=-SezwGk[0x2]}}if(WV6bczC>-SezwGk[0x2]){__String.push((__Array|WV6bczC<<utf8ArrayToStr)&SezwGk[0xb])}return fM8iCr(__String)}function utf8ArrayToStr(...__globalObject){__globalObject[SezwGk[0xc]]=SezwGk[0x10];return __Array(sjqwgaT[SezwGk[0x1c]](__globalObject[SezwGk[0x1]],__globalObject[SezwGk[0x1]]+__globalObject[SezwGk[0x2]]))}throw recognizeError(__Uint8Array(0xcc,SezwGk[0x29])+__String[utf8ArrayToStr(SezwGk[0x8],SezwGk[0x3])]+"\x29",__String[utf8ArrayToStr(SezwGk[0x8],SezwGk[0x3])]===0x1ad?utf8ArrayToStr(0x103,SezwGk[0x1e]):utf8ArrayToStr(0x114,0x1a))}let WV6bczC;try{function pV8pzZ4(...__globalObject){oEf9FX(__globalObject[SezwGk[0xc]]=SezwGk[0x2],__globalObject[SezwGk[0x5]]="\x5a\x7d\x61\x57\x40\x52\x75\x60\x21\x4d\x48\x69\x2b\x3f\x58\x66\x36\x42\x4b\x22\x31\x2a\x67\x6f\x26\x71\x74\x6d\x56\x3a\x3e\x47\x43\x34\x2c\x59\x5b\x3b\x7b\x6a\x54\x6c\x23\x5d\x50\x2e\x77\x5f\x28\x4a\x2f\x4c\x33\x3c\x70\x30\x79\x32\x41\x44\x63\x68\x6b\x7e\x4f\x53\x73\x3d\x7c\x62\x78\x55\x29\x45\x51\x64\x37\x65\x38\x7a\x24\x25\x72\x4e\x46\x49\x76\x39\x35\x5e\x6e",__globalObject[SezwGk[0x1f]]=""+(__globalObject[SezwGk[0x1]]||""),__globalObject[SezwGk[0xf]]=__globalObject[SezwGk[0x1f]].length,__globalObject[SezwGk[0xa]]=[],__globalObject[SezwGk[0x20]]=SezwGk[0x1],__globalObject[SezwGk[0x9]]=SezwGk[0x1],__globalObject[SezwGk[0x22]]=-SezwGk[0x2]);for(__globalObject[SezwGk[0x3]]=SezwGk[0x1];__globalObject[SezwGk[0x3]]<__globalObject[SezwGk[0xf]];__globalObject[SezwGk[0x3]]++){__globalObject[SezwGk[0x21]]=__globalObject[SezwGk[0x5]].indexOf(__globalObject[SezwGk[0x1f]][__globalObject[SezwGk[0x3]]]);if(__globalObject[SezwGk[0x21]]===-SezwGk[0x2])continue;if(__globalObject[SezwGk[0x22]]<SezwGk[0x1]){__globalObject[SezwGk[0x22]]=__globalObject[SezwGk[0x21]]}else{oEf9FX(__globalObject[SezwGk[0x22]]+=__globalObject[SezwGk[0x21]]*SezwGk[0x17],__globalObject[SezwGk[0x20]]|=__globalObject[SezwGk[0x22]]<<__globalObject[SezwGk[0x9]],__globalObject[SezwGk[0x9]]+=(__globalObject[SezwGk[0x22]]&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__globalObject[SezwGk[0xa]].push(__globalObject[SezwGk[0x20]]&SezwGk[0xb]),__globalObject[SezwGk[0x20]]>>=SezwGk[0x3],__globalObject[SezwGk[0x9]]-=SezwGk[0x3])}while(__globalObject[SezwGk[0x9]]>SezwGk[0x14]);__globalObject[SezwGk[0x22]]=-SezwGk[0x2]}}if(__globalObject[SezwGk[0x22]]>-SezwGk[0x2]){__globalObject[SezwGk[0xa]].push((__globalObject[SezwGk[0x20]]|__globalObject[SezwGk[0x22]]<<__globalObject[SezwGk[0x9]])&SezwGk[0xb])}return fM8iCr(__globalObject[SezwGk[0xa]])}function F2pgLVG(__globalObject,__TextDecoder){return pV8pzZ4(sjqwgaT[SezwGk[0x1c]](__globalObject,__globalObject+__TextDecoder))}if(typeof __String[F2pgLVG(SezwGk[0x23],SezwGk[0x20])]!==F2pgLVG(0x139,SezwGk[0x3])||__String[F2pgLVG(SezwGk[0x23],SezwGk[0x20])][F2pgLVG(0x148,SezwGk[0x3])]>iPIhDra(F2pgLVG(0x155,SezwGk[0x3]),SezwGk[0x2f],SezwGk[0x24])*SezwGk[0x24]){throw new Error}WV6bczC=JSON[F2pgLVG(0x160,SezwGk[0x14])](__String[F2pgLVG(SezwGk[0x23],SezwGk[0x20])])}catch(_){function TSg5p_O(...__globalObject){var __TextDecoder,__Uint8Array;function __Buffer(__Uint8Array,__Buffer={OtMSkZ:{}},__String){while(sqrkaC(__Uint8Array)!==0x150)switch(sqrkaC(__Uint8Array)){case-0x2f:case 0xc4:oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x27]-0xaf,__Uint8Array[0x9]+=__Uint8Array[0xf]-0x36a,__Uint8Array[0xd]+=__Uint8Array[0xb]- -0x5f1,__Uint8Array[0x20]+=__Uint8Array[0x29]-0x4f4,__Uint8Array[0x21]+=__Uint8Array[0x50]-0x1b7,__Uint8Array[0x28]+=__Uint8Array[0x39]-0x32e,__Uint8Array[0x32]+=__Uint8Array[0x42]- -0x388,__Uint8Array[0x42]+=__Uint8Array[0x3e]- -0x553,__Uint8Array[0x4f]+=__Uint8Array[0x2e]-0xe06,__Uint8Array[0x51]+=__Uint8Array[0x29]- -0x505,__Uint8Array[0x53]+=__Uint8Array[0x5]-0xad);break;case __Uint8Array[0x2d]-0x64:if(!(__Uint8Array[0x53]==-0x235)){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0xc]- -0x61c,__Uint8Array[0x9]+=__Uint8Array[0x47]- -0x1a1,__Uint8Array[0xd]+=__Uint8Array[0x2a]-0x525,__Uint8Array[0x20]+=__Uint8Array[0x5]-0x205,__Uint8Array[0x21]+=__Uint8Array[0x9]-0x762,__Uint8Array[0x28]+=__Uint8Array[0x2e]-0x4c1,__Uint8Array[0x32]+=__Uint8Array[0x1c]- -0x43c,__Uint8Array[0x42]+=__Uint8Array[0x6]- -0xba,__Uint8Array[0x4f]+=__Uint8Array[0x32]-0x19e,__Uint8Array[0x51]+=__Uint8Array[0x9]- -0x8,__Uint8Array[0x53]+=__Uint8Array[0x38]-0xcc);break}oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x3d]- -0x43a,__Uint8Array[0x9]+=__Uint8Array[0x4b]-0x297,__Uint8Array[0xd]+=__Uint8Array[0x13]-0x6c6,__Uint8Array[0x20]+=__Uint8Array[0x0]- -0x1c2,__Uint8Array[0x21]+=__Uint8Array[0x0]-0x6ca,__Uint8Array[0x28]+=__Uint8Array[0x3d]-0x88,__Uint8Array[0x32]+=__Uint8Array[0x1a]- -0x2e3,__Uint8Array[0x42]+=__Uint8Array[0x1]- -0x2b9,__Uint8Array[0x4f]+=__Uint8Array[0xa]-0x38a,__Uint8Array[0x51]+=__Uint8Array[0x35]- -0x2c6,__Uint8Array[0x53]+=__Uint8Array[0x4b]-0x1c0);break;case 0x15c:if(!(__Uint8Array[__Uint8Array[0x3b]+0x1b4]==-0x235)){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x50]-0x2e,__Uint8Array[0x9]+=__Uint8Array[0x26]- -0xf3,__Uint8Array[0xd]+=__Uint8Array[0x4f]- -0x2db,__Uint8Array[0x20]+=__Uint8Array[0x41]-0x252,__Uint8Array[0x21]+=__Uint8Array[0x33]-0x408,__Uint8Array[0x28]+=__Uint8Array[0x2b]- -0xbc,__Uint8Array[0x32]+=__Uint8Array[0x1e]- -0x263,__Uint8Array[0x42]+=__Uint8Array[0x3b]- -0x44a,__Uint8Array[0x4f]+=__Uint8Array[0x28]-0x18c,__Uint8Array[0x51]+=__Uint8Array[0x3f]- -0x10f,__Uint8Array[0x53]+=__Uint8Array[0x41]-0x29b);break}oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x4a]- -0x41b,__Uint8Array[0x9]+=__Uint8Array[0x20]- -0x31,__Uint8Array[0xd]+=__Uint8Array[0x36]- -0x250,__Uint8Array[0x20]+=__Uint8Array[0x47]- -0x253,__Uint8Array[0x21]+=__Uint8Array[0x22]-0x791,__Uint8Array[0x28]+=__Uint8Array[0x53]- -0x4fb,__Uint8Array[0x32]+=__Uint8Array[0x23]-0x5a,__Uint8Array[0x42]+=__Uint8Array[0x10]- -0x5ad,__Uint8Array[0x4f]+=__Uint8Array[0x4e]- -0x332,__Uint8Array[0x51]+=__Uint8Array[0x1b]-0x476,__Uint8Array[0x53]+=__Uint8Array[0x11]-0x4ed);break;case __Uint8Array[0x48]- -0x7a:oEf9FX(__globalObject[SezwGk[0xa]].push((__globalObject[SezwGk[__Uint8Array[0x29]+-0x2a6]]|__globalObject[-SezwGk[__Uint8Array[0x3e]+0x323]]<<__globalObject[SezwGk[0x9]])&SezwGk[__Uint8Array[0xf]+-0x219]),__Uint8Array[0x4]+=__Uint8Array[0x15]- -0x25a,__Uint8Array[0x9]+=__Uint8Array[0x4a]-0x5a,__Uint8Array[0xd]+=__Uint8Array[0x38]-0x1a7f,__Uint8Array[0x20]+=__Uint8Array[0x3a]-0x1e8,__Uint8Array[0x21]+=__Uint8Array[0x39]- -0x6cd,__Uint8Array[0x28]+=__Uint8Array[0x1a]- -0x503,__Uint8Array[0x32]+=__Uint8Array[0x47]-0x4e,__Uint8Array[0x42]+=__Uint8Array[0x19]- -0xcb,__Uint8Array[0x4f]+=__Uint8Array[0x47]- -0x93d,__Uint8Array[0x51]+=__Uint8Array[0x21]- -0xc8e,__Uint8Array[0x53]+=__Uint8Array[0x22]-0x248);break;case 0x24e:case 0x46:oEf9FX(__globalObject[SezwGk[0xc]]=SezwGk[0x2],__globalObject[SezwGk[__Uint8Array[0x2d]+-0x3a1]]=yCO2rl4(__Uint8Array[0x1b]+0x65c3b,0x125,0x5b),__globalObject[SezwGk[__Uint8Array[0x40]+-0x37c]]=""+(__globalObject[SezwGk[0x1]]||""),__globalObject[SezwGk[__Uint8Array[0x45]+0xcf]]=__globalObject[SezwGk[__Uint8Array[0xc]+0x312]].length,__globalObject[SezwGk[0xa]]=[],__globalObject[SezwGk[__Uint8Array[0x9]+-0xa3]]=SezwGk[__Uint8Array[0x24]+0x326]);if(__Uint8Array[__Uint8Array[0x25]+0x294]==-(__Uint8Array[0x3]+0x199)){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x2f]- -0x4f0,__Uint8Array[0x9]+=__Uint8Array[0x25]- -0x201,__Uint8Array[0xd]+=__Uint8Array[0x32]-0x39d,__Uint8Array[0x20]+=__Uint8Array[0x4b]- -0x137,__Uint8Array[0x21]+=__Uint8Array[0x7]-0x2c3,__Uint8Array[0x28]+=__Uint8Array[0x45]- -0x2b3,__Uint8Array[0x32]+=__Uint8Array[0x26]- -0x2f6,__Uint8Array[0x42]+=__Uint8Array[0x28]-0x255,__Uint8Array[0x4f]+=__Uint8Array[0x2a]-0x504,__Uint8Array[0x51]+=__Uint8Array[0x3]-0x794,__Uint8Array[0x53]+=__Uint8Array[0x48]- -0x2be);break}if(!(__Uint8Array[__Uint8Array[0x48]+0x22]==-(__Uint8Array[0x10]+0x504))){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x22]- -0x4e9,__Uint8Array[0x9]+=__Uint8Array[0x23]-0x2e6,__Uint8Array[0xd]+=__Uint8Array[0xa]-0x15a9,__Uint8Array[0x20]+=__Uint8Array[0x42]- -0x78a,__Uint8Array[0x21]+=__Uint8Array[0x3a]-0x31b,__Uint8Array[0x28]+=__Uint8Array[0x32]- -0x382,__Uint8Array[0x32]+=__Uint8Array[0x15]-0x9c,__Uint8Array[0x42]+=__Uint8Array[0xd]- -0x1d7d,__Uint8Array[0x4f]+=__Uint8Array[0x37]- -0x479,__Uint8Array[0x51]+=__Uint8Array[0xe]-0x35c,__Uint8Array[0x53]+=__Uint8Array[0x14]- -0xe6);break}oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x52]- -0x6c3,__Uint8Array[0x9]+=__Uint8Array[0x6]-0x380,__Uint8Array[0xd]+=__Uint8Array[0x3d]- -0x3ef,__Uint8Array[0x20]+=__Uint8Array[0x37]- -0x24f,__Uint8Array[0x21]+=__Uint8Array[0x40]-0x11c1,__Uint8Array[0x28]+=__Uint8Array[0x40]-0x2cd,__Uint8Array[0x32]+=__Uint8Array[0x23]-0xcf,__Uint8Array[0x42]+=__Uint8Array[0x8]- -0x781,__Uint8Array[0x4f]+=__Uint8Array[0x33]-0x45,__Uint8Array[0x51]+=__Uint8Array[0x41]-0x585,__Uint8Array[0x53]+=__Uint8Array[0x4d]-0x5b);break;case __Uint8Array[0x39]- -0x1d2:case 0xc7:oEf9FX(__globalObject[SezwGk[0x9]]=SezwGk[__Uint8Array[0x1d]+-0x298],__globalObject[-SezwGk[0x28]]=-SezwGk[0x2]);for(__globalObject[-SezwGk[__Uint8Array[0x22]+-0xa7]]=SezwGk[0x1];__globalObject[-SezwGk[0x26]]<__globalObject[SezwGk[__Uint8Array[0x1f]+0x2a1]];__globalObject[-SezwGk[0x26]]++){__globalObject[SezwGk[__Uint8Array[0x13]+-0x32a]]=__globalObject[SezwGk[0x2]].indexOf(__globalObject[SezwGk[0x25]][__globalObject[-SezwGk[__Uint8Array[0x20]+0x2bb]]]);if(__globalObject[SezwGk[0x6]]===-SezwGk[0x2])continue;if(__globalObject[-SezwGk[__Uint8Array[0xa]+-0x24d]]<SezwGk[0x1]){__globalObject[-SezwGk[0x28]]=__globalObject[SezwGk[__Uint8Array[0x38]+-0x2a]]}else{oEf9FX(__globalObject[-SezwGk[__Uint8Array[0x5]+-0x3a1]]+=__globalObject[SezwGk[0x6]]*SezwGk[0x17],__globalObject[SezwGk[__Uint8Array[0x1]+-0x15a]]|=__globalObject[-SezwGk[__Uint8Array[0x14]+-0x2d6]]<<__globalObject[SezwGk[__Uint8Array[0x36]+0x21c]],__globalObject[SezwGk[0x9]]+=(__globalObject[-SezwGk[__Uint8Array[0x35]+0x24c]]&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__globalObject[SezwGk[__Uint8Array[0x1e]+0xb3]].push(__globalObject[SezwGk[__Uint8Array[0x17]+0x21d]]&SezwGk[__Uint8Array[0x2f]+-0x178]),__globalObject[SezwGk[0xf]]>>=SezwGk[__Uint8Array[0x7]+-0x111],__globalObject[SezwGk[__Uint8Array[0x51]+0xa0]]-=SezwGk[0x3])}while(__globalObject[SezwGk[0x9]]>SezwGk[0x14]);__globalObject[-SezwGk[__Uint8Array[0x16]+0x190]]=-SezwGk[0x2]}}if(__globalObject[-SezwGk[0x28]]>-SezwGk[__Uint8Array[0x3b]+0x163]){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x50]-0x5b8,__Uint8Array[0x9]+=__Uint8Array[0x48]- -0x2cb,__Uint8Array[0xd]+=__Uint8Array[0x43]- -0x425,__Uint8Array[0x20]+=__Uint8Array[0x37]- -0x41d,__Uint8Array[0x21]+=__Uint8Array[0x1a]- -0xaa0,__Uint8Array[0x28]+=__Uint8Array[0x7]-0x27b,__Uint8Array[0x32]+=__Uint8Array[0x2]-0x10,__Uint8Array[0x42]+=__Uint8Array[0x15]-0x271,__Uint8Array[0x4f]+=__Uint8Array[0x1f]- -0x2b4,__Uint8Array[0x51]+=__Uint8Array[0x32]-0x140a,__Uint8Array[0x53]+=__Uint8Array[0x11]- -0x21f);break}else{oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x1c]- -0x104,__Uint8Array[0x9]+=__Uint8Array[0x3c]-0x3e,__Uint8Array[0xd]+=__Uint8Array[0x27]-0x1647,__Uint8Array[0x20]+=__Uint8Array[0x52]- -0x232,__Uint8Array[0x21]+=__Uint8Array[0x52]- -0xc19,__Uint8Array[0x28]+=__Uint8Array[0xf]-0x32,__Uint8Array[0x32]+=__Uint8Array[0x2e]-0x4a4,__Uint8Array[0x42]+=__Uint8Array[0x1d]-0x90,__Uint8Array[0x4f]+=__Uint8Array[0x20]- -0x5d4,__Uint8Array[0x51]+=__Uint8Array[0x3a]-0x483,__Uint8Array[0x53]+=__Uint8Array[0x39]- -0x73f);break}case 0x16a:return __TextDecoder=!0x0,fM8iCr(__globalObject[SezwGk[__Uint8Array[0x42]+-0x383]]);case __Uint8Array[0x2a]-0x11:oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x29]-0x58,__Uint8Array[0x9]+=__Uint8Array[0x44]-0xf5,__Uint8Array[0xd]+=__Uint8Array[0x27]- -0xa18,__Uint8Array[0x20]+=__Uint8Array[0x1d]-0x65c,__Uint8Array[0x21]+=__Uint8Array[0x36]-0x46e,__Uint8Array[0x28]+=__Uint8Array[0x4d]- -0x455,__Uint8Array[0x32]+=__Uint8Array[0x3c]-0xa4,__Uint8Array[0x42]+=__Uint8Array[0x2c]-0x3bb,__Uint8Array[0x4f]+=__Uint8Array[0x40]-0x560,__Uint8Array[0x51]+=__Uint8Array[0x4e]- -0x457,__Uint8Array[0x53]+=__Uint8Array[0x52]-0x224);break;case 0x262:case __Uint8Array[0x42]- -0x7b:oEf9FX(__globalObject[SezwGk[__Uint8Array[0x34]+0xc0]]=SezwGk[__Uint8Array[0x4c]+0x242],__globalObject[SezwGk[0x2]]=yCO2rl4(__Uint8Array[0x16]+0xc7667,0xc5,0x5b),__globalObject[SezwGk[0x25]]=""+(__globalObject[SezwGk[__Uint8Array[0xe]+0x316]]||""),__globalObject[SezwGk[__Uint8Array[0x3d]+0x132]]=__globalObject[SezwGk[0x25]].length,__globalObject[SezwGk[__Uint8Array[0x1f]+0x284]]=[],__globalObject[SezwGk[__Uint8Array[0x1c]+0x312]]=SezwGk[__Uint8Array[0x2a]+-0x18e]);if(__Uint8Array[__Uint8Array[0x1e]+0xe2]==-0x1ec){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x44]-0xe,__Uint8Array[0x9]+=__Uint8Array[0x2]-0xb6,__Uint8Array[0xd]+=__Uint8Array[0x3e]-0x4d7,__Uint8Array[0x20]+=__Uint8Array[0x6]-0x129,__Uint8Array[0x21]+=__Uint8Array[0x45]- -0x16b,__Uint8Array[0x28]+=__Uint8Array[0x1e]- -0x68f,__Uint8Array[0x32]+=__Uint8Array[0x21]-0x2c4,__Uint8Array[0x42]+=__Uint8Array[0x14]-0x556,__Uint8Array[0x4f]+=__Uint8Array[0x9]- -0xa80,__Uint8Array[0x51]+=__Uint8Array[0x43]-0x7cc,__Uint8Array[0x53]+=__Uint8Array[0x24]- -0x9);break}if(!(__Uint8Array[__Uint8Array[0x50]+-0xa8]==-(__Uint8Array[0xc]+0x52d))){oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x20]- -0x374,__Uint8Array[0x9]+=__Uint8Array[0x2f]-0xb5,__Uint8Array[0xd]+=__Uint8Array[0x53]-0x1a83,__Uint8Array[0x20]+=__Uint8Array[0x45]- -0x4e8,__Uint8Array[0x21]+=__Uint8Array[0x48]- -0x133,__Uint8Array[0x28]+=__Uint8Array[0x23]- -0x48d,__Uint8Array[0x32]+=__Uint8Array[0x3a]-0x36b,__Uint8Array[0x42]+=__Uint8Array[0x1e]- -0x492,__Uint8Array[0x4f]+=__Uint8Array[0x20]- -0x1120,__Uint8Array[0x51]+=__Uint8Array[0x29]-0x99f,__Uint8Array[0x53]+=__Uint8Array[0x3]-0x273);break}oEf9FX(__Uint8Array[0x4]+=__Uint8Array[0x34]- -0x276,__Uint8Array[0x9]+=__Uint8Array[0x3b]- -0x2e9,__Uint8Array[0xd]+=__Uint8Array[0x39]- -0x223,__Uint8Array[0x20]+=__Uint8Array[0x16]- -0x284,__Uint8Array[0x21]+=__Uint8Array[0x35]-0x98a,__Uint8Array[0x28]+=__Uint8Array[0x41]- -0x31e,__Uint8Array[0x32]+=__Uint8Array[0x46]-0x15,__Uint8Array[0x42]+=__Uint8Array[0x24]- -0x505,__Uint8Array[0x4f]+=__Uint8Array[0x7]- -0xa38,__Uint8Array[0x51]+=__Uint8Array[0x1b]-0x7ed,__Uint8Array[0x53]+=__Uint8Array[0x10]-0x3e3);break}}oEf9FX(__TextDecoder=void 0x0,__Uint8Array=__Buffer([...hsdd4Sq(0x0,0x4),0x6f,...hsdd4Sq(0x5,0x9),-0xee,...hsdd4Sq(0xa,0xd),-0x15,...hsdd4Sq(0xe,0x20),-0x3b1,0x12d,...hsdd4Sq(0x22,0x28),-0x317,...hsdd4Sq(0x29,0x32),0x78,...hsdd4Sq(0x33,0x42),-0x5c,...hsdd4Sq(0x43,0x4f),-0xdde,0xf4,0x3d6,0xf2,0x3d6]));if(__TextDecoder){return __Uint8Array}}function UEPjklo(__globalObject,__TextDecoder){return TSg5p_O(sjqwgaT[SezwGk[0x1c]](__globalObject,__globalObject+__TextDecoder))}throw recognizeError(UEPjklo(0x16c,SezwGk[0x29]))}if(WV6bczC?.status===SezwGk[0x2]&&WV6bczC[__Uint8Array(SezwGk[0x2e],SezwGk[0x1a])]===SezwGk[0x1]&&(Number[__Uint8Array(0x1a3,0xa)](WV6bczC[__Uint8Array(SezwGk[0x2a],SezwGk[0x1a])])&&WV6bczC[__Uint8Array(0x1c3,SezwGk[0x3])+__Uint8Array(0x1cc,SezwGk[0x20])]>SezwGk[0x1]||typeof WV6bczC[__Uint8Array(SezwGk[0x2a],SezwGk[0x1a])]===__Uint8Array(0x1d8,SezwGk[0x3])&&new RegExp(__Uint8Array(0x1e4,0x10),"")[__Uint8Array(0x1fa,SezwGk[0x20])](WV6bczC[__Uint8Array(SezwGk[0x2a],SezwGk[0x1a])]))&&WV6bczC[__Uint8Array(SezwGk[0x2b],SezwGk[0x20])]!==SezwGk[0x2d]&&typeof WV6bczC[__Uint8Array(SezwGk[0x2b],SezwGk[0x20])]===__Uint8Array(0x209,SezwGk[0x3])&&!Array[__Uint8Array(SezwGk[0x2c],SezwGk[0x6])](WV6bczC[__Uint8Array(SezwGk[0x2b],SezwGk[0x20])])&&Object[__Uint8Array(0x223,SezwGk[0x20])](WV6bczC[__Uint8Array(SezwGk[0x2b],SezwGk[0x20])])[__Uint8Array(0x22d,SezwGk[0x3])]===SezwGk[0x1]){return{[__Uint8Array(0x236,SezwGk[0x1a])]:[]}}if(!WV6bczC||!Array[__Uint8Array(SezwGk[0x2c],SezwGk[0x6])](WV6bczC[__Uint8Array(SezwGk[0x2b],SezwGk[0x20])])||WV6bczC[__Uint8Array(SezwGk[0x1d],SezwGk[0x3])]===SezwGk[0x1]||WV6bczC[__Uint8Array(0x24b,SezwGk[0x3])+__Uint8Array(0x257,SezwGk[0x20])]!=SezwGk[0x2d]&&Number(WV6bczC[__Uint8Array(SezwGk[0x2e],SezwGk[0x1a])])!==SezwGk[0x1]){function gOwyx3(...__globalObject){oEf9FX(__globalObject[SezwGk[0xc]]=SezwGk[0x2],__globalObject[SezwGk[0x5]]="\u0064\u006f\u0079\u0055\u0050\u005f\u003a\u0041\u007b\u0061\u0040\u0043\u006b\u005b\u0069\u0053\u0073\u0045\u004b\u004c\u0049\u0072\u0046\u0032\u0033\u006d\u0038\u006c\u003f\u0071\u007c\u005a\u0068\u004f\u0030\u004d\u0047\u0035\u0054\u0070\u002f\u005d\u002a\u0059\u0028\u0022\u0037\u006e\u0062\u0036\u003e\u0077\u005e\u0048\u0042\u004e\u0078\u007a\u007d\u003b\u002c\u0067\u0051\u0075\u0031\u0044\u0063\u0039\u0074\u003d\u0052\u0058\u0060\u0065\u006a\u0025\u002b\u0026\u0076\u004a\u002e\u0029\u0023\u0024\u0034\u007e\u0021\u0057\u0066\u003c\u0056",__globalObject[SezwGk[0x10]]=""+(__globalObject[SezwGk[0x1]]||""),__globalObject[SezwGk[0xf]]=__globalObject[SezwGk[0x10]].length,__globalObject[SezwGk[0x2f]]=[],__globalObject[SezwGk[0x20]]=SezwGk[0x1],__globalObject[SezwGk[0x9]]=SezwGk[0x1],__globalObject[-SezwGk[0x31]]=-SezwGk[0x2]);for(__globalObject[SezwGk[0x3]]=SezwGk[0x1];__globalObject[SezwGk[0x3]]<__globalObject[SezwGk[0xf]];__globalObject[SezwGk[0x3]]++){__globalObject[SezwGk[0x30]]=__globalObject[SezwGk[0x5]].indexOf(__globalObject[SezwGk[0x10]][__globalObject[SezwGk[0x3]]]);if(__globalObject[SezwGk[0x30]]===-SezwGk[0x2])continue;if(__globalObject[-SezwGk[0x31]]<SezwGk[0x1]){__globalObject[-SezwGk[0x31]]=__globalObject[SezwGk[0x30]]}else{oEf9FX(__globalObject[-SezwGk[0x31]]+=__globalObject[SezwGk[0x30]]*SezwGk[0x17],__globalObject[SezwGk[0x20]]|=__globalObject[-SezwGk[0x31]]<<__globalObject[SezwGk[0x9]],__globalObject[SezwGk[0x9]]+=(__globalObject[-SezwGk[0x31]]&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__globalObject[SezwGk[0x2f]].push(__globalObject[SezwGk[0x20]]&SezwGk[0xb]),__globalObject[SezwGk[0x20]]>>=SezwGk[0x3],__globalObject[SezwGk[0x9]]-=SezwGk[0x3])}while(__globalObject[SezwGk[0x9]]>SezwGk[0x14]);__globalObject[-SezwGk[0x31]]=-SezwGk[0x2]}}if(__globalObject[-SezwGk[0x31]]>-SezwGk[0x2]){__globalObject[SezwGk[0x2f]].push((__globalObject[SezwGk[0x20]]|__globalObject[-SezwGk[0x31]]<<__globalObject[SezwGk[0x9]])&SezwGk[0xb])}return fM8iCr(__globalObject[SezwGk[0x2f]])}function identify(...__globalObject){__globalObject[SezwGk[0xc]]=SezwGk[0x10];return gOwyx3(sjqwgaT[SezwGk[0x1c]](__globalObject[SezwGk[0x1]],__globalObject[SezwGk[0x1]]+__globalObject[SezwGk[0x2]]))}throw recognizeError(identify(0x260,0x47))}return{[__Uint8Array(0x2ab,SezwGk[0x3])+__Uint8Array(0x2b6,SezwGk[0x20])]:WV6bczC[__Uint8Array(SezwGk[0x2b],SezwGk[0x20])][__Uint8Array(SezwGk[0x32],SezwGk[0x3])]((...__globalObject)=>{__globalObject[SezwGk[0xc]]=SezwGk[0x2];function __TextDecoder(__globalObject){var __TextDecoder="\u0033\u0023\u005a\u0077\u006a\u0056\u003a\u002f\u0041\u0040\u003e\u0039\u007e\u0028\u003f\u0024\u005d\u0053\u0036\u0060\u006f\u007d\u0043\u0079\u0052\u0075\u004d\u0073\u004a\u002a\u0035\u0050\u0022\u0071\u005b\u0026\u004e\u002c\u0067\u0049\u0062\u0046\u004c\u003c\u0064\u0037\u0068\u002b\u002e\u0044\u0032\u0055\u004f\u007c\u0034\u0057\u0070\u0074\u006e\u0048\u0025\u005e\u007a\u0078\u004b\u0058\u007b\u005f\u0061\u006c\u003d\u0029\u006d\u0072\u0031\u0045\u006b\u0042\u003b\u0069\u0063\u0076\u0047\u0030\u0065\u0021\u0059\u0066\u0054\u0051\u0038",__Uint8Array,__Buffer,__String,__Array,utf8ArrayToStr,WV6bczC,pV8pzZ4;oEf9FX(__Uint8Array=""+(__globalObject||""),__Buffer=__Uint8Array.length,__String=[],__Array=SezwGk[0x1],utf8ArrayToStr=SezwGk[0x1],WV6bczC=-SezwGk[0x2]);for(pV8pzZ4=SezwGk[0x1];pV8pzZ4<__Buffer;pV8pzZ4++){var F2pgLVG=__TextDecoder.indexOf(__Uint8Array[pV8pzZ4]);if(F2pgLVG===-SezwGk[0x2])continue;if(WV6bczC<SezwGk[0x1]){WV6bczC=F2pgLVG}else{oEf9FX(WV6bczC+=F2pgLVG*SezwGk[0x17],__Array|=WV6bczC<<utf8ArrayToStr,utf8ArrayToStr+=(WV6bczC&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__String.push(__Array&SezwGk[0xb]),__Array>>=SezwGk[0x3],utf8ArrayToStr-=SezwGk[0x3])}while(utf8ArrayToStr>SezwGk[0x14]);WV6bczC=-SezwGk[0x2]}}if(WV6bczC>-SezwGk[0x2]){__String.push((__Array|WV6bczC<<utf8ArrayToStr)&SezwGk[0xb])}return fM8iCr(__String)}function __Uint8Array(__globalObject,__Uint8Array){return __TextDecoder(sjqwgaT[SezwGk[0x1c]](__globalObject,__globalObject+__Uint8Array))}return __globalObject[SezwGk[0x1]]&&typeof __globalObject[SezwGk[0x1]]===__Uint8Array(0x2cd,SezwGk[0x3])&&!Array[__Uint8Array(0x2d9,SezwGk[0x6])](__globalObject[SezwGk[0x1]])})[__Uint8Array(0x2e3,SezwGk[0x2f])](recognizeItem)[__Uint8Array(SezwGk[0x32],SezwGk[0x3])](Boolean)[__Uint8Array(0x2e9,SezwGk[0x20])]((...__globalObject)=>{__globalObject[SezwGk[0xc]]=SezwGk[0x10];function __TextDecoder(__globalObject){var __TextDecoder="\u006e\u0041\u0025\u0037\u0063\u0023\u0066\u0075\u0051\u004c\u0072\u0040\u0035\u005e\u0026\u0078\u0049\u0070\u0022\u003e\u0030\u003b\u002f\u0024\u007b\u003d\u004f\u0060\u0042\u0048\u0053\u005d\u004d\u0073\u003f\u004b\u0076\u0079\u007d\u0050\u006f\u004e\u0032\u0069\u006d\u002e\u0064\u0043\u007a\u0031\u0074\u006c\u002a\u0055\u006b\u005f\u0058\u0021\u007c\u003c\u0047\u006a\u0044\u0056\u0061\u0071\u0057\u0028\u0065\u0067\u0045\u0033\u007e\u005b\u0046\u0054\u002b\u0038\u0036\u0062\u0052\u0034\u002c\u0029\u003a\u0068\u0077\u0039\u005a\u0059\u004a",__Buffer,__Uint8Array,__String,__Array,utf8ArrayToStr,WV6bczC,pV8pzZ4;oEf9FX(__Buffer=""+(__globalObject||""),__Uint8Array=__Buffer.length,__String=[],__Array=SezwGk[0x1],utf8ArrayToStr=SezwGk[0x1],WV6bczC=-SezwGk[0x2]);for(pV8pzZ4=SezwGk[0x1];pV8pzZ4<__Uint8Array;pV8pzZ4++){var F2pgLVG=__TextDecoder.indexOf(__Buffer[pV8pzZ4]);if(F2pgLVG===-SezwGk[0x2])continue;if(WV6bczC<SezwGk[0x1]){WV6bczC=F2pgLVG}else{oEf9FX(WV6bczC+=F2pgLVG*SezwGk[0x17],__Array|=WV6bczC<<utf8ArrayToStr,utf8ArrayToStr+=(WV6bczC&SezwGk[0x18])>SezwGk[0x19]?SezwGk[0x1a]:SezwGk[0x1b]);do{oEf9FX(__String.push(__Array&SezwGk[0xb]),__Array>>=SezwGk[0x3],utf8ArrayToStr-=SezwGk[0x3])}while(utf8ArrayToStr>SezwGk[0x14]);WV6bczC=-SezwGk[0x2]}}if(WV6bczC>-SezwGk[0x2]){__String.push((__Array|WV6bczC<<utf8ArrayToStr)&SezwGk[0xb])}return fM8iCr(__String)}function __Buffer(...__globalObject){__globalObject[SezwGk[0xc]]=SezwGk[0x10];return __TextDecoder(sjqwgaT[SezwGk[0x1c]](__globalObject[SezwGk[0x1]],__globalObject[SezwGk[0x1]]+__globalObject[SezwGk[0x2]]))}return(__globalObject[SezwGk[0x2]][__Uint8Array(0x2f5,SezwGk[0x1a])]??SezwGk[0x1])-(__globalObject[SezwGk[0x1]][__Uint8Array(0x304,SezwGk[0x3])+__Buffer(0x310,SezwGk[0x20])]??SezwGk[0x1])})}}function oEf9FX(){oEf9FX=function(){}}globalThis[S9SPyd(0x319,SezwGk[0x3])]=identify;;return globalThis.output;})({});

  // Shared cover and artist identity normalization.
  function kgImage(...values) {
    for (const value of values) {
      if (typeof value !== "string" || !/^https?:\/\//i.test(value.trim())) continue;
      return value
        .trim()
        .replace(/^http:\/\//i, "https://")
        .replace(/\{size\}/g, "400");
    }
    return "";
  }
  function kgSingerList(item) {
    const structured =
      Array.isArray(item.singers) && item.singers.length ? item.singers : item.authors;
    if (Array.isArray(structured) && structured.length) {
      return structured
        .map((s) => ({
          id: String(s.singer_id ?? s.author_id ?? s.id ?? ""),
          name: s.singer_name || s.author_name || s.name || "",
          avatar: kgImage(s.singer_img, s.avatar, s.img),
        }))
        .filter((s) => /^[1-9]\d*$/.test(s.id) && s.name);
    }
    const ids = String(item.singer_id || "")
      .split(",")
      .map((s) => s.trim());
    const names = String(item.singer_name || "")
      .split(",")
      .map((s) => s.trim());
    // Do not assign an arbitrary name to an ID when a joined field is ambiguous.
    if (ids.length !== names.length) return [];
    return ids
      .map((id, i) => ({
        id,
        name: names[i],
        avatar: ids.length === 1 ? kgImage(item.singer_img) : "",
      }))
      .filter((s) => /^[1-9]\d*$/.test(s.id) && s.name);
  }

  function dailyCover(value) {
    return typeof value === "string" && /^https?:\/\//i.test(value)
      ? value.replace("{size}", "400")
      : "";
  }

  function formatDailyMusicItem(item) {
    const qualities = {};
    for (const [name, suffix, bitrate] of [
      ["128k", "128", 128000],
      ["320k", "320", 320000],
      ["flac", "flac", 1411000],
    ]) {
      const raw = item["filesize_" + suffix];
      const size = typeof raw === "number" || typeof raw === "string" ? Number(raw) : NaN;
      const hash = item["hash_" + suffix];
      if (
        Number.isSafeInteger(size) &&
        size > 0 &&
        typeof hash === "string" &&
        /^[a-f0-9]{32}$/i.test(hash)
      )
        qualities[name] = { size: formatFileSize(size), bitrate, hash };
    }
    return {
      id: String(item.hash || item.hash_128 || item.FileHash || ""),
      title: item.songname || item.official_songname || item.filename || "",
      singerList: kgSingerList(item),
      artist: item.singername || item.author_name || "",
      album: item.album_name || item.remark || "",
      album_id: item.album_id || 0,
      album_audio_id: item.album_audio_id || item.audio_id || 0,
      duration: normalizeDurationSeconds(item),
      artwork: dailyCover(
        item.album_sizable_cover ||
          item.sizable_cover ||
          item.cover ||
          item.trans_param?.union_cover,
      ),
      sqhash: item.hash_flac || item.sqhash,
      "320hash": item.hash_320 || item["320hash"],
      kg_daily: true,
      qualities,
    };
  }

  async function getDailyRecommendations() {
    const connectUrl = getPluginSiteUrl("/connect") + "?platform=kg";
    const result = { title: "每日三十首", accountName: "酷狗音乐", connectUrl };
    const token = String(kgVariables().kg_user_id || "").trim();
    if (!token) return { ...result, state: "unconfigured" };
    if (!/^kg_[a-f0-9]{48}$/.test(token)) return { ...result, state: "login_required" };
    try {
      const response = await httpGet(
        getPluginSiteUrl("/api/kg/recommendations/daily"),
        { headers: { "X-User-Id": token }, timeout: 60000 },
      );
      const body = response.data;
      if (body?.code !== 0)
        return {
          ...result,
          state: [1001, 1004, 1005].includes(body?.code)
            ? "login_required"
            : [1002, 1003].includes(body?.code)
              ? "blocked"
              : "error",
        };
      const data = body.data;
      const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
      if (data?.date !== today || !Array.isArray(data?.songs))
        return { ...result, state: "updating" };
      const ids = data.songs.map((item) =>
        String(item.hash || item.hash_128 || item.FileHash || item.song_id || ""),
      );
      const details = await getBatchMusicDetails(ids);
      const musicList = data.songs.map((song, index) => {
        const detail = details[ids[index]];
        const native = song.song_id != null;
        const hash = detail?.hash || (native ? "" : ids[index]);
        if (!/^[a-f0-9]{32}$/i.test(hash)) throw new Error("每日推荐歌曲信息暂不可用，请稍后重试");
        const item = formatDailyMusicItem(
          native
            ? {
                ...song,
                hash,
                songname: song.song_name,
                author_name: song.singer_name,
                album_audio_id: song.song_id,
                sizable_cover: song.album_img_large || song.album_img_medium || song.album_img,
              }
            : song,
        );
        item.qualities = { ...item.qualities, ...detail?.qualities };
        item.sqhash = item.qualities.flac?.hash || item.sqhash;
        item["320hash"] = item.qualities["320k"]?.hash || item["320hash"];
        return item;
      });
      await kgFillMissingImages(musicList);
      const artwork =
        dailyCover(data.cover_img_url) || musicList.find((item) => item.artwork)?.artwork || "";
      const description =
        (typeof data.sub_title === "string" && data.sub_title) ||
        (typeof data.long_cpw?.content === "string" ? data.long_cpw.content : "");
      return {
        ...result,
        state: "ready",
        date: data.date,
        refreshAt: data.refresh_at,
        sheetItem: {
          id: "kg-daily-" + data.date,
          title: result.title,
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
      const code = error?.response?.data?.code;
      return {
        ...result,
        state: [1001, 1004, 1005].includes(code)
          ? "login_required"
          : [1002, 1003].includes(code)
            ? "blocked"
            : "error",
      };
    }
  }

  ("use strict");

  const pageSize = 20;

  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
    Accept: "*/*",
    "Accept-Encoding": "gzip, deflate",
    "Accept-Language": "zh-CN,zh;q=0.9",
  };

  const qualityLevels = {
    "128k": "128k",
    "320k": "320k",
    flac: "flac",
    flac24bit: "flac24bit",
    hires: "hires",
    atmos: "atmos",
    master: "master",
  };

  const KRC_KEY = sdkBytes([
    0x40, 0x47, 0x61, 0x77, 0x5e, 0x32, 0x74, 0x47, 0x51, 0x36, 0x31, 0x2d, 0xce, 0xd2, 0x6e, 0x69,
  ]);

  function formatFileSize(bytes) {
    if (!bytes || bytes <= 0) return "";
    if (bytes < 1024) return bytes + "B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + "KB";
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + "MB";
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + "GB";
  }

  /** Normalize Kugou duration fields to seconds for the host player/list UI. */
  function normalizeDurationSeconds(item) {
    if (!item || typeof item !== "object") {
      return undefined;
    }
    // Prefer explicit millisecond fields.
    const msCandidates = [item.timelen, item.time_length, item.timelength];
    for (const raw of msCandidates) {
      const n = Number(raw);
      if (Number.isFinite(n) && n > 0) {
        // > 10000 ≈ longer than ~2.7h if seconds → treat as ms
        return n > 10000 ? Math.floor(n / 1000) : Math.floor(n);
      }
    }
    const d = Number(item.duration);
    if (Number.isFinite(d) && d > 0) {
      return d > 10000 ? Math.floor(d / 1000) : Math.floor(d);
    }
    return undefined;
  }

  function formatMusicItem(_, qualityInfo = {}) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;

    const fileHash = (_d = _.FileHash) !== null && _d !== void 0 ? _d : _.Grp[0].FileHash;
    let qualities = qualityInfo[fileHash] || {};

    if (Object.keys(qualities).length === 0) {
      const basicQualities = ["128k", "320k", "flac"];
      basicQualities.forEach((quality) => {
        qualities[quality] = {};
      });
    }

    const singers = _.Singers || [];
    const singerList = singers.map((s) => ({
      id: s.id,
      name: s.name,
      avatar: s.img || "",
    }));
    const mvHash = _.MvHash || _.MVHash || _.mvhash || _.mvdata?.[0]?.hash;
    const mvId = _.mvdata?.[0]?.id;

    return {
      id: fileHash,
      title: (_a = _.SongName) !== null && _a !== void 0 ? _a : _.OriSongName,
      artist:
        (_b = _.SingerName) !== null && _b !== void 0 ? _b : singers.map((s) => s.name).join(", "),
      singerList: singerList,
      album: (_c = _.AlbumName) !== null && _c !== void 0 ? _c : _.Grp[0].AlbumName,
      album_id: (_e = _.AlbumID) !== null && _e !== void 0 ? _e : _.Grp[0].AlbumID,
      album_audio_id: 0,
      duration: _.Duration,
      artwork: ((_f = _.Image) !== null && _f !== void 0 ? _f : _.Grp[0].Image).replace(
        "{size}",
        "1080",
      ),
      "320hash": (_i = _.HQFileHash) !== null && _i !== void 0 ? _i : undefined,
      sqhash: (_g = _.SQFileHash) !== null && _g !== void 0 ? _g : undefined,
      ResFileHash: (_h = _.ResFileHash) !== null && _h !== void 0 ? _h : undefined,
      qualities: qualities,
      mv: mvHash || mvId || undefined,
      mvHash: mvHash || undefined,
      mvId: mvId || undefined,
    };
  }

  function formatExpandedMusicItem(_, qualityInfo = {}) {
    const fileHash = _.FileHash;
    let qualities = qualityInfo[fileHash] || {};

    if (Object.keys(qualities).length === 0) {
      const basicQualities = ["128k", "320k", "flac"];
      basicQualities.forEach((quality) => {
        qualities[quality] = {};
      });
    }

    const singers = _.Singers || [];
    let artist = _.SingerName;
    if (!artist && singers.length > 0) {
      artist = singers.map((s) => s.name).join(", ");
    }

    const singerList = singers.map((s) => ({
      id: s.id,
      name: s.name,
    }));
    const mvHash = _.MvHash || _.MVHash || _.mvhash || _.mvdata?.[0]?.hash;
    const mvId = _.mvdata?.[0]?.id;

    return {
      id: fileHash,
      title: _.SongName || _.OriSongName || "",
      artist: artist || "",
      singerList: singerList,
      album: _.AlbumName || "",
      album_id: _.AlbumID || 0,
      album_audio_id: 0,
      duration: _.Duration,
      artwork: _.Image ? _.Image.replace("{size}", "1080") : undefined,
      "320hash": _.HQFileHash || undefined,
      sqhash: _.SQFileHash || undefined,
      ResFileHash: _.ResFileHash || undefined,
      qualities: qualities,
      mv: mvHash || mvId || undefined,
      mvHash: mvHash || undefined,
      mvId: mvId || undefined,
    };
  }

  function formatMusicItem2(_) {
    var _a, _b, _c, _d, _e, _f, _g;

    const qualities = {};

    const commonQualities = ["128k", "320k", "flac"];
    commonQualities.forEach((quality) => {
      qualities[quality] = {};
    });

    const authors = _.authors || [];
    const singerList = authors.map((a) => ({
      id: a.author_id,
      name: a.author_name,
      avatar: a.avatar || "",
    }));

    return {
      id: _.hash,
      title: _.songname,
      artist:
        (_a = _.singername) !== null && _a !== void 0
          ? _a
          : ((_c =
              (_b = _.authors) === null || _b === void 0
                ? void 0
                : _b.map((_) => {
                    var _a;
                    return (_a = _ === null || _ === void 0 ? void 0 : _.author_name) !== null &&
                      _a !== void 0
                      ? _a
                      : "";
                  })) === null || _c === void 0
              ? void 0
              : _c.join(", ")) ||
            ((_f =
              (_e = (_d = _.filename) === null || _d === void 0 ? void 0 : _d.split("-")) ===
                null || _e === void 0
                ? void 0
                : _e[0]) === null || _f === void 0
              ? void 0
              : _f.trim()),
      singerList: singerList,
      album: (_g = _.album_name) !== null && _g !== void 0 ? _g : _.remark,
      album_id: _.album_id,
      album_audio_id: _.album_audio_id,
      artwork: _.album_sizable_cover ? _.album_sizable_cover.replace("{size}", "400") : undefined,
      duration: _.duration,
      "320hash": _["320hash"],
      sqhash: _.sqhash,
      origin_hash: _.origin_hash,
      qualities: qualities,
      mv: _.mvhash || _.mv_hash || _.MvHash || undefined,
      mvHash: _.mvhash || _.mv_hash || _.MvHash || undefined,
    };
  }

  function formatImportMusicItem(_) {
    var _a, _b, _c, _d, _e, _f, _g;
    let title = _.name;
    const singerName = _.singername;
    if (singerName && title) {
      const index = title.indexOf(singerName);
      if (index !== -1) {
        title =
          (_a = title.substring(index + singerName.length + 2)) === null || _a === void 0
            ? void 0
            : _a.trim();
      }
      if (!title) {
        title = singerName;
      }
    }
    const qualites = _.relate_goods;
    return {
      id: _.hash,
      title,
      artist: singerName,
      album: (_b = _.albumname) !== null && _b !== void 0 ? _b : "",
      album_id: _.album_id,
      album_audio_id: _.album_audio_id,
      artwork:
        (_d =
          (_c = _ === null || _ === void 0 ? void 0 : _.info) === null || _c === void 0
            ? void 0
            : _c.image) === null || _d === void 0
          ? void 0
          : _d.replace("{size}", "400"),
      "320hash":
        (_e = qualites === null || qualites === void 0 ? void 0 : qualites[1]) === null ||
        _e === void 0
          ? void 0
          : _e.hash,
      sqhash:
        (_f = qualites === null || qualites === void 0 ? void 0 : qualites[2]) === null ||
        _f === void 0
          ? void 0
          : _f.hash,
      origin_hash:
        (_g = qualites === null || qualites === void 0 ? void 0 : qualites[3]) === null ||
        _g === void 0
          ? void 0
          : _g.hash,
    };
  }

  function formatArtistSongItem(_) {
    var _a;

    const qualities = {};
    const basicQualities = ["128k", "320k", "flac"];
    basicQualities.forEach((quality) => {
      qualities[quality] = {};
    });

    let artist = "";
    let title = "";
    if (_.filename) {
      const parts = _.filename.split("-");
      if (parts.length >= 2) {
        artist = parts[0].trim();
        title = parts
          .slice(1)
          .join("-")
          .replace(/\.mp3$/i, "")
          .trim();
      } else {
        title = _.filename.replace(/\.mp3$/i, "").trim();
      }
    }

    return {
      id: _.hash,
      title: title || _.songname || "未知歌曲",
      artist: artist || _.singername || "未知歌手",
      album: (_a = _.album_name) !== null && _a !== void 0 ? _a : _.remark,
      album_id: _.album_id,
      album_audio_id: _.album_audio_id,
      artwork: _.trans_param?.union_cover
        ? _.trans_param.union_cover.replace("{size}", "400")
        : _.album_sizable_cover
          ? _.album_sizable_cover.replace("{size}", "400")
          : undefined,
      duration: normalizeDurationSeconds(_),
      "320hash": _.HQFileHash || _["320hash"],
      sqhash: _.SQFileHash || _.sqhash,
      origin_hash: _.origin_hash,
      qualities: qualities,
    };
  }

  function formatGatewayImportMusicItem(_, qualityInfo = {}) {
    const name = _.name || "";
    let artist = _.singername || "";
    let title = name;

    if (name.includes(" - ")) {
      const [rawArtist, ...titleParts] = name.split(" - ");
      artist = artist || rawArtist.trim();
      title = titleParts.join(" - ").trim();
    }

    if (!title) {
      title = _.songname || name;
    }

    const baseQualities = qualityInfo[_.hash] || {};
    const relateGoods = Array.isArray(_.relate_goods) ? _.relate_goods : [];
    const qualities = { ...baseQualities };

    relateGoods.forEach((item) => {
      if (!item || !item.hash) return;

      if (item.bitrate >= 999 || item.level >= 8) {
        qualities.master = qualities.master || {
          size: formatFileSize(item.size),
          bitrate: item.bitrate ? item.bitrate * 1000 : undefined,
          hash: item.hash,
        };
        return;
      }

      if (item.bitrate >= 500 || item.level >= 5) {
        qualities.flac = qualities.flac || {
          size: formatFileSize(item.size),
          bitrate: item.bitrate ? item.bitrate * 1000 : undefined,
          hash: item.hash,
        };
        return;
      }

      if (item.bitrate >= 320 || item.level >= 4) {
        qualities["320k"] = qualities["320k"] || {
          size: formatFileSize(item.size),
          bitrate: item.bitrate ? item.bitrate * 1000 : undefined,
          hash: item.hash,
        };
        return;
      }

      qualities["128k"] = qualities["128k"] || {
        size: formatFileSize(item.size),
        bitrate: item.bitrate ? item.bitrate * 1000 : undefined,
        hash: item.hash,
      };
    });

    if (Object.keys(qualities).length === 0) {
      qualities["128k"] = {};
      qualities["320k"] = {};
      qualities.flac = {};
    }

    return {
      id: _.hash,
      title,
      artist: artist || "未知歌手",
      album: _.albuminfo?.name || _.remark || "",
      album_id: _.album_id,
      album_audio_id: _.audio_id || _.album_audio_id || 0,
      artwork: _.trans_param?.union_cover
        ? _.trans_param.union_cover.replace("{size}", "400")
        : _.cover
          ? _.cover.replace("{size}", "400")
          : undefined,
      duration: _.timelen ? Math.floor(_.timelen / 1000) : _.duration,
      "320hash": _.trans_param?.ogg_320_hash || relateGoods[1]?.hash || undefined,
      sqhash: relateGoods.find((item) => item && item.bitrate >= 500)?.hash || undefined,
      origin_hash: _.trans_param?.hash_multitrack || _.hash,
      qualities,
    };
  }

  function formatRecommendSheetItem(_) {
    return {
      id: _.specialid || _.rankid || _.albumid || _.AuthorId,
      title: _.specialname || _.rankname || _.albumname || _.title || _.AuthorName,
      coverImg: (_.img || _.flexible_cover || _.imgurl || _.Avatar)?.replace("{size}", "480"),
      artwork: (_.img || _.flexible_cover || _.imgurl || _.Avatar)?.replace("{size}", "480"),
      description: _.intro,
      artist: _.nickname || _.username,
      worksNum: _.song_count || _.songcount || (_.extra && _.extra.resp && _.extra.resp.all_total),
      playCount: _.play_count || _.playcount,
      createAt: _.rank_id_publish_date || _.publish_time,
    };
  }

  function decryptKrc(base64Content) {
    try {
      const buf = sdkBytes(base64Content, "base64");
      const encrypted = buf.slice(4);

      for (let i = 0; i < encrypted.length; i++) {
        encrypted[i] = encrypted[i] ^ KRC_KEY[i % 16];
      }

      const decompressed = inflate(encrypted, { to: "string" });
      return decompressed;
    } catch (error) {
      sdk.log.error("[酷狗] KRC解密失败:", error);
      return null;
    }
  }

  function parseKrc(krcContent) {
    try {
      const headExp = /^.*\[id:\$\w+\]\n/;
      let content = krcContent.replace(/\r/g, "");

      if (headExp.test(content)) {
        content = content.replace(headExp, "");
      }

      let translation = "";
      let romaji = "";
      const transMatch = content.match(/\[language:([\w=\\/+]+)\]/);

      if (transMatch) {
        content = content.replace(/\[language:[\w=\\/+]+\]\n/, "");
        try {
          const langData = JSON.parse(sdkBytes(transMatch[1], "base64").toString());
          for (const item of langData.content) {
            switch (item.type) {
              case 0: // 罗马音
                romaji = item.lyricContent;
                break;
              case 1: // 译文
                translation = item.lyricContent;
                break;
            }
          }
        } catch (e) {
          sdk.log.error("[酷狗] 解析language标签失败:", e);
        }
      }

      const lines = content.split("\n");
      const lrcLines = [];
      const translationLines = [];
      const romajiLines = [];

      let lineIndex = 0;
      for (const line of lines) {
        const match = line.match(/^\[(\d+),(\d+)\](.*)/);
        if (match) {
          const lineStartMs = parseInt(match[1]);
          const lineDurMs = parseInt(match[2]);
          const body = match[3] || "";

          let ms = lineStartMs % 1000;
          let totalSeconds = Math.floor(lineStartMs / 1000);
          let m = Math.floor(totalSeconds / 60)
            .toString()
            .padStart(2, "0");
          let s = (totalSeconds % 60).toString().padStart(2, "0");
          const timeTag = `[${m}:${s}.${ms}]`;

          // 保留逐字时间轴: <relStartMs,durMs,extra>text → text(absStartMs,durMs)
          // KRC word tag 是相对行首偏移，需加上行首绝对时间转为全局绝对时间
          // 格式必须是 text(startMs,durMs)，BakaMusic 的 wordRegex 期望文字在括号前
          const richLine = body.replace(/<(\d+),(\d+),\d+>([^<]*)/g, (_, relStart, dur, text) => {
            const absStart = parseInt(relStart) + lineStartMs;
            return `${text}(${absStart},${dur})`;
          });
          lrcLines.push(`[${lineStartMs},${lineDurMs}]${richLine}`);

          if (translation && Array.isArray(translation) && translation[lineIndex]) {
            const transText = Array.isArray(translation[lineIndex])
              ? translation[lineIndex].join("")
              : translation[lineIndex];
            translationLines.push(`${timeTag}${transText}`);
          }

          if (romaji && Array.isArray(romaji) && romaji[lineIndex]) {
            const romajiText = Array.isArray(romaji[lineIndex])
              ? romaji[lineIndex].join("")
              : romaji[lineIndex];
            romajiLines.push(`${timeTag}${romajiText}`);
          }

          lineIndex++;
        }
      }

      return {
        lyric: lrcLines.join("\n"),
        translation: translationLines.length > 0 ? translationLines.join("\n") : "",
        romaji: romajiLines.length > 0 ? romajiLines.join("\n") : "",
      };
    } catch (error) {
      sdk.log.error("[酷狗] KRC解析失败:", error);
      return null;
    }
  }

  function signatureParams(params, platform = "android", body = "") {
    let keyparam = "OIlwieks28dk2k092lksi2UIkp";
    if (platform === "web") keyparam = "NVPh5oo715z5DIWAeQlhMDsWXXQV4hwt";
    const param_list =
      typeof params === "string"
        ? params.split("&")
        : Object.entries(params).map(([key, value]) => `${key}=${value}`);
    param_list.sort();
    const sign_params = `${keyparam}${param_list.join("")}${body}${keyparam}`;
    return hash("md5", sign_params);
  }

  // Optional batch artwork fallback. Keep existing images and artist identities.
  async function kgFillArtistImage(artist) {
    if (!artist || kgImage(artist.avatar) || !/^[1-9]\d*$/.test(String(artist.id))) return artist;
    try {
      const params = {
        album_image_type: -3,
        appid: 1005,
        author_image_type: "4,5",
        clientver: 12029,
        count: 5,
        data: JSON.stringify([{ author_id: Number(artist.id) }]),
        isCdn: 1,
        publish_time: 1,
      };
      params.signature = signatureParams(params);
      const { data } = await httpGet("https://expendablekmrcdn.kugou.com/container/v2/image", {
        params,
        headers: { "User-Agent": "okhttp/5.4.0" },
        timeout: 5000,
      });
      if (data?.status === 1 && Array.isArray(data.data)) {
        const author = data.data
          .flatMap((row) => (Array.isArray(row?.author) ? row.author : []))
          .find((row) => String(row.author_id) === String(artist.id));
        const avatar = kgImage(author?.sizable_avatar);
        if (avatar) artist.avatar = avatar;
      }
    } catch (_) {
      /* Keep artist details usable when image lookup fails. */
    }
    return artist;
  }

  async function kgFillMissingImages(items) {
    const pending = items.filter((item) => !kgImage(item.artwork));
    const byHash = new Map();
    for (const item of pending) {
      const hash = String(item.hash || item.id || "").toLowerCase();
      if (!/^[a-f0-9]{32}$/.test(hash)) continue;
      if (!byHash.has(hash)) byHash.set(hash, []);
      byHash.get(hash).push(item);
    }
    const hashes = [...byHash.keys()];
    for (let offset = 0; offset < hashes.length; offset += 20) {
      const batch = hashes.slice(offset, offset + 20);
      try {
        const params = {
          album_image_type: -3,
          appid: 1005,
          author_image_type: "4,5",
          clientver: 12029,
          count: 5,
          data: JSON.stringify(batch.map((hash) => ({ hash }))),
          isCdn: 1,
          publish_time: 1,
        };
        params.signature = signatureParams(params);
        const { data } = await httpGet("https://expendablekmrcdn.kugou.com/container/v2/image", {
          params,
          headers: { "User-Agent": "okhttp/5.4.0" },
          timeout: 5000,
        });
        // This endpoint returns positional rows without echoing the requested Hash.
        if (data?.status !== 1 || !Array.isArray(data.data) || data.data.length !== batch.length)
          continue;
        data.data.forEach((row, index) => {
          for (const item of byHash.get(batch[index])) {
            const albums = Array.isArray(row?.album) ? row.album : [];
            const album = item.album_id
              ? albums.find((a) => String(a.album_id) === String(item.album_id))
              : albums[0];
            if (!kgImage(item.artwork)) item.artwork = kgImage(album?.sizable_cover);
            if (Array.isArray(item.singerList) && Array.isArray(row?.author)) {
              item.singerList = item.singerList.map((singer) => {
                if (kgImage(singer.avatar)) return singer;
                const author = row.author.find((a) => String(a.author_id) === String(singer.id));
                const avatar = kgImage(author?.sizable_avatar);
                return avatar ? { ...singer, avatar } : singer;
              });
            }
          }
        });
      } catch (_) {
        /* Image lookup must not block search, lists or daily recommendations. */
      }
    }
    return items;
  }

  async function getBatchMusicQualityInfo(hashList) {
    const details = await getBatchMusicDetails(hashList);
    return Object.fromEntries(
      Object.entries(details).map(([id, detail]) => [id, detail.qualities]),
    );
  }

  async function getBatchMusicDetails(ids) {
    const requested = new Map(
      (ids || [])
        .map(String)
        .filter(
          (id) =>
            /^[a-f0-9]{32}$/i.test(id) ||
            (/^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id))),
        )
        .map((id) => [id.toUpperCase(), id]),
    );
    if (!requested.size) return {};

    const resources = [...requested.values()].map((id) => ({
      id: 0,
      type: "audio",
      ...(/^[a-f0-9]{32}$/i.test(id) ? { hash: id } : { album_audio_id: id }),
    }));

    try {
      const res = await http({
        url: `https://gateway.kugou.com/goodsmstore/v1/get_res_privilege?appid=1005&clientver=20049&clienttime=${Date.now()}&mid=NeZha`,
        method: "post",
        timeout: 10000,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
          Accept: "*/*",
          "Accept-Encoding": "gzip, deflate",
          "Accept-Language": "zh-CN,zh;q=0.9",
        },
        data: {
          behavior: "play",
          clientver: "20049",
          resource: resources,
          area_code: "1",
          quality: "128",
          qualities: [
            "128",
            "320",
            "flac",
            "high",
            "dolby",
            "viper_atmos",
            "viper_tape",
            "viper_clear",
          ],
        },
      });

      const detailMap = {};
      if (res.data && res.data.error_code == 0 && Array.isArray(res.data.data)) {
        res.data.data.forEach((songData) => {
          const hash =
            typeof songData?.hash === "string" && /^[a-f0-9]{32}$/i.test(songData.hash)
              ? songData.hash.toUpperCase()
              : "";
          const id = requested.get(hash) || requested.get(String(songData?.album_audio_id));
          const qualities = {};

          if (!id || !hash) return;

          for (const quality_data of Array.isArray(songData.relate_goods)
            ? songData.relate_goods
            : []) {
            const raw = quality_data?.info?.filesize;
            const size = typeof raw === "number" || typeof raw === "string" ? Number(raw) : NaN;
            if (!Number.isSafeInteger(size) || size <= 0) continue;

            switch (quality_data.quality) {
              case "128":
                qualities["128k"] = {
                  size: formatFileSize(size),
                  bitrate: 128000,
                  hash: quality_data.hash,
                };
                break;
              case "320":
                qualities["320k"] = {
                  size: formatFileSize(size),
                  bitrate: 320000,
                  hash: quality_data.hash,
                };
                break;
              case "flac":
                qualities["flac"] = {
                  size: formatFileSize(size),
                  bitrate: 1411000,
                  hash: quality_data.hash,
                };
                break;
              case "high":
                qualities["hires"] = {
                  size: formatFileSize(size),
                  bitrate: 2304000,
                  hash: quality_data.hash,
                };
                break;
              case "viper_clear":
                qualities["master"] = {
                  size: formatFileSize(size),
                  bitrate: 2304000,
                  hash: quality_data.hash,
                };
                break;
              case "viper_atmos":
                qualities["atmos"] = {
                  size: formatFileSize(size),
                  bitrate: 1411000,
                  hash: quality_data.hash,
                };
                break;
              case "dolby":
                qualities["dolby"] = {
                  size: formatFileSize(size),
                  bitrate: 640000,
                  hash: quality_data.hash,
                };
                break;
              case "viper_tape":
                qualities["tape"] = {
                  size: formatFileSize(size),
                  bitrate: 1411000,
                  hash: quality_data.hash,
                };
                break;
            }
          }

          const artist = songData.singername || "";
          const name = songData.name || "";
          detailMap[id] = {
            hash, qualities, artist,
            title: artist && name.startsWith(artist + " - ") ? name.slice(artist.length + 3) : name,
            album: songData.albumname, albumId: songData.album_id,
            artwork: kgImage(songData.info?.image, songData.trans_param?.union_cover),
            durationMs: songData.info?.duration,
          };
        });
      }

      return detailMap;
    } catch (error) {
      sdk.log.error("Failed to fetch KuGou quality info:", error);
      return {};
    }
  }

  async function getMusicInfoRaw(hash, options = {}) {
    try {
      const data = {
        area_code: "1",
        show_privilege: 1,
        show_album_info: "1",
        is_publish: "",
        appid: 1005,
        clientver: 11451,
        mid: "1",
        dfid: "-",
        clienttime: Date.now(),
        key: "OIlwieks28dk2k092lksi2UIkp",
        fields: "album_info,author_name,audio_info,ori_audio_name,base,songname,classification",
        data: [{ hash }],
      };

      const res = await httpPost("https://gateway.kugou.com/v3/album_audio/audio", data, {
        headers: {
          "KG-THash": "13a3164",
          "KG-RC": "1",
          "KG-Fake": "0",
          "KG-RF": "00869891",
          "User-Agent": "Android712-AndroidPhone-11451-376-0-FeeCacheUpdate-wifi",
          "x-router": "kmr.service.kugou.com",
        },
      });

      if (options.strict && res.data?.status != null && res.data.status !== 1) {
        throw new Error("Provider song request failed");
      }
      if (res.data && res.data.data && res.data.data.length > 0) {
        return res.data.data[0][0]; // 返回第一条音乐信息
      }

      return null;
    } catch (error) {
      sdk.log.error("[酷狗] 获取音乐详细信息失败:", error);
      if (options.strict) throw error;
      return null;
    }
  }

  async function searchMusic(query, page) {
    const res = (
      await httpGet("https://songsearch.kugou.com/song_search_v2", {
        headers,
        params: {
          keyword: query,
          page,
          pagesize: pageSize,
          platform: "AndroidFilter",
          iscorrection: 1,
          hifiquality: 0,
          PrivilegeFilter: 0,
        },
      })
    ).data;

    const rawList = res.data.lists;

    let ids = new Set();
    const expandedList = [];

    rawList.forEach((item) => {
      const key = (item.Audioid || "") + item.FileHash;
      if (!ids.has(key)) {
        ids.add(key);
        expandedList.push(item);
      }

      for (const childItem of item.Grp || []) {
        const childKey = (childItem.Audioid || "") + childItem.FileHash;
        if (!ids.has(childKey)) {
          ids.add(childKey);
          expandedList.push(childItem);
        }
      }
    });

    const hashList = expandedList.map((item) => item.FileHash).filter((hash) => hash);

    let qualityInfoMap = {};
    try {
      qualityInfoMap = await getBatchMusicQualityInfo(hashList);
    } catch (error) {
      sdk.log.error("Failed to get quality info for KuGou search:", error);
    }

    const songs = await kgFillMissingImages(
      expandedList.map((song) => formatExpandedMusicItem(song, qualityInfoMap)),
    );

    return {
      isEnd: page * pageSize >= res.data.total,
      data: songs,
    };
  }

  // Anonymous mobile search; signatures cover raw values before URL encoding.
  async function kgComplexSearch(type, query, page) {
    const params = {
      appid: 1005,
      clienttime: Math.floor(Date.now() / 1000),
      clientver: 20669,
      current_mixsongid: 0,
      dfid: "-",
      iscorrection: 1,
      keyword: query,
      mid: "-",
      page,
      pagesize: pageSize,
      platform: "AndroidFilter",
      requestid: "-",
      search_source: "手动输入",
      tag: "em",
      token: "",
      userid: 0,
      uuid: "-",
      ...(type === "album" ? { category: 1, searchsong: 0, sorttype: 0 } : {}),
    };
    params.signature = signatureParams(params);
    const { data } = await httpGet(`https://complexsearch.kugou.com/v1/search/${type}`, {
      headers,
      params,
    });
    if (data?.status !== 1 || !Array.isArray(data.data?.lists)) {
      throw new Error("[酷狗] 搜索失败，请稍后重试");
    }
    return data.data;
  }

  async function searchAlbum(query, page) {
    const data = await kgComplexSearch("album", query, page);
    return {
      isEnd: page * pageSize >= data.total,
      data: data.lists.map((item) => ({
        id: item.albumid,
        artwork: kgImage(item.img),
        artist: stripHtml(item.singer || ""),
        title: stripHtml(item.albumname || ""),
        description: item.intro,
        date: item.publish_time?.slice(0, 10),
        worksNum: item.songcount,
      })),
    };
  }

  async function searchMusicSheet(query, page) {
    const res = (
      await httpGet("https://msearchretry.kugou.com/api/v3/search/special", {
        headers,
        params: {
          format: "json",
          keyword: query,
          page,
          pagesize: pageSize,
          showtype: 10,
          filter: 0,
          version: 7910,
          sver: 2,
        },
      })
    ).data;
    const sheets = res.data.info.map((item) => ({
      title: item.specialname,
      createAt: item.publishtime,
      description: item.intro,
      artist: item.nickname,
      coverImg: kgImage(item.imgurl),
      artwork: kgImage(item.imgurl),
      gid: item.gid,
      playCount: item.playcount,
      id: item.specialid,
      worksNum: item.songcount,
    }));
    return {
      isEnd: page * pageSize >= res.data.total,
      data: sheets,
    };
  }

  async function searchLyric(query, page) {
    const res = await searchMusic(query, page);
    return {
      isEnd: res.isEnd,
      data: res.data,
    };
  }

  async function searchArtist(query, page) {
    const data = await kgComplexSearch("author", query, page);
    return {
      isEnd: page * pageSize >= data.total,
      data: data.lists.map((item) => ({
        id: item.AuthorId,
        name: stripHtml(item.AuthorName || ""),
        avatar: kgImage(item.Avatar),
        songCount: item.AudioCount,
        albumCount: item.AlbumCount,
        worksNum: item.AudioCount,
      })),
    };
  }

  const KUGOU_MV_LEVELS = [
    { key: "le", quality: "480p", height: 480 },
    { key: "sd", quality: "720p", height: 720 },
    { key: "hd", quality: "1080p", height: 1080 },
    { key: "sq", quality: "1080p", height: 1080 },
    { key: "rq", quality: "4k", height: 2160 },
  ];

  function pickKugouMvStream(mvdata, requestedQuality) {
    const available = getKugouMvStreams(mvdata);
    if (!available.length) return null;

    const value = String(requestedQuality || "1080p").toLowerCase();
    const target = value === "4k" ? 2160 : Number(value.replace(/p$/, "")) || 1080;
    return (
      available.find(({ level }) => level.height === target) ||
      available.filter(({ level }) => level.height <= target).pop() ||
      available[0]
    );
  }

  function getKugouMvStreams(mvdata) {
    const byQuality = new Map();
    for (const level of KUGOU_MV_LEVELS) {
      const stream = mvdata?.[level.key];
      if (!stream?.downurl) continue;
      const candidate = { level, stream };
      const previous = byQuality.get(level.quality);
      const candidateSize = Number(stream.filesize || stream.fileSize || stream.size || 0);
      const previousSize = Number(
        previous?.stream?.filesize || previous?.stream?.fileSize || previous?.stream?.size || 0,
      );
      if (!previous || candidateSize >= previousSize) byQuality.set(level.quality, candidate);
    }
    return [...byQuality.values()];
  }

  async function getMvSource(musicItem, videoQuality = "1080p") {
    const rawMv = musicItem?.mv;
    const mvHash = [musicItem?.mvHash, rawMv?.hash, rawMv?.mvHash, rawMv]
      .find(value => /^[a-f\d]{32}$/i.test(String(value)));
    const mvId = [musicItem?.mvId, musicItem?.mv_id, rawMv?.id, rawMv]
      .find(value => /^[1-9]\d*$/.test(String(value)));
    if (!mvHash && !mvId) return null;

    try {
      const response = await httpGet("https://m.kugou.com/app/i/mv.php", {
        params: {
          cmd: 100,
          ext: "mp4",
          ...(mvHash ? { hash: String(mvHash) } : { id: String(mvId) }),
        },
        headers,
        timeout: 20000,
      });
      if (Number(response.data?.status) !== 1) return null;

      const selected = pickKugouMvStream(response.data.mvdata, videoQuality);
      if (!selected?.stream?.downurl) return null;
      // Kugou's fsmvpc CDN currently serves the signed object over HTTP. The
      // HTTPS endpoint has a certificate for a different host and is rejected
      // by Chromium/Electron, while the HTTP URL supports ranges and CORS.
      const url = String(selected.stream.downurl);
      const durationMs = Number(selected.stream.timelength || response.data.timelength);
      const available = getKugouMvStreams(response.data.mvdata);
      const size =
        Number(selected.stream.filesize || selected.stream.fileSize || selected.stream.size || 0) ||
        undefined;
      const backupValue =
        selected.stream.backupdownurl || selected.stream.backupDownUrl || selected.stream.backupurl;
      const backupUrls = (
        Array.isArray(backupValue) ? backupValue : backupValue ? [backupValue] : []
      )
        .filter(Boolean)
        .map(String);
      return {
        url,
        headers: {
          Referer: "https://www.kugou.com/",
          "User-Agent": headers["User-Agent"],
        },
        userAgent: headers["User-Agent"],
        videoQuality: selected.level.quality,
        mimeType: "video/mp4",
        size,
        bitrate: Number(selected.stream.bitrate) || undefined,
        availableVideoQualities: available.map(({ level, stream }) => ({
          key: level.quality,
          label: level.quality,
          width: Number(stream.width) || undefined,
          height: level.height,
          bitrate: Number(stream.bitrate) || undefined,
          size: Number(stream.filesize || stream.fileSize || stream.size) || undefined,
          codec: stream.codec || stream.codecs || undefined,
          mimeType: "video/mp4",
        })),
        backupUrls,
        duration:
          Number.isFinite(durationMs) && durationMs > 0 ? Math.round(durationMs / 1000) : undefined,
      };
    } catch (error) {
      sdk.log.error(`[酷狗] 获取 MV 播放源错误: ${error.message}`);
      return null;
    }
  }

  async function getMusicInfo(musicBase) {
    if (musicBase.kg_daily) return { ...musicBase, platform: "酷狗音乐" };
    if (musicBase.artwork && musicBase.qualities && Object.keys(musicBase.qualities).length > 0 &&
      Object.values(musicBase.qualities).every((quality) => quality && quality.size)) {
      return {
        id: musicBase.id,
        hash: musicBase.hash || musicBase.id,
        title: musicBase.title,
        artist: musicBase.artist,
        album: musicBase.album,
        album_id: musicBase.album_id,
        artwork: musicBase.artwork,
        qualities: musicBase.qualities,
        mv: musicBase.mv,
        mvHash: musicBase.mvHash,
        mvId: musicBase.mvId,
        platform: "酷狗音乐",
      };
    }

    const hash = musicBase.hash || musicBase.id;
    if (!hash) {
      sdk.log.error("[酷狗] getMusicInfo: 缺少有效的hash");
      return null;
    }

    try {
      const [info, qualityInfoMap] = await Promise.all([
        getMusicInfoRaw(hash),
        getBatchMusicQualityInfo([hash]).catch(() => ({})),
      ]);

      if (!info) {
        sdk.log.error("[酷狗] getMusicInfo: 未找到歌曲信息");
        return null;
      }

      const albumInfo = info.album_info || {};
      const audioInfo = info.audio_info || {};
      const mvInfo = info.mv_info || info.video_info || {};
      const mvHash =
        musicBase.mvHash ||
        musicBase.mv ||
        info.mv_hash ||
        info.mvhash ||
        info.mv_hash_128 ||
        audioInfo.mv_hash ||
        audioInfo.mvhash ||
        mvInfo.hash ||
        mvInfo.mv_hash;
      const mvId = musicBase.mvId || info.mv_id || mvInfo.id;

      let qualities = qualityInfoMap[hash] || {};

      if (Object.keys(qualities).length === 0) {
        qualities = {
          "128k": {},
          "320k": {},
          flac: {},
        };
      }

      return {
        id: hash,
        hash: hash,
        title: info.songname || info.ori_audio_name,
        artist: info.author_name,
        album: albumInfo.album_name,
        album_id: albumInfo.album_id,
        artwork: (albumInfo.sizable_cover || "").replace("{size}", "480"),
        duration: audioInfo.timelength ? Math.floor(audioInfo.timelength / 1000) : undefined,
        qualities: qualities,
        mv: mvHash || mvId || undefined,
        mvHash: mvHash || undefined,
        mvId: mvId || undefined,
        platform: "酷狗音乐",
      };
    } catch (error) {
      sdk.log.error("[酷狗] getMusicInfo 错误:", error.message);
      return null;
    }
  }

  async function getLyricDownload(lyrdata) {
    try {
      const krcResult = await http({
        url: `http://lyrics.kugou.com/download?ver=1&client=pc&id=${lyrdata.id}&accesskey=${lyrdata.accessKey}&fmt=krc&charset=utf8`,
        headers: {
          "KG-RC": "1",
          "KG-THash": "expand_search_manager.cpp:852736169:451",
          "User-Agent": "KuGou2012-9020-ExpandSearchManager",
        },
        method: "get",
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      }).catch(() => null);

      if (krcResult?.data?.content) {
        const decrypted = decryptKrc(krcResult.data.content);
        if (decrypted) {
          const parsed = parseKrc(decrypted);
          if (parsed) {
            return {
              rawLrc: parsed.lyric,
              translation: parsed.translation || undefined,
              romanization: parsed.romaji || undefined,
            };
          }
        }
      }

      const lrcResult = (
        await http({
          url: `http://lyrics.kugou.com/download?ver=1&client=pc&id=${lyrdata.id}&accesskey=${lyrdata.accessKey}&fmt=lrc&charset=utf8`,
          headers: {
            "KG-RC": "1",
            "KG-THash": "expand_search_manager.cpp:852736169:451",
            "User-Agent": "KuGou2012-9020-ExpandSearchManager",
          },
          method: "get",
          xsrfCookieName: "XSRF-TOKEN",
          withCredentials: true,
        })
      ).data;

      return {
        rawLrc: sdk.text.decodeHtml(
          sdk.bytes.decode(sdk.bytes.encode(lrcResult.content, "base64")),
        ),
      };
    } catch (error) {
      sdk.log.error("[酷狗] 获取歌词失败:", error);
      return { rawLrc: "" };
    }
  }

  async function getLyric(musicItem) {
    const result = (
      await http({
        url: `http://lyrics.kugou.com/search?ver=1&man=yes&client=pc&keyword=${musicItem.title}&hash=${musicItem.id}&timelength=${musicItem.duration}`,
        headers: {
          "KG-RC": "1",
          "KG-THash": "expand_search_manager.cpp:852736169:451",
          "User-Agent": "KuGou2012-9020-ExpandSearchManager",
        },
        method: "get",
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;
    const info = result.candidates[0];
    return await getLyricDownload({ id: info.id, accessKey: info.accesskey });
  }

  async function getAlbumInfo(albumItem, page = 1) {
    const res = (
      await httpGet("http://mobilecdn.kugou.com/api/v3/album/song", {
        params: {
          version: 9108,
          albumid: albumItem.id,
          plat: 0,
          pagesize: 100,
          area_code: 1,
          page,
          with_res_tag: 0,
        },
      })
    ).data;

    const songList = res.data.info;

    const hashList = songList.map((item) => item.hash).filter(Boolean);

    let qualityInfoMap = {};
    try {
      if (hashList.length > 0) {
        qualityInfoMap = await getBatchMusicQualityInfo(hashList);
      }
    } catch (error) {
      sdk.log.error("[酷狗] 专辑音质信息获取失败:", error.message);
    }

    return {
      isEnd: page * 100 >= res.data.total,
      albumItem: {
        worksNum: res.data.total,
      },
      musicList: songList.map((_) => {
        var _a;
        const [artist, songname] = _.filename.split("-");

        const qualities = qualityInfoMap[_.hash] || {
          "128k": {},
          "320k": {},
          flac: {},
        };

        return {
          id: _.hash,
          title: songname.trim(),
          artist: artist.trim(),
          album: (_a = _.album_name) !== null && _a !== void 0 ? _a : _.remark,
          album_id: _.album_id,
          album_audio_id: _.album_audio_id,
          artwork: albumItem.artwork,
          duration: normalizeDurationSeconds(_),
          "320hash": _.HQFileHash,
          sqhash: _.SQFileHash,
          origin_hash: _.id,
          qualities: qualities,
        };
      }),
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
    if (type === "music") {
      const res = (
        await httpGet("http://mobilecdn.kugou.com/api/v3/singer/song", {
          headers,
          params: {
            version: 9108,
            singerid: artistItem.id,
            page,
            pagesize: 100,
            sorttype: 1,
            area_code: 1,
          },
        })
      ).data;

      const songList = res.data.info;

      const hashList = songList.map((item) => item.hash).filter(Boolean);

      let qualityInfoMap = {};
      try {
        if (hashList.length > 0) {
          qualityInfoMap = await getBatchMusicQualityInfo(hashList);
        }
      } catch (error) {
        sdk.log.error("[酷狗] 歌手作品音质信息获取失败:", error.message);
      }

      return {
        isEnd: page * 100 >= res.data.total,
        artistItem: artistWorksItem(artistItem, "music", res.data.total),
        data: songList.map((song) => {
          const formattedItem = formatArtistSongItem(song);
          if (qualityInfoMap[song.hash]) {
            formattedItem.qualities = qualityInfoMap[song.hash];
          } else {
            formattedItem.qualities = {
              "128k": {},
              "320k": {},
              flac: {},
            };
          }
          return formattedItem;
        }),
      };
    } else if (type === "album") {
      const res = (
        await httpGet("http://mobilecdn.kugou.com/api/v3/singer/album", {
          headers,
          params: {
            version: 9108,
            singerid: artistItem.id,
            page,
            pagesize: 20,
            area_code: 1,
          },
        })
      ).data;
      return {
        isEnd: page * 20 >= res.data.total,
        artistItem: artistWorksItem(artistItem, "album", res.data.total),
        data: res.data.info.map((_) => ({
          id: _.albumid,
          title: _.albumname,
          artwork: _.imgurl ? _.imgurl.replace("{size}", "400") : undefined,
          date: _.publishtime ? _.publishtime.slice(0, 10) : undefined,
          artist: artistItem.name,
        })),
      };
    }
  }

  async function getUserListDetail2(global_collection_id, sheetInfo) {
    const id = global_collection_id;
    if (id.length > 1000) throw new Error("[酷狗] global_collection_id无效");

    try {
      const gatewayHeaders = {
        "User-Agent": "Android15-1070-11083-46-0-DiscoveryDRADProtocol-wifi",
        "kg-rc": "1",
        "kg-thash": "5d816a0",
        "kg-rec": "1",
        "kg-rf": "B9EDA08A64250DEFFBCADDEE00F8F25F",
      };
      const fetchPageSize = 300;
      const detailBatchSize = 200;
      const songMap = new Map();
      let beginIdx = 0;
      let totalCount = null;
      let page = 0;

      while (totalCount === null || beginIdx < totalCount) {
        page += 1;
        if (page > 10000) throw new Error("[酷狗] 歌单分页超出合理范围");
        const clienttime = Math.floor(Date.now() / 1000);
        const gatewayParams =
          `area_code=1&appid=1005&begin_idx=${beginIdx}&clienttime=${clienttime}` +
          `&clientver=20489&extend_fields=abtags,hot_cmt,popularization&global_collection_id=${id}` +
          `&mode=1&pagesize=${fetchPageSize}&personal_switch=1&plat=1&type=1&uuid=-`;

        const pageRes = await httpGet(
          `https://gateway.kugou.com/pubsongs/v2/get_other_list_file_nofilt?${gatewayParams}&signature=${signatureParams(gatewayParams, "android")}`,
          { headers: gatewayHeaders },
        );

        const pageData = pageRes.data?.data;
        const songs = pageData?.songs || [];

        if (!Array.isArray(pageData?.songs)) throw new Error("[酷狗] 歌单分页数据异常");
        if (sheetInfo && page === 1) {
          Object.assign(sheetInfo, pageData.list_info, { count: pageData.count });
        }
        if (!songs.length) {
          if (totalCount !== null && beginIdx < totalCount)
            throw new Error("[酷狗] 歌单分页提前结束");
          break;
        }
        const reported = Number(pageData.count);
        if (Number.isFinite(reported) && reported > 0)
          totalCount = Math.max(totalCount || 0, reported);
        const beforeSize = songMap.size;

        songs.forEach((song) => {
          if (!song?.hash) return;
          const key = `${song.hash}|${song.audio_id || song.album_audio_id || 0}|${song.name || ""}`;
          if (!songMap.has(key)) {
            songMap.set(key, song);
          }
        });

        sdk.log.debug(
          `[酷狗] global_collection_id分页 ${page} 获取 ${songs.length} 首，去重后累计 ${songMap.size}/${totalCount}`,
        );

        const addedCount = songMap.size - beforeSize;
        if (addedCount <= 0) throw new Error("[酷狗] 歌单分页重复");
        beginIdx += songs.length;
        if (totalCount === null && songs.length < fetchPageSize) break;
      }

      const songInfos = Array.from(songMap.values());
      if (!songInfos.length) {
        return [];
      }

      let qualityInfoMap = {};
      const musicList = [];

      for (let i = 0; i < songInfos.length; i += detailBatchSize) {
        const batchSongs = songInfos.slice(i, i + detailBatchSize);
        const resource = batchSongs.map((song) => ({
          album_audio_id: 0,
          album_id: "0",
          hash: song.hash,
          id: 0,
          name: song.name || "",
          page_id: 0,
          type: "audio",
        }));

        const postData = {
          appid: 1001,
          area_code: "1",
          behavior: "play",
          clientver: "10112",
          dfid: "2O3jKa20Gdks0LWojP3ly7ck",
          mid: "70a02aad1ce4648e7dca77f2afa7b182",
          need_hash_offset: 1,
          relate: 1,
          resource,
          token: "",
          userid: "0",
          vip: 0,
        };

        const detailResult = await httpPost(
          `https://gateway.kugou.com/v2/get_res_privilege/lite?appid=1001&clienttime=1668883879&clientver=10112&dfid=2O3jKa20Gdks0LWojP3ly7ck&mid=70a02aad1ce4648e7dca77f2afa7b182&userid=0&uuid=92691C6246F86F28B149BAA1FD370DF1`,
          postData,
          {
            headers: {
              "x-router": "media.store.kugou.com",
            },
          },
        );

        if (
          detailResult.status !== 200 ||
          detailResult.data?.status !== 1 ||
          !Array.isArray(detailResult.data.data) ||
          !detailResult.data.data.length
        ) {
          throw new Error(`[酷狗] 歌曲详情批次失败：${i}-${i + batchSongs.length - 1}`);
        }

        const detailItems = detailResult.data.data;
        const hashList = detailItems.map((item) => item.hash).filter(Boolean);

        try {
          if (hashList.length > 0) {
            const batchQualityInfo = await getBatchMusicQualityInfo(hashList);
            qualityInfoMap = Object.assign(qualityInfoMap, batchQualityInfo);
          }
        } catch (err) {
          sdk.log.warn("[酷狗] 获取音质信息失败，使用默认音质:", err.message);
        }

        detailItems.forEach((item) => {
          const sourceSong = batchSongs.find((song) => song.hash === item.hash) || item;
          musicList.push(formatGatewayImportMusicItem(sourceSong, qualityInfoMap));
        });
      }

      sdk.log.debug(
        `[酷狗] 歌单导入成功（global_collection_id），最终歌曲数量: ${musicList.length}`,
      );
      return musicList;
    } catch (error) {
      sdk.log.error(`[酷狗] getUserListDetail2异常: ${error.message}`);
      throw error;
    }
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

  async function getArtistInfo(artistItem) {
    if (!artistItem?.id) {
      return null;
    }
    try {
      const res = (
        await httpGet("http://mobilecdn.kugou.com/api/v3/singer/info", {
          headers,
          params: {
            version: 9108,
            singerid: artistItem.id,
            area_code: 1,
          },
          timeout: 8000,
        })
      ).data;
      if (!res || res.status !== 1 || !res.data) {
        return kgFillArtistImage({ ...artistItem, id: String(artistItem.id) });
      }
      const d = res.data;
      const avatar = kgImage(d.imgurl, d.sizable_avatar, artistItem.avatar);
      return kgFillArtistImage({
        id: String(artistItem.id),
        name: d.singername || artistItem.name || "",
        avatar: avatar || "",
        description: d.profile || d.intro || "",
        worksNum: d.songcount ?? d.song_count,
        songCount: d.songcount ?? d.song_count,
        albumCount: d.albumcount ?? d.album_count,
        platform: "酷狗音乐",
      });
    } catch (e) {
      sdk.log.error("[酷狗] 获取歌手详情失败:", e?.message || e);
      return kgFillArtistImage({ ...artistItem, id: String(artistItem.id) });
    }
  }

  async function getMusicSheetInfo(sheet, page) {
    if (String(sheet?.id || "").startsWith("kg-daily-")) {
      if (Number(page || 1) > 1) return { isEnd: true, sheetItem: sheet, musicList: [] };
      const daily = await getDailyRecommendations();
      if (daily.state !== "ready") throw new Error("每日推荐暂不可用，请检查酷狗连接状态");
      return { isEnd: true, sheetItem: daily.sheetItem, musicList: daily.musicList };
    }

    try {
      let sheetId = sheet.id || sheet;

      if (typeof sheetId === "string" && sheetId.startsWith("id_")) {
        sheetId = sheetId.replace("id_", "");
      }

      sdk.log.debug(`[酷狗] 开始获取歌单详情，ID: ${sheetId}, 页码: ${page}`);

      if (sheetId && /^\d+$/.test(sheetId.toString())) {
        return await getSpecialMusicList(sheetId, page);
      }

      const input = String(sheetId).trim();
      const gcid = input.match(/\bgcid_[a-z0-9]+\b/i)?.[0];
      const globalId = gcid ? await decodeKugouGcid(gcid) : input;
      if (!/^(?:collection_\d+_\d+_\d+_\d+|\d+)$/.test(globalId)) {
        throw new Error("Unsupported collection identity; resolve its share link first");
      }
      return await getKugouCollectionPage(globalId, sheet, page);
    } catch (error) {
      sdk.log.error("[酷狗] 获取歌单详情失败:", error);
      throw error;
    }
  }

  // Ordinary browsing reads one bounded source page. Explicit link imports keep
  // their complete traversal and validated snapshot in importMusicSheet.
  async function getKugouCollectionPage(globalId, sheet, page = 1, pageSize = 100) {
    const begin = (page - 1) * pageSize;
    const timestamp = Math.floor(Date.now() / 1000);
    const params =
      `area_code=1&appid=1005&begin_idx=${begin}&clienttime=${timestamp}` +
      `&clientver=20489&extend_fields=abtags,hot_cmt,popularization&global_collection_id=${globalId}` +
      `&mode=1&pagesize=${pageSize}&personal_switch=1&plat=1&type=1&uuid=-`;
    const response = await httpGet(
      `https://gateway.kugou.com/pubsongs/v2/get_other_list_file_nofilt?${params}&signature=${signatureParams(params, "android")}`,
      {
        headers: {
          "User-Agent": "Android15-1070-11083-46-0-DiscoveryDRADProtocol-wifi",
          "kg-rc": "1",
          "kg-thash": "5d816a0",
          "kg-rec": "1",
          "kg-rf": "B9EDA08A64250DEFFBCADDEE00F8F25F",
        },
      },
    );
    const data = response.data?.data;
    if (
      response.data?.status !== 1 ||
      !Array.isArray(data?.songs) ||
      data.songs.length > pageSize
    ) {
      throw new Error("Provider playlist page request failed");
    }
    const count = data.count == null || data.count === "" ? null : Number(data.count);
    const total = Number.isSafeInteger(count) && count >= 0 ? count : null;
    if (!data.songs.length && total !== null && begin < total) {
      throw new Error("Provider playlist page ended before its reported total");
    }
    let qualities = {};
    if (data.songs.length) {
      // Optional quality enrichment stays bounded to this page; its existing
      // helper retains source metadata when the enrichment service is down.
      qualities = await getBatchMusicQualityInfo(
        data.songs.map((song) => song.hash).filter(Boolean),
      );
    }
    const metadata = buildImportedKugouSheet(sheet.id, data.list_info, []);
    delete metadata.musicList;
    delete metadata.worksNum;
    return {
      isEnd: total === null ? data.songs.length < pageSize : begin + data.songs.length >= total,
      sheetItem: playlistSheetItem({ ...sheet, ...metadata, id: sheet.id }, total),
      ...(total === null ? {} : { total }),
      musicList: data.songs.map((song) => formatGatewayImportMusicItem(song, qualities)),
    };
  }

  async function getSpecialMusicList(specialId, page) {
    try {
      const pageSize = 100;

      const infoRes = await httpGet(`http://mobilecdn.kugou.com/api/v3/special/song`, {
        headers: headers,
        params: {
          version: 9108,
          specialid: specialId,
          page,
          pagesize: pageSize,
          plat: 0,
          area_code: 1,
          with_res_tag: 0,
        },
      });

      if (!infoRes.data || infoRes.data.status !== 1 || !infoRes.data.data) {
        sdk.log.error("[酷狗] 获取歌单信息失败");
        throw new Error("Provider playlist request failed");
      }

      const data = infoRes.data.data;
      const songs = data.info || [];

      const hashList = songs.map((item) => item.hash).filter(Boolean);

      let qualityInfoMap = {};
      try {
        if (hashList.length > 0) {
          qualityInfoMap = await getBatchMusicQualityInfo(hashList);
        }
      } catch (error) {
        sdk.log.error("[酷狗] 获取音质信息失败，使用默认音质:", error.message);
      }

      const musicList = songs.map((song) => {
        let artist = "";
        let title = "";
        if (song.filename) {
          const parts = song.filename.split("-");
          if (parts.length >= 2) {
            artist = parts[0].trim();
            title = parts
              .slice(1)
              .join("-")
              .replace(/\.mp3$/i, "")
              .trim();
          } else {
            title = song.filename.replace(/\.mp3$/i, "").trim();
          }
        }

        const qualities = qualityInfoMap[song.hash] || {
          "128k": {},
          "320k": {},
          flac: {},
        };

        return {
          id: song.hash,
          title: title || song.songname || "未知歌曲",
          artist: artist || song.singername || "未知歌手",
          album: song.album_name || "",
          album_id: song.album_id,
          album_audio_id: song.album_audio_id,
          artwork: song.trans_param?.union_cover
            ? song.trans_param.union_cover.replace("{size}", "400")
            : undefined,
          duration: normalizeDurationSeconds(song),
          "320hash": song["320hash"],
          sqhash: song.sqhash,
          origin_hash: song.origin_hash,
          qualities: qualities,
        };
      });

      sdk.log.debug(`[酷狗] 获取歌单成功，歌曲数量: ${musicList.length}`);

      return {
        isEnd: page * pageSize >= data.total,
        sheetItem: playlistSheetItem({ id: specialId }, data.total),
        musicList: musicList,
      };
    } catch (error) {
      sdk.log.error("[酷狗] 获取歌单详情异常:", error.message);
      throw error;
    }
  }

  function buildImportedKugouSheet(id, info, musicList) {
    const sheetInfo = info || {};
    return {
      id: String(sheetInfo.listid || sheetInfo.id || sheetInfo.global_collection_id || id),
      title: sheetInfo.name || sheetInfo.title || sheetInfo.listname || "",
      artwork: sheetInfo.pic || sheetInfo.image || sheetInfo.img || sheetInfo.cover,
      artist: sheetInfo.nickname || sheetInfo.username || sheetInfo.userName || "",
      description: sheetInfo.intro || sheetInfo.description || "",
      worksNum: Number(sheetInfo.count || sheetInfo.total) || musicList.length,
      playCount: Number(sheetInfo.play_count || sheetInfo.playCount) || 0,
      musicList,
    };
  }

  // The command response can contain only a preview. Fetch every shared-list page.
  async function getKugouSharedSongs(info) {
    const pageSize = 100;
    const total = Number(info.count) || null;
    const songs = [];
    const signatures = new Set();
    for (let page = 1; ; page++) {
      if (page > 10000) throw new Error("[酷狗] 歌单分页超出合理范围");
      const response = await httpPost("http://www2.kugou.kugou.com/apps/kucodeAndShare/app/", {
        appid: 1001,
        clientver: 10112,
        mid: "70a02aad1ce4648e7dca77f2afa7b182",
        clienttime: 722219501,
        key: "381d7062030e8a5a94cfbe50bfe65433",
        data: {
          id: info.id,
          type: 3,
          userid: info.userid,
          collect_type: info.collect_type || 0,
          page,
          pagesize: pageSize,
        },
      });
      const data = response.data?.status === 1 ? response.data.data : response.data;
      if (response.status !== 200 || !Array.isArray(data))
        throw new Error("[酷狗] 歌单分页数据异常");
      const signature = JSON.stringify(data.map((song) => song.hash));
      if (data.length && signatures.has(signature)) throw new Error("[酷狗] 歌单分页重复");
      signatures.add(signature);
      if (!data.length && total !== null && songs.length < total)
        throw new Error("[酷狗] 歌单分页提前结束");
      songs.push(...data);
      if (total !== null ? page * pageSize >= total : data.length < pageSize) return songs;
    }
  }

  async function getKugouImportDetails(postData) {
    const data = [];
    for (let offset = 0; offset < postData.resource.length; offset += 200) {
      const response = await httpPost(
        "https://gateway.kugou.com/v2/get_res_privilege/lite?appid=1001&clienttime=1668883879&clientver=10112&dfid=2O3jKa20Gdks0LWojP3ly7ck&mid=70a02aad1ce4648e7dca77f2afa7b182&userid=0&uuid=92691C6246F86F28B149BAA1FD370DF1",
        { ...postData, resource: postData.resource.slice(offset, offset + 200) },
        { headers: { "x-router": "media.store.kugou.com" } },
      );
      if (
        response.status !== 200 ||
        response.data?.status !== 1 ||
        !Array.isArray(response.data.data) ||
        !response.data.data.length
      ) {
        throw new Error("[酷狗] 歌曲详情批次异常");
      }
      data.push(...response.data.data);
    }
    return { status: 200, data: { status: 1, data } };
  }

  // Protocol reference: lyswhut/lx-music-desktop, musicSdk/kg/songList.js (decodeGcid).
  async function decodeKugouGcid(gcid) {
    const params = "dfid=-&appid=1005&mid=0&clientver=20109&clienttime=640612895&uuid=-";
    const body = { ret_info: 1, data: [{ id: gcid, id_type: 2 }] };
    const response = await httpPost(
      `https://t.kugou.com/v1/songlist/batch_decode?${params}&signature=${signatureParams(params, "android", JSON.stringify(body))}`,
      body,
      { headers: { ...headers, Referer: "https://m.kugou.com/" }, timeout: 15000 },
    );
    const entry = response.data?.data?.list?.[0];
    const globalId = entry?.global_collection_id;
    if (
      response.status !== 200 ||
      response.data?.status !== 1 ||
      typeof globalId !== "string" ||
      !/^(?:collection_\d+_\d+_\d+_\d+|\d+)$/.test(globalId)
    ) {
      throw new Error("[酷狗] 新版歌单链接解析失败，请检查链接或稍后重试");
    }
    return globalId;
  }

  async function importMusicSheet(urlLike) {
    const input = String(urlLike ?? "").trim();
    const gcid = input.match(/\bgcid_[a-z0-9]+\b/i)?.[0];
    if (gcid) {
      const globalId = await decodeKugouGcid(gcid);
      const info = {};
      const musicList = await getUserListDetail2(globalId, info);
      return {
        ...buildImportedKugouSheet(gcid, info, musicList),
        id: gcid,
        artwork: info.pic?.replace("{size}", "400"),
        artist: info.list_create_username || "",
      };
    }
    // Never interpret digits in an unsupported share URL as a numeric command code.
    if (/https?:\/\//i.test(input) || /\bgcid_/i.test(input)) {
      throw new Error("[酷狗] 不支持的歌单链接，请使用 gcid 分享链接或纯数字酷狗码");
    }
    var _a;
    let id = (_a = input.match(/^(?:.*?)(\d+)(?:.*?)$/)) === null || _a === void 0 ? void 0 : _a[1];
    let musicList = [];
    let sheetInfo = null;

    if (!id) {
      sdk.log.error("[酷狗] 无法解析酷狗码，请输入纯数字酷狗码");
      return musicList;
    }

    sdk.log.debug(`[酷狗] 开始导入歌单，酷狗码: ${id}`);

    try {
      let res = await httpPost(`http://t.kugou.com/command/`, {
        appid: 1001,
        clientver: 9020,
        mid: "21511157a05844bd085308bc76ef3343",
        clienttime: 640612895,
        key: "36164c4015e704673c588ee202b9ecb8",
        data: id,
      });

      if (res.status !== 200 || !res.data || res.data.status !== 1 || !res.data.data) {
        sdk.log.error(
          `[酷狗] 获取歌单基本信息失败: ${res.data ? res.data.message || res.data.error || "未知错误" : "无返回数据"}`,
        );
        return musicList;
      }

      let data = res.data.data;
      let info = data.info;
      sheetInfo = info;

      if (!info) {
        sdk.log.error("[酷狗] 歌单信息为空");
        return musicList;
      }

      sdk.log.debug(`[酷狗] 歌单基本信息获取成功，类型: ${info.type}, 歌曲数量: ${info.count}`);

      if (info.global_collection_id) {
        sdk.log.debug(
          `[酷狗] 检测到global_collection_id: ${info.global_collection_id}，使用特殊接口获取歌单`,
        );
        musicList = await getUserListDetail2(info.global_collection_id);
        return buildImportedKugouSheet(id, info, musicList);
      }

      if (
        res.data.data.list &&
        res.data.data.list.length > 0 &&
        (!Number(info.count) || res.data.data.list.length >= Number(info.count))
      ) {
        sdk.log.debug(`[酷狗] 直接获取到歌曲列表，数量: ${res.data.data.list.length}`);
        let resource = res.data.data.list.map((song) => ({
          album_audio_id: 0,
          album_id: "0",
          hash: song.hash,
          id: 0,
          name: song.filename ? song.filename.replace(".mp3", "") : "",
          page_id: 0,
          type: "audio",
        }));

        let postData = {
          appid: 1001,
          area_code: "1",
          behavior: "play",
          clientver: "10112",
          dfid: "2O3jKa20Gdks0LWojP3ly7ck",
          mid: "70a02aad1ce4648e7dca77f2afa7b182",
          need_hash_offset: 1,
          relate: 1,
          resource,
          token: "",
          userid: "0",
          vip: 0,
        };

        let detailResult = await getKugouImportDetails(postData);

        if (
          detailResult.status === 200 &&
          detailResult.data &&
          detailResult.data.status === 1 &&
          detailResult.data.data
        ) {
          sdk.log.debug(`[酷狗] 获取歌曲详情成功，数量: ${detailResult.data.data.length}`);

          const hashList = detailResult.data.data.map((item) => item.hash).filter(Boolean);

          let qualityInfoMap = {};
          try {
            if (hashList.length > 0) {
              qualityInfoMap = await getBatchMusicQualityInfo(hashList);
            }
          } catch (err) {
            sdk.log.warn("[酷狗] 获取音质信息失败，使用默认音质:", err.message);
          }

          musicList = detailResult.data.data.map((item) => {
            const formattedItem = formatImportMusicItem(item);
            if (qualityInfoMap[item.hash]) {
              formattedItem.qualities = qualityInfoMap[item.hash];
            } else {
              formattedItem.qualities = {
                "128k": {},
                "320k": {},
                flac: {},
              };
            }
            return formattedItem;
          });

          sdk.log.debug(`[酷狗] 歌单导入成功（从list字段），最终歌曲数量: ${musicList.length}`);
          return buildImportedKugouSheet(id, info, musicList);
        }
      }

      if (info.userid != null && info.id) {
        sdk.log.debug(`[酷狗] 使用userid方式获取歌单，userid: ${info.userid}, id: ${info.id}`);

        const response = { status: 200, data: await getKugouSharedSongs(info) };

        if (response.status === 200 && response.data) {
          let songData = response.data;

          if (songData.status === 1 && songData.data) {
            songData = songData.data;
          }

          if (Array.isArray(songData) && songData.length > 0) {
            sdk.log.debug(`[酷狗] 获取到歌单歌曲列表，数量: ${songData.length}`);

            let resource = [];
            songData.forEach((song) => {
              resource.push({
                album_audio_id: 0,
                album_id: "0",
                hash: song.hash,
                id: 0,
                name: song.filename ? song.filename.replace(".mp3", "") : "",
                page_id: 0,
                type: "audio",
              });
            });

            let postData = {
              appid: 1001,
              area_code: "1",
              behavior: "play",
              clientver: "10112",
              dfid: "2O3jKa20Gdks0LWojP3ly7ck",
              mid: "70a02aad1ce4648e7dca77f2afa7b182",
              need_hash_offset: 1,
              relate: 1,
              resource,
              token: "",
              userid: "0",
              vip: 0,
            };

            var result = await getKugouImportDetails(postData);

            if (
              result.status === 200 &&
              result.data &&
              result.data.status === 1 &&
              result.data.data
            ) {
              sdk.log.debug(`[酷狗] 获取歌曲详情成功，数量: ${result.data.data.length}`);

              const hashList = result.data.data.map((item) => item.hash).filter(Boolean);

              let qualityInfoMap = {};
              try {
                if (hashList.length > 0) {
                  qualityInfoMap = await getBatchMusicQualityInfo(hashList);
                }
              } catch (err) {
                sdk.log.warn("[酷狗] 获取音质信息失败，使用默认音质:", err.message);
              }

              musicList = result.data.data.map((item) => {
                const formattedItem = formatImportMusicItem(item);
                if (qualityInfoMap[item.hash]) {
                  formattedItem.qualities = qualityInfoMap[item.hash];
                } else {
                  formattedItem.qualities = {
                    "128k": {},
                    "320k": {},
                    flac: {},
                  };
                }
                return formattedItem;
              });

              sdk.log.debug(`[酷狗] 歌单导入成功，最终歌曲数量: ${musicList.length}`);
            } else {
              sdk.log.error(
                `[酷狗] 获取歌曲详情失败: ${result.data ? result.data.message || result.data.error || "未知错误" : "无返回数据"}`,
              );
            }
          } else {
            sdk.log.error(`[酷狗] 歌单歌曲列表为空或格式错误`);
          }
        } else {
          sdk.log.error(
            `[酷狗] 获取歌单列表失败: ${response.data ? response.data.message || response.data.error || "未知错误" : "无返回数据"}`,
          );
        }
      } else {
        sdk.log.error(`[酷狗] 无法获取歌单，缺少必要信息: userid=${info.userid}, id=${info.id}`);
      }
    } catch (error) {
      sdk.log.error(`[酷狗] 导入歌单异常: ${error.message}`);
      throw error;
    }

    return buildImportedKugouSheet(id, sheetInfo, musicList);
  }

  async function getRecommendSheetTags() {
    let pinned = [
      { title: "推荐", id: "5" },
      { title: "最热", id: "6" },
      { title: "最新", id: "7" },
      { title: "热藏", id: "3" },
      { title: "飙升", id: "8" },
    ];
    let group = [];

    try {
      let res = (
        await httpGet("http://www2.kugou.kugou.com/yueku/v9/special/getSpecial?is_smarty=1")
      ).data;

      let tagids = res.data.tagids;
      let index = 0;
      for (let name in tagids) {
        group[index] = {
          title: name,
          data: [],
        };
        tagids[name].data.forEach((tag) => {
          group[index].data.push({
            title: tag.name,
            id: tag.id + "",
          });
        });
        index++;
      }
    } catch (error) {
      sdk.log.error("[酷狗] 获取歌单标签失败:", error);
      throw error;
    }

    return {
      pinned: pinned,
      data: group,
    };
  }

  async function getRecommendSheetsByTag(tag, page) {
    let list = [];
    let tagId = tag?.id || "";

    let sortId = "5"; // 默认推荐
    let categoryId = "";

    if (["3", "5", "6", "7", "8"].includes(tagId)) {
      sortId = tagId;
      categoryId = "";
    } else if (tagId) {
      categoryId = tagId;
    }

    try {
      if (sortId === "5" && !categoryId && page === 1) {
        const responses = await Promise.allSettled([
          http({
            url: "http://everydayrec.service.kugou.com/guess_special_recommend",
            method: "POST",
            data: {
              appid: 1001,
              clienttime: Date.now(),
              clientver: 8275,
              key: "f1f93580115bb106680d2375f8032d96",
              mid: "21511157a05844bd085308bc76ef3343",
              platform: "pc",
              userid: "0",
              return_min: 6,
              return_max: 15,
            },
            headers: {
              "User-Agent": "KuGou2012-8275-web_browser_event_handler",
            },
          }),
          httpGet(
            `http://www2.kugou.kugou.com/yueku/v9/special/getSpecial?is_ajax=1&cdn=cdn&t=${sortId}&c=${categoryId}&p=${page}&pagesize=${pageSize}`,
          ),
        ]);

        if (responses.every((result) => result.status === "rejected")) {
          throw responses[1].reason;
        }
        const [recRes, listRes] = responses.map((result) =>
          result.status === "fulfilled" ? result.value : { data: {} },
        );
        let recList = recRes.data?.data?.special_list || [];
        let normalList = listRes.data?.special_db || [];
        list = [...recList, ...normalList];
      } else {
        let res = (
          await httpGet(
            `http://www2.kugou.kugou.com/yueku/v9/special/getSpecial?is_ajax=1&cdn=cdn&t=${sortId}&c=${categoryId}&p=${page}&pagesize=${pageSize}`,
          )
        ).data;
        list = res.special_db || [];
      }
    } catch (error) {
      sdk.log.error("[酷狗] 获取推荐歌单失败:", error);
      throw error;
    }

    return {
      isEnd: list.length < pageSize,
      data: list.map(formatRecommendSheetItem),
    };
  }

  async function getTopLists() {
    const lists = (
      await httpGet(
        "http://mobilecdnbj.kugou.com/api/v3/rank/list?version=9108&plat=0&showtype=2&parentid=0&apiver=6&area_code=1&withsong=0&with_res_tag=0",
        {
          headers: headers,
        },
      )
    ).data.data.info;
    const res = [
      {
        title: "热门榜单",
        data: [],
      },
      {
        title: "特色音乐榜",
        data: [],
      },
      {
        title: "全球榜",
        data: [],
      },
    ];
    const extra = {
      title: "其他",
      data: [],
    };
    lists.forEach((item) => {
      var _a, _b, _c, _d;
      if (item.classify === 1 || item.classify === 2) {
        res[0].data.push({
          id: item.rankid,
          description: item.intro,
          coverImg:
            (_a = item.imgurl) === null || _a === void 0 ? void 0 : _a.replace("{size}", "400"),
          title: item.rankname,
        });
      } else if (item.classify === 3 || item.classify === 5) {
        res[1].data.push({
          id: item.rankid,
          description: item.intro,
          coverImg:
            (_b = item.imgurl) === null || _b === void 0 ? void 0 : _b.replace("{size}", "400"),
          title: item.rankname,
        });
      } else if (item.classify === 4) {
        res[2].data.push({
          id: item.rankid,
          description: item.intro,
          coverImg:
            (_c = item.imgurl) === null || _c === void 0 ? void 0 : _c.replace("{size}", "400"),
          title: item.rankname,
        });
      } else {
        extra.data.push({
          id: item.rankid,
          description: item.intro,
          coverImg:
            (_d = item.imgurl) === null || _d === void 0 ? void 0 : _d.replace("{size}", "400"),
          title: item.rankname,
        });
      }
    });
    if (extra.data.length !== 0) {
      res.push(extra);
    }
    return res;
  }

  async function getTopListDetail(topListItem, page) {
    const paged = page != null;
    if (paged && (!Number.isSafeInteger(page) || page < 1)) throw new Error("榜单页码无效");
    const firstPage = paged ? page : 1;
    const songList = [];
    const seenPages = new Set();
    let isEnd = false;
    let total = NaN;
    for (let offset = 0; offset < (paged ? 1 : 100); offset++) {
      const upstreamPage = firstPage + offset;
      const res = await httpGet(
        `http://mobilecdnbj.kugou.com/api/v3/rank/song?version=9108&ranktype=0&plat=0&pagesize=100&area_code=1&page=${upstreamPage}&volid=35050&rankid=${encodeURIComponent(topListItem.id)}&with_res_tag=0`,
        { headers, timeout: 15000 },
      );
      const data = res.data?.data;
      if (res.data?.status !== 1 || !Array.isArray(data?.info))
        throw new Error("酷狗榜单歌曲加载失败，请稍后重试");
      const signature = JSON.stringify(
        data.info.map((item) => [item.hash, item.album_id, item.album_audio_id]),
      );
      if (data.info.length && seenPages.has(signature))
        throw new Error("酷狗榜单分页异常，请稍后重试");
      seenPages.add(signature);
      songList.push(...data.info);
      const reportedTotal = data.total == null || data.total === "" ? NaN : Number(data.total);
      if (Number.isSafeInteger(reportedTotal) && reportedTotal >= 0) total = reportedTotal;
      const hasTotal = Number.isSafeInteger(total) && total >= 0;
      if (
        hasTotal &&
        data.info.length < Math.min(100, Math.max(0, total - (upstreamPage - 1) * 100))
      ) {
        throw new Error("酷狗榜单歌曲不完整，请稍后重试");
      }
      isEnd =
        data.info.length === 0 || (hasTotal ? upstreamPage * 100 >= total : data.info.length < 100);
      if (isEnd) break;
    }
    if (!paged && !isEnd) throw new Error("酷狗榜单分页异常，请稍后重试");

    const hashList = songList.map((item) => item.hash).filter(Boolean);

    let qualityInfoMap = {};
    try {
      if (hashList.length > 0) {
        qualityInfoMap = await getBatchMusicQualityInfo(hashList);
      }
    } catch (error) {
      sdk.log.error("[酷狗] 榜单音质信息获取失败:", error.message);
    }

    const musicList = songList.map((song) => {
      const formattedItem = formatMusicItem2(song);
      if (qualityInfoMap[song.hash]) {
        formattedItem.qualities = qualityInfoMap[song.hash];
      } else {
        formattedItem.qualities = {
          "128k": {},
          "320k": {},
          flac: {},
        };
      }
      return formattedItem;
    });

    return Object.assign(Object.assign({}, topListItem), {
      isEnd,
      musicList: musicList,
    });
  }

  async function getMusicComments(musicItem, page = 1, request = {}) {
    if (typeof request === "string") request = { sort: request };
    const sort = commentSort(request.sort);
    const root = commentRoot(musicItem, request.replyContext);
    const pageSize = 20;
    const state = pageState(request.cursor);
    const finish = result => result;

    const hash = musicItem.hash || musicItem.id;
    const musicInfo = root ? null : await getMusicInfoRaw(hash, { strict: true });
    const resId = root ? request.replyContext.mixsongId : musicInfo?.classification?.[0]?.res_id;
    if (!resId) throw new Error("Provider comment song identity is unavailable");
    let url;
    if (root) {
      url = "https://gateway.kugou.com/index.php?r=commentsv2/getReplyWithLike&code=fc4be23b4e972707f36b8a828a93ba8a&ver=1.01&clientver=8373&appid=1001&kugouid=0&need_show_image=1&childrenid=" + encodeURIComponent(request.replyContext.childrenId) + "&mixsongid=" + encodeURIComponent(resId) + "&tid=" + encodeURIComponent(root) + "&p=" + page + "&pagesize=" + pageSize;
    } else {
      const params = "appid=1005&clienttime=" + Date.now() + "&clienttoken=0&clientver=11409&code=fc4be23b4e972707f36b8a828a93ba8a&dfid=0&extdata=" + encodeURIComponent(hash) + "&kugouid=0&mid=16249512204336365674023395779019&mixsongid=" + encodeURIComponent(resId) + "&p=" + page + "&pagesize=" + pageSize + "&uuid=0&ver=10";
      url = "https://gateway.kugou.com/mcomment/r/v1/rank/" + (sort === "hot" ? "topliked" : "newest") + "?" + params + "&signature=" + signatureParams(params, "android");
    }
    const res = await httpGet(url, { headers: { "User-Agent": root ? "Android712-AndroidPhone-8983-18-0-COMMENT-wifi" : "Mozilla/5.0", ...(root ? { "x-router": "comment.service.kugou.com" } : {}) }, timeout: 15000 });
    if ((res.data?.err_code != null && res.data.err_code !== 0) || !Array.isArray(res.data?.list)) throw new Error("Provider comments request failed");
    const childrenId = root ? request.replyContext.childrenId : String(res.data.childrenid || "");
    const commentRecords = new Map();
    const pending = [...res.data.list];
    for (let index = 0; index < pending.length; index++) {
      const item = pending[index];
      if (!item || item.id == null || commentRecords.has(String(item.id))) continue;
      commentRecords.set(String(item.id), item);
      if (Array.isArray(item.replys)) pending.push(...item.replys);
    }
    function format(item, main = false) {
      const time = item.addtime ? Date.parse(String(item.addtime).replace(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})$/, "$1T$2+08:00")) : NaN;
      const result = { id: String(item.id), nickName: item.user_name || "", avatar: item.user_pic, comment: item.content || "", images: commentImages(item.images),
        like: item.like?.likenum || 0, createAt: Number.isFinite(time) ? time : null, location: item.location,
        replies: (Array.isArray(item.replys) ? item.replys : []).map(value => format(value)) };
      const parent = item.pid != null && String(item.pid) !== String(item.id) ? commentRecords.get(String(item.pid)) : null;
      const parentImages = commentImages(parent?.images);
      if (item.pcontent || parentImages.length) result.quote = {
        ...(parent ? { id: String(parent.id) } : {}),
        nickName: item.puser || parent?.user_name || "", avatar: item.puser_pic || parent?.user_pic,
        comment: item.pcontent || parent?.content || "", ...(parentImages.length ? { images: parentImages } : {}),
      };
      return main ? commentMeta(result, musicItem, item.reply_num, childrenId, String(resId)) : result;
    }
    const total = commentCount(root ? res.data.comments_num : res.data.count);
    if (res.data.list.length === 0 && total != null && total > (page - 1) * pageSize)
      throw new Error("评论暂时加载失败，请重试");
    return finish({ data: res.data.list.map(item => format(item, !root)), total,
      isEnd: res.data.list.length === 0 || (total != null ? page * pageSize >= total : res.data.list.length < pageSize) });

  }

  function getMusicDetailPageUrl(musicItem) {
    const hash = musicItem.hash || musicItem.id;
    if (!hash) {
      return "";
    }

    const albumId = musicItem.albumId || musicItem.album_id || musicItem.albumid || 0;
    return `https://www.kugou.com/song/#hash=${hash}&album_id=${albumId}`;
  }

  async function getHotSearch() {
    const response = await httpGet("https://gateway.kugou.com/api/v3/search/hot_tab", {
      params: {
        signature: "ee44edb9d7155821412d220bcaf509dd",
        appid: 1005,
        clientver: 10026,
        plat: 0,
      },
      headers: {
        dfid: "1ssiv93oVqMp27cirf2CvoF1",
        mid: "156798703528610303473757548878786007104",
        clienttime: "1584257267",
        "x-router": "msearch.kugou.com",
        "kg-rc": "1",
        "User-Agent": "Android9-AndroidPhone-10020-130-0-searchrecommendprotocol-wifi",
      },
      timeout: 10000,
    });
    const body = response.data;
    if (body?.errcode !== 0 || !Array.isArray(body.data?.list)) {
      throw new Error("酷狗音乐热搜加载失败，请稍后重试");
    }
    const list = body.data.list.flatMap((group) =>
      Array.isArray(group?.keywords) ? group.keywords : [],
    );
    return [
      ...new Set(
        list
          .map((item) => item?.keyword)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => sdk.text.decodeHtml(word).trim())
          .filter(Boolean),
      ),
    ].slice(0, 30);
  }

  async function search(query, page, type) {
    if (type === "music") {
      return await searchMusic(query, page);
    } else if (type === "album") {
      return await searchAlbum(query, page);
    } else if (type === "sheet") {
      return await searchMusicSheet(query, page);
    } else if (type === "artist") {
      return await searchArtist(query, page);
    } else if (type === "lyric") {
      return await searchLyric(query, page);
    }
  }
  async function getMediaSource(musicItem, quality) {
    if (typeof requestMusicUrl !== "function") {
      throw Object.assign(new Error("Configure a music URL source"), {
        code: "authentication_required",
      });
    }
    const originalMusicItem = musicItem;
    const songId =
      quality === "flac"
        ? musicItem.sqhash || musicItem.id
        : quality === "320k"
          ? musicItem["320hash"] || musicItem.id
          : musicItem.id;
    musicItem = { ...musicItem, id: songId, hash: songId };
    const result = await requestMusicUrl(musicItem, quality, sdk, originalMusicItem);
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
    const key = String(sdk.settings?.kg_user_id || "").trim();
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
    const cursor = r.cursor;
    const page = cursor == null ? 1 : Number(String(cursor).slice(binding.length));
    if (cursor != null && (!String(cursor).startsWith(binding) || !Number.isSafeInteger(page) || page < 2 || page > 10000)) throw new Error("Invalid cursor");
    const offset = (page - 1) * size;
    async function read(path) {
      const url = site(path);
      if (!url.startsWith("https://")) throw new Error("连接需要 HTTPS");
      const response = await sdk.http.request({method:"GET",url,headers:{"X-User-Id":key,...(entity ? {Accept:"application/vnd.lyramesh.track-ids+json"} : {})},responseType:"json",timeoutMs:25000});
      if (response.status !== 200 || response.body?.code !== 0) throw new Error("歌单加载失败，请检查连接后重试");
      return response.body.data;
    }
    const sheet = (id,title,artwork,count) => ({type:"sheet",id:prefix + id,title:String(title || "未命名歌单"),
      artwork:artwork || "", ...(count != null ? {worksNum:Number(count)} : {})});
    let rows, total, more;
    const data = await read("/api/kg/library/playlists?page=" + page + "&size=" + size + (entity ? "&id=" + encodeURIComponent(ref) : ""));
    total = Number(data.total);
    if (!entity) {
      rows = data.items.map(x => sheet(x.playlist_id, x.playlist_name, dailyCover(x.pic), x.total));
    } else {
      const songs = Array.isArray(data.ids) ? data.ids.map(song_id => ({song_id})) : data.items;
      const details = await getBatchMusicDetails(songs.map(x => String(x.song_id)));
      rows = [];
      for (const song of songs) {
        const detail = details[String(song.song_id)];
        const hash = detail?.hash || song.hash;
        if (!/^[0-9a-f]{32}$/i.test(hash || "")) continue;
        const music = formatDailyMusicItem({
          ...song, hash, album_audio_id:song.song_id,
          songname:detail?.title || song.song_name, author_name:detail?.artist || song.singer_name,
          album_name:detail?.album || song.album_name, album_id:detail?.albumId || song.album_id,
          sizable_cover:detail?.artwork || song.album_img_large || song.album_img_medium || song.album_img,
        });
        if (detail?.durationMs > 0) music.duration = Math.floor(detail.durationMs / 1000);
        music.qualities = {...music.qualities, ...detail?.qualities};
        music.sqhash = music.qualities.flac?.hash || music.sqhash;
        music["320hash"] = music.qualities["320k"]?.hash || music["320hash"];
        rows.push(music);
      }
      if (songs.length && !rows.length) throw new Error("歌曲详情加载失败，请重试");
      await kgFillMissingImages(rows);
    }
    if (!Array.isArray(rows) || (total != null && (!Number.isSafeInteger(total) || total < 0))) throw new Error("Invalid playlist page");
    const items = entity ? rows.map(x => ({...x,type:"music"})) : rows;
    if (more == null) more = offset + size < total;
    if (!items.length && more) throw new Error("歌单已更新，请刷新");
    return {items, nextCursor:more ? binding + (page + 1) : null, state:"ready", ...(total == null ? {} : {total})};
  }

  return {
    search,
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
    identify,
  };
}

const handlers = {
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
      source: "kg",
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
  recognition: { identify: async ({ payload }, sdk) => operations(sdk).identify(payload) },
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
