import{R as y,a as b,r as ae}from"./redux-vendor-VQ9Rf61K.js";var X={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},K=y.createContext&&y.createContext(X),oe=["attr","size","title"];function ie(t,e){if(t==null)return{};var n,r,l=se(t,e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);for(r=0;r<a.length;r++)n=a[r],e.indexOf(n)===-1&&{}.propertyIsEnumerable.call(t,n)&&(l[n]=t[n])}return l}function se(t,e){if(t==null)return{};var n={};for(var r in t)if({}.hasOwnProperty.call(t,r)){if(e.indexOf(r)!==-1)continue;n[r]=t[r]}return n}function C(){return C=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)({}).hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},C.apply(null,arguments)}function T(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(l){return Object.getOwnPropertyDescriptor(t,l).enumerable})),n.push.apply(n,r)}return n}function M(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?T(Object(n),!0).forEach(function(r){le(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):T(Object(n)).forEach(function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(n,r))})}return t}function le(t,e,n){return(e=ce(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function ce(t){var e=ue(t,"string");return typeof e=="symbol"?e:e+""}function ue(t,e){if(typeof t!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var r=n.call(t,e);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Z(t){return t&&t.map((e,n)=>y.createElement(e.tag,M({key:n},e.attr),Z(e.child)))}function be(t){return e=>y.createElement(fe,C({attr:M({},t.attr)},e),Z(t.child))}function fe(t){var e=n=>{var r=t.attr,l=t.size,a=t.title,c=ie(t,oe),h=l||n.size||"1em",o;return n.className&&(o=n.className),t.className&&(o=(o?o+" ":"")+t.className),y.createElement("svg",C({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,r,c,{className:o,style:M(M({color:t.color||n.color},n.style),t.style),height:h,width:h,xmlns:"http://www.w3.org/2000/svg"}),a&&y.createElement("title",null,a),t.children)};return K!==void 0?y.createElement(K.Consumer,null,n=>e(n)):e(X)}/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),J=(...t)=>t.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var de={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=b.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:a,iconNode:c,...h},o)=>b.createElement("svg",{ref:o,...de,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:J("lucide",l),...h},[...c.map(([u,v])=>b.createElement(u,v)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=(t,e)=>{const n=b.forwardRef(({className:r,...l},a)=>b.createElement(ye,{ref:a,iconNode:e,className:J(`lucide-${me(t)}`,r),...l}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],we=$("CalendarDays",he);/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ke=$("Check",ve);/**
 * @license lucide-react v0.477.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],xe=$("Clock",pe);var j={},G;function Oe(){if(G)return j;G=1;function t(a){if(typeof window>"u")return;const c=document.createElement("style");return c.setAttribute("type","text/css"),c.innerHTML=a,document.head.appendChild(c),a}Object.defineProperty(j,"__esModule",{value:!0});var e=ae();function n(a){return a&&typeof a=="object"&&"default"in a?a:{default:a}}var r=n(e);t(`.rfm-marquee-container {
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  position: relative;
  width: var(--width);
  transform: var(--transform);
}
.rfm-marquee-container:hover div {
  animation-play-state: var(--pause-on-hover);
}
.rfm-marquee-container:active div {
  animation-play-state: var(--pause-on-click);
}

.rfm-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
}
.rfm-overlay::before, .rfm-overlay::after {
  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));
  content: "";
  height: 100%;
  position: absolute;
  width: var(--gradient-width);
  z-index: 2;
  pointer-events: none;
  touch-action: none;
}
.rfm-overlay::after {
  right: 0;
  top: 0;
  transform: rotateZ(180deg);
}
.rfm-overlay::before {
  left: 0;
  top: 0;
}

.rfm-marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);
  animation-play-state: var(--play);
  animation-delay: var(--delay);
  animation-direction: var(--direction);
}
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.rfm-initial-child-container {
  flex: 0 0 auto;
  display: flex;
  min-width: auto;
  flex-direction: row;
  align-items: center;
}

.rfm-child {
  transform: var(--transform);
}`);const l=e.forwardRef(function({style:c={},className:h="",autoFill:o=!1,play:u=!0,pauseOnHover:v=!1,pauseOnClick:_=!1,direction:i="left",speed:w=50,delay:z=0,loop:P=0,gradient:Q=!1,gradientColor:D="white",gradientWidth:k=200,onFinish:U,onCycleComplete:V,onMount:A,children:x},Y){const[N,H]=e.useState(0),[O,F]=e.useState(0),[E,I]=e.useState(1),[R,ee]=e.useState(!1),te=e.useRef(null),f=Y||te,p=e.useRef(null),g=e.useCallback(()=>{if(p.current&&f.current){const s=f.current.getBoundingClientRect(),S=p.current.getBoundingClientRect();let m=s.width,d=S.width;(i==="up"||i==="down")&&(m=s.height,d=S.height),I(o&&m&&d&&d<m?Math.ceil(m/d):1),H(m),F(d)}},[o,f,i]);e.useEffect(()=>{if(R&&(g(),p.current&&f.current)){const s=new ResizeObserver(()=>g());return s.observe(f.current),s.observe(p.current),()=>{s&&s.disconnect()}}},[g,f,R]),e.useEffect(()=>{g()},[g,x]),e.useEffect(()=>{ee(!0)},[]),e.useEffect(()=>{typeof A=="function"&&A()},[]);const W=e.useMemo(()=>o?O*E/w:O<N?N/w:O/w,[o,N,O,E,w]),ne=e.useMemo(()=>Object.assign(Object.assign({},c),{"--pause-on-hover":!u||v?"paused":"running","--pause-on-click":!u||v&&!_||_?"paused":"running","--width":i==="up"||i==="down"?"100vh":"100%","--transform":i==="up"?"rotate(-90deg)":i==="down"?"rotate(90deg)":"none"}),[c,u,v,_,i]),re=e.useMemo(()=>({"--gradient-color":D,"--gradient-width":typeof k=="number"?`${k}px`:k}),[D,k]),L=e.useMemo(()=>({"--play":u?"running":"paused","--direction":i==="left"?"normal":"reverse","--duration":`${W}s`,"--delay":`${z}s`,"--iteration-count":P?`${P}`:"infinite","--min-width":o?"auto":"100%"}),[u,i,W,z,P,o]),q=e.useMemo(()=>({"--transform":i==="up"?"rotate(90deg)":i==="down"?"rotate(-90deg)":"none"}),[i]),B=e.useCallback(s=>[...Array(Number.isFinite(s)&&s>=0?s:0)].map((S,m)=>r.default.createElement(e.Fragment,{key:m},e.Children.map(x,d=>r.default.createElement("div",{style:q,className:"rfm-child"},d)))),[q,x]);return R?r.default.createElement("div",{ref:f,style:ne,className:"rfm-marquee-container "+h},Q&&r.default.createElement("div",{style:re,className:"rfm-overlay"}),r.default.createElement("div",{className:"rfm-marquee",style:L,onAnimationIteration:V,onAnimationEnd:U},r.default.createElement("div",{className:"rfm-initial-child-container",ref:p},e.Children.map(x,s=>r.default.createElement("div",{style:q,className:"rfm-child"},s))),B(E-1)),r.default.createElement("div",{className:"rfm-marquee",style:L},B(E))):null});return j.default=l,j}export{ke as C,be as G,we as a,xe as b,Oe as r};
//# sourceMappingURL=ui-vendor-R8iWJAhp.js.map
