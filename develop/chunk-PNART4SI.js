import{$b as He,$c as jd,$d as as,$e as Jd,Ad as Ud,Ae as hn,B as Fe,Ba as ee,Bb as ur,Be as pi,C as Dd,Ca as te,Cb as es,Ce as $d,Da as bt,De as Kd,Ea as dr,Ec as ha,Ed as Wd,Ee as hi,F as Md,Fa as U,Fe as Zd,G as ni,Ga as be,Gb as ts,Gc as Ld,Gd as ba,Ge as fi,H as ia,Ha as Jo,Hb as ns,Ic as ae,Ie as Qd,Ja as A,Jb as B,Jc as Bn,Je as fn,Ka as X,Kb as _,Kc as fa,L as Ke,La as aa,Lb as b,Lc as ga,Le as ls,Me as ds,N as Me,Na as N,Nb as st,Ne as Yt,Oa as zt,Ob as Be,Oe as Ct,Pb as je,Pc as I,Pe as Xd,Q as wd,Qa as pe,Qb as g,Qc as V,Qd as Yd,Ra as vt,Rb as p,Rc as Ht,Sb as h,Sc as Xt,Ta as L,Tb as v,U as ii,Ua as Rn,Ub as le,Ud as va,V as Ne,Va as oa,Vb as he,Vc as Bd,Wa as Sd,Wb as Pe,Wc as Y,Wd as ye,Xa as Td,Xc as k,Xd as rs,Y as Ed,Yc as Ut,Yd as Wt,Z as kd,Zb as ca,Zd as lt,Ze as Oe,_a as sa,_b as ze,_c as di,_d as Ue,a as f,ac as F,ad as C,ae as un,b as G,ba as Od,bc as si,bd as At,be as Jt,cc as m,ce as Qe,cf as nt,d as sr,da as Id,dc as ve,dd as zd,ea as Ad,eb as c,ec as W,fa as ra,fc as dn,fd as Hd,fe as ya,gb as ot,gc as ke,gd as ie,h as Qo,ha as Le,hb as cr,hc as z,he as ge,i as se,ia as sn,ib as la,ic as H,id as q,ja as _e,jb as Ee,jc as Rd,jd as yt,je as os,jf as gn,k as ti,ka as ri,kb as re,kc as li,kd as _a,ke as qd,kf as Ca,l as P,la as we,lb as da,lc as Nn,le as ss,lf as ec,m as yd,mc as Ze,md as is,mf as xa,n as Xo,na as qe,nc as It,nf as tc,oa as Z,ob as ai,oc as w,of as nc,pa as $,pe as ui,pf as ic,qc as fe,ra as M,rb as x,rc as E,re as Ve,rf as rc,s as Cd,sa as Vn,sb as K,sc as J,se as mn,t as Ae,ta as l,tb as O,tc as Te,td as ci,te as mr,u as xd,ub as Fd,uc as Ln,ue as Gd,v as na,vb as Pd,vc as Nd,vd as cn,wb as Vd,we as pn,xa as lr,xb as ne,xc as ua,xe as jn,ya as ln,yb as Se,yc as ma,ye as De,zb as oi,zc as pa,ze as mi}from"./chunk-7G6SEQP2.js";function zn(i){return i.buttons===0||i.detail===0}function Hn(i){let t=i.touches&&i.touches[0]||i.changedTouches&&i.changedTouches[0];return!!t&&t.identifier===-1&&(t.radiusX==null||t.radiusX===1)&&(t.radiusY==null||t.radiusY===1)}var pr;function ac(){if(pr==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>pr=!0}))}finally{pr=pr||!1}return pr}function gi(i){return ac()?i:!!i.capture}var oc=new M("cdk-input-modality-detector-options"),sc={ignoreKeys:[18,17,224,91,16]},lc=650,cs={passive:!0,capture:!0},dc=(()=>{class i{_platform=l(ye);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new yd(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(n=>n===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=lt(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<lc||(this._modality.next(zn(e)?"keyboard":"mouse"),this._mostRecentTarget=lt(e))};_onTouchstart=e=>{if(Hn(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=lt(e)};constructor(){let e=l(X),n=l(be),r=l(oc,{optional:!0});if(this._options=f(f({},sc),r),this.modalityDetected=this._modality.pipe(ra(1)),this.modalityChanged=this.modalityDetected.pipe(Ed()),this._platform.isBrowser){let a=l(la).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[a.listen(n,"keydown",this._onKeydown,cs),a.listen(n,"mousedown",this._onMousedown,cs),a.listen(n,"touchstart",this._onTouchstart,cs)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),hr=(function(i){return i[i.IMMEDIATE=0]="IMMEDIATE",i[i.EVENTUAL=1]="EVENTUAL",i})(hr||{}),cc=new M("cdk-focus-monitor-default-options"),Da=gi({passive:!0,capture:!0}),St=(()=>{class i{_ngZone=l(X);_platform=l(ye);_inputModalityDetector=l(dc);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=l(be);_stopInputModalityDetector=new P;constructor(){let e=l(cc,{optional:!0});this._detectionMode=e?.detectionMode||hr.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let n=lt(e);for(let r=n;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,n=!1){let r=Jt(e);if(!this._platform.isBrowser||r.nodeType!==1)return Ae();let a=rs(r)||this._document,o=this._elementInfo.get(r);if(o)return n&&(o.checkChildren=!0),o.subject;let s={checkChildren:n,subject:new P,rootNode:a};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let n=Jt(e),r=this._elementInfo.get(n);r&&(r.subject.complete(),this._setClasses(n),this._elementInfo.delete(n),this._removeGlobalListeners(r))}focusVia(e,n,r){let a=Jt(e),o=this._document.activeElement;a===o?this._getClosestElementsInfo(a).forEach(([s,d])=>this._originChanged(s,n,d)):(this._setOrigin(n),typeof a.focus=="function"&&a.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,n)=>this.stopMonitoring(n))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===hr.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,n){e.classList.toggle("cdk-focused",!!n),e.classList.toggle("cdk-touch-focused",n==="touch"),e.classList.toggle("cdk-keyboard-focused",n==="keyboard"),e.classList.toggle("cdk-mouse-focused",n==="mouse"),e.classList.toggle("cdk-program-focused",n==="program")}_setOrigin(e,n=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&n,this._detectionMode===hr.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?lc:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,n){let r=this._elementInfo.get(n),a=lt(e);!r||!r.checkChildren&&n!==a||this._originChanged(n,this._getFocusOrigin(a),r)}_onBlur(e,n){let r=this._elementInfo.get(n);!r||r.checkChildren&&e.relatedTarget instanceof Node&&n.contains(e.relatedTarget)||(this._setClasses(n),this._emitOrigin(r,null))}_emitOrigin(e,n){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(n))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let n=e.rootNode,r=this._rootNodeFocusListenerCount.get(n)||0;r||this._ngZone.runOutsideAngular(()=>{n.addEventListener("focus",this._rootNodeFocusAndBlurListener,Da),n.addEventListener("blur",this._rootNodeFocusAndBlurListener,Da)}),this._rootNodeFocusListenerCount.set(n,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(_e(this._stopInputModalityDetector)).subscribe(a=>{this._setOrigin(a,!0)}))}_removeGlobalListeners(e){let n=e.rootNode;if(this._rootNodeFocusListenerCount.has(n)){let r=this._rootNodeFocusListenerCount.get(n);r>1?this._rootNodeFocusListenerCount.set(n,r-1):(n.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Da),n.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Da),this._rootNodeFocusListenerCount.delete(n))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,n,r){this._setClasses(e,n),this._emitOrigin(r,n),this._lastFocusOrigin=n}_getClosestElementsInfo(e){let n=[];return this._elementInfo.forEach((r,a)=>{(a===e||r.checkChildren&&a.contains(e))&&n.push([a,r])}),n}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:n,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!n||n===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let a=e.labels;if(a){for(let o=0;o<a.length;o++)if(a[o].contains(n))return!0}return!1}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),us=(()=>{class i{_elementRef=l(L);_focusMonitor=l(St);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new A;constructor(){}get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let e=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(e,e.nodeType===1&&e.hasAttribute("cdkMonitorSubtreeFocus")).subscribe(n=>{this._focusOrigin=n,this.cdkFocusChange.emit(n)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","cdkMonitorElementFocus",""],["","cdkMonitorSubtreeFocus",""]],outputs:{cdkFocusChange:"cdkFocusChange"},exportAs:["cdkMonitorFocus"]})}return i})();var qt=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(n,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2,changeDetection:0})}return i})(),Ma;function jh(){if(Ma===void 0&&(Ma=null,typeof window<"u")){let i=window;i.trustedTypes!==void 0&&(Ma=i.trustedTypes.createPolicy("angular#components",{createHTML:t=>t}))}return Ma}function Un(i){return jh()?.createHTML(i)||i}function uc(i,t,e){let n=e.sanitize(ln.HTML,t);i.innerHTML=Un(n||"")}var mc=new Set,Wn,_i=(()=>{class i{_platform=l(ye);_nonce=l(Td,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):Hh}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&zh(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function zh(i,t){if(!mc.has(i))try{Wn||(Wn=document.createElement("style"),t&&Wn.setAttribute("nonce",t),Wn.setAttribute("type","text/css"),document.head.appendChild(Wn)),Wn.sheet&&(Wn.sheet.insertRule(`@media ${i} {body{ }}`,0),mc.add(i))}catch(e){console.error(e)}}function Hh(i){return{matches:i==="all"||i==="",media:i,addListener:()=>{},removeListener:()=>{}}}var ms=(()=>{class i{_mediaMatcher=l(_i);_zone=l(X);_queries=new Map;_destroySubject=new P;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return pc(as(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=pc(as(e)).map(o=>this._registerQuery(o).observable),a=Dd(r);return a=Md(a.pipe(Ne(1)),a.pipe(ra(1),ii(0))),a.pipe(Fe(o=>{let s={matches:!1,breakpoints:{}};return o.forEach(({matches:d,query:u})=>{s.matches=s.matches||d,s.breakpoints[u]=d}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let n=this._mediaMatcher.matchMedia(e),a={observable:new ti(o=>{let s=d=>this._zone.run(()=>o.next(d));return n.addListener(s),()=>{n.removeListener(s)}}).pipe(Le(n),Fe(({matches:o})=>({query:e,matches:o})),_e(this._destroySubject)),mql:n};return this._queries.set(e,a),a}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function pc(i){return i.map(t=>t.split(",")).reduce((t,e)=>t.concat(e)).map(t=>t.trim())}function Uh(i){if(i.type==="characterData"&&i.target instanceof Comment)return!0;if(i.type==="childList"){for(let t=0;t<i.addedNodes.length;t++)if(!(i.addedNodes[t]instanceof Comment))return!1;for(let t=0;t<i.removedNodes.length;t++)if(!(i.removedNodes[t]instanceof Comment))return!1;return!0}return!1}var hc=(()=>{class i{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),fc=(()=>{class i{_mutationObserverFactory=l(hc);_observedElements=new Map;_ngZone=l(X);constructor(){}ngOnDestroy(){this._observedElements.forEach((e,n)=>this._cleanupObserver(n))}observe(e){let n=Jt(e);return new ti(r=>{let o=this._observeElement(n).pipe(Fe(s=>s.filter(d=>!Uh(d))),Me(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{o.unsubscribe(),this._unobserveElement(n)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let n=new P,r=this._mutationObserverFactory.create(a=>n.next(a));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:n,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:n,stream:r}=this._observedElements.get(e);n&&n.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),Ox=(()=>{class i{_contentObserver=l(fc);_elementRef=l(L);event=new A;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=un(e),this._subscribe()}_debounce;_currentSubscription=null;constructor(){}ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(ii(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",q],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return i})(),wa=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({providers:[hc]})}return i})();var ka=(()=>{class i{_platform=l(ye);constructor(){}isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return Yh(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return!1;let n=Wh(Jh(e));if(n&&(gc(n)===-1||!this.isVisible(n)))return!1;let r=e.nodeName.toLowerCase(),a=gc(e);return e.hasAttribute("contenteditable")?a!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!Qh(e)?!1:r==="audio"?e.hasAttribute("controls")?a!==-1:!1:r==="video"?a===-1?!1:a!==null?!0:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,n){return Xh(e)&&!this.isDisabled(e)&&(n?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Wh(i){try{return i.frameElement}catch{return null}}function Yh(i){return!!(i.offsetWidth||i.offsetHeight||typeof i.getClientRects=="function"&&i.getClientRects().length)}function qh(i){let t=i.nodeName.toLowerCase();return t==="input"||t==="select"||t==="button"||t==="textarea"}function Gh(i){return Kh(i)&&i.type=="hidden"}function $h(i){return Zh(i)&&i.hasAttribute("href")}function Kh(i){return i.nodeName.toLowerCase()=="input"}function Zh(i){return i.nodeName.toLowerCase()=="a"}function vc(i){if(!i.hasAttribute("tabindex")||i.tabIndex===void 0)return!1;let t=i.getAttribute("tabindex");return!!(t&&!isNaN(parseInt(t,10)))}function gc(i){if(!vc(i))return null;let t=parseInt(i.getAttribute("tabindex")||"",10);return isNaN(t)?-1:t}function Qh(i){let t=i.nodeName.toLowerCase(),e=t==="input"&&i.type;return e==="text"||e==="password"||t==="select"||t==="textarea"}function Xh(i){return Gh(i)?!1:qh(i)||$h(i)||i.hasAttribute("contenteditable")||vc(i)}function Jh(i){return i.ownerDocument&&i.ownerDocument.defaultView||window}var Ea=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>this.focusLastTabbableElement();endAnchorListener=()=>this.focusFirstTabbableElement();get enabled(){return this._enabled}set enabled(t){this._enabled=t,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_enabled=!0;constructor(t,e,n,r,a=!1,o){this._element=t,this._checker=e,this._ngZone=n,this._document=r,this._injector=o,a||this.attachAnchors()}destroy(){let t=this._startAnchor,e=this._endAnchor;t&&(t.removeEventListener("focus",this.startAnchorListener),t.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(t)))})}focusFirstTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(t)))})}focusLastTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(t)))})}_getRegionBoundary(t){let e=this._element.querySelectorAll(`[cdk-focus-region-${t}], [cdkFocusRegion${t}], [cdk-focus-${t}]`);return t=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(t){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let n=this._getFirstTabbableElement(e);return n?.focus(t),!!n}return e.focus(t),!0}return this.focusFirstTabbableElement(t)}focusFirstTabbableElement(t){let e=this._getRegionBoundary("start");return e&&e.focus(t),!!e}focusLastTabbableElement(t){let e=this._getRegionBoundary("end");return e&&e.focus(t),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let n=0;n<e.length;n++){let r=e[n].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[n]):null;if(r)return r}return null}_getLastTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let n=e.length-1;n>=0;n--){let r=e[n].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[n]):null;if(r)return r}return null}_createAnchor(){let t=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,t),t.classList.add("cdk-visually-hidden"),t.classList.add("cdk-focus-trap-anchor"),t.setAttribute("aria-hidden","true"),t}_toggleAnchorTabIndex(t,e){t?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex")}toggleAnchors(t){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_executeOnStable(t){this._injector?ot(t,{injector:this._injector}):setTimeout(t)}},Oa=(()=>{class i{_checker=l(ka);_ngZone=l(X);_document=l(be);_injector=l(U);constructor(){l(Ue).load(qt)}create(e,n=!1){return new Ea(e,this._checker,this._ngZone,this._document,n,this._injector)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),hs=(()=>{class i{_elementRef=l(L);_focusTrapFactory=l(Oa);focusTrap=void 0;_previouslyFocusedElement=null;get enabled(){return this.focusTrap?.enabled||!1}set enabled(e){this.focusTrap&&(this.focusTrap.enabled=e)}autoCapture=!1;constructor(){l(ye).isBrowser&&(this.focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement,!0))}ngOnDestroy(){this.focusTrap?.destroy(),this._previouslyFocusedElement&&(this._previouslyFocusedElement.focus(),this._previouslyFocusedElement=null)}ngAfterContentInit(){this.focusTrap?.attachAnchors(),this.autoCapture&&this._captureFocus()}ngDoCheck(){this.focusTrap&&!this.focusTrap.hasAttached()&&this.focusTrap.attachAnchors()}ngOnChanges(e){let n=e.autoCapture;n&&!n.firstChange&&this.autoCapture&&this.focusTrap?.hasAttached()&&this._captureFocus()}_captureFocus(){this._previouslyFocusedElement=Wt(),this.focusTrap?.focusInitialElementWhenReady()}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","cdkTrapFocus",""]],inputs:{enabled:[2,"cdkTrapFocus","enabled",q],autoCapture:[2,"cdkTrapFocusAutoCapture","autoCapture",q]},exportAs:["cdkTrapFocus"],features:[pe]})}return i})(),yc=new M("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),Cc=new M("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),ef=0,fs=(()=>{class i{_ngZone=l(X);_defaultOptions=l(Cc,{optional:!0});_liveElement;_document=l(be);_sanitizer=l(va);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=l(yc,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...n){let r=this._defaultOptions,a,o;return n.length===1&&typeof n[0]=="number"?o=n[0]:[a,o]=n,this.clear(),clearTimeout(this._previousTimeout),a||(a=r&&r.politeness?r.politeness:"polite"),o==null&&r&&(o=r.duration),this._liveElement.setAttribute("aria-live",a),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:uc(this._liveElement,e,this._sanitizer),typeof o=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),o)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",n=this._document.getElementsByClassName(e),r=this._document.createElement("div");for(let a=0;a<n.length;a++)n[a].remove();return r.classList.add(e),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${ef++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let n=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<n.length;r++){let a=n[r],o=a.getAttribute("aria-owns");o?o.indexOf(e)===-1&&a.setAttribute("aria-owns",o+" "+e):a.setAttribute("aria-owns",e)}}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var _n=(function(i){return i[i.NONE=0]="NONE",i[i.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",i[i.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",i})(_n||{}),_c="cdk-high-contrast-black-on-white",bc="cdk-high-contrast-white-on-black",ps="cdk-high-contrast-active",xc=(()=>{class i{_platform=l(ye);_hasCheckedHighContrastMode=!1;_document=l(be);_breakpointSubscription;constructor(){this._breakpointSubscription=l(ms).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return _n.NONE;let e=this._document.createElement("div");e.style.backgroundColor="rgb(1,2,3)",e.style.position="absolute",this._document.body.appendChild(e);let n=this._document.defaultView||window,r=n&&n.getComputedStyle?n.getComputedStyle(e):null,a=(r&&r.backgroundColor||"").replace(/ /g,"");switch(e.remove(),a){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return _n.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return _n.BLACK_ON_WHITE}return _n.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let e=this._document.body.classList;e.remove(ps,_c,bc),this._hasCheckedHighContrastMode=!0;let n=this.getHighContrastMode();n===_n.BLACK_ON_WHITE?e.add(ps,_c):n===_n.WHITE_ON_BLACK&&e.add(ps,bc)}}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),fr=(()=>{class i{constructor(){l(xc)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[wa]})}return i})();function tf(i,t){}var bn=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext};var _s=(()=>{class i extends Gd{_elementRef=l(L);_focusTrapFactory=l(Oa);_config;_interactivityChecker=l(ka);_ngZone=l(X);_focusMonitor=l(St);_renderer=l(Ee);_changeDetectorRef=l(ie);_injector=l(U);_platform=l(ye);_document=l(be);_portalOutlet;_focusTrapped=new P;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=l(bn,{optional:!0})||new bn,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let n=this._ariaLabelledByQueue.indexOf(e);n>-1&&(this._ariaLabelledByQueue.splice(n,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let n=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),n}attachTemplatePortal(e){this._portalOutlet.hasAttached();let n=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),n}attachDomPortal=e=>{this._portalOutlet.hasAttached();let n=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),n};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,n){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{a(),o(),e.removeAttribute("tabindex")},a=this._renderer.listen(e,"blur",r),o=this._renderer.listen(e,"mousedown",r)})),e.focus(n)}_focusByCssSelector(e,n){let r=this._elementRef.nativeElement.querySelector(e);r&&this._forceFocus(r,n)}_trapFocus(e){this._isDestroyed||ot(()=>{let n=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||n.focus(e);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,n=null;if(typeof e=="string"?n=this._document.querySelector(e):typeof e=="boolean"?n=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(n=e),this._config.restoreFocus&&n&&typeof n.focus=="function"){let r=Wt(),a=this._elementRef.nativeElement;(!r||r===this._document.body||r===a||a.contains(r))&&(this._focusMonitor?(this._focusMonitor.focusVia(n,this._closeInteractionType),this._closeInteractionType=null):n.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,n=Wt();return e===n||e.contains(n)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=Wt()))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["cdk-dialog-container"]],viewQuery:function(n,r){if(n&1&&ke(pn,7),n&2){let a;z(a=H())&&(r._portalOutlet=a.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(n,r){n&2&&B("id",r._config.id||null)("role",r._config.role)("aria-modal",r._config.ariaModal)("aria-labelledby",r._config.ariaLabel?null:r._ariaLabelledByQueue[0])("aria-label",r._config.ariaLabel)("aria-describedby",r._config.ariaDescribedBy||null)},features:[ne],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(n,r){n&1&&Se(0,tf,0,0,"ng-template",0)},dependencies:[pn],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2})}return i})(),gr=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new P;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(t,e){this.overlayRef=t,this.config=e,this.disableClose=e.disableClose,this.backdropClick=t.backdropClick(),this.keydownEvents=t.keydownEvents(),this.outsidePointerEvents=t.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(n=>{n.keyCode===27&&!this.disableClose&&!De(n)&&(n.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=t.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(t,e){if(this._canClose(t)){let n=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),n.next(t),n.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(t="",e=""){return this.overlayRef.updateSize({width:t,height:e}),this}addPanelClass(t){return this.overlayRef.addPanelClass(t),this}removePanelClass(t){return this.overlayRef.removePanelClass(t),this}_canClose(t){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(t,e,this.componentInstance))}},nf=new M("DialogScrollStrategy",{providedIn:"root",factory:()=>{let i=l(U);return()=>mi(i)}}),rf=new M("DialogData"),af=new M("DefaultDialogConfig");function of(i){let t=N(i),e=new A;return{valueSignal:t,get value(){return t()},change:e,ngOnDestroy(){e.complete()}}}var bs=(()=>{class i{_injector=l(U);_defaultOptions=l(af,{optional:!0});_parentDialog=l(i,{optional:!0,skipSelf:!0});_overlayContainer=l($d);_idGenerator=l(Ve);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new P;_afterOpenedAtThisLevel=new P;_ariaHiddenElements=new Map;_scrollStrategy=l(nf);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=ni(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Le(void 0)));constructor(){}open(e,n){let r=this._defaultOptions||new bn;n=f(f({},r),n),n.id=n.id||this._idGenerator.getId("cdk-dialog-"),n.id&&this.getDialogById(n.id);let a=this._getOverlayConfig(n),o=fn(this._injector,a),s=new gr(o,n),d=this._attachContainer(o,s,n);if(s.containerInstance=d,!this.openDialogs.length){let u=this._overlayContainer.getContainerElement();d._focusTrapped?d._focusTrapped.pipe(Ne(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(u)}):this._hideNonDialogContentFromAssistiveTechnology(u)}return this._attachDialogContent(e,s,d,n),this.openDialogs.push(s),s.closed.subscribe(()=>this._removeOpenDialog(s,!0)),this.afterOpened.next(s),s}closeAll(){gs(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(n=>n.id===e)}ngOnDestroy(){gs(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),gs(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let n=new pi({positionStrategy:e.positionStrategy||fi().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(n.backdropClass=e.backdropClass),n}_attachContainer(e,n,r){let a=r.injector||r.viewContainerRef?.injector,o=[{provide:bn,useValue:r},{provide:gr,useValue:n},{provide:Kd,useValue:e}],s;r.container?typeof r.container=="function"?s=r.container:(s=r.container.type,o.push(...r.container.providers(r))):s=_s;let d=new mn(s,r.viewContainerRef,U.create({parent:a||this._injector,providers:o}));return e.attach(d).instance}_attachDialogContent(e,n,r,a){if(e instanceof cr){let o=this._createInjector(a,n,r,void 0),s={$implicit:a.data,dialogRef:n};a.templateContext&&(s=f(f({},s),typeof a.templateContext=="function"?a.templateContext():a.templateContext)),r.attachTemplatePortal(new mr(e,null,s,o))}else{let o=this._createInjector(a,n,r,this._injector),s=r.attachComponentPortal(new mn(e,a.viewContainerRef,o));n.componentRef=s,n.componentInstance=s.instance}}_createInjector(e,n,r,a){let o=e.injector||e.viewContainerRef?.injector,s=[{provide:rf,useValue:e.data},{provide:gr,useValue:n}];return e.providers&&(typeof e.providers=="function"?s.push(...e.providers(n,e,r)):s.push(...e.providers)),e.direction&&(!o||!o.get(Qe,null,{optional:!0}))&&s.push({provide:Qe,useValue:of(e.direction)}),U.create({parent:o||a,providers:s})}_removeOpenDialog(e,n){let r=this.openDialogs.indexOf(e);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((a,o)=>{a?o.setAttribute("aria-hidden",a):o.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),n&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let n=e.parentElement.children;for(let r=n.length-1;r>-1;r--){let a=n[r];a!==e&&a.nodeName!=="SCRIPT"&&a.nodeName!=="STYLE"&&!a.hasAttribute("aria-live")&&!a.hasAttribute("popover")&&(this._ariaHiddenElements.set(a,a.getAttribute("aria-hidden")),a.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function gs(i,t){let e=i.length;for(;e--;)t(i[e])}var Dc=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({providers:[bs],imports:[Yt,jn,fr,jn]})}return i})();var dD={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};var sf=new M("MATERIAL_ANIMATIONS"),Mc=null;function _r(){return l(sf,{optional:!0})?.animationsDisabled||l(Sd,{optional:!0})==="NoopAnimations"?"di-disabled":(Mc??=l(_i).matchMedia("(prefers-reduced-motion)").matches,Mc?"reduced-motion":"enabled")}function Ce(){return _r()!=="enabled"}var lf=200,bi=class{_letterKeyStream=new P;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new P;selectedItem=this._selectedItem;constructor(t,e){let n=typeof e?.debounceInterval=="number"?e.debounceInterval:lf;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(t),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(t){this._selectedItemIndex=t}setItems(t){this._items=t}handleKey(t){let e=t.keyCode;t.key&&t.key.length===1?this._letterKeyStream.next(t.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(t){this._letterKeyStream.pipe(ri(e=>this._pressedLetters.push(e)),ii(t),Me(()=>this._pressedLetters.length>0),Fe(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let n=1;n<this._items.length+1;n++){let r=(this._selectedItemIndex+n)%this._items.length,a=this._items[r];if(!this._skipPredicateFn?.(a)&&a.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(a);break}}this._pressedLetters=[]})}};var vi=class{_items;_activeItemIndex=N(-1);_activeItem=N(null);_wrap=!1;_typeaheadSubscription=se.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=t=>t.disabled;constructor(t,e){this._items=t,t instanceof Rn?this._itemChangesSubscription=t.changes.subscribe(n=>this._itemsChanged(n.toArray())):ur(t)&&(this._effectRef=zt(()=>this._itemsChanged(t()),{injector:e}))}tabOut=new P;change=new P;skipPredicate(t){return this._skipPredicateFn=t,this}withWrap(t=!0){return this._wrap=t,this}withVerticalOrientation(t=!0){return this._vertical=t,this}withHorizontalOrientation(t){return this._horizontal=t,this}withAllowedModifierKeys(t){return this._allowedModifierKeys=t,this}withTypeAhead(t=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new bi(e,{debounceInterval:typeof t=="number"?t:void 0,skipPredicate:n=>this._skipPredicateFn(n)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(n=>{this.setActiveItem(n)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(t=!0){return this._homeAndEnd=t,this}withPageUpDown(t=!0,e=10){return this._pageUpAndDown={enabled:t,delta:e},this}setActiveItem(t){let e=this._activeItem();this.updateActiveItem(t),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(t){let e=t.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(a=>!t[a]||this._allowedModifierKeys.indexOf(a)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let a=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(a>0?a:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let a=this._activeItemIndex()+this._pageUpAndDown.delta,o=this._getItemsArray().length;this._setActiveItemByIndex(a<o?a:o-1,-1);break}else return;default:(r||De(t,"shiftKey"))&&this._typeahead?.handleKey(t);return}this._typeahead?.reset(),t.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(t){let e=this._getItemsArray(),n=typeof t=="number"?t:e.indexOf(t),r=e[n];this._activeItem.set(r??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(t){this._wrap?this._setActiveInWrapMode(t):this._setActiveInDefaultMode(t)}_setActiveInWrapMode(t){let e=this._getItemsArray();for(let n=1;n<=e.length;n++){let r=(this._activeItemIndex()+t*n+e.length)%e.length,a=e[r];if(!this._skipPredicateFn(a)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(t){this._setActiveItemByIndex(this._activeItemIndex()+t,t)}_setActiveItemByIndex(t,e){let n=this._getItemsArray();if(n[t]){for(;this._skipPredicateFn(n[t]);)if(t+=e,!n[t])return;this.setActiveItem(t)}}_getItemsArray(){return ur(this._items)?this._items():this._items instanceof Rn?this._items.toArray():this._items}_itemsChanged(t){this._typeahead?.setItems(t);let e=this._activeItem();if(e){let n=t.indexOf(e);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}};var yr=class extends vi{setActiveItem(t){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(t),this.activeItem&&this.activeItem.setActiveStyles()}};var Cr=class extends vi{_origin="program";setFocusOrigin(t){return this._origin=t,this}setActiveItem(t){super.setActiveItem(t),this.activeItem&&this.activeItem.focus(this._origin)}};function vs(i){return na(i)?i:Ae(i)}var ys=class{_activeItemIndex=-1;_activeItem=null;_shouldActivationFollowFocus=!1;_horizontalOrientation="ltr";_skipPredicateFn=t=>!1;_trackByFn=t=>t;_items=[];_typeahead;_typeaheadSubscription=se.EMPTY;_hasInitialFocused=!1;_initializeFocus(){if(this._hasInitialFocused||this._items.length===0)return;let t=0;for(let n=0;n<this._items.length;n++)if(!this._skipPredicateFn(this._items[n])&&!this._isItemDisabled(this._items[n])){t=n;break}let e=this._items[t];e.makeFocusable?(this._activeItem?.unfocus(),this._activeItemIndex=t,this._activeItem=e,this._typeahead?.setCurrentSelectedItemIndex(t),e.makeFocusable()):this.focusItem(t),this._hasInitialFocused=!0}constructor(t,e){t instanceof Rn?(this._items=t.toArray(),t.changes.subscribe(n=>this._itemsChanged(n.toArray()))):na(t)?t.subscribe(n=>this._itemsChanged(n)):(this._items=t,this._initializeFocus()),typeof e.shouldActivationFollowFocus=="boolean"&&(this._shouldActivationFollowFocus=e.shouldActivationFollowFocus),e.horizontalOrientation&&(this._horizontalOrientation=e.horizontalOrientation),e.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),e.trackBy&&(this._trackByFn=e.trackBy),typeof e.typeAheadDebounceInterval<"u"&&this._setTypeAhead(e.typeAheadDebounceInterval)}change=new P;destroy(){this._typeaheadSubscription.unsubscribe(),this._typeahead?.destroy(),this.change.complete()}onKeydown(t){switch(t.key){case"Tab":return;case"ArrowDown":this._focusNextItem();break;case"ArrowUp":this._focusPreviousItem();break;case"ArrowRight":this._horizontalOrientation==="rtl"?this._collapseCurrentItem():this._expandCurrentItem();break;case"ArrowLeft":this._horizontalOrientation==="rtl"?this._expandCurrentItem():this._collapseCurrentItem();break;case"Home":this._focusFirstItem();break;case"End":this._focusLastItem();break;case"Enter":case" ":this._activateCurrentItem();break;default:if(t.key==="*"){this._expandAllItemsAtCurrentItemLevel();break}this._typeahead?.handleKey(t);return}this._typeahead?.reset(),t.preventDefault()}getActiveItemIndex(){return this._activeItemIndex}getActiveItem(){return this._activeItem}_itemsChanged(t){this._hasInitialFocused&&this._activeItem&&!t.includes(this._activeItem)&&(this._activeItem=null,this._hasInitialFocused=!1),this._items=t,this._typeahead?.setItems(this._items),this._updateActiveItemIndex(this._items),this._initializeFocus()}_focusFirstItem(){this.focusItem(this._findNextAvailableItemIndex(-1))}_focusLastItem(){this.focusItem(this._findPreviousAvailableItemIndex(this._items.length))}_focusNextItem(){this.focusItem(this._findNextAvailableItemIndex(this._activeItemIndex))}_focusPreviousItem(){this.focusItem(this._findPreviousAvailableItemIndex(this._activeItemIndex))}focusItem(t,e={}){e.emitChangeEvent??=!0;let n=typeof t=="number"?t:this._items.findIndex(o=>this._trackByFn(o)===this._trackByFn(t));if(n<0||n>=this._items.length)return;let r=this._items[n];if(this._activeItem!==null&&this._trackByFn(r)===this._trackByFn(this._activeItem))return;let a=this._activeItem;this._activeItem=r??null,this._activeItemIndex=n,this._typeahead?.setCurrentSelectedItemIndex(n),this._activeItem?.focus(),a?.unfocus(),e.emitChangeEvent&&this.change.next(this._activeItem),this._shouldActivationFollowFocus&&this._activateCurrentItem()}_updateActiveItemIndex(t){let e=this._activeItem;if(!e)return;let n=t.findIndex(r=>this._trackByFn(r)===this._trackByFn(e));n>-1&&n!==this._activeItemIndex&&(this._activeItemIndex=n,this._typeahead?.setCurrentSelectedItemIndex(n))}_setTypeAhead(t){this._typeahead=new bi(this._items,{debounceInterval:typeof t=="number"?t:void 0,skipPredicate:e=>this._skipPredicateFn(e)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(e=>{this.focusItem(e)})}_findNextAvailableItemIndex(t){for(let e=t+1;e<this._items.length;e++)if(!this._skipPredicateFn(this._items[e]))return e;return t}_findPreviousAvailableItemIndex(t){for(let e=t-1;e>=0;e--)if(!this._skipPredicateFn(this._items[e]))return e;return t}_collapseCurrentItem(){if(this._activeItem)if(this._isCurrentItemExpanded())this._activeItem.collapse();else{let t=this._activeItem.getParent();if(!t||this._skipPredicateFn(t))return;this.focusItem(t)}}_expandCurrentItem(){this._activeItem&&(this._isCurrentItemExpanded()?vs(this._activeItem.getChildren()).pipe(Ne(1)).subscribe(t=>{let e=t.find(n=>!this._skipPredicateFn(n));e&&this.focusItem(e)}):this._activeItem.expand())}_isCurrentItemExpanded(){return this._activeItem?typeof this._activeItem.isExpanded=="boolean"?this._activeItem.isExpanded:this._activeItem.isExpanded():!1}_isItemDisabled(t){return typeof t.isDisabled=="boolean"?t.isDisabled:t.isDisabled?.()}_expandAllItemsAtCurrentItemLevel(){if(!this._activeItem)return;let t=this._activeItem.getParent(),e;t?e=vs(t.getChildren()):e=Ae(this._items.filter(n=>n.getParent()===null)),e.pipe(Ne(1)).subscribe(n=>{for(let r of n)r.expand()})}_activateCurrentItem(){this._activeItem?.activate()}},LD=new M("tree-key-manager",{providedIn:"root",factory:()=>(i,t)=>new ys(i,t)});var kc=" ";function Ds(i,t,e){let n=Ta(i,t);e=e.trim(),!n.some(r=>r.trim()===e)&&(n.push(e),i.setAttribute(t,n.join(kc)))}function Fa(i,t,e){let n=Ta(i,t);e=e.trim();let r=n.filter(a=>a!==e);r.length?i.setAttribute(t,r.join(kc)):i.removeAttribute(t)}function Ta(i,t){return i.getAttribute(t)?.match(/\S+/g)??[]}var Oc="cdk-describedby-message",Sa="cdk-describedby-host",xs=0,Ic=(()=>{class i{_platform=l(ye);_document=l(be);_messageRegistry=new Map;_messagesContainer=null;_id=`${xs++}`;constructor(){l(Ue).load(qt),this._id=l(oa)+"-"+xs++}describe(e,n,r){if(!this._canBeDescribed(e,n))return;let a=Cs(n,r);typeof n!="string"?(Ec(n,this._id),this._messageRegistry.set(a,{messageElement:n,referenceCount:0})):this._messageRegistry.has(a)||this._createMessageElement(n,r),this._isElementDescribedByMessage(e,a)||this._addMessageReference(e,a)}removeDescription(e,n,r){if(!n||!this._isElementNode(e))return;let a=Cs(n,r);if(this._isElementDescribedByMessage(e,a)&&this._removeMessageReference(e,a),typeof n=="string"){let o=this._messageRegistry.get(a);o&&o.referenceCount===0&&this._deleteMessageElement(a)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${Sa}="${this._id}"]`);for(let n=0;n<e.length;n++)this._removeCdkDescribedByReferenceIds(e[n]),e[n].removeAttribute(Sa);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,n){let r=this._document.createElement("div");Ec(r,this._id),r.textContent=e,n&&r.setAttribute("role",n),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(Cs(e,n),{messageElement:r,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",n=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let a=0;a<n.length;a++)n[a].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(e),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(e){let n=Ta(e,"aria-describedby").filter(r=>r.indexOf(Oc)!=0);e.setAttribute("aria-describedby",n.join(" "))}_addMessageReference(e,n){let r=this._messageRegistry.get(n);Ds(e,"aria-describedby",r.messageElement.id),e.setAttribute(Sa,this._id),r.referenceCount++}_removeMessageReference(e,n){let r=this._messageRegistry.get(n);r.referenceCount--,Fa(e,"aria-describedby",r.messageElement.id),e.removeAttribute(Sa)}_isElementDescribedByMessage(e,n){let r=Ta(e,"aria-describedby"),a=this._messageRegistry.get(n),o=a&&a.messageElement.id;return!!o&&r.indexOf(o)!=-1}_canBeDescribed(e,n){if(!this._isElementNode(e))return!1;if(n&&typeof n=="object")return!0;let r=n==null?"":`${n}`.trim(),a=e.getAttribute("aria-label");return r?!a||a.trim()!==r:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Cs(i,t){return typeof i=="string"?`${t||""}/${i}`:i}function Ec(i,t){i.id||(i.id=`${Oc}-${t}-${xs++}`)}function df(i,t){}var Va=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration},Ms="mdc-dialog--open",Ac="mdc-dialog--opening",Sc="mdc-dialog--closing",cf=150,uf=75,mf=(()=>{class i extends _s{_animationStateChanged=new A;_animationsEnabled=!Ce();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Fc(this._config.enterAnimationDuration)??cf:0;_exitAnimationDuration=this._animationsEnabled?Fc(this._config.exitAnimationDuration)??uf:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Tc,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Ac,Ms)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Ms),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(Ms),this._animationsEnabled?(this._hostElement.style.setProperty(Tc,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Sc)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Ac,Sc)}_waitForAnimationToComplete(e,n){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(n,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let n=super.attachComponentPortal(e);return n.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),n}static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275cmp=x({type:i,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(n,r){n&2&&(He("id",r._config.id),B("aria-modal",r._config.ariaModal)("role",r._config.role)("aria-labelledby",r._config.ariaLabel?null:r._ariaLabelledByQueue[0])("aria-label",r._config.ariaLabel)("aria-describedby",r._config.ariaDescribedBy||null),w("_mat-animation-noopable",!r._animationsEnabled)("mat-mdc-dialog-container-with-actions",r._actionSectionCount>0))},features:[ne],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(n,r){n&1&&(p(0,"div",0)(1,"div",1),Se(2,df,0,0,"ng-template",2),h()())},dependencies:[pn],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--mat-dialog-container-max-width, 560px);
  min-width: var(--mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--mat-dialog-container-elevation-shadow, none);
  border-radius: var(--mat-dialog-container-shape, var(--mat-sys-corner-extra-large, 4px));
  background-color: var(--mat-dialog-container-color, var(--mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--mat-dialog-subhead-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-dialog-subhead-font, var(--mat-sys-headline-small-font, inherit));
  line-height: var(--mat-dialog-subhead-line-height, var(--mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--mat-dialog-subhead-size, var(--mat-sys-headline-small-size, 1rem));
  font-weight: var(--mat-dialog-subhead-weight, var(--mat-sys-headline-small-weight, 400));
  letter-spacing: var(--mat-dialog-subhead-tracking, var(--mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--mat-dialog-supporting-text-color, var(--mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--mat-dialog-supporting-text-font, var(--mat-sys-body-medium-font, inherit));
  line-height: var(--mat-dialog-supporting-text-line-height, var(--mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--mat-dialog-supporting-text-size, var(--mat-sys-body-medium-size, 1rem));
  font-weight: var(--mat-dialog-supporting-text-weight, var(--mat-sys-body-medium-weight, 400));
  letter-spacing: var(--mat-dialog-supporting-text-tracking, var(--mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2})}return i})(),Tc="--mat-dialog-transition-duration";function Fc(i){return i==null?null:typeof i=="number"?i:i.endsWith("ms")?un(i.substring(0,i.length-2)):i.endsWith("s")?un(i.substring(0,i.length-1))*1e3:i==="0"?0:null}var Pa=(function(i){return i[i.OPEN=0]="OPEN",i[i.CLOSING=1]="CLOSING",i[i.CLOSED=2]="CLOSED",i})(Pa||{}),xr=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new Xo(1);_beforeClosed=new Xo(1);_result;_closeFallbackTimeout;_state=Pa.OPEN;_closeInteractionType;constructor(t,e,n){this._ref=t,this._config=e,this._containerInstance=n,this.disableClose=e.disableClose,this.id=t.id,t.addPanelClass("mat-mdc-dialog-panel"),n._animationStateChanged.pipe(Me(r=>r.state==="opened"),Ne(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),n._animationStateChanged.pipe(Me(r=>r.state==="closed"),Ne(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),t.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),Ke(this.backdropClick(),this.keydownEvents().pipe(Me(r=>r.keyCode===27&&!this.disableClose&&!De(r)))).subscribe(r=>{this.disableClose||(r.preventDefault(),Pc(this,r.type==="keydown"?"keyboard":"mouse"))})}close(t){let e=this._config.closePredicate;e&&!e(t,this._config,this.componentInstance)||(this._result=t,this._containerInstance._animationStateChanged.pipe(Me(n=>n.state==="closing"),Ne(1)).subscribe(n=>{this._beforeClosed.next(t),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),n.totalTime+100)}),this._state=Pa.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(t){let e=this._ref.config.positionStrategy;return t&&(t.left||t.right)?t.left?e.left(t.left):e.right(t.right):e.centerHorizontally(),t&&(t.top||t.bottom)?t.top?e.top(t.top):e.bottom(t.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(t="",e=""){return this._ref.updateSize(t,e),this}addPanelClass(t){return this._ref.addPanelClass(t),this}removePanelClass(t){return this._ref.removePanelClass(t),this}getState(){return this._state}_finishDialogClose(){this._state=Pa.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Pc(i,t,e){return i._closeInteractionType=t,i.close(e)}var pf=new M("MatMdcDialogData"),hf=new M("mat-mdc-dialog-default-options"),ff=new M("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let i=l(U);return()=>mi(i)}}),Dr=(()=>{class i{_defaultOptions=l(hf,{optional:!0});_scrollStrategy=l(ff);_parentDialog=l(i,{optional:!0,skipSelf:!0});_idGenerator=l(Ve);_injector=l(U);_dialog=l(bs);_animationsDisabled=Ce();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new P;_afterOpenedAtThisLevel=new P;dialogConfigClass=Va;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=ni(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Le(void 0)));constructor(){this._dialogRefConstructor=xr,this._dialogContainerType=mf,this._dialogDataToken=pf}open(e,n){let r;n=f(f({},this._defaultOptions||new Va),n),n.id=n.id||this._idGenerator.getId("mat-mdc-dialog-"),n.scrollStrategy=n.scrollStrategy||this._scrollStrategy();let a=this._dialog.open(e,G(f({},n),{positionStrategy:fi(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||n.enterAnimationDuration?.toLocaleString()==="0"||n.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:n},{provide:bn,useValue:n}]},templateContext:()=>({dialogRef:r}),providers:(o,s,d)=>(r=new this._dialogRefConstructor(o,n,d),r.updatePosition(n?.position),[{provide:this._dialogContainerType,useValue:d},{provide:this._dialogDataToken,useValue:s.data},{provide:this._dialogRefConstructor,useValue:r}])}));return r.componentRef=a.componentRef,r.componentInstance=a.componentInstance,this.openDialogs.push(r),this.afterOpened.next(r),r.afterClosed().subscribe(()=>{let o=this.openDialogs.indexOf(r);o>-1&&(this.openDialogs.splice(o,1),this.openDialogs.length||this._getAfterAllClosed().next())}),r}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(n=>n.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let n=e.length;for(;n--;)e[n].close()}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),Vc=(()=>{class i{dialogRef=l(xr,{optional:!0});_elementRef=l(L);_dialog=l(Dr);ariaLabel;type="button";dialogResult;_matDialogClose;constructor(){}ngOnInit(){this.dialogRef||(this.dialogRef=Bc(this._elementRef,this._dialog.openDialogs))}ngOnChanges(e){let n=e._matDialogClose||e._matDialogCloseResult;n&&(this.dialogResult=n.currentValue)}_onButtonClick(e){Pc(this.dialogRef,e.screenX===0&&e.screenY===0?"keyboard":"mouse",this.dialogResult)}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","mat-dialog-close",""],["","matDialogClose",""]],hostVars:2,hostBindings:function(n,r){n&1&&F("click",function(o){return r._onButtonClick(o)}),n&2&&B("aria-label",r.ariaLabel||null)("type",r.type)},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],type:"type",dialogResult:[0,"mat-dialog-close","dialogResult"],_matDialogClose:[0,"matDialogClose","_matDialogClose"]},exportAs:["matDialogClose"],features:[pe]})}return i})(),Rc=(()=>{class i{_dialogRef=l(xr,{optional:!0});_elementRef=l(L);_dialog=l(Dr);constructor(){}ngOnInit(){this._dialogRef||(this._dialogRef=Bc(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i})}return i})(),Nc=(()=>{class i extends Rc{id=l(Ve).getId("mat-mdc-dialog-title-");_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,selectors:[["","mat-dialog-title",""],["","matDialogTitle",""]],hostAttrs:[1,"mat-mdc-dialog-title","mdc-dialog__title"],hostVars:1,hostBindings:function(n,r){n&2&&He("id",r.id)},inputs:{id:"id"},exportAs:["matDialogTitle"],features:[ne]})}return i})(),yM=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","mat-dialog-content",""],["mat-dialog-content"],["","matDialogContent",""]],hostAttrs:[1,"mat-mdc-dialog-content","mdc-dialog__content"],features:[Vd([qd])]})}return i})(),Lc=(()=>{class i extends Rc{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,selectors:[["","mat-dialog-actions",""],["mat-dialog-actions"],["","matDialogActions",""]],hostAttrs:[1,"mat-mdc-dialog-actions","mdc-dialog__actions"],hostVars:6,hostBindings:function(n,r){n&2&&w("mat-mdc-dialog-actions-align-start",r.align==="start")("mat-mdc-dialog-actions-align-center",r.align==="center")("mat-mdc-dialog-actions-align-end",r.align==="end")},inputs:{align:"align"},features:[ne]})}return i})();function Bc(i,t){let e=i.nativeElement.parentElement;for(;e&&!e.classList.contains("mat-mdc-dialog-container");)e=e.parentElement;return e?t.find(n=>n.id===e.id):null}var jc=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({providers:[Dr],imports:[Dc,Yt,jn,ge]})}return i})();var xt=(function(i){return i[i.FADING_IN=0]="FADING_IN",i[i.VISIBLE=1]="VISIBLE",i[i.FADING_OUT=2]="FADING_OUT",i[i.HIDDEN=3]="HIDDEN",i})(xt||{}),ws=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=xt.HIDDEN;constructor(t,e,n,r=!1){this._renderer=t,this.element=e,this.config=n,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},zc=gi({passive:!0,capture:!0}),Es=class{_events=new Map;addHandler(t,e,n,r){let a=this._events.get(e);if(a){let o=a.get(n);o?o.add(r):a.set(n,new Set([r]))}else this._events.set(e,new Map([[n,new Set([r])]])),t.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,zc)})}removeHandler(t,e,n){let r=this._events.get(t);if(!r)return;let a=r.get(e);a&&(a.delete(n),a.size===0&&r.delete(e),r.size===0&&(this._events.delete(t),document.removeEventListener(t,this._delegateEventHandler,zc)))}_delegateEventHandler=t=>{let e=lt(t);e&&this._events.get(t.type)?.forEach((n,r)=>{(r===e||r.contains(e))&&n.forEach(a=>a.handleEvent(t))})}},Mr={enterDuration:225,exitDuration:150},_f=800,Hc=gi({passive:!0,capture:!0}),Uc=["mousedown","touchstart"],Wc=["mouseup","mouseleave","touchend","touchcancel"],bf=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(n,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return i})(),wr=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Es;constructor(t,e,n,r,a){this._target=t,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=Jt(n)),a&&a.get(Ue).load(bf)}fadeInRipple(t,e,n={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),a=f(f({},Mr),n.animation);n.centered&&(t=r.left+r.width/2,e=r.top+r.height/2);let o=n.radius||vf(t,e,r),s=t-r.left,d=e-r.top,u=a.enterDuration,y=document.createElement("div");y.classList.add("mat-ripple-element"),y.style.left=`${s-o}px`,y.style.top=`${d-o}px`,y.style.height=`${o*2}px`,y.style.width=`${o*2}px`,n.color!=null&&(y.style.backgroundColor=n.color),y.style.transitionDuration=`${u}ms`,this._containerElement.appendChild(y);let T=window.getComputedStyle(y),Q=T.transitionProperty,S=T.transitionDuration,me=Q==="none"||S==="0s"||S==="0s, 0s"||r.width===0&&r.height===0,Ie=new ws(this,y,n,me);y.style.transform="scale3d(1, 1, 1)",Ie.state=xt.FADING_IN,n.persistent||(this._mostRecentTransientRipple=Ie);let et=null;return!me&&(u||a.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let Zt=()=>{et&&(et.fallbackTimer=null),clearTimeout(rr),this._finishRippleTransition(Ie)},Qt=()=>this._destroyRipple(Ie),rr=setTimeout(Qt,u+100);y.addEventListener("transitionend",Zt),y.addEventListener("transitioncancel",Qt),et={onTransitionEnd:Zt,onTransitionCancel:Qt,fallbackTimer:rr}}),this._activeRipples.set(Ie,et),(me||!u)&&this._finishRippleTransition(Ie),Ie}fadeOutRipple(t){if(t.state===xt.FADING_OUT||t.state===xt.HIDDEN)return;let e=t.element,n=f(f({},Mr),t.config.animation);e.style.transitionDuration=`${n.exitDuration}ms`,e.style.opacity="0",t.state=xt.FADING_OUT,(t._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(t)}fadeOutAll(){this._getActiveRipples().forEach(t=>t.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(t=>{t.config.persistent||t.fadeOut()})}setupTriggerEvents(t){let e=Jt(t);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Uc.forEach(n=>{i._eventManager.addHandler(this._ngZone,n,e,this)}))}handleEvent(t){t.type==="mousedown"?this._onMousedown(t):t.type==="touchstart"?this._onTouchStart(t):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Wc.forEach(e=>{this._triggerElement.addEventListener(e,this,Hc)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(t){t.state===xt.FADING_IN?this._startFadeOutTransition(t):t.state===xt.FADING_OUT&&this._destroyRipple(t)}_startFadeOutTransition(t){let e=t===this._mostRecentTransientRipple,{persistent:n}=t.config;t.state=xt.VISIBLE,!n&&(!e||!this._isPointerDown)&&t.fadeOut()}_destroyRipple(t){let e=this._activeRipples.get(t)??null;this._activeRipples.delete(t),this._activeRipples.size||(this._containerRect=null),t===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),t.state=xt.HIDDEN,e!==null&&(t.element.removeEventListener("transitionend",e.onTransitionEnd),t.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),t.element.remove()}_onMousedown(t){let e=zn(t),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+_f;!this._target.rippleDisabled&&!e&&!n&&(this._isPointerDown=!0,this.fadeInRipple(t.clientX,t.clientY,this._target.rippleConfig))}_onTouchStart(t){if(!this._target.rippleDisabled&&!Hn(t)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=t.changedTouches;if(e)for(let n=0;n<e.length;n++)this.fadeInRipple(e[n].clientX,e[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(t=>{let e=t.state===xt.VISIBLE||t.config.terminateOnPointerUp&&t.state===xt.FADING_IN;!t.config.persistent&&e&&t.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let t=this._triggerElement;t&&(Uc.forEach(e=>i._eventManager.removeHandler(e,t,this)),this._pointerUpEventsRegistered&&(Wc.forEach(e=>t.removeEventListener(e,this,Hc)),this._pointerUpEventsRegistered=!1))}};function vf(i,t,e){let n=Math.max(Math.abs(i-e.left),Math.abs(i-e.right)),r=Math.max(Math.abs(t-e.top),Math.abs(t-e.bottom));return Math.sqrt(n*n+r*r)}var ks=new M("mat-ripple-global-options"),Ra=(()=>{class i{_elementRef=l(L);_animationsDisabled=Ce();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=l(X),n=l(ye),r=l(ks,{optional:!0}),a=l(U);this._globalOptions=r||{},this._rippleRenderer=new wr(this,e,this._elementRef,n,a)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:f(f(f({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,n=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,n,f(f({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,f(f({},this.rippleConfig),e))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(n,r){n&2&&w("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return i})();var yf={capture:!0},Cf=["focus","mousedown","mouseenter","touchstart"],Os="mat-ripple-loader-uninitialized",Is="mat-ripple-loader-class-name",Yc="mat-ripple-loader-centered",Na="mat-ripple-loader-disabled",qc=(()=>{class i{_document=l(be);_animationsDisabled=Ce();_globalRippleOptions=l(ks,{optional:!0});_platform=l(ye);_ngZone=l(X);_injector=l(U);_eventCleanups;_hosts=new Map;constructor(){let e=l(la).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Cf.map(n=>e.listen(this._document,n,this._onInteraction,yf)))}ngOnDestroy(){let e=this._hosts.keys();for(let n of e)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(e,n){e.setAttribute(Os,this._globalRippleOptions?.namespace??""),(n.className||!e.hasAttribute(Is))&&e.setAttribute(Is,n.className||""),n.centered&&e.setAttribute(Yc,""),n.disabled&&e.setAttribute(Na,"")}setDisabled(e,n){let r=this._hosts.get(e);r?(r.target.rippleDisabled=n,!n&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):n?e.setAttribute(Na,""):e.removeAttribute(Na)}_onInteraction=e=>{let n=lt(e);if(n instanceof HTMLElement){let r=n.closest(`[${Os}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let n=this._document.createElement("span");n.classList.add("mat-ripple",e.getAttribute(Is)),e.append(n);let r=this._globalRippleOptions,a=this._animationsDisabled?0:r?.animation?.enterDuration??Mr.enterDuration,o=this._animationsDisabled?0:r?.animation?.exitDuration??Mr.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(Na),rippleConfig:{centered:e.hasAttribute(Yc),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:a,exitDuration:o}}},d=new wr(s,this._ngZone,n,this._platform,this._injector),u=!s.rippleDisabled;u&&d.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:d,hasSetUpEvents:u}),e.removeAttribute(Os)}destroyRipple(e){let n=this._hosts.get(e);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var vn=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["structural-styles"]],decls:0,vars:0,template:function(n,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var xf=["mat-icon-button",""],Df=["*"],Mf=new M("MAT_BUTTON_CONFIG");function Gc(i){return i==null?void 0:yt(i)}var La=(()=>{class i{_elementRef=l(L);_ngZone=l(X);_animationsDisabled=Ce();_config=l(Mf,{optional:!0});_focusMonitor=l(St);_cleanupClick;_renderer=l(Ee);_rippleLoader=l(qc);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){l(Ue).load(vn);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",n){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(n,r){n&2&&(B("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),fe(r.color?"mat-"+r.color:""),w("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",q],disabled:[2,"disabled","disabled",q],ariaDisabled:[2,"aria-disabled","ariaDisabled",q],disabledInteractive:[2,"disabledInteractive","disabledInteractive",q],tabIndex:[2,"tabIndex","tabIndex",Gc],_tabindex:[2,"tabindex","_tabindex",Gc]}})}return i})(),Ba=(()=>{class i extends La{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[ne],attrs:xf,ngContentSelectors:Df,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,r){n&1&&(ve(),Pe(0,"span",0),W(1),Pe(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var yi=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[ge]})}return i})();var wf=["matButton",""],Kc=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],Zc=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var Ef=["mat-mini-fab",""],kf=`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon, .mat-mdc-fab-base .material-icons {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--mat-fab-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-container-shape, var(--mat-sys-corner-large));
  color: var(--mat-fab-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--mat-fab-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--mat-fab-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--mat-fab-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-touch-target-size, 48px);
  display: var(--mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--mat-fab-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--mat-fab-small-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-small-container-shape, var(--mat-sys-corner-medium));
  color: var(--mat-fab-small-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-small-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--mat-fab-small-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--mat-fab-small-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--mat-fab-small-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-small-touch-target-size, 48px);
  display: var(--mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--mat-fab-small-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--mat-fab-extended-container-elevation-shadow, var(--mat-sys-level3));
  height: var(--mat-fab-extended-container-height, 56px);
  border-radius: var(--mat-fab-extended-container-shape, var(--mat-sys-corner-large));
  font-family: var(--mat-fab-extended-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-fab-extended-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-fab-extended-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-fab-extended-label-text-tracking, var(--mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--mat-fab-extended-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--mat-fab-extended-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--mat-fab-extended-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}
`,$c=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Ss=(()=>{class i extends La{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=Of(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let n=this._elementRef.nativeElement.classList,r=this._appearance?$c.get(this._appearance):null,a=$c.get(e);r&&n.remove(...r),n.add(...a),this._appearance=e}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[ne],attrs:wf,ngContentSelectors:Zc,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,r){n&1&&(ve(Kc),Pe(0,"span",0),W(1),le(2,"span",1),W(3,1),he(),W(4,2),Pe(5,"span",2)(6,"span",3)),n&2&&w("mdc-button__ripple",!r._isFab)("mdc-fab__ripple",r._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();function Of(i){return i.hasAttribute("mat-raised-button")?"elevated":i.hasAttribute("mat-stroked-button")?"outlined":i.hasAttribute("mat-flat-button")?"filled":i.hasAttribute("mat-button")?"text":null}var If=new M("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>As}),As={color:"accent"};var gw=(()=>{class i extends La{_options=l(If,{optional:!0});_isFab=!0;constructor(){super(),this._options=this._options||As,this.color=this._options.color||As.color}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["button","mat-mini-fab",""],["a","mat-mini-fab",""],["button","matMiniFab",""],["a","matMiniFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mdc-fab--mini","mat-mdc-mini-fab"],exportAs:["matButton","matAnchor"],features:[ne],attrs:Ef,ngContentSelectors:Zc,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,r){n&1&&(ve(Kc),Pe(0,"span",0),W(1),le(2,"span",1),W(3,1),he(),W(4,2),Pe(5,"span",2)(6,"span",3)),n&2&&w("mdc-button__ripple",!r._isFab)("mdc-fab__ripple",r._isFab)},styles:[kf],encapsulation:2,changeDetection:0})}return i})();var ja=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[yi,ge]})}return i})();var Sf=["mat-menu-item",""],Tf=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],Ff=["mat-icon, [matMenuItemIcon]","*"];function Pf(i,t){i&1&&(bt(),p(0,"svg",2),v(1,"polygon",3),h())}var Vf=["*"];function Rf(i,t){if(i&1){let e=ze();le(0,"div",0),si("click",function(){ee(e);let r=m();return te(r.closed.emit("click"))})("animationstart",function(r){ee(e);let a=m();return te(a._onAnimationStart(r.animationName))})("animationend",function(r){ee(e);let a=m();return te(a._onAnimationDone(r.animationName))})("animationcancel",function(r){ee(e);let a=m();return te(a._onAnimationDone(r.animationName))}),le(1,"div",1),W(2),he()()}if(i&2){let e=m();fe(e._classList),w("mat-menu-panel-animations-disabled",e._animationsDisabled)("mat-menu-panel-exit-animation",e._panelAnimationState==="void")("mat-menu-panel-animating",e._isAnimating()),He("id",e.panelId),B("aria-label",e.ariaLabel||null)("aria-labelledby",e.ariaLabelledby||null)("aria-describedby",e.ariaDescribedby||null)}}var Fs=new M("MAT_MENU_PANEL"),Yn=(()=>{class i{_elementRef=l(L);_document=l(be);_focusMonitor=l(St);_parentMenu=l(Fs,{optional:!0});_changeDetectorRef=l(ie);role="menuitem";disabled=!1;disableRipple=!1;_hovered=new P;_focused=new P;_highlighted=!1;_triggersSubmenu=!1;constructor(){l(Ue).load(vn),this._parentMenu?.addItem?.(this)}focus(e,n){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,n):this._getHostElement().focus(n),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),n=e.querySelectorAll("mat-icon, .material-icons");for(let r=0;r<n.length;r++)n[r].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:8,hostBindings:function(n,r){n&1&&F("click",function(o){return r._checkDisabled(o)})("mouseenter",function(){return r._handleMouseEnter()}),n&2&&(B("role",r.role)("tabindex",r._getTabIndex())("aria-disabled",r.disabled)("disabled",r.disabled||null),w("mat-mdc-menu-item-highlighted",r._highlighted)("mat-mdc-menu-item-submenu-trigger",r._triggersSubmenu))},inputs:{role:"role",disabled:[2,"disabled","disabled",q],disableRipple:[2,"disableRipple","disableRipple",q]},exportAs:["matMenuItem"],attrs:Sf,ngContentSelectors:Ff,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(n,r){n&1&&(ve(Tf),W(0),p(1,"span",0),W(2,1),h(),v(3,"div",1),_(4,Pf,2,0,":svg:svg",2)),n&2&&(c(3),g("matRippleDisabled",r.disableRipple||r.disabled)("matRippleTrigger",r._getHostElement()),c(),b(r._triggersSubmenu?4:-1))},dependencies:[Ra],encapsulation:2,changeDetection:0})}return i})();var Nf=new M("MatMenuContent");var Lf=new M("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),Ts="_mat-menu-enter",za="_mat-menu-exit",xi=(()=>{class i{_elementRef=l(L);_changeDetectorRef=l(ie);_injector=l(U);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=Ce();_allItems;_directDescendantItems=new Rn;_classList={};_panelAnimationState="void";_animationDone=new P;_isAnimating=N(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;set panelClass(e){let n=this._previousPanelClass,r=f({},this._classList);n&&n.length&&n.split(" ").forEach(a=>{r[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(a=>{r[a]=!0}),this._elementRef.nativeElement.className=""),this._classList=r}_previousPanelClass;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new A;close=this.closed;panelId=l(Ve).getId("mat-menu-panel-");constructor(){let e=l(Lf);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Cr(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd(),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(Le(this._directDescendantItems),sn(e=>Ke(...e.map(n=>n._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let n=this._keyManager;if(this._panelAnimationState==="enter"&&n.activeItem?._hasFocus()){let r=e.toArray(),a=Math.max(0,Math.min(r.length-1,n.activeItemIndex||0));r[a]&&!r[a].disabled?n.setActiveItem(a):n.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(Le(this._directDescendantItems),sn(n=>Ke(...n.map(r=>r._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let n=e.keyCode,r=this._keyManager;switch(n){case 27:De(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(n===38||n===40)&&r.setFocusOrigin("keyboard"),r.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=ot(()=>{let n=this._resolvePanel();if(!n||!n.contains(document.activeElement)){let r=this._keyManager;r.setFocusOrigin(e).setFirstItemActive(),!r.activeItem&&n&&n.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,n=this.yPosition){this._classList=G(f({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":n==="above","mat-menu-below":n==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let n=e===za;(n||e===Ts)&&(n&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(n?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===Ts||e===za)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let n=this._resolvePanel();n&&(n.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(za),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?Ts:za)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(Le(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(n=>n._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-menu"]],contentQueries:function(n,r,a){if(n&1&&dn(a,Nf,5)(a,Yn,5)(a,Yn,4),n&2){let o;z(o=H())&&(r.lazyContent=o.first),z(o=H())&&(r._allItems=o),z(o=H())&&(r.items=o)}},viewQuery:function(n,r){if(n&1&&ke(cr,5),n&2){let a;z(a=H())&&(r.templateRef=a.first)}},hostVars:3,hostBindings:function(n,r){n&2&&B("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",q],hasBackdrop:[2,"hasBackdrop","hasBackdrop",e=>e==null?null:q(e)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[ae([{provide:Fs,useExisting:i}])],ngContentSelectors:Vf,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(n,r){n&1&&(ve(),oi(0,Rf,3,12,"ng-template"))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));
  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));
  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--mat-menu-item-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled] {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--mat-menu-item-spacing, 12px);
  height: var(--mat-menu-item-icon-size, 24px);
  width: var(--mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2,changeDetection:0})}return i})(),Bf=new M("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let i=l(U);return()=>hn(i)}});var Ci=new WeakMap,jf=(()=>{class i{_canHaveBackdrop;_element=l(L);_viewContainerRef=l(ai);_menuItemInstance=l(Yn,{optional:!0,self:!0});_dir=l(Qe,{optional:!0});_focusMonitor=l(St);_ngZone=l(X);_injector=l(U);_scrollStrategy=l(Bf);_changeDetectorRef=l(ie);_animationsDisabled=Ce();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=se.EMPTY;_menuCloseSubscription=se.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e&&(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(n=>{this._destroyMenu(n),(n==="click"||n==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(n)})),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let n=l(Fs,{optional:!0});this._parentMaterialMenu=n instanceof xi?n:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&Ci.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let n=this._menu;if(this._menuOpen||!n)return;this._pendingRemoval?.unsubscribe();let r=Ci.get(n);Ci.set(n,this),r&&r!==this&&r._closeMenu();let a=this._createOverlay(n),o=a.getConfig(),s=o.positionStrategy;this._setPosition(n,s),this._canHaveBackdrop?o.hasBackdrop=n.hasBackdrop==null?!this._triggersSubmenu():n.hasBackdrop:o.hasBackdrop=n.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(n)),n.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),n.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,n.direction=this.dir,e&&n.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),n instanceof xi&&(n._setIsOpen(!0),n._directDescendantItems.changes.pipe(_e(n.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,n){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,n):this._element.nativeElement.focus(n)}_destroyMenu(e){let n=this._overlayRef,r=this._menu;!n||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),r instanceof xi&&this._ownsMenu(r)?(this._pendingRemoval=r._animationDone.pipe(Ne(1)).subscribe(()=>{n.detach(),Ci.has(r)||r.lazyContent?.detach()}),r._setIsOpen(!1)):(n.detach(),r?.lazyContent?.detach()),r&&this._ownsMenu(r)&&Ci.delete(r),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let n=this._getOverlayConfig(e);this._subscribeToPositions(e,n.positionStrategy),this._overlayRef=fn(this._injector,n),this._overlayRef.keydownEvents().subscribe(r=>{this._menu instanceof xi&&this._menu._handleKeydown(r)})}return this._overlayRef}_getOverlayConfig(e){return new pi({positionStrategy:hi(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,n){e.setPositionClasses&&n.positionChanges.subscribe(r=>{this._ngZone.run(()=>{let a=r.connectionPair.overlayX==="start"?"after":"before",o=r.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(a,o)})})}_setPosition(e,n){let[r,a]=e.xPosition==="before"?["end","start"]:["start","end"],[o,s]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[d,u]=[o,s],[y,T]=[r,a],Q=0;if(this._triggersSubmenu()){if(T=r=e.xPosition==="before"?"start":"end",a=y=r==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let S=this._parentMaterialMenu.items.first;this._parentInnerPadding=S?S._getHostElement().offsetTop:0}Q=o==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(d=o==="top"?"bottom":"top",u=s==="top"?"bottom":"top");n.withPositions([{originX:r,originY:d,overlayX:y,overlayY:o,offsetY:Q},{originX:a,originY:d,overlayX:T,overlayY:o,offsetY:Q},{originX:r,originY:u,overlayX:y,overlayY:s,offsetY:-Q},{originX:a,originY:u,overlayX:T,overlayY:s,offsetY:-Q}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),n=this._overlayRef.detachments(),r=this._parentMaterialMenu?this._parentMaterialMenu.closed:Ae(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Me(o=>this._menuOpen&&o!==this._menuItemInstance)):Ae();return Ke(e,r,a,n)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new mr(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return Ci.get(e)===this}_triggerIsAriaDisabled(){return q(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(n){da()};static \u0275dir=O({type:i})}return i})(),Qc=(()=>{class i extends jf{_cleanupTouchstart;_hoverSubscription=se.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new A;onMenuOpen=this.menuOpened;menuClosed=new A;onMenuClose=this.menuClosed;constructor(){super(!0);let e=l(Ee);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",n=>{Hn(n)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){zn(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let n=e.keyCode;(n===13||n===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(n===39&&this.dir==="ltr"||n===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(n,r){n&1&&F("click",function(o){return r._handleClick(o)})("mousedown",function(o){return r._handleMousedown(o)})("keydown",function(o){return r._handleKeydown(o)}),n&2&&B("aria-haspopup",r.menu?"menu":null)("aria-expanded",r.menuOpen)("aria-controls",r.menuOpen?r.menu==null?null:r.menu.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[ne]})}return i})();var Xc=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[yi,Yt,ge,ui]})}return i})();var Uf=["*"];function Wf(i,t){if(i&1&&v(0,"i"),i&2){let e=m();fe(ha("vitamui-icon ",e.icon())),w("mr-3",e.label())}}function Yf(i,t){if(i&1&&(p(0,"div",6)(1,"button",7),v(2,"i",8),h()()),i&2){let e=m();w("justify-content-end",e.overlayPos()==="end")}}var Ha=class i{constructor(){this.overlayPos=C("start");this.icon=C();this.label=C();this.disabled=C(!1,{transform:Ct});this.menuColor=C("secondary");this.menuButtonOutline=C(!1,{transform:Ct});this.menuButtonSize=C("large");this.simpleOverlay=C(!1,{transform:Ct})}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-menu-button"]],inputs:{overlayPos:[1,"overlayPos"],icon:[1,"icon"],label:[1,"label"],disabled:[1,"disabled"],menuColor:[1,"menuColor"],menuButtonOutline:[1,"menuButtonOutline"],menuButtonSize:[1,"menuButtonSize"],simpleOverlay:[1,"simpleOverlay"]},ngContentSelectors:Uf,decls:8,vars:19,consts:[["trigger","matMenuTrigger"],["moreMenu","matMenu"],["aria-label","more menu",1,"btn",3,"matMenuTriggerFor","ngClass","disabled"],[3,"class","mr-3"],[3,"xPosition","overlapTrigger"],[1,"d-flex",3,"justify-content-end"],[1,"d-flex"],["mat-menu-item","","disableRipple","",1,"menu-cancel-button"],[1,"vitamui-icon","vitamui-icon-close"]],template:function(e,n){if(e&1&&(ve(),p(0,"button",2,0),_(2,Wf,1,5,"i",3),E(3),h(),p(4,"mat-menu",4,1),_(6,Yf,3,2,"div",5),W(7),h()),e&2){let r=Ze(1),a=Ze(5);fe(n.menuButtonSize()),w("btn-circle",n.icon()&&!n.label())("hidden",!n.simpleOverlay()&&r.menuOpen),g("matMenuTriggerFor",a)("ngClass",n.menuButtonOutline()?`outline-${n.menuColor()}`:n.menuColor())("disabled",n.disabled()),c(2),b(n.icon()?2:-1),c(),Te(" ",n.label(),`
`),c(),fe(Ld("more-action-menu ",n.overlayPos()," ",n.menuColor()," ",n.simpleOverlay()?"simple":"")),g("xPosition",n.overlayPos()==="start"?"after":"before")("overlapTrigger",!n.simpleOverlay()),c(2),b(n.simpleOverlay()?-1:6)}},dependencies:[ba,ci,ja,Xc,xi,Yn,Qc],styles:[".more-action-menu.mat-mdc-menu-panel.primary{--item-color: var(--vitamui-primary);--button-simple-bg-color: var(--vitamui-primary-50)}  .more-action-menu.mat-mdc-menu-panel.secondary{--item-color: var(--vitamui-secondary);--button-simple-bg-color: var(--vitamui-secondary-50)}  .more-action-menu.mat-mdc-menu-panel{max-width:max-content;background:none;box-shadow:none!important;border:none;overflow:visible}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-content{min-width:152px;padding:0}  .more-action-menu.mat-mdc-menu-panel.simple{border-radius:5px!important;box-shadow:0 0 2px rgba(var(--vitamui-grey-900-rgb),.2),0 1px 4px rgba(var(--vitamui-grey-900-rgb),.05)!important}  .more-action-menu.mat-mdc-menu-panel.simple .mat-mdc-menu-item{border-left-width:0!important;border-right-width:0!important;border-bottom-width:0!important}  .more-action-menu.mat-mdc-menu-panel.simple .mat-mdc-menu-item:nth-of-type(1){border-top-width:0!important}  .more-action-menu.mat-mdc-menu-panel.simple .mat-mdc-menu-item:nth-of-type(1){border-radius:5px 5px 0 0!important}  .more-action-menu.mat-mdc-menu-panel.simple button{background:var(--button-simple-bg-color)}  .more-action-menu.mat-mdc-menu-panel.start .mat-mdc-menu-item:nth-of-type(1){border-radius:0 5px 0 0}  .more-action-menu.mat-mdc-menu-panel .btn-circle.large>i{font-size:xx-large}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item{border-left:1px solid var(--item-color);border-right:1px solid var(--item-color);border-top:1px solid var(--vitamui-grey-300);border-bottom:none;background-color:#fff;--mat-menu-item-label-text-size: 16px}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item:nth-of-type(1){border-top:1px solid var(--item-color);border-radius:5px 0 0}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item:last-of-type{border-bottom:1px solid var(--item-color);border-radius:0 0 5px 5px}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item.menu-cancel-button{border:1px solid var(--item-color);border-bottom:none;border-radius:5px 5px 0 0!important;width:50px;height:50px;display:flex;align-items:center;justify-content:center}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item.menu-cancel-button i{font-size:14px;color:var(--item-color)}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item:hover:not([disabled]):not(.menu-cancel-button){background-color:var(--vitamui-grey-300)}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item[disabled]{background-color:var(--vitamui-grey-400);opacity:1}"]})}};var ou=(()=>{class i{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(n){return new(n||i)(re(Ee),re(L))};static \u0275dir=O({type:i})}return i})(),su=(()=>{class i extends ou{static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,features:[ne]})}return i})(),ut=new M("");var qf={provide:ut,useExisting:qe(()=>wi),multi:!0};function Gf(){let i=is()?is().getUserAgent():"";return/android (\d+)/.test(i.toLowerCase())}var $f=new M(""),wi=(()=>{class i extends ou{_compositionMode;_composing=!1;constructor(e,n,r){super(e,n),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!Gf())}writeValue(e){let n=e??"";this.setProperty("value",n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(n){return new(n||i)(re(Ee),re(L),re($f,8))};static \u0275dir=O({type:i,selectors:[["input","formControlName","",3,"type","checkbox"],["textarea","formControlName",""],["input","formControl","",3,"type","checkbox"],["textarea","formControl",""],["input","ngModel","",3,"type","checkbox"],["textarea","ngModel",""],["","ngDefaultControl",""]],hostBindings:function(n,r){n&1&&F("input",function(o){return r._handleInput(o.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(o){return r._compositionEnd(o.target.value)})},standalone:!1,features:[ae([qf]),ne]})}return i})();function Rs(i){return i==null||Ns(i)===0}function Ns(i){return i==null?null:Array.isArray(i)||typeof i=="string"?i.length:i instanceof Set?i.size:null}var en=new M(""),Fr=new M(""),Kf=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,ce=class{static min(t){return Zf(t)}static max(t){return Qf(t)}static required(t){return lu(t)}static requiredTrue(t){return Xf(t)}static email(t){return Jf(t)}static minLength(t){return eg(t)}static maxLength(t){return du(t)}static pattern(t){return tg(t)}static nullValidator(t){return Wa()}static compose(t){return fu(t)}static composeAsync(t){return gu(t)}};function Zf(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<i?{min:{min:i,actual:t.value}}:null}}function Qf(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>i?{max:{max:i,actual:t.value}}:null}}function lu(i){return Rs(i.value)?{required:!0}:null}function Xf(i){return i.value===!0?null:{required:!0}}function Jf(i){return Rs(i.value)||Kf.test(i.value)?null:{email:!0}}function eg(i){return t=>{let e=t.value?.length??Ns(t.value);return e===null||e===0?null:e<i?{minlength:{requiredLength:i,actualLength:e}}:null}}function du(i){return t=>{let e=t.value?.length??Ns(t.value);return e!==null&&e>i?{maxlength:{requiredLength:i,actualLength:e}}:null}}function tg(i){if(!i)return Wa;let t,e;return typeof i=="string"?(e="",i.charAt(0)!=="^"&&(e+="^"),e+=i,i.charAt(i.length-1)!=="$"&&(e+="$"),t=new RegExp(e)):(e=i.toString(),t=i),n=>{if(Rs(n.value))return null;let r=n.value;return t.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Wa(i){return null}function cu(i){return i!=null}function uu(i){return es(i)?Cd(i):i}function mu(i){let t={};return i.forEach(e=>{t=e!=null?f(f({},t),e):t}),Object.keys(t).length===0?null:t}function pu(i,t){return t.map(e=>e(i))}function ng(i){return!i.validate}function hu(i){return i.map(t=>ng(t)?t:e=>t.validate(e))}function fu(i){if(!i)return null;let t=i.filter(cu);return t.length==0?null:function(e){return mu(pu(e,t))}}function Ls(i){return i!=null?fu(hu(i)):null}function gu(i){if(!i)return null;let t=i.filter(cu);return t.length==0?null:function(e){let n=pu(e,t).map(uu);return ia(n).pipe(Fe(mu))}}function Bs(i){return i!=null?gu(hu(i)):null}function Jc(i,t){return i===null?[t]:Array.isArray(i)?[...i,t]:[i,t]}function _u(i){return i._rawValidators}function bu(i){return i._rawAsyncValidators}function Ps(i){return i?Array.isArray(i)?i:[i]:[]}function Ya(i,t){return Array.isArray(i)?i.includes(t):i===t}function eu(i,t){let e=Ps(t);return Ps(i).forEach(r=>{Ya(e,r)||e.push(r)}),e}function tu(i,t){return Ps(t).filter(e=>!Ya(i,e))}var qa=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=Ls(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=Bs(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}},Dt=class extends qa{name;get formDirective(){return null}get path(){return null}},Xe=class extends qa{_parent=null;name=null;valueAccessor=null},Ga=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var Je=(()=>{class i extends Ga{constructor(e){super(e)}static \u0275fac=function(n){return new(n||i)(re(Xe,2))};static \u0275dir=O({type:i,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(n,r){n&2&&w("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[ne]})}return i})(),h1=(()=>{class i extends Ga{constructor(e){super(e)}static \u0275fac=function(n){return new(n||i)(re(Dt,10))};static \u0275dir=O({type:i,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(n,r){n&2&&w("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted)},standalone:!1,features:[ne]})}return i})();var Er="VALID",Ua="INVALID",Di="PENDING",kr="DISABLED",yn=class{},$a=class extends yn{value;source;constructor(t,e){super(),this.value=t,this.source=e}},Ir=class extends yn{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}},Ar=class extends yn{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}},Mi=class extends yn{status;source;constructor(t,e){super(),this.status=t,this.source=e}},Ka=class extends yn{source;constructor(t){super(),this.source=t}},Sr=class extends yn{source;constructor(t){super(),this.source=t}};function js(i){return(eo(i)?i.validators:i)||null}function ig(i){return Array.isArray(i)?Ls(i):i||null}function zs(i,t){return(eo(t)?t.asyncValidators:i)||null}function rg(i){return Array.isArray(i)?Bs(i):i||null}function eo(i){return i!=null&&!Array.isArray(i)&&typeof i=="object"}function vu(i,t,e){let n=i.controls;if(!(t?Object.keys(n):n).length)throw new we(1e3,"");if(!n[e])throw new we(1001,"")}function yu(i,t,e){i._forEachChild((n,r)=>{if(e[r]===void 0)throw new we(-1002,"")})}var Cn=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return Y(this.statusReactive)}set status(t){Y(()=>this.statusReactive.set(t))}_status=k(()=>this.statusReactive());statusReactive=N(void 0);get valid(){return this.status===Er}get invalid(){return this.status===Ua}get pending(){return this.status===Di}get disabled(){return this.status===kr}get enabled(){return this.status!==kr}errors;get pristine(){return Y(this.pristineReactive)}set pristine(t){Y(()=>this.pristineReactive.set(t))}_pristine=k(()=>this.pristineReactive());pristineReactive=N(!0);get dirty(){return!this.pristine}get touched(){return Y(this.touchedReactive)}set touched(t){Y(()=>this.touchedReactive.set(t))}_touched=k(()=>this.touchedReactive());touchedReactive=N(!1);get untouched(){return!this.touched}_events=new P;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(eu(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(eu(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(tu(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(tu(t,this._rawAsyncValidators))}hasValidator(t){return Ya(this._rawValidators,t)}hasAsyncValidator(t){return Ya(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(G(f({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new Ar(!0,n))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let n=t.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:n})}),t.onlySelf||this._parent?._updateTouched(t,n),e&&t.emitEvent!==!1&&this._events.next(new Ar(!1,n))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(G(f({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new Ir(!1,n))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let n=t.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,n),e&&t.emitEvent!==!1&&this._events.next(new Ir(!0,n))}markAsPending(t={}){this.status=Di;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Mi(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(G(f({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=kr,this.errors=null,this._forEachChild(r=>{r.disable(G(f({},t),{onlySelf:!0}))}),this._updateValue();let n=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new $a(this.value,n)),this._events.next(new Mi(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(G(f({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=Er,this._forEachChild(n=>{n.enable(G(f({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(G(f({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(n=>n(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let n=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Er||this.status===Di)&&this._runAsyncValidator(n,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new $a(this.value,e)),this._events.next(new Mi(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(G(f({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?kr:Er}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=Di,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let n=uu(this.asyncValidator(this));this._asyncValidationSubscription=n.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((n,r)=>n&&n._find(r),this)}getError(t,e){let n=e?this.get(e):this;return n?.errors?n.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,n){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||n)&&this._events.next(new Mi(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,n)}_initObservables(){this.valueChanges=new A,this.statusChanges=new A}_calculateStatus(){return this._allControlsDisabled()?kr:this.errors?Ua:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Di)?Di:this._anyControlsHaveStatus(Ua)?Ua:Er}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let n=!this._anyControlsDirty(),r=this.pristine!==n;this.pristine=n,t.onlySelf||this._parent?._updatePristine(t,e),r&&this._events.next(new Ir(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new Ar(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){eo(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=ig(this._rawValidators)}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=rg(this._rawAsyncValidators)}},qn=class extends Cn{constructor(t,e,n){super(js(e),zs(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this.controls[t]?this.controls[t]:(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,n={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){this.controls[t]&&this.controls[t]._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,n={}){this.controls[t]&&this.controls[t]._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}contains(t){return this.controls.hasOwnProperty(t)&&this.controls[t].enabled}setValue(t,e={}){yu(this,!0,t),Object.keys(t).forEach(n=>{vu(this,!0,n),this.controls[n].setValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(n=>{let r=this.controls[n];r&&r.patchValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((n,r)=>{n.reset(t?t[r]:null,G(f({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Sr(this))}getRawValue(){return this._reduceChildren({},(t,e,n)=>(t[n]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,n)=>n._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let n=this.controls[e];n&&t(n,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,n]of Object.entries(this.controls))if(this.contains(e)&&t(n))return!0;return!1}_reduceValue(){let t={};return this._reduceChildren(t,(e,n,r)=>((n.enabled||this.disabled)&&(e[r]=n.value),e))}_reduceChildren(t,e){let n=t;return this._forEachChild((r,a)=>{n=e(n,r,a)}),n}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return this.controls.hasOwnProperty(t)?this.controls[t]:null}};var Vs=class extends qn{};var Ei=new M("",{factory:()=>to}),to="always";function Cu(i,t){return[...t.path,i]}function Tr(i,t,e=to){Hs(i,t),t.valueAccessor.writeValue(i.value),(i.disabled||e==="always")&&t.valueAccessor.setDisabledState?.(i.disabled),og(i,t),lg(i,t),sg(i,t),ag(i,t)}function Za(i,t,e=!0){let n=()=>{};t?.valueAccessor?.registerOnChange(n),t?.valueAccessor?.registerOnTouched(n),Xa(i,t),i&&(t._invokeOnDestroyCallbacks(),i._registerOnCollectionChange(()=>{}))}function Qa(i,t){i.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function ag(i,t){if(t.valueAccessor.setDisabledState){let e=n=>{t.valueAccessor.setDisabledState(n)};i.registerOnDisabledChange(e),t._registerOnDestroy(()=>{i._unregisterOnDisabledChange(e)})}}function Hs(i,t){let e=_u(i);t.validator!==null?i.setValidators(Jc(e,t.validator)):typeof e=="function"&&i.setValidators([e]);let n=bu(i);t.asyncValidator!==null?i.setAsyncValidators(Jc(n,t.asyncValidator)):typeof n=="function"&&i.setAsyncValidators([n]);let r=()=>i.updateValueAndValidity();Qa(t._rawValidators,r),Qa(t._rawAsyncValidators,r)}function Xa(i,t){let e=!1;if(i!==null){if(t.validator!==null){let r=_u(i);if(Array.isArray(r)&&r.length>0){let a=r.filter(o=>o!==t.validator);a.length!==r.length&&(e=!0,i.setValidators(a))}}if(t.asyncValidator!==null){let r=bu(i);if(Array.isArray(r)&&r.length>0){let a=r.filter(o=>o!==t.asyncValidator);a.length!==r.length&&(e=!0,i.setAsyncValidators(a))}}}let n=()=>{};return Qa(t._rawValidators,n),Qa(t._rawAsyncValidators,n),e}function og(i,t){t.valueAccessor.registerOnChange(e=>{i._pendingValue=e,i._pendingChange=!0,i._pendingDirty=!0,i.updateOn==="change"&&xu(i,t)})}function sg(i,t){t.valueAccessor.registerOnTouched(()=>{i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&xu(i,t),i.updateOn!=="submit"&&i.markAsTouched()})}function xu(i,t){i._pendingDirty&&i.markAsDirty(),i.setValue(i._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(i._pendingValue),i._pendingChange=!1}function lg(i,t){let e=(n,r)=>{t.valueAccessor.writeValue(n),r&&t.viewToModelUpdate(n)};i.registerOnChange(e),t._registerOnDestroy(()=>{i._unregisterOnChange(e)})}function Du(i,t){i==null,Hs(i,t)}function dg(i,t){return Xa(i,t)}function Us(i,t){if(!i.hasOwnProperty("model"))return!1;let e=i.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function cg(i){return Object.getPrototypeOf(i.constructor)===su}function Mu(i,t){i._syncPendingControls(),t.forEach(e=>{let n=e.control;n.updateOn==="submit"&&n._pendingChange&&(e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1)})}function Ws(i,t){if(!t)return null;Array.isArray(t);let e,n,r;return t.forEach(a=>{a.constructor===wi?e=a:cg(a)?n=a:r=a}),r||n||e||null}function ug(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}var mg={provide:Dt,useExisting:qe(()=>no)},Or=Promise.resolve(),no=(()=>{class i extends Dt{callSetDisabledState;get submitted(){return Y(this.submittedReactive)}_submitted=k(()=>this.submittedReactive());submittedReactive=N(!1);_directives=new Set;form;ngSubmit=new A;options;constructor(e,n,r){super(),this.callSetDisabledState=r,this.form=new qn({},Ls(e),Bs(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Or.then(()=>{let n=this._findContainer(e.path);e.control=n.registerControl(e.name,e.control),Tr(e.control,e,this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Or.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Or.then(()=>{let n=this._findContainer(e.path),r=new qn({});Du(r,e),n.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Or.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){Or.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),Mu(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Ka(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(n){return new(n||i)(re(en,10),re(Fr,10),re(Ei,8))};static \u0275dir=O({type:i,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(n,r){n&1&&F("submit",function(o){return r.onSubmit(o)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ae([mg]),ne]})}return i})();function nu(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}function iu(i){return typeof i=="object"&&i!==null&&Object.keys(i).length===2&&"value"in i&&"disabled"in i}var $e=class extends Cn{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,n){super(js(e),zs(n,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),eo(e)&&(e.nonNullable||e.initialValueIsDefault)&&(iu(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(n=>n(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new Sr(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){nu(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){nu(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){iu(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var pg=i=>i instanceof $e;var hg={provide:Xe,useExisting:qe(()=>Gn)},ru=Promise.resolve(),Gn=(()=>{class i extends Xe{_changeDetectorRef;callSetDisabledState;control=new $e;static ngAcceptInputType_isDisabled;_registered=!1;viewModel;name="";isDisabled;model;options;update=new A;constructor(e,n,r,a,o,s){super(),this._changeDetectorRef=o,this.callSetDisabledState=s,this._parent=e,this._setValidators(n),this._setAsyncValidators(r),this.valueAccessor=Ws(this,a)}ngOnChanges(e){if(this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let n=e.name.previousValue;this.formDirective.removeControl({name:n,path:this._getPath(n)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),Us(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){Tr(this.control,this,this.callSetDisabledState),this.control.updateValueAndValidity({emitEvent:!1})}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){ru.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let n=e.isDisabled.currentValue,r=n!==0&&q(n);ru.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Cu(e,this._parent):[e]}static \u0275fac=function(n){return new(n||i)(re(Dt,9),re(en,10),re(Fr,10),re(ut,10),re(ie,8),re(Ei,8))};static \u0275dir=O({type:i,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[ae([hg]),ne,pe]})}return i})();var g1=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return i})(),fg={provide:ut,useExisting:qe(()=>gg),multi:!0},gg=(()=>{class i extends su{writeValue(e){let n=e??"";this.setProperty("value",n)}registerOnChange(e){this.onChange=n=>{e(n==""?null:parseFloat(n))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,selectors:[["input","type","number","formControlName",""],["input","type","number","formControl",""],["input","type","number","ngModel",""]],hostBindings:function(n,r){n&1&&F("input",function(o){return r.onChange(o.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[ae([fg]),ne]})}return i})();var Ja=class extends Cn{constructor(t,e,n){super(js(e),zs(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(t){return this.controls[this._adjustIndex(t)]}push(t,e={}){Array.isArray(t)?t.forEach(n=>{this.controls.push(n),this._registerControl(n)}):(this.controls.push(t),this._registerControl(t)),this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}insert(t,e,n={}){this.controls.splice(t,0,e),this._registerControl(e),this.updateValueAndValidity({emitEvent:n.emitEvent})}removeAt(t,e={}){let n=this._adjustIndex(t);n<0&&(n=0),this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),this.controls.splice(n,1),this.updateValueAndValidity({emitEvent:e.emitEvent})}setControl(t,e,n={}){let r=this._adjustIndex(t);r<0&&(r=0),this.controls[r]&&this.controls[r]._registerOnCollectionChange(()=>{}),this.controls.splice(r,1),e&&(this.controls.splice(r,0,e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(t,e={}){yu(this,!1,t),t.forEach((n,r)=>{vu(this,!1,r),this.at(r).setValue(n,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)}patchValue(t,e={}){t!=null&&(t.forEach((n,r)=>{this.at(r)&&this.at(r).patchValue(n,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t=[],e={}){this._forEachChild((n,r)=>{n.reset(t[r],G(f({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Sr(this))}getRawValue(){return this.controls.map(t=>t.getRawValue())}clear(t={}){this.controls.length<1||(this._forEachChild(e=>e._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:t.emitEvent}))}_adjustIndex(t){return t<0?t+this.length:t}_syncPendingControls(){let t=this.controls.reduce((e,n)=>n._syncPendingControls()?!0:e,!1);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){this.controls.forEach((e,n)=>{t(e,n)})}_updateValue(){this.value=this.controls.filter(t=>t.enabled||this.disabled).map(t=>t.value)}_anyControls(t){return this.controls.some(e=>e.enabled&&t(e))}_setUpControls(){this._forEachChild(t=>this._registerControl(t))}_allControlsDisabled(){for(let t of this.controls)if(t.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(t){t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)}_find(t){return this.at(t)??null}};var _g=(()=>{class i extends Dt{callSetDisabledState;get submitted(){return Y(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=k(()=>this._submittedReactive());_submittedReactive=N(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),e.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Xa(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);return Tr(n,e,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){Za(e.control||null,e,!1),ug(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Mu(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Ka(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,r=this.form.get(e.path);n!==r&&(Za(n||null,e),pg(r)&&(Tr(r,e,this.callSetDisabledState),e.control=r))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);Du(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&dg(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Hs(this.form,this),this._oldForm&&Xa(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(n){return new(n||i)(re(en,10),re(Fr,10),re(Ei,8))};static \u0275dir=O({type:i,features:[ne,pe]})}return i})();var Ys=new M(""),bg={provide:Xe,useExisting:qe(()=>tt)},tt=(()=>{class i extends Xe{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new A;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,r,a,o){super(),this._ngModelWarningConfig=a,this.callSetDisabledState=o,this._setValidators(e),this._setAsyncValidators(n),this.valueAccessor=Ws(this,r)}ngOnChanges(e){if(this._isControlChanged(e)){let n=e.form.previousValue;n&&Za(n,this,!1),Tr(this.form,this,this.callSetDisabledState),this.form.updateValueAndValidity({emitEvent:!1})}Us(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&Za(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return e.hasOwnProperty("form")}static \u0275fac=function(n){return new(n||i)(re(en,10),re(Fr,10),re(ut,10),re(Ys,8),re(Ei,8))};static \u0275dir=O({type:i,selectors:[["","formControl",""]],inputs:{form:[0,"formControl","form"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},exportAs:["ngForm"],standalone:!1,features:[ae([bg]),ne,pe]})}return i})();var vg={provide:Xe,useExisting:qe(()=>qs)},qs=(()=>{class i extends Xe{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new A;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,r,a,o){super(),this._ngModelWarningConfig=o,this._parent=e,this._setValidators(n),this._setAsyncValidators(r),this.valueAccessor=Ws(this,a)}ngOnChanges(e){this._added||this._setUpControl(),Us(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return Cu(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}static \u0275fac=function(n){return new(n||i)(re(Dt,13),re(en,10),re(Fr,10),re(ut,10),re(Ys,8))};static \u0275dir=O({type:i,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[ae([vg]),ne,pe]})}return i})();var yg={provide:Dt,useExisting:qe(()=>io)},io=(()=>{class i extends _g{form=null;ngSubmit=new A;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,selectors:[["","formGroup",""]],hostBindings:function(n,r){n&1&&F("submit",function(o){return r.onSubmit(o)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ae([yg]),ne]})}return i})();function Cg(i){return typeof i=="number"?i:parseInt(i,10)}var wu=(()=>{class i{_validator=Wa;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(n),this._validator=this._enabled?this.createValidator(n):Wa,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,features:[pe]})}return i})();var xg={provide:en,useExisting:qe(()=>mt),multi:!0};var mt=(()=>{class i extends wu{required;inputName="required";normalizeInput=q;createValidator=e=>lu;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(n,r){n&2&&B("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[ae([xg]),ne]})}return i})();var Dg={provide:en,useExisting:qe(()=>Mg),multi:!0},Mg=(()=>{class i extends wu{maxlength;inputName="maxlength";normalizeInput=e=>Cg(e);createValidator=e=>du(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275dir=O({type:i,selectors:[["","maxlength","","formControlName",""],["","maxlength","","formControl",""],["","maxlength","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&B("maxlength",r._enabled?r.maxlength:null)},inputs:{maxlength:"maxlength"},standalone:!1,features:[ae([Dg]),ne]})}return i})();var Eu=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({})}return i})();function au(i){return!!i&&(i.asyncValidators!==void 0||i.validators!==void 0||i.updateOn!==void 0)}var _1=(()=>{class i{useNonNullable=!1;get nonNullable(){let e=new i;return e.useNonNullable=!0,e}group(e,n=null){let r=this._reduceControls(e),a={};return au(n)?a=n:n!==null&&(a.validators=n.validator,a.asyncValidators=n.asyncValidator),new qn(r,a)}record(e,n=null){let r=this._reduceControls(e);return new Vs(r,n)}control(e,n,r){let a={};return this.useNonNullable?(au(n)?a=n:(a.validators=n,a.asyncValidators=r),new $e(e,G(f({},a),{nonNullable:!0}))):new $e(e,n,r)}array(e,n,r){let a=e.map(o=>this._createControl(o));return new Ja(a,n,r)}_reduceControls(e){let n={};return Object.keys(e).forEach(r=>{n[r]=this._createControl(e[r])}),n}_createControl(e){if(e instanceof $e)return e;if(e instanceof Cn)return e;if(Array.isArray(e)){let n=e[0],r=e.length>1?e[1]:null,a=e.length>2?e[2]:null;return this.control(n,r,a)}else return this.control(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var xn=(()=>{class i{static withConfig(e){return{ngModule:i,providers:[{provide:Ei,useValue:e.callSetDisabledState??to}]}}static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[Eu]})}return i})(),it=(()=>{class i{static withConfig(e){return{ngModule:i,providers:[{provide:Ys,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:Ei,useValue:e.callSetDisabledState??to}]}}static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[Eu]})}return i})();var wg=["*"],rt=class i{constructor(){this.color=C("danger");this.icon=C("exclamation-point");this.decoration=C("default");this.classes=k(()=>{let t=this.decoration();switch(t){case"light":return[t,"hgap-2"];case"small":return[t,"hgap-1"];default:return[t,"hgap-2","py-2","px-4"]}})}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-information-bloc"]],hostVars:2,hostBindings:function(e,n){e&2&&fe(n.color())},inputs:{color:[1,"color"],icon:[1,"icon"],decoration:[1,"decoration"]},ngContentSelectors:wg,decls:4,vars:5,consts:[[1,"style"],["aria-hidden","true"],[1,"message"]],template:function(e,n){e&1&&(ve(),le(0,"div",0),Pe(1,"i",1),le(2,"div",2),W(3),he()()),e&2&&(fe(n.classes()),c(),fe(ha("vitamui-icon vitamui-icon-",n.icon())))},styles:["h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], h5[_ngcontent-%COMP%]{color:var(--vitamui-grey-900);margin:10px 0}h1.primary[_ngcontent-%COMP%], h2.primary[_ngcontent-%COMP%], h3.primary[_ngcontent-%COMP%], h4.primary[_ngcontent-%COMP%], h5.primary[_ngcontent-%COMP%]{color:var(--vitamui-primary)}h1.secondary[_ngcontent-%COMP%], h2.secondary[_ngcontent-%COMP%], h3.secondary[_ngcontent-%COMP%], h4.secondary[_ngcontent-%COMP%], h5.secondary[_ngcontent-%COMP%]{color:var(--vitamui-secondary)}h1.tertiary[_ngcontent-%COMP%], h2.tertiary[_ngcontent-%COMP%], h3.tertiary[_ngcontent-%COMP%], h4.tertiary[_ngcontent-%COMP%], h5.tertiary[_ngcontent-%COMP%]{color:var(--vitamui-tertiary)}h1.success[_ngcontent-%COMP%], h2.success[_ngcontent-%COMP%], h3.success[_ngcontent-%COMP%], h4.success[_ngcontent-%COMP%], h5.success[_ngcontent-%COMP%]{color:var(--vitamui-green)}h1.warning[_ngcontent-%COMP%], h2.warning[_ngcontent-%COMP%], h3.warning[_ngcontent-%COMP%], h4.warning[_ngcontent-%COMP%], h5.warning[_ngcontent-%COMP%]{color:var(--vitamui-orange)}h1.danger[_ngcontent-%COMP%], h2.danger[_ngcontent-%COMP%], h3.danger[_ngcontent-%COMP%], h4.danger[_ngcontent-%COMP%], h5.danger[_ngcontent-%COMP%]{color:var(--vitamui-red)}h1.light[_ngcontent-%COMP%], h2.light[_ngcontent-%COMP%], h3.light[_ngcontent-%COMP%], h4.light[_ngcontent-%COMP%], h5.light[_ngcontent-%COMP%]{color:var(--vitamui-grey-600)}h1[_ngcontent-%COMP%]{font-size:96px;line-height:112px;font-weight:800;letter-spacing:-1px}h2[_ngcontent-%COMP%]{font-size:60px;line-height:72px;font-weight:900;letter-spacing:-1px}h3[_ngcontent-%COMP%]{font-size:42px;line-height:56px;font-weight:800;letter-spacing:-.5px}h4[_ngcontent-%COMP%]{font-size:30px;line-height:36px;font-weight:700;letter-spacing:-.5px}h5[_ngcontent-%COMP%]{font-size:24px;line-height:32px;font-weight:800;letter-spacing:-.5px}.text[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-family:Mulish,sans-serif;color:var(--vitamui-grey-900);font-weight:400;font-style:inherit}.text.large[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .large.message[_ngcontent-%COMP%]{font-size:20px;line-height:28px}.text.medium[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .medium.message[_ngcontent-%COMP%]{font-size:16px;line-height:24px}.text.normal[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-size:14px;line-height:22px}.text.caption[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .caption.message[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-size:12px;line-height:16px}.text.subcaption[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .subcaption.message[_ngcontent-%COMP%]{font-size:9px;line-height:13px}.text.bold[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .bold.message[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.light[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-weight:700}.text.link[_ngcontent-%COMP%]:not(.btn), [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .link.message[_ngcontent-%COMP%]:not(.btn){text-decoration:underline;cursor:pointer}.text.uppercase[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .uppercase.message[_ngcontent-%COMP%]{text-transform:uppercase}.text.break[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .break.message[_ngcontent-%COMP%]{overflow-wrap:break-word}.text.primary[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .primary.message[_ngcontent-%COMP%]{color:var(--vitamui-primary)}.text.secondary[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .secondary.message[_ngcontent-%COMP%]{color:var(--vitamui-secondary)}.text.tertiary[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .tertiary.message[_ngcontent-%COMP%]{color:var(--vitamui-tertiary)}.text.success[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .success.message[_ngcontent-%COMP%]{color:var(--vitamui-green)}.text.warning[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .warning.message[_ngcontent-%COMP%]{color:var(--vitamui-orange)}.text.danger[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .danger.message[_ngcontent-%COMP%]{color:var(--vitamui-red)}.text.light[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .light.message[_ngcontent-%COMP%]{color:var(--vitamui-grey-600)}.no-wrap[_ngcontent-%COMP%]{white-space:nowrap!important}.text-ellipsis[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;word-break:break-word;white-space:normal}.text-ellipsis.break-all[_ngcontent-%COMP%]{word-break:break-all}[_nghost-%COMP%]{display:block}.primary[_nghost-%COMP%]{--color: var(--vitamui-primary);--background-color: var(--vitamui-primary-50)}.secondary[_nghost-%COMP%]{--color: var(--vitamui-secondary);--background-color: var(--vitamui-secondary-50)}.danger[_nghost-%COMP%]{--color: var(--vitamui-red);--background-color: var(--vitamui-red-50)}.success[_nghost-%COMP%]{--color: var(--vitamui-green);--background-color: var(--vitamui-green-50)}.warning[_nghost-%COMP%]{--color: var(--vitamui-orange);--background-color: var(--vitamui-orange-50)}.neutral[_nghost-%COMP%]{--color: var(--vitamui-grey);--message-color: var(--vitamui-grey-700);--background-color: var(--vitamui-grey-50)}[_nghost-%COMP%]   .style[_ngcontent-%COMP%]{border-radius:10px;background-color:var(--background-color)}[_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .vitamui-icon[_ngcontent-%COMP%]{color:var(--color);font-size:20px}[_nghost-%COMP%]   .style.bordered[_ngcontent-%COMP%]{outline:1px solid var(--color);outline-offset:-1px}[_nghost-%COMP%]   .style.light[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]{background-color:transparent;align-items:flex-start}[_nghost-%COMP%]   .style.light[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{color:var(--message-color, var(--color))}[_nghost-%COMP%]   .style.light[_ngcontent-%COMP%]   .vitamui-icon[_ngcontent-%COMP%]{font-size:24px}[_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]   .vitamui-icon[_ngcontent-%COMP%]{font-size:14px;line-height:14px}"]})}};var Gs=0;function Eg(){return Gs}function Mn(i,t){return(...e)=>{try{return Gs=t,i(...e)}finally{Gs=0}}}function kg(i){return!i}function ku(i){return i}function Vt(i){return Array.isArray(i)}function ki(i){return(typeof i=="object"||typeof i=="function")&&i!=null}var wn=Symbol(),uo=Symbol(),Vr=class{predicates;fns=[];constructor(t){this.predicates=t}push(t){this.fns.push(Ou(this.predicates,t))}mergeIn(t){let e=this.predicates?t.fns.map(n=>Ou(this.predicates,n)):t.fns;this.fns.push(...e)}},ao=class extends Vr{get defaultValue(){return!1}compute(t){return this.fns.some(e=>{let n=e(t);return n&&n!==uo})}},Oi=class i extends Vr{ignore;static ignoreNull(t){return new i(t,e=>e===null)}constructor(t,e){super(t),this.ignore=e}get defaultValue(){return[]}compute(t){return this.fns.reduce((e,n)=>{let r=n(t);return r===void 0||r===uo?e:Vt(r)?[...e,...this.ignore?r.filter(a=>!this.ignore(a)):r]:this.ignore&&this.ignore(r)?e:[...e,r]},[])}},$s=class extends Oi{constructor(t){super(t,void 0)}},Ks=class extends Vr{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(t,e){super(t),this.key=e}compute(t){if(this.fns.length===0)return this.key.reducer.getInitial();let e=this.key.reducer.getInitial();for(let n=0;n<this.fns.length;n++){let r=this.fns[n](t);r!==uo&&(e=this.key.reducer.reduce(e,r))}return e}};function Ou(i,t){return i.length===0?t:e=>{for(let n of i){let r=e.stateOf(n.path),a=Y(r.structure.pathKeys).length-n.depth;for(let o=0;o<a;o++)r=r.structure.parent;if(!n.fn(r.context))return uo}return t(e)}}var Ii=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=new Map;constructor(t){this.predicates=t,this.hidden=new ao(t),this.disabledReasons=new $s(t),this.readonly=new ao(t),this.syncErrors=Oi.ignoreNull(t),this.syncTreeErrors=Oi.ignoreNull(t),this.asyncErrors=Oi.ignoreNull(t)}hasMetadata(t){return this.metadata.has(t)}getMetadataKeys(){return this.metadata.keys()}getMetadata(t){return this.metadata.has(t)||this.metadata.set(t,new Ks(this.predicates,t)),this.metadata.get(t)}mergeIn(t){this.hidden.mergeIn(t.hidden),this.disabledReasons.mergeIn(t.disabledReasons),this.readonly.mergeIn(t.readonly),this.syncErrors.mergeIn(t.syncErrors),this.syncTreeErrors.mergeIn(t.syncTreeErrors),this.asyncErrors.mergeIn(t.asyncErrors);for(let e of t.getMetadataKeys()){let n=t.metadata.get(e);this.getMetadata(e).mergeIn(n)}}},oo=class{depth;constructor(t){this.depth=t}build(){return new so(this,[],0)}},Ai=class i extends oo{constructor(t){super(t)}current;all=[];addHiddenRule(t){this.getCurrent().addHiddenRule(t)}addDisabledReasonRule(t){this.getCurrent().addDisabledReasonRule(t)}addReadonlyRule(t){this.getCurrent().addReadonlyRule(t)}addSyncErrorRule(t){this.getCurrent().addSyncErrorRule(t)}addSyncTreeErrorRule(t){this.getCurrent().addSyncTreeErrorRule(t)}addAsyncErrorRule(t){this.getCurrent().addAsyncErrorRule(t)}addMetadataRule(t,e){this.getCurrent().addMetadataRule(t,e)}getChild(t){if(t===wn){let e=this.getCurrent().children;e.size>(e.has(wn)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(t)}hasLogic(t){return this===t?!0:this.all.some(({builder:e})=>e.hasLogic(t))}mergeIn(t,e){e?this.all.push({builder:t,predicate:{fn:Mn(e.fn,this.depth),path:e.path}}):this.all.push({builder:t}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new Rr(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new i(0)}},Rr=class extends oo{logic=new Ii([]);children=new Map;constructor(t){super(t)}addHiddenRule(t){this.logic.hidden.push(Mn(t,this.depth))}addDisabledReasonRule(t){this.logic.disabledReasons.push(Mn(t,this.depth))}addReadonlyRule(t){this.logic.readonly.push(Mn(t,this.depth))}addSyncErrorRule(t){this.logic.syncErrors.push(Mn(t,this.depth))}addSyncTreeErrorRule(t){this.logic.syncTreeErrors.push(Mn(t,this.depth))}addAsyncErrorRule(t){this.logic.asyncErrors.push(Mn(t,this.depth))}addMetadataRule(t,e){this.logic.getMetadata(t).push(Mn(e,this.depth))}getChild(t){return this.children.has(t)||this.children.set(t,new Ai(this.depth+1)),this.children.get(t)}hasLogic(t){return this===t}},so=class i{builder;predicates;depth;logic;constructor(t,e,n){this.builder=t,this.predicates=e,this.depth=n,this.logic=t?Og(t,e,n):new Ii([])}getChild(t){let e=this.builder?Su(this.builder,t):[];if(e.length===0)return new i(void 0,[],this.depth+1);if(e.length===1){let{builder:n,predicates:r}=e[0];return new i(n,[...this.predicates,...r.map(a=>Qs(a,this.depth))],this.depth+1)}else{let n=e.map(({builder:r,predicates:a})=>new i(r,[...this.predicates,...a.map(o=>Qs(o,this.depth))],this.depth+1));return new Zs(n)}}hasLogic(t){return this.builder?.hasLogic(t)??!1}},Zs=class i{all;logic;constructor(t){this.all=t,this.logic=new Ii([]);for(let e of t)this.logic.mergeIn(e.logic)}getChild(t){return new i(this.all.flatMap(e=>e.getChild(t)))}hasLogic(t){return this.all.some(e=>e.hasLogic(t))}};function Su(i,t){if(i instanceof Ai)return i.all.flatMap(({builder:e,predicate:n})=>{let r=Su(e,t);return n?r.map(({builder:a,predicates:o})=>({builder:a,predicates:[...o,n]})):r});if(i instanceof Rr)return[...t!==wn&&i.children.has(wn)?[{builder:i.getChild(wn),predicates:[]}]:[],...i.children.has(t)?[{builder:i.getChild(t),predicates:[]}]:[]];throw new we(1909,!1)}function Og(i,t,e){let n=new Ii(t);if(i instanceof Ai){let r=i.all.map(({builder:a,predicate:o})=>new so(a,o?[...t,Qs(o,e)]:t,e));for(let a of r)n.mergeIn(a.logic)}else if(i instanceof Rr)n.mergeIn(i.logic);else throw new we(1909,!1);return n}function Qs(i,t){return G(f({},i),{depth:t})}var Tu=Symbol("PATH"),at=class i{keys;parent;keyInParent;root;children=new Map;fieldPathProxy=new Proxy(this,Ig);logicBuilder;constructor(t,e,n,r){this.keys=t,this.parent=n,this.keyInParent=r,this.root=e??this,n||(this.logicBuilder=Ai.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(t){return this.children.has(t)||this.children.set(t,new i([...this.keys,t],this.root,this,t)),this.children.get(t)}mergeIn(t,e){let n=t.compile();this.builder.mergeIn(n.builder,e)}static unwrapFieldPath(t){return t[Tu]}static newRoot(){return new i([],void 0,void 0,void 0)}},Ig={get(i,t){return t===Tu?i:i.getChild(t).fieldPathProxy}},ro,Pr=new Map,Nr=class i{schemaFn;constructor(t){this.schemaFn=t}compile(){if(Pr.has(this))return Pr.get(this);let t=at.newRoot();Pr.set(this,t);let e=ro;try{ro=t,this.schemaFn(t.fieldPathProxy)}finally{ro=e}return t}static create(t){return t instanceof i?t:new i(t)}static rootCompile(t){try{return Pr.clear(),t===void 0?at.newRoot():t instanceof i?t.compile():new i(t).compile()}finally{Pr.clear()}}};function Ag(i){return i instanceof Nr||typeof i=="function"}function En(i){if(ro!==at.unwrapFieldPath(i).root)throw new we(1908,!1)}function kn(i,t,e){return En(i),at.unwrapFieldPath(i).builder.addMetadataRule(t,e),t}var tn={list(){return{reduce:(i,t)=>t===void 0?i:[...i,t],getInitial:()=>[]}},min(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:Math.min(i,t),getInitial:()=>{}}},max(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:Math.max(i,t),getInitial:()=>{}}},or(){return{reduce:(i,t)=>i||t,getInitial:()=>!1}},and(){return{reduce:(i,t)=>i&&t,getInitial:()=>!0}},override:Sg};function Sg(i){return{reduce:(t,e)=>e,getInitial:()=>i?.()}}var Lr=class{reducer;create;brand;constructor(t,e){this.reducer=t,this.create=e}};function Rt(i){return new Lr(i??tn.override())}function Fu(i,t){return new Lr(t??tn.override(),i)}var sl=Rt(tn.or()),Pu=Rt(tn.max()),Vu=Rt(tn.min()),Ru=Rt(tn.max()),ll=Rt(tn.min()),dl=Rt(tn.list());function Tg(i){return i.errors().length>0?"invalid":i.pending()?"unknown":"valid"}var Xs=class{node;constructor(t){this.node=t}rawSyncTreeErrors=k(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]]);syncErrors=k(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...Fg(this.node.submitState.submissionErrors())]);syncValid=k(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(t,e)=>e&&t.validationState.syncValid(),kg));syncTreeErrors=k(()=>this.rawSyncTreeErrors().filter(t=>t.fieldTree===this.node.fieldTree));rawAsyncErrors=k(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]]);asyncErrors=k(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(t=>t==="pending"||t.fieldTree===this.node.fieldTree));parseErrors=k(()=>this.node.formFieldBindings().flatMap(t=>t.parseErrors()));errors=k(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(t=>t!=="pending")]);errorSummary=k(()=>{let t=this.node.structure.reduceChildren(this.errors(),(e,n)=>[...n,...e.errorSummary()]);return Y(()=>t.sort(Pg)),t});pending=k(()=>this.node.structure.reduceChildren(this.asyncErrors().includes("pending"),(t,e)=>e||t.validationState.asyncErrors().includes("pending")));status=k(()=>{if(this.shouldSkipValidation())return"valid";let t=Tg(this);return this.node.structure.reduceChildren(t,(e,n)=>n==="invalid"||e.validationState.status()==="invalid"?"invalid":n==="unknown"||e.validationState.status()==="unknown"?"unknown":"valid",e=>e==="invalid")});valid=k(()=>this.status()==="valid");invalid=k(()=>this.status()==="invalid");shouldSkipValidation=k(()=>this.node.hidden()||this.node.disabled()||this.node.readonly())};function Fg(i){return i===void 0?[]:Vt(i)?i:[i]}function jr(i,t){if(Vt(i))for(let e of i)e.fieldTree??=t;else i&&(i.fieldTree??=t);return i}function Iu(i){return i.formField?i.formField.element:i.fieldTree().formFieldBindings().reduce((t,e)=>!t||!e.element?t??e.element:t.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e.element:t,void 0)}function Pg(i,t){let e=Iu(i),n=Iu(t);return e===n?0:e===void 0||n===void 0?e===void 0?1:-1:e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var lo=Rt(),Js=class{node;cache=new WeakMap;constructor(t){this.node=t}resolve(t){if(!this.cache.has(t)){let e=k(()=>{let n=at.unwrapFieldPath(t),r=this.node,a=Eg();for(;a>0||!r.structure.logic.hasLogic(n.root.builder);)if(a--,r=r.structure.parent,r===void 0)throw new we(1900,!1);for(let o of n.keys)if(r=r.structure.getChild(o),r===void 0)throw new we(1901,!1);return r.fieldTree});this.cache.set(t,e)}return this.cache.get(t)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=k(()=>{let t=this.key();if(!Vt(Y(this.node.structure.parent.value)))throw new we(1906,!1);return Number(t)});fieldTreeOf=t=>this.resolve(t);stateOf=t=>this.resolve(t)();valueOf=t=>{let e=this.resolve(t)().value();if(e instanceof Cn)throw new we(1907,!1);return e}},el=class{node;metadata=new Map;constructor(t){this.node=t;for(let e of this.node.logicNode.logic.getMetadataKeys())if(e.create){let n=this.node.logicNode.logic.getMetadata(e),r=Y(()=>lr(this.node.structure.injector,()=>e.create(k(()=>n.compute(this.node.context)))));this.metadata.set(e,r)}}get(t){if(this.has(t)&&!this.metadata.has(t)){if(t.create)throw new we(1912,!1);let e=this.node.logicNode.logic.getMetadata(t);this.metadata.set(t,k(()=>e.compute(this.node.context)))}return this.metadata.get(t)}has(t){return this.node.logicNode.logic.hasMetadata(t)}},Vg={get(i,t,e){let n=i(),r=n.structure.getChild(t);if(r!==void 0)return r.fieldTree;let a=Y(n.value);if(Vt(a)){if(t==="length")return n.value().length;if(t===Symbol.iterator)return()=>(n.value(),Array.prototype[Symbol.iterator].apply(n.fieldTree))}if(ki(a)&&t===Symbol.iterator)return function*(){for(let o in e)yield[o,e[o]]}},getOwnPropertyDescriptor(i,t){let e=Y(i().value),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&!n.configurable&&(n.configurable=!0),n},ownKeys(i){let t=Y(i().value);return typeof t=="object"&&t!==null?Reflect.ownKeys(t):[]}};function Rg(i,t){let e=k(()=>i()[t()]);return e[Qo]=i[Qo],e.set=n=>{i.update(r=>Ng(r,n,t()))},e.update=n=>{e.set(n(Y(e)))},e.asReadonly=()=>e,e}function Ng(i,t,e){if(Vt(i)){let n=[...i];return n[e]=t,n}else return G(f({},i),{[e]:t})}var co=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;get injector(){return this._injector??=U.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(t,e,n){this.logic=t,this.node=e,this.createChildNode=n}children(){let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>Y(e.reader))}getChild(t){let e=t.toString(),n=Y(this.childrenMap)?.byPropertyKey.get(e)?.reader;return n||(n=this.createReader(e)),n()}reduceChildren(t,e,n){let r=this.childrenMap();if(!r)return t;let a=t;for(let o of r.byPropertyKey.values()){if(n?.(a))break;a=e(Y(o.reader),a)}return a}destroy(){this.injector.destroy()}createKeyInParent(t,e,n){if(t.kind==="root")return Nu;if(e===void 0){let r=n;return k(()=>{if(this.parent.structure.getChild(r)!==this.node)throw new we(-1902,!1);return r})}else{let r=n;return k(()=>{let a=this.parent.structure.value();if(!Vt(a))throw new we(1903,!1);let o=a[r];if(ki(o)&&o.hasOwnProperty(this.parent.structure.identitySymbol)&&o[this.parent.structure.identitySymbol]===e)return r;for(let s=0;s<a.length;s++){let d=a[s];if(ki(d)&&d.hasOwnProperty(this.parent.structure.identitySymbol)&&d[this.parent.structure.identitySymbol]===e)return r=s.toString()}throw new we(1904,!1)})}}createChildrenMap(){return Ut({source:this.value,computation:(t,e)=>{if(!ki(t))return;let n=e?.value??{byPropertyKey:new Map},r,a=Vt(t);n!==void 0&&(a?r=Bg(n,t,this.identitySymbol):r=jg(n,t));for(let o of Object.keys(t)){let s,d=t[o];if(d===void 0){n.byPropertyKey.has(o)&&(r??=f({},n),r.byPropertyKey.delete(o));continue}a&&ki(d)&&!Vt(d)&&(s=d[this.identitySymbol]??=Symbol(""));let u;s&&(n.byTrackingKey?.has(s)||(r??=f({},n),r.byTrackingKey??=new Map,r.byTrackingKey.set(s,this.createChildNode(o,s,a))),u=(r??n).byTrackingKey.get(s));let y=n.byPropertyKey.get(o);y===void 0?(r??=f({},n),r.byPropertyKey.set(o,{reader:this.createReader(o),node:u??this.createChildNode(o,s,a)})):u&&u!==y.node&&(r??=f({},n),y.node=u)}return r??n}})}createReader(t){return k(()=>this.childrenMap()?.byPropertyKey.get(t)?.node)}},tl=class extends co{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return Lg}get keyInParent(){return Nu}childrenMap;constructor(t,e,n,r,a){super(e,t,a),this.fieldManager=n,this.value=r,this.childrenMap=this.createChildrenMap()}},nl=class extends co{logic;parent;root;pathKeys;keyInParent;value;childrenMap;get fieldManager(){return this.root.structure.fieldManager}constructor(t,e,n,r,a,o){super(e,t,o),this.logic=e,this.parent=n,this.root=this.parent.structure.root,this.keyInParent=this.createKeyInParent({kind:"child",parent:n,pathNode:void 0,logic:e,initialKeyInParent:a,identityInParent:r,fieldAdapter:void 0},r,a),this.pathKeys=k(()=>[...n.structure.pathKeys(),this.keyInParent()]),this.value=Rg(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var Lg=k(()=>[]),Nu=k(()=>{throw new we(1905,!1)});function Bg(i,t,e){let n,r=new Set(i.byPropertyKey.keys()),a=new Set(i.byTrackingKey?.keys());for(let o=0;o<t.length;o++){let s=t[o];r.delete(o.toString()),ki(s)&&s.hasOwnProperty(e)&&a.delete(s[e])}if(r.size>0){n??=f({},i);for(let o of r)n.byPropertyKey.delete(o)}if(a.size>0){n??=f({},i);for(let o of a)n.byTrackingKey?.delete(o)}return n}function jg(i,t){let e;for(let n of i.byPropertyKey.keys())t.hasOwnProperty(n)||(e??=f({},i),e.byPropertyKey.delete(n));return e}var il=class{node;selfSubmitting=N(!1);submissionErrors;constructor(t){this.node=t,this.submissionErrors=Ut({source:this.node.structure.value,computation:()=>[]})}submitting=k(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))},Br=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new Js(this)}fieldProxy=new Proxy(()=>this,Vg);pathNode;constructor(t){this.pathNode=t.pathNode,this.fieldAdapter=t.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,t),this.validationState=this.fieldAdapter.createValidationState(this,t),this.nodeState=this.fieldAdapter.createNodeState(this,t),this.metadataState=new el(this),this.submitState=new il(this),this.controlValue=this.controlValueSignal()}focusBoundControl(t){this.getBindingForFocus()?.focus(t)}getBindingForFocus(){let t=this.formFieldBindings().filter(e=>e.focus!==void 0).reduce(Au,void 0);return t||this.structure.children().map(e=>e.getBindingForFocus()).reduce(Au,void 0)}pendingSync=Ut({source:()=>this.value(),computation:(t,e)=>{e?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){return this.metadata(Vu)}get maxLength(){return this.metadata(ll)}get min(){return this.metadata(Pu)}get minLength(){return this.metadata(Ru)}get pattern(){return this.metadata(dl)??zg}get required(){return this.metadata(sl)??Hg}metadata(t){return this.metadataState.get(t)}hasMetadata(t){return this.metadataState.has(t)}markAsTouched(){Y(()=>{this.nodeState.markAsTouched(),this.flushSync()})}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(t){Y(()=>this._reset(t))}_reset(t){t!==void 0&&this.value.set(t),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let e of this.structure.children())e._reset()}controlValueSignal(){let t=Ut(this.value),{set:e,update:n}=t;return t.set=r=>{e(r),this.markAsDirty(),this.debounceSync()},t.update=r=>{n(r),this.markAsDirty(),this.debounceSync()},t}sync(){this.value.set(this.controlValue())}flushSync(){let t=this.pendingSync();t&&!t.signal.aborted&&(t.abort(),this.sync())}async debounceSync(){let t=Y(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(t){let e=new AbortController,n=t(e.signal);if(n&&(this.pendingSync.set(e),await n,e.signal.aborted))return}this.sync()}static newRoot(t,e,n,r){return r.newRoot(t,e,n,r)}createStructure(t){return t.kind==="root"?new tl(this,t.logic,t.fieldManager,t.value,this.newChild.bind(this)):new nl(this,t.logic,t.parent,t.identityInParent,t.initialKeyInParent,this.newChild.bind(this))}newChild(t,e,n){let r,a;return n?(r=this.pathNode.getChild(wn),a=this.structure.logic.getChild(wn)):(r=this.pathNode.getChild(t),a=this.structure.logic.getChild(t)),this.fieldAdapter.newChild({kind:"child",parent:this,pathNode:r,logic:a,initialKeyInParent:t,identityInParent:e,fieldAdapter:this.fieldAdapter})}},zg=k(()=>[]),Hg=k(()=>!1);function Au(i,t){return i?t&&i.element.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t:i:t}var rl=class{node;selfTouched=N(!1);selfDirty=N(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=N([]);constructor(t){this.node=t}dirty=k(()=>{let t=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.dirty(),ku)});touched=k(()=>{let t=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.touched(),ku)});disabledReasons=k(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)]);disabled=k(()=>!!this.disabledReasons().length);readonly=k(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=k(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=k(()=>{let t=this.node.structure.parent;return t?`${t.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=k(()=>{if(this.node.logicNode.logic.hasMetadata(lo)){let e=this.node.logicNode.logic.getMetadata(lo).compute(this.node.context);if(e)return n=>e(this.node.context,n)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=k(()=>this.hidden()||this.disabled()||this.readonly())},al=class{newRoot(t,e,n,r){return new Br({kind:"root",fieldManager:t,value:e,pathNode:n,logic:n.builder.build(),fieldAdapter:r})}newChild(t){return new Br(t)}createNodeState(t){return new rl(t)}createValidationState(t){return new Xs(t)}createStructure(t,e){return t.createStructure(e)}},ol=class{injector;rootName;submitOptions;constructor(t,e,n){this.injector=t,this.rootName=e??`${this.injector.get(oa)}.form${Ug++}`,this.submitOptions=n}structures=new Set;createFieldManagementEffect(t){zt(()=>{let e=new Set;this.markStructuresLive(t,e);for(let n of this.structures)e.has(n)||(this.structures.delete(n),Y(()=>n.destroy()))},{injector:this.injector})}markStructuresLive(t,e){e.add(t);for(let n of t.children())this.markStructuresLive(n.structure,e)}},Ug=0;function Wg(i){let t,e,n;return i.length===3?[t,e,n]=i:i.length===2?Ag(i[1])?[t,e]=i:[t,n]=i:[t]=i,[t,e,n]}function Yg(...i){let[t,e,n]=Wg(i),r=n?.injector??l(U),a=lr(r,()=>Nr.rootCompile(e)),o=new ol(r,n?.name,n?.submission),s=n?.adapter??new al,d=Br.newRoot(o,t,a,s);return o.createFieldManagementEffect(d.structure),d.fieldTree}function qg(i,t){En(i);let e=at.unwrapFieldPath(i).getChild(wn).fieldPathProxy;Lu(e,t)}function Lu(i,t){En(i),at.unwrapFieldPath(i).mergeIn(Nr.create(t))}async function Bu(i,t){let e=Y(i);if(Y(e.submitState.submitting))return!1;let n=t===void 0?e.structure.root.fieldProxy:i,r={root:e.structure.root.fieldProxy,submitted:i};t=typeof t=="function"?{action:t}:t??e.structure.fieldManager.submitOptions;let a=t?.action;if(!a)throw new we(1915,!1);let o=t?.onInvalid,s=t?.ignoreValidators??"pending",d=!0;Y(()=>{ju(e),s==="none"?d=e.valid():s==="pending"&&(d=!e.invalid())});try{if(d){e.submitState.selfSubmitting.set(!0);let u=await Y(()=>a?.(n,r));return u&&Gg(e,u),!u||Vt(u)&&u.length===0}else Y(()=>o?.(n,r));return!1}finally{e.submitState.selfSubmitting.set(!1)}}function ju(i){if(!i.validationState.shouldSkipValidation()){i.markAsTouched();for(let t of i.structure.children())ju(t)}}function Gg(i,t){Vt(t)||(t=[t]);let e=new Map;for(let n of t){let r=jr(n,i.fieldTree),a=r.fieldTree(),o=e.get(a);o||(o=[],e.set(a,o)),o.push(r)}for(let[n,r]of e)n.submitState.submissionErrors.set(r)}var Si=class{kind="compat";control;fieldTree;context;message;constructor({context:t,kind:e,control:n}){this.context=t,this.kind=e,this.control=n}};function zu(i){if(i.length===0)return null;let t={};for(let e of i)t[e.kind]=e instanceof Si?e.context:e;return t}var Wu=new M("");function N1(i){return[{provide:Wu,useValue:i}]}function L1(i,t){En(i),at.unwrapFieldPath(i).builder.addDisabledReasonRule(n=>{let r=!0;return typeof t=="string"?r=t:t&&(r=t(n)),typeof r=="string"?{fieldTree:n.fieldTree,message:r}:r?{fieldTree:n.fieldTree}:void 0})}function $g(i){let t=i;return typeof t.length=="number"?t.length:t.size}function On(i,t){return i instanceof Function?i(t):i}function mo(i){return typeof i=="number"?isNaN(i):i===""||i===!1||i==null}function Hu(i){return i===void 0?[]:Array.isArray(i)?i:[i]}function po(i,t){En(i),at.unwrapFieldPath(i).builder.addSyncErrorRule(n=>jr(t(n),n.fieldTree))}function Kg(i){return new cl(i)}function Zg(i,t){return new ul(i,t)}function Qg(i,t){return new ml(i,t)}function Xg(i){return new pl(i)}var $n=class{__brand=void 0;kind="";fieldTree;message;constructor(t){t&&Object.assign(this,t)}},cl=class extends $n{kind="required"};var ul=class extends $n{maxLength;kind="maxLength";constructor(t,e){super(e),this.maxLength=t}},ml=class extends $n{pattern;kind="pattern";constructor(t,e){super(e),this.pattern=t}},pl=class extends $n{kind="email"},hl=class extends $n{kind="parse"};var Jg=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;function B1(i,t){po(i,e=>{if(!mo(e.value())&&!Jg.test(e.value()))return t?.error?On(t.error,e):Xg({message:On(t?.message,e)})})}function j1(i,t,e){let n=kn(i,Rt(),r=>typeof t=="number"?t:t(r));kn(i,ll,({state:r})=>r.metadata(n)()),po(i,r=>{if(mo(r.value()))return;let a=r.state.metadata(n)();if(a!==void 0&&$g(r.value())>a)return e?.error?On(e.error,r):Zg(a,{message:On(e?.message,r)})})}function z1(i,t,e){let n=kn(i,Rt(),r=>t instanceof RegExp?t:t(r));kn(i,dl,({state:r})=>r.metadata(n)()),po(i,r=>{if(mo(r.value()))return;let a=r.state.metadata(n)();if(a!==void 0&&!a.test(r.value()))return e?.error?On(e.error,r):Qg(a,{message:On(e?.message,r)})})}function H1(i,t){let e=kn(i,Rt(),n=>t?.when?t.when(n):!0);kn(i,sl,({state:n})=>n.metadata(e)()),po(i,n=>{if(n.state.metadata(e)()&&mo(n.value()))return t?.error?On(t.error,n):Kg({message:On(t?.message,n)})})}function U1(i,t){En(i);let e=at.unwrapFieldPath(i),n=Fu(t.factory);kn(i,n,r=>{let o=r.stateOf(i).validationState;if(!(o.shouldSkipValidation()||!o.syncValid()))return t.params(r)}),e.builder.addAsyncErrorRule(r=>{let a=r.state.metadata(n),o;switch(a.status()){case"idle":return;case"loading":case"reloading":return"pending";case"resolved":case"local":return a.hasValue()?(o=t.onSuccess(a.value(),r),jr(o,r.fieldTree)):void 0;case"error":return o=t.onError(a.error(),r),jr(o,r.fieldTree)}})}function W1(i,t){En(i);let e=at.unwrapFieldPath(i),n=e_(t);e.builder.addMetadataRule(lo,()=>n)}function e_(i){return typeof i=="function"?i:i==="blur"?n_():i>0?t_(i):i_}function t_(i){return(t,e)=>new Promise(n=>{let r,a=()=>{clearTimeout(r),n()};r=setTimeout(()=>{e.removeEventListener("abort",a),n()},i),e.addEventListener("abort",a,{once:!0})})}function n_(){return(i,t)=>new Promise(e=>{t.addEventListener("abort",()=>e(),{once:!0})})}function i_(){}var Yu=new M("");function qu(i,t,e){let n=Ut({source:i,computation:()=>[]}),r=a=>{let o=e(a);n.set(Hu(o.error)),o.value!==void 0&&t(o.value),n.set(Hu(o.error))};return{errors:n.asReadonly(),setRawValue:r}}function Gu(i,t){let{parse:e,format:n}=t,r=qu(i,i.set,e),a=l(Yu,{self:!0,optional:!0});a&&a.set(r.errors);let o=Ut(()=>n(i())),s=o;s.parseErrors=r.errors;let d=s.set.bind(s);return s.set=u=>{r.setRawValue(u),d(u)},s.update=u=>{s.set(u(o()))},s}var fl=class{field;constructor(t){this.field=t}control=this;get value(){return this.field().value()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return zu(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return"DISABLED";if(this.field().valid())return"VALID";if(this.field().invalid())return"INVALID";if(this.field().pending())return"PENDING";throw new we(1910,!1)}valueAccessor=null;hasValidator(t){return t===ce.required?this.field().required():!1}updateValueAndValidity(){}},gl={disabled:"disabled",disabledReasons:"disabledReasons",dirty:"dirty",errors:"errors",hidden:"hidden",invalid:"invalid",max:"max",maxLength:"maxLength",min:"min",minLength:"minLength",name:"name",pattern:"pattern",pending:"pending",readonly:"readonly",required:"required",touched:"touched"},r_=(()=>{let i={};for(let t of Object.keys(gl))i[gl[t]]=t;return i})();function _l(i,t){let e=r_[t];return i[e]?.()}var bl=Object.values(gl);function ho(){return{}}function Kn(i,t,e){return i[t]!==e?(i[t]=e,!0):!1}function a_(i){return i.tagName==="INPUT"||i.tagName==="SELECT"||i.tagName==="TEXTAREA"}function o_(i){if(i.tagName!=="INPUT")return!1;let t=i.type;return t==="date"||t==="datetime-local"||t==="month"||t==="number"||t==="range"||t==="time"||t==="week"}function s_(i){return i.tagName==="INPUT"||i.tagName==="TEXTAREA"}function l_(i,t){let e;if(i.validity.badInput)return{error:new hl};switch(i.type){case"checkbox":return{value:i.checked};case"number":case"range":case"datetime-local":if(e=Y(t),typeof e=="number"||e===null)return{value:i.value===""?null:i.valueAsNumber};break;case"date":case"month":case"time":case"week":if(e=Y(t),e===null||e instanceof Date)return{value:i.valueAsDate};if(typeof e=="number")return{value:i.valueAsNumber};break}return{value:i.value}}function d_(i,t){switch(i.type){case"checkbox":i.checked=t;return;case"radio":i.checked=t===i.value;return;case"number":case"range":case"datetime-local":if(typeof t=="number"){Uu(i,t);return}else if(t===null){i.value="";return}break;case"date":case"month":case"time":case"week":if(t===null||t instanceof Date){i.valueAsDate=t;return}else if(typeof t=="number"){Uu(i,t);return}}i.value=t}function Uu(i,t){isNaN(t)?i.value="":i.valueAsNumber=t}function vl(i,t,e,n){switch(e){case"name":i.setAttribute(t,e,n);break;case"disabled":case"readonly":case"required":n?i.setAttribute(t,e,""):i.removeAttribute(t,e);break;case"max":case"min":case"minLength":case"maxLength":n!==void 0?i.setAttribute(t,e,n.toString()):i.removeAttribute(t,e);break}}function c_(i,t){i.listenToCustomControlModel(n=>t.state().controlValue.set(n)),i.listenToCustomControlOutput("touchedChange",()=>t.state().markAsTouched()),t.registerAsBinding(i.customControl);let e=ho();return()=>{let n=t.state(),r=n.controlValue();Kn(e,"controlValue",r)&&i.setCustomControlModelInput(r);for(let a of bl){let o;a==="errors"?o=t.errors():o=_l(n,a),Kn(e,a,o)&&(i.setInputOnDirectives(a,o),t.elementAcceptsNativeProperty(a)&&!i.customControlHasInput(a)&&vl(t.renderer,t.nativeFormElement,a,o))}}}function u_(i,t){t.controlValueAccessor.registerOnChange(n=>t.state().controlValue.set(n)),t.controlValueAccessor.registerOnTouched(()=>t.state().markAsTouched()),t.registerAsBinding();let e=ho();return()=>{let n=t.state(),r=n.value();Kn(e,"controlValue",r)&&Y(()=>t.controlValueAccessor.writeValue(r));for(let a of bl){let o=_l(n,a);if(Kn(e,a,o)){let s=i.setInputOnDirectives(a,o);a==="disabled"&&t.controlValueAccessor.setDisabledState?Y(()=>t.controlValueAccessor.setDisabledState(o)):!s&&t.elementAcceptsNativeProperty(a)&&vl(t.renderer,t.nativeFormElement,a,o)}}}}function m_(i,t,e){if(typeof MutationObserver!="function")return;let n=new MutationObserver(r=>{r.some(a=>p_(a))&&t()});n.observe(i,{attributes:!0,attributeFilter:["value"],characterData:!0,childList:!0,subtree:!0}),e.onDestroy(()=>n.disconnect())}function p_(i){if(i.type==="childList"||i.type==="characterData"){if(i.target instanceof Comment)return!1;for(let t of i.addedNodes)if(!(t instanceof Comment))return!0;for(let t of i.removedNodes)if(!(t instanceof Comment))return!0;return!1}return i.type==="attributes"&&i.target instanceof HTMLOptionElement}function h_(i,t,e){let n=!1,r=t.nativeFormElement,a=qu(()=>t.state().value(),s=>t.state().controlValue.set(s),()=>l_(r,t.state().value));e.set(a.errors),i.listenToDom("input",()=>a.setRawValue(void 0)),i.listenToDom("blur",()=>t.state().markAsTouched()),t.registerAsBinding(),r.tagName==="SELECT"&&m_(r,()=>{n&&(r.value=t.state().controlValue())},t.destroyRef);let o=ho();return()=>{let s=t.state(),d=s.controlValue();Kn(o,"controlValue",d)&&d_(r,d);for(let u of bl){let y=_l(s,u);Kn(o,u,y)&&(i.setInputOnDirectives(u,y),t.elementAcceptsNativeProperty(u)&&vl(t.renderer,r,u,y))}n=!0}}var f_=Symbol(),yl=new M(""),Y1=(()=>{class i{field=C.required({alias:"formField"});renderer=l(Ee);destroyRef=l(Jo);state=k(()=>this.field()());injector=l(U);element=l(L).nativeElement;elementIsNativeFormElement=a_(this.element);elementAcceptsNumericValues=o_(this.element);elementAcceptsTextualValues=s_(this.element);nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=e=>this.element.focus(e);controlValueAccessors=l(ut,{optional:!0,self:!0});config=l(Wu,{optional:!0});parseErrorsSource=N(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new fl(this.state)}parseErrors=k(()=>this.parseErrorsSource()?.().map(e=>G(f({},e),{fieldTree:Y(this.state).fieldTree,formField:this}))??[]);errors=k(()=>this.state().errors().filter(e=>!e.formField||e.formField===this));isFieldBinding=!1;get controlValueAccessor(){return this.controlValueAccessors?.[0]??this.interopNgControl?.valueAccessor??void 0}installClassBindingEffect(){let e=Object.entries(this.config?.classes??{}).map(([r,a])=>[r,k(()=>a(this))]);if(e.length===0)return;let n=ho();_a({write:()=>{for(let[r,a]of e){let o=a();Kn(n,r,o)&&(o?this.renderer.addClass(this.element,r):this.renderer.removeClass(this.element,r))}}},{injector:this.injector})}focus(e){this.focuser(e)}registerAsBinding(e){if(this.isFieldBinding)throw new we(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),e?.focus&&(this.focuser=n=>e.focus(n)),zt(n=>{let r=this.state();r.nodeState.formFieldBindings.update(a=>[...a,this]),n(()=>{r.nodeState.formFieldBindings.update(a=>a.filter(o=>o!==this))})},{injector:this.injector})}[f_];\u0275ngControlCreate(e){if(!e.hasPassThrough)if(this.controlValueAccessor)this.\u0275ngControlUpdate=u_(e,this);else if(e.customControl)this.\u0275ngControlUpdate=c_(e,this);else if(this.elementIsNativeFormElement)this.\u0275ngControlUpdate=h_(e,this,this.parseErrorsSource);else throw new we(1914,!1)}\u0275ngControlUpdate;elementAcceptsNativeProperty(e){if(!this.elementIsNativeFormElement)return!1;switch(e){case"min":case"max":return this.elementAcceptsNumericValues;case"minLength":case"maxLength":return this.elementAcceptsTextualValues;case"disabled":case"required":case"readonly":case"name":return!0;default:return!1}}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","formField",""]],inputs:{field:[1,"formField","field"]},exportAs:["formField"],features:[ae([{provide:yl,useExisting:i},{provide:Xe,useFactory:()=>l(i).interopNgControl},{provide:Yu,useFactory:()=>l(i).parseErrorsSource}]),Pd("formField")]})}return i})(),q1=(()=>{class i{fieldTree=C.required({alias:"formRoot"});onSubmit(e){e.preventDefault(),Bu(this.fieldTree())}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["form","formRoot",""]],hostAttrs:["novalidate",""],hostBindings:function(n,r){n&1&&F("submit",function(o){return r.onSubmit(o)})},inputs:{fieldTree:[1,"formRoot","fieldTree"]}})}return i})();var $u={requiredNotBlank:i=>i.value==null||i.value.trim().length===0?{requiredNotBlank:!0}:null,allowedIdentifier:i=>!i.value||i.value.match("^[a-zA-Z0-9+=@_-]*$")?null:{incorrectIdentifier:!0}};var Q1={"ng-touched":({state:i})=>i().touched(),"ng-untouched":({state:i})=>!i().touched(),"ng-dirty":({state:i})=>i().dirty(),"ng-pristine":({state:i})=>!i().dirty(),"ng-valid":({state:i})=>i().valid(),"ng-invalid":({state:i})=>i().invalid(),"ng-pending":({state:i})=>i().pending()};function fo(i){return i?.length?i.reduce((t,e)=>{if(e instanceof Si)return t[e.kind]=e.context,t;let d=e,{kind:n,fieldTree:r,message:a,formField:o}=d,s=sr(d,["kind","fieldTree","message","formField"]);switch(n){case"maxLength":t.maxlength={requiredLength:s.maxLength};break;case"minLength":t.minlength={requiredLength:s.minLength};break;case"pattern":t.pattern={requiredPattern:String(s.pattern)};break;default:{let u=Object.fromEntries(Object.entries(s).filter(([y,T])=>!y.startsWith("__")&&T!==void 0));t[n]=Object.keys(u).length?u:!0}}return t},{}):null}function Ku(i){return Object.entries(i??{}).map(([t,e])=>e instanceof Object&&!Array.isArray(e)?G(f({},e),{kind:t}):{kind:t})}function Zu(i,t){return Array.isArray(i)&&Array.isArray(t)?i.length===t.length&&i.every((e,n)=>e===t[n]):i===t}var Ti=class i{constructor(t=l(U)){this.#n=l(ie);this.#e=null;this.#i=null;this.#r=N(!1);this.errorMessageMap=C(void 0);this.required=C(void 0,{transform:Ct});this.disabled=C(void 0,{transform:Ct});this.disabledState=Ut(()=>this.disabled());this.change=jd();this.onChange=t=>this.change.emit(t);this.onTouched=()=>{};this.injector=t}#n;#e;#i;#r;#t;ngOnChanges(t){t.required&&this.control&&this.updateValidators(),t.disabled&&this.control&&this.updateDisabled()}setControl(t){return this.control.patchValue(t.value),this.control.addValidators(t._rawValidators),this.control.addAsyncValidators(t._rawAsyncValidators),t.registerOnDisabledChange(e=>e?this.control.disable():this.control.enable()),t.valueChanges.subscribe(e=>this.control.setValue(e)),this.afterControlSet(),this.control}canConfirmInWrapper(){return!!this.control.value}afterControlSet(){}ngOnInit(){let t=this.injector.get(Xe,null,{self:!0,optional:!0});if(t instanceof Gn)this.control=t.control,this.#t=t.control.valueChanges.subscribe(e=>{(t.model!==e||t.viewModel!==e)&&t.viewToModelUpdate(e)});else if(t instanceof tt)this.control=t.control;else if(t instanceof qs){let e=this.injector.get(Dt).control;this.control=e.controls[t.name]}else this.control=new $e,this.#e=this.injector.get(yl,null,{self:!0,optional:!0}),this.#e&&this.bindFormField(this.#e);this.updateValidators(),this.updateDisabled()}ngOnDestroy(){this.#t?.unsubscribe()}registerOnChange(t){this.onChange=e=>{t(e),this.change.emit(e)}}registerOnTouched(t){this.onTouched=t}writeValue(t){}isRequired(){return this.#r()||this.control.hasValidator(ce.required)||this.control.hasValidator($u.requiredNotBlank)}reportErrors(t){this.#i?.set(t)}bindFormField(t){this.#i=lr(this.injector,()=>Gu(N(null),{parse:a=>({error:Ku(a)}),format:()=>null}));let e=null,n=this.control.value,r=null;this.control.addValidators(()=>e),this.#t=this.control.valueChanges.subscribe(a=>{r&&!Zu(a,n)&&!Zu(a,Y(r))&&r.set(a)}),zt(()=>{let a=t.state(),o=a.value(),s=a.disabled(),d=a.touched(),u=a.required(),y=fo(t.errors());Y(()=>{e=y,r=a.controlValue,this.#r.set(u),s!==this.control.disabled&&(s?this.control.disable({emitEvent:!1}):this.control.enable({emitEvent:!1})),n=o,this.control.setValue(o,{emitEvent:!1}),d?this.control.markAsTouched():this.control.markAsUntouched(),this.#n.markForCheck()})},{injector:this.injector})}updateValidators(){let t=this.required();t?this.control.addValidators(ce.required):t===!1&&this.control.removeValidators(ce.required)}updateDisabled(){setTimeout(()=>{let t=this.disabledState();t?this.control.disable():t===!1&&this.control.enable(),this.#n.markForCheck()})}static{this.\u0275fac=function(e){return new(e||i)(re(U))}}static{this.\u0275dir=O({type:i,inputs:{errorMessageMap:[1,"errorMessageMap"],required:[1,"required"],disabled:[1,"disabled"]},outputs:{change:"change"},features:[pe]})}};var Cl=class{_box;_destroyed=new P;_resizeSubject=new P;_resizeObserver;_elementObservables=new Map;constructor(t){this._box=t,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new ti(e=>{let n=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),n.unsubscribe(),this._elementObservables.delete(t)}}).pipe(Me(e=>e.some(n=>n.target===t)),Ad({bufferSize:1,refCount:!0}),_e(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},Qu=(()=>{class i{_cleanupErrorListener;_observers=new Map;_ngZone=l(X);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,n){let r=n?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new Cl(r)),this._observers.get(r).observe(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var g_=["notch"],__=["matFormFieldNotchedOutline",""],b_=["*"],Xu=["iconPrefixContainer"],Ju=["textPrefixContainer"],em=["iconSuffixContainer"],tm=["textSuffixContainer"],v_=["textField"],y_=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],C_=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function x_(i,t){i&1&&v(0,"span",21)}function D_(i,t){if(i&1&&(p(0,"label",20),W(1,1),_(2,x_,1,0,"span",21),h()),i&2){let e=m(2);g("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),B("for",e._control.disableAutomaticLabeling?null:e._control.id),c(2),b(!e.hideRequiredMarker&&e._control.required?2:-1)}}function M_(i,t){if(i&1&&_(0,D_,3,5,"label",20),i&2){let e=m();b(e._hasFloatingLabel()?0:-1)}}function w_(i,t){i&1&&v(0,"div",7)}function E_(i,t){}function k_(i,t){if(i&1&&Se(0,E_,0,0,"ng-template",13),i&2){m(2);let e=Ze(1);g("ngTemplateOutlet",e)}}function O_(i,t){if(i&1&&(p(0,"div",9),_(1,k_,1,1,null,13),h()),i&2){let e=m();g("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),c(),b(e._forceDisplayInfixLabel()?-1:1)}}function I_(i,t){i&1&&(p(0,"div",10,2),W(2,2),h())}function A_(i,t){i&1&&(p(0,"div",11,3),W(2,3),h())}function S_(i,t){}function T_(i,t){if(i&1&&Se(0,S_,0,0,"ng-template",13),i&2){m();let e=Ze(1);g("ngTemplateOutlet",e)}}function F_(i,t){i&1&&(p(0,"div",14,4),W(2,4),h())}function P_(i,t){i&1&&(p(0,"div",15,5),W(2,5),h())}function V_(i,t){i&1&&v(0,"div",16)}function R_(i,t){i&1&&(p(0,"div",18),W(1,6),h())}function N_(i,t){if(i&1&&(p(0,"mat-hint",22),E(1),h()),i&2){let e=m(2);g("id",e._hintLabelId),c(),J(e.hintLabel)}}function L_(i,t){if(i&1&&(p(0,"div",19),_(1,N_,2,2,"mat-hint",22),W(2,7),v(3,"div",23),W(4,8),h()),i&2){let e=m();c(),b(e.hintLabel?1:-1)}}var Fi=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["mat-label"]]})}return i})(),lm=new M("MatError"),_o=(()=>{class i{id=l(Ve).getId("mat-mdc-error-");constructor(){}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(n,r){n&2&&He("id",r.id)},inputs:{id:"id"},features:[ae([{provide:lm,useExisting:i}])]})}return i})(),Pi=(()=>{class i{align="start";id=l(Ve).getId("mat-mdc-hint-");static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(n,r){n&2&&(He("id",r.id),B("align",null),w("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return i})(),B_=new M("MatPrefix");var dm=new M("MatSuffix"),bo=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[ae([{provide:dm,useExisting:i}])]})}return i})(),cm=new M("FloatingLabelParent"),nm=(()=>{class i{_elementRef=l(L);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=l(Qu);_ngZone=l(X);_parent=l(cm);_resizeSubscription=new se;constructor(){}ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return j_(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(n,r){n&2&&w("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return i})();function j_(i){let t=i;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let n=e.scrollWidth;return e.remove(),n}var im="mdc-line-ripple--active",go="mdc-line-ripple--deactivating",rm=(()=>{class i{_elementRef=l(L);_cleanupTransitionEnd;constructor(){let e=l(X),n=l(Ee);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=n.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(go),e.add(im)}deactivate(){this._elementRef.nativeElement.classList.add(go)}_handleTransitionEnd=e=>{let n=this._elementRef.nativeElement.classList,r=n.contains(go);e.propertyName==="opacity"&&r&&n.remove(im,go)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return i})(),am=(()=>{class i{_elementRef=l(L);_ngZone=l(X);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,n=e.querySelector(".mdc-floating-label");n?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(n.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>n.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let n=this._notch.nativeElement;!this.open||!e?n.style.width="":n.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(n,r){if(n&1&&ke(g_,5),n&2){let a;z(a=H())&&(r._notch=a.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(n,r){n&2&&w("mdc-notched-outline--notched",r.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},attrs:__,ngContentSelectors:b_,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(n,r){n&1&&(ve(),Pe(0,"div",1),le(1,"div",2,0),W(3),he(),Pe(4,"div",3))},encapsulation:2,changeDetection:0})}return i})(),vo=(()=>{class i{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i})}return i})();var zr=new M("MatFormField"),z_=new M("MAT_FORM_FIELD_DEFAULT_OPTIONS"),om="fill",H_="auto",sm="fixed",U_="translateY(-50%)",Hr=(()=>{class i{_elementRef=l(L);_changeDetectorRef=l(ie);_platform=l(ye);_idGenerator=l(Ve);_ngZone=l(X);_defaults=l(z_,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=At("iconPrefixContainer");_textPrefixContainerSignal=At("textPrefixContainer");_iconSuffixContainerSignal=At("iconSuffixContainer");_textSuffixContainerSignal=At("textSuffixContainer");_prefixSuffixContainers=k(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=zd(Fi);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Ct(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||H_}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let n=e||this._defaults?.appearance||om;this._appearanceSignal.set(n)}_appearanceSignal=N(om);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||sm}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||sm}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new P;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Ce();constructor(){let e=this._defaults,n=l(Qe);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),zt(()=>this._currentDirection=n.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=k(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let n=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),n.controlType&&this._elementRef.nativeElement.classList.add(r+n.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=n.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=n.stateChanges.pipe(Le([void 0,void 0]),Fe(()=>[n.errorState,n.userAriaDescribedBy]),Od(),Me(([[a,o],[s,d]])=>a!==s||o!==d)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),n.ngControl&&n.ngControl.valueChanges&&(this._valueChanges=n.ngControl.valueChanges.pipe(_e(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Ke(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){_a({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=k(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let n=this._control?this._control.ngControl:null;return n&&n[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let a=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,o=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;a?e.push(a.id):this._hintLabel&&e.push(this._hintLabelId),o&&e.push(o.id)}else this._errorChildren&&e.push(...this._errorChildren.map(a=>a.id));let n=this._control.describedByIds,r;if(n){let a=this._describedByIds||e;r=e.concat(n.filter(o=>o&&!a.includes(o)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,n=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,o=e?.getBoundingClientRect().width??0,s=n?.getBoundingClientRect().width??0,d=r?.getBoundingClientRect().width??0,u=a?.getBoundingClientRect().width??0,y=this._currentDirection==="rtl"?"-1":"1",T=`${o+s}px`,S=`calc(${y} * (${T} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,me=`var(--mat-mdc-form-field-label-transform, ${U_} translateX(${S}))`,Ie=o+s+d+u;return[me,Ie]}_writeOutlinedLabelStyles(e){if(e!==null){let[n,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=n),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let n=e.getRootNode();return n&&n!==e}return document.documentElement.contains(e)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-form-field"]],contentQueries:function(n,r,a){if(n&1&&(Rd(a,r._labelChild,Fi,5),dn(a,vo,5)(a,B_,5)(a,dm,5)(a,lm,5)(a,Pi,5)),n&2){Nn();let o;z(o=H())&&(r._formFieldControl=o.first),z(o=H())&&(r._prefixChildren=o),z(o=H())&&(r._suffixChildren=o),z(o=H())&&(r._errorChildren=o),z(o=H())&&(r._hintChildren=o)}},viewQuery:function(n,r){if(n&1&&(li(r._iconPrefixContainerSignal,Xu,5)(r._textPrefixContainerSignal,Ju,5)(r._iconSuffixContainerSignal,em,5)(r._textSuffixContainerSignal,tm,5),ke(v_,5)(Xu,5)(Ju,5)(em,5)(tm,5)(nm,5)(am,5)(rm,5)),n&2){Nn(4);let a;z(a=H())&&(r._textField=a.first),z(a=H())&&(r._iconPrefixContainer=a.first),z(a=H())&&(r._textPrefixContainer=a.first),z(a=H())&&(r._iconSuffixContainer=a.first),z(a=H())&&(r._textSuffixContainer=a.first),z(a=H())&&(r._floatingLabel=a.first),z(a=H())&&(r._notchedOutline=a.first),z(a=H())&&(r._lineRipple=a.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(n,r){n&2&&w("mat-mdc-form-field-label-always-float",r._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",r._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",r._hasIconSuffix)("mat-form-field-invalid",r._control.errorState)("mat-form-field-disabled",r._control.disabled)("mat-form-field-autofilled",r._control.autofilled)("mat-form-field-appearance-fill",r.appearance=="fill")("mat-form-field-appearance-outline",r.appearance=="outline")("mat-form-field-hide-placeholder",r._hasFloatingLabel()&&!r._shouldLabelFloat())("mat-primary",r.color!=="accent"&&r.color!=="warn")("mat-accent",r.color==="accent")("mat-warn",r.color==="warn")("ng-untouched",r._shouldForward("untouched"))("ng-touched",r._shouldForward("touched"))("ng-pristine",r._shouldForward("pristine"))("ng-dirty",r._shouldForward("dirty"))("ng-valid",r._shouldForward("valid"))("ng-invalid",r._shouldForward("invalid"))("ng-pending",r._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[ae([{provide:zr,useExisting:i},{provide:cm,useExisting:i}])],ngContentSelectors:C_,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(n,r){if(n&1&&(ve(y_),Se(0,M_,1,1,"ng-template",null,0,Xt),p(2,"div",6,1),F("click",function(o){return r._control.onContainerClick(o)}),_(4,w_,1,0,"div",7),p(5,"div",8),_(6,O_,2,2,"div",9),_(7,I_,3,0,"div",10),_(8,A_,3,0,"div",11),p(9,"div",12),_(10,T_,1,1,null,13),W(11),h(),_(12,F_,3,0,"div",14),_(13,P_,3,0,"div",15),h(),_(14,V_,1,0,"div",16),h(),p(15,"div",17),_(16,R_,2,0,"div",18)(17,L_,5,1,"div",19),h()),n&2){let a;c(2),w("mdc-text-field--filled",!r._hasOutline())("mdc-text-field--outlined",r._hasOutline())("mdc-text-field--no-label",!r._hasFloatingLabel())("mdc-text-field--disabled",r._control.disabled)("mdc-text-field--invalid",r._control.errorState),c(2),b(!r._hasOutline()&&!r._control.disabled?4:-1),c(2),b(r._hasOutline()?6:-1),c(),b(r._hasIconPrefix?7:-1),c(),b(r._hasTextPrefix?8:-1),c(2),b(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),c(2),b(r._hasTextSuffix?12:-1),c(),b(r._hasIconSuffix?13:-1),c(),b(r._hasOutline()?-1:14),c(),w("mat-mdc-form-field-subscript-dynamic-size",r.subscriptSizing==="dynamic");let o=r._getSubscriptMessageType();c(),b((a=o)==="error"?16:a==="hint"?17:-1)}},dependencies:[nm,am,cn,rm,Pi],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2,changeDetection:0})}return i})();var Nt=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[wa,Hr,ge]})}return i})();var mm=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({})}return i})();var pm=new M("MAT_INPUT_VALUE_ACCESSOR");var hm=(()=>{class i{isErrorState(e,n){return!!(e&&e.invalid&&(e.touched||n&&n.submitted))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var yo=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;constructor(t,e,n,r,a){this._defaultMatcher=t,this.ngControl=e,this._parentFormGroup=n,this._parentForm=r,this._stateChanges=a}updateErrorState(){let t=this.errorState,e=this._parentFormGroup||this._parentForm,n=this.matcher||this._defaultMatcher,r=this.ngControl?this.ngControl.control:null,a=n?.isErrorState(r,e)??!1;a!==t&&(this.errorState=a,this._stateChanges.next())}};var fm=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[Nt,Nt,mm,ge]})}return i})();var Co=class i{constructor(){this.errorKey=C(void 0);this.translateParams=C(void 0);this.errorMessageMap=C({})}getErrorMessageKey(t){return this.errorMessageMap()?.[t]||"ERRORS."+t}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-form-error"]],inputs:{errorKey:[1,"errorKey"],translateParams:[1,"translateParams"],errorMessageMap:[1,"errorMessageMap"]},decls:3,vars:4,consts:[["color","danger","icon","anomalie","decoration","small",1,"mt-1"],[3,"innerHTML"]],template:function(e,n){e&1&&(p(0,"vitamui-information-bloc",0),v(1,"mat-error",1),I(2,"translate"),h()),e&2&&(c(),g("innerHTML",Ht(2,1,n.getErrorMessageKey(n.errorKey()),n.translateParams()),sa))},dependencies:[_o,rt,Oe],styles:["mat-error[_ngcontent-%COMP%]{color:inherit}mat-error[_ngcontent-%COMP%]:before{display:none}"]})}};function Y_(i,t){if(i&1&&v(0,"vitamui-form-error",0),i&2){let e=t.$implicit,n=m(2);g("errorMessageMap",n.errorMessageMap())("errorKey",e)("translateParams",n.errors[e])}}function q_(i,t){if(i&1&&Be(0,Y_,1,3,"vitamui-form-error",0,st),i&2){let e=m();je(e.Object.keys(e.errors))}}var In=class i{constructor(){this.control=C(void 0);this.field=C(void 0);this.errorMessageMap=C({});this.Object=Object}get touched(){let t=this.field();return t?t().touched():!!this.control()?.touched}get errors(){let t=this.field();return t?fo(t().errors())??{}:f(f({},this.control().warnings),this.control().errors)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-form-errors"]],inputs:{control:[1,"control"],field:[1,"field"],errorMessageMap:[1,"errorMessageMap"]},decls:1,vars:1,consts:[[3,"errorMessageMap","errorKey","translateParams"]],template:function(e,n){e&1&&_(0,q_,2,0),e&2&&b(n.touched?0:-1)},dependencies:[Nt,Co],encapsulation:2})}};var G_=["determinateSpinner"];function $_(i,t){if(i&1&&(bt(),p(0,"svg",11),v(1,"circle",12),h()),i&2){let e=m();B("viewBox",e._viewBox()),c(),It("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),B("r",e._circleRadius())}}var K_=new M("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:gm})}),gm=100,Z_=10,_m=(()=>{class i{_elementRef=l(L);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=l(K_),n=_r(),r=this._elementRef.nativeElement;this._noopAnimations=n==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=r.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&n==="reduced-motion"&&r.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=gm;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-Z_)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(n,r){if(n&1&&ke(G_,5),n&2){let a;z(a=H())&&(r._determinateCircle=a.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(n,r){n&2&&(B("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",r.mode==="determinate"?r.value:null)("mode",r.mode),fe("mat-"+r.color),It("width",r.diameter,"px")("height",r.diameter,"px")("--mat-progress-spinner-size",r.diameter+"px")("--mat-progress-spinner-active-indicator-width",r.diameter+"px"),w("_mat-animation-noopable",r._noopAnimations)("mdc-circular-progress--indeterminate",r.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",yt],diameter:[2,"diameter","diameter",yt],strokeWidth:[2,"strokeWidth","strokeWidth",yt]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(n,r){if(n&1&&(Se(0,$_,2,8,"ng-template",null,0,Xt),p(2,"div",2,1),bt(),p(4,"svg",3),v(5,"circle",4),h()(),dr(),p(6,"div",5)(7,"div",6)(8,"div",7),ca(9,8),h(),p(10,"div",9),ca(11,8),h(),p(12,"div",10),ca(13,8),h()()()),n&2){let a=Ze(1);c(4),B("viewBox",r._viewBox()),c(),It("stroke-dasharray",r._strokeCircumference(),"px")("stroke-dashoffset",r._strokeDashOffset(),"px")("stroke-width",r._circleStrokeWidth(),"%"),B("r",r._circleRadius()),c(4),g("ngTemplateOutlet",a),c(2),g("ngTemplateOutlet",a),c(2),g("ngTemplateOutlet",a)}},dependencies:[cn],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var Tk=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[ge]})}return i})();function Q_(i,t){i&1&&(p(0,"span",9),E(1,"*"),h())}function X_(i,t){if(i&1&&(p(0,"label"),E(1),_(2,Q_,2,0,"span",9),h()),i&2){let e=m(2);c(),Te(" ",e.placeholder()," "),c(),b(e.isRequired()?2:-1)}}function J_(i,t){if(i&1){let e=ze();p(0,"input",10),F("blur",function(){ee(e);let r=m().$index,a=m();return te(a.onBlur(r))})("focus",function(){ee(e);let r=m().$index,a=m();return te(a.onFocus(r))})("ngModelChange",function(r){ee(e);let a=m().$index,o=m();return te(o.onValueChange(r,a))}),h()}if(i&2){let e=m().$implicit,n=m();g("type",n.type())("ngModel",e.value)("disabled",n.control.disabled)}}function eb(i,t){if(i&1){let e=ze();p(0,"div",7)(1,"textarea",11),F("blur",function(){ee(e);let r=m().$index,a=m();return te(a.onBlur(r))})("focus",function(){ee(e);let r=m().$index,a=m();return te(a.onFocus(r))})("ngModelChange",function(r){ee(e);let a=m().$index,o=m();return te(o.onValueChange(r,a))}),h()()}if(i&2){let e=m().$implicit,n=m();B("data-replicated-value",e.value),c(),g("ngModel",e.value)("disabled",n.control.disabled)}}function tb(i,t){if(i&1){let e=ze();p(0,"button",14),I(1,"translate"),F("click",function(){ee(e);let r=m(2).$index,a=m();return te(a.removeInput(r))}),v(2,"i",15),h()}if(i&2){let e=m(3);g("vitamuiTooltip",V(1,2,e.removeTooltipKey()))("outline",!0)}}function nb(i,t){if(i&1){let e=ze();p(0,"button",16),I(1,"translate"),F("click",function(){ee(e);let r=m(3);return te(r.addInput())}),v(2,"i",17),h()}if(i&2){let e=m(2).$implicit,n=m();g("disabled",n.isEmpty(e.value))("vitamuiTooltip",V(1,3,n.addTooltipKey()))("outline",!0)}}function ib(i,t){if(i&1&&(p(0,"div"),_(1,tb,3,4,"button",12),_(2,nb,3,5,"button",13),h()),i&2){let e=m(),n=e.$implicit,r=e.$index,a=e.$count,o=m();w("hgap-1",!o.textarea())("gap-1",o.textarea()),c(),b(o.items.length>1?1:-1),c(),b(r===a-1&&(r===o.focused||!o.isEmpty(n.value))?2:-1)}}function rb(i,t){if(i&1&&(p(0,"div",4)(1,"div",5),_(2,X_,3,2,"label"),_(3,J_,1,3,"input",6),_(4,eb,2,3,"div",7),_(5,ib,3,6,"div",8),h()()),i&2){let e=t.$index,n=m();w("first",e===0)("vitamui-focused",e===n.focused),c(),w("first",e===0),c(),b(e===0?2:-1),c(),b(n.textarea()?-1:3),c(),b(n.textarea()?4:-1),c(),b(!n.control.disabled&&n.multiple()?5:-1)}}var ab={provide:ut,useExisting:qe(()=>nn),multi:!0},nn=class i extends Ti{constructor(){let e=l(U);super(e);this.elRef=l(L);this.placeholder=C(void 0);this.autofocus=C(void 0);this.multiple=C(!1);this.textarea=C(!1);this.addTooltipKey=C("INPUT.ADD_TOOLTIP");this.removeTooltipKey=C("INPUT.REMOVE_TOOLTIP");this.type=C("text");this.items=[{id:0,value:""}];this.Validators=ce}get isDisabled(){return this.control.disabled}get labelFloat(){return!!this.items&&!this.isEmpty(this.items[0]?.value)}onClick(e){let n=e;if(!["INPUT","TEXTAREA","BUTTON","I"].includes(n.tagName)){let r=n.querySelector("input, textarea");r?r.focus():this.elRef.nativeElement.querySelector("input:first-of-type, textarea:first-of-type").focus()}}writeValue(e){this.items=(Array.isArray(e)?e&&e.length?e:[""]:[e||""]).map((n,r)=>({id:r,value:n.toString()}))}addInput(){let e=this.items.length-1;this.items.push({id:this.items[e].id+1,value:""}),setTimeout(()=>this.elRef.nativeElement.querySelectorAll("input, textarea")[e+1].focus())}removeInput(e){this.items.splice(e,1),this.onChange(this.items.map(n=>n.value).filter(n=>!this.isEmpty(n)))}onValueChange(e,n){this.items[n].value=e,this.onChange(this.multiple()?this.items.map(r=>r.value).filter(r=>!!r):this.items[0].value)}onFocus(e){this.focused=e}onBlur(e){this.focused=null;let n=this.items.length>1;this.isEmpty(this.items[e].value)&&n&&this.removeInput(e),this.onTouched()}isEmpty(e){return!e?.toString().replace(/\s/g,"")}trackBy(e,n){return n.id}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-input"]],hostVars:6,hostBindings:function(n,r){n&1&&F("click",function(o){return r.onClick(o.target)}),n&2&&w("textarea",r.textarea())("disabled",r.isDisabled)("vitamui-float",r.labelFloat)},inputs:{placeholder:[1,"placeholder"],autofocus:[1,"autofocus"],multiple:[1,"multiple"],textarea:[1,"textarea"],addTooltipKey:[1,"addTooltipKey"],removeTooltipKey:[1,"removeTooltipKey"],type:[1,"type"]},features:[ae([ab]),ne],decls:5,vars:2,consts:[[1,"form-field"],[1,"item",3,"first","vitamui-focused"],["diameter","25"],[3,"control","errorMessageMap"],[1,"item"],[1,"vitamui-input"],[3,"type","ngModel","disabled"],[1,"grow-wrap"],[3,"hgap-1","gap-1"],[1,"required-marker"],[3,"blur","focus","ngModelChange","type","ngModel","disabled"],["rows","3","onInput","parentNode.dataset.replicatedValue = value",3,"blur","focus","ngModelChange","ngModel","disabled"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall","remove",3,"vitamuiTooltip","outline"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall",3,"disabled","vitamuiTooltip","outline"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall","remove",3,"click","vitamuiTooltip","outline"],[1,"vitamui-icon","vitamui-icon-remove"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall",3,"click","disabled","vitamuiTooltip","outline"],[1,"material-icons","vitamui-icon","vitamui-icon-add"]],template:function(n,r){n&1&&(p(0,"div",0),Be(1,rb,6,10,"div",1,r.trackBy,!0),v(3,"mat-spinner",2),h(),v(4,"vitamui-form-errors",3)),n&2&&(c(),je(r.items),c(3),g("control",r.control)("errorMessageMap",r.errorMessageMap()))},dependencies:[xn,wi,Je,Gn,rc,In,_m,Oe],styles:['mat-spinner[_ngcontent-%COMP%]{display:none;position:absolute;right:15px;top:18px}.ng-pending[_nghost-%COMP%]   mat-spinner[_ngcontent-%COMP%]{display:block}.ng-pending[_nghost-%COMP%]   .vitamui-input[_ngcontent-%COMP%]{padding-right:50px}.form-field[_ngcontent-%COMP%]{position:relative;box-shadow:0 0 1px rgba(var(--vitamui-grey-600-rgb),1),0 1px 2px rgba(var(--vitamui-grey-900-rgb),.4);cursor:text;border-radius:5px;border:solid 1px transparent;background-color:#fff;display:flex;flex-direction:column}.disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]{background-color:var(--vitamui-grey-200)}.disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{color:var(--vitamui-grey-700)!important}.textarea[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   .vitamui-input[_ngcontent-%COMP%]{height:100%!important;min-height:92px!important;align-items:flex-end}.textarea[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   .vitamui-input.first[_ngcontent-%COMP%]{min-height:108px!important}.textarea[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{top:29px}.focused[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%], .form-field[_ngcontent-%COMP%]:focus-within{border:solid 1px var(--vitamui-primary);box-shadow:none!important}.ng-invalid.ng-touched[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]{border:1px solid var(--vitamui-red);box-shadow:none!important}input[_ngcontent-%COMP%]{margin-top:0!important}.vitamui-input[_ngcontent-%COMP%]:not(.first)   input[_ngcontent-%COMP%]{padding-top:0!important}.vitamui-input[_ngcontent-%COMP%]{height:44px!important;border-radius:0!important;background-color:transparent!important;box-shadow:none!important;border:none}.vitamui-input.first[_ngcontent-%COMP%]{height:58px!important}button.remove[_ngcontent-%COMP%]{display:none}.textarea[_nghost-%COMP%]   button.remove[_ngcontent-%COMP%]{display:block;visibility:hidden}.vitamui-input[_ngcontent-%COMP%]:hover   button.remove[_ngcontent-%COMP%]{display:block;visibility:visible}.vitamui-input[_ngcontent-%COMP%]{border:none!important}label[_ngcontent-%COMP%]{-webkit-user-select:none;user-select:none;cursor:text;position:absolute;line-height:0;font-size:14px;top:50%}.item[_ngcontent-%COMP%]{border-top:1px solid var(--vitamui-grey-300)}.item.first[_ngcontent-%COMP%]{border-top:none}textarea[_ngcontent-%COMP%]{padding:0}.grow-wrap[_ngcontent-%COMP%]{display:grid;width:100%}.first[_ngcontent-%COMP%]   .grow-wrap[_ngcontent-%COMP%]{margin-top:16px}.grow-wrap[_ngcontent-%COMP%]:after{content:attr(data-replicated-value) " ";white-space:pre-wrap;visibility:hidden}.grow-wrap[_ngcontent-%COMP%] > textarea[_ngcontent-%COMP%]{resize:none;overflow:hidden}.grow-wrap[_ngcontent-%COMP%] > textarea[_ngcontent-%COMP%], .grow-wrap[_ngcontent-%COMP%]:after{line-height:24px;height:100%;max-height:240px;overflow-y:auto;margin-top:0;grid-area:1/1/2/2}']})}};function ob(i,t){if(i&1&&(p(0,"vitamui-information-bloc",1),E(1),I(2,"translate"),h()),i&2){let e=m();c(),J(V(2,1,e.hint()))}}var Vi=class i{constructor(){this.control=C.required();this.label=C(void 0);this.hint=C(void 0);this.required=C(!1)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-input"]],inputs:{control:[1,"control"],label:[1,"label"],hint:[1,"hint"],required:[1,"required"]},decls:4,vars:8,consts:[[1,"w-100",3,"formControl","placeholder","required"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){e&1&&(v(0,"vitamui-input",0),I(1,"translate"),I(2,"empty"),_(3,ob,3,3,"vitamui-information-bloc",1)),e&2&&(g("formControl",n.control())("placeholder",V(2,6,V(1,4,n.label())))("required",n.required()),c(3),b(n.hint()&&n.control().valid?3:-1))},dependencies:[rt,gn,nn,it,Je,mt,tt,nt,Oe],encapsulation:2})}};function sb(i,t){if(i&1&&(p(0,"vitamui-information-bloc",1),E(1),I(2,"translate"),h()),i&2){let e=m();c(),J(V(2,1,e.hint()))}}var Ri=class i{constructor(){this.control=C.required();this.label=C(void 0);this.hint=C(void 0);this.required=C(!1)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-textarea"]],inputs:{control:[1,"control"],label:[1,"label"],hint:[1,"hint"],required:[1,"required"]},decls:4,vars:9,consts:[[1,"w-100",3,"textarea","formControl","placeholder","required"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){e&1&&(v(0,"vitamui-input",0),I(1,"translate"),I(2,"empty"),_(3,sb,3,3,"vitamui-information-bloc",1)),e&2&&(g("textarea",!0)("formControl",n.control())("placeholder",V(2,7,V(1,5,n.label())))("required",n.required()),c(3),b(n.hint()&&n.control().valid?3:-1))},dependencies:[rt,gn,it,Je,mt,tt,nn,nt,Oe],encapsulation:2})}};var Ur=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new P;constructor(t=!1,e,n=!0,r){this._multiple=t,this._emitChanges=n,this.compareWith=r,e&&e.length&&(t?e.forEach(a=>this._markSelected(a)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){this._verifyValueAssignment(t),t.forEach(n=>this._markSelected(n));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}deselect(...t){this._verifyValueAssignment(t),t.forEach(n=>this._unmarkSelected(n));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}setSelection(...t){this._verifyValueAssignment(t);let e=this.selected,n=new Set(t.map(a=>this._getConcreteValue(a)));t.forEach(a=>this._markSelected(a)),e.filter(a=>!n.has(this._getConcreteValue(a,n))).forEach(a=>this._unmarkSelected(a));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let n of e)if(this.compareWith(t,n))return n;return t}else return t}};var lb=(()=>{class i{_listeners=[];notify(e,n){for(let r of this._listeners)r(e,n)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(n=>e!==n)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var bm=class{applyChanges(t,e,n,r,a){t.forEachOperation((o,s,d)=>{let u,y;if(o.previousIndex==null){let T=n(o,s,d);u=e.createEmbeddedView(T.templateRef,T.context,T.index),y=ya.INSERTED}else d==null?(e.remove(s),y=ya.REMOVED):(u=e.get(s),e.move(u,d),y=ya.MOVED);a&&a({context:u?.context,operation:y,record:o})})}detach(){}};var vm=(()=>{class i{_animationsDisabled=Ce();state="unchecked";disabled=!1;appearance="full";constructor(){}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(n,r){n&2&&w("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(n,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--mat-pseudo-checkbox-full-unselected-icon-color, var(--mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--mat-pseudo-checkbox-full-selected-icon-color, var(--mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-full-selected-checkmark-color, var(--mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2,changeDetection:0})}return i})();var db=["text"],cb=[[["mat-icon"]],"*"],ub=["mat-icon","*"];function mb(i,t){if(i&1&&v(0,"mat-pseudo-checkbox",1),i&2){let e=m();g("disabled",e.disabled)("state",e.selected?"checked":"unchecked")}}function pb(i,t){if(i&1&&v(0,"mat-pseudo-checkbox",3),i&2){let e=m();g("disabled",e.disabled)}}function hb(i,t){if(i&1&&(p(0,"span",4),E(1),h()),i&2){let e=m();c(),Te("(",e.group.label,")")}}var Ml=new M("MAT_OPTION_PARENT_COMPONENT"),wl=new M("MatOptgroup");var Dl=class{source;isUserInput;constructor(t,e=!1){this.source=t,this.isUserInput=e}},Ni=(()=>{class i{_element=l(L);_changeDetectorRef=l(ie);_parent=l(Ml,{optional:!0});group=l(wl,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=l(Ve).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=N(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new A;_text;_stateChanges=new P;constructor(){let e=l(Ue);e.load(vn),e.load(qt),this._signalDisableRipple=!!this._parent&&ur(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,n){let r=this._getHostElement();typeof r.focus=="function"&&r.focus(n)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!De(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Dl(this,e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-option"]],viewQuery:function(n,r){if(n&1&&ke(db,7),n&2){let a;z(a=H())&&(r._text=a.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(n,r){n&1&&F("click",function(){return r._selectViaInteraction()})("keydown",function(o){return r._handleKeydown(o)}),n&2&&(He("id",r.id),B("aria-selected",r.selected)("aria-disabled",r.disabled.toString()),w("mdc-list-item--selected",r.selected)("mat-mdc-option-multiple",r.multiple)("mat-mdc-option-active",r.active)("mdc-list-item--disabled",r.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",q]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:ub,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(n,r){n&1&&(ve(cb),_(0,mb,1,2,"mat-pseudo-checkbox",1),W(1),p(2,"span",2,0),W(4,1),h(),_(5,pb,1,1,"mat-pseudo-checkbox",3),_(6,hb,2,1,"span",4),v(7,"div",5)),n&2&&(b(r.multiple?0:-1),c(5),b(!r.multiple&&r.selected&&!r.hideSingleSelectionIndicator?5:-1),c(),b(r.group&&r.group._inert?6:-1),c(),g("matRippleTrigger",r._getHostElement())("matRippleDisabled",r.disabled||r.disableRipple))},dependencies:[vm,Ra],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--mat-option-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-option-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-option-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-option-label-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-option-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-option-label-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--mat-option-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--mat-option-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--mat-option-selected-state-layer-color, var(--mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --mat-list-list-item-selected-container-color: var(--mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return i})();function ym(i,t,e){if(e.length){let n=t.toArray(),r=e.toArray(),a=0;for(let o=0;o<i+1;o++)n[o].group&&n[o].group===r[a]&&a++;return a}return 0}function Cm(i,t,e,n){return i<e?i:i+t>e+n?Math.max(0,i-n+t):e}var xm=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[ge]})}return i})();var El=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[yi,xm,Ni,ge]})}return i})();var fb=["trigger"],gb=["panel"],_b=[[["mat-select-trigger"]],"*"],bb=["mat-select-trigger","*"];function vb(i,t){if(i&1&&(p(0,"span",4),E(1),h()),i&2){let e=m();c(),J(e.placeholder)}}function yb(i,t){i&1&&W(0)}function Cb(i,t){if(i&1&&(p(0,"span",11),E(1),h()),i&2){let e=m(2);c(),J(e.triggerValue)}}function xb(i,t){if(i&1&&(p(0,"span",5),_(1,yb,1,0)(2,Cb,2,1,"span",11),h()),i&2){let e=m();c(),b(e.customTrigger?1:2)}}function Db(i,t){if(i&1){let e=ze();p(0,"div",12,1),F("keydown",function(r){ee(e);let a=m();return te(a._handleKeydown(r))}),W(2,1),h()}if(i&2){let e=m();fe(e.panelClass),w("mat-select-panel-animations-enabled",!e._animationsDisabled)("mat-primary",(e._parentFormField==null?null:e._parentFormField.color)==="primary")("mat-accent",(e._parentFormField==null?null:e._parentFormField.color)==="accent")("mat-warn",(e._parentFormField==null?null:e._parentFormField.color)==="warn")("mat-undefined",!(e._parentFormField!=null&&e._parentFormField.color)),B("id",e.id+"-panel")("aria-multiselectable",e.multiple)("aria-label",e.ariaLabel||null)("aria-labelledby",e._getPanelAriaLabelledby())}}var Mb=new M("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let i=l(U);return()=>hn(i)}}),wb=new M("MAT_SELECT_CONFIG"),Dm=new M("MatSelectTrigger"),kl=class{source;value;constructor(t,e){this.source=t,this.value=e}},Mm=(()=>{class i{_viewportRuler=l(ss);_changeDetectorRef=l(ie);_elementRef=l(L);_dir=l(Qe,{optional:!0});_idGenerator=l(Ve);_renderer=l(Ee);_parentFormField=l(zr,{optional:!0});ngControl=l(Xe,{self:!0,optional:!0});_liveAnnouncer=l(fs);_defaultOptions=l(wb,{optional:!0});_animationsDisabled=Ce();_popoverLocation;_initialized=new P;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let n=this.options.toArray()[e];if(n){let r=this.panel.nativeElement,a=ym(e,this.options,this.optionGroups),o=n._getHostElement();e===0&&a===1?r.scrollTop=0:r.scrollTop=Cm(o.offsetTop,o.offsetHeight,r.scrollTop,r.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new kl(this,e)}_scrollStrategyFactory=l(Mb);_panelOpen=!1;_compareWith=(e,n)=>e===n;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new P;_errorStateTracker;stateChanges=new P;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=N(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(ce.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=ni(()=>{let e=this.options;return e?e.changes.pipe(Le(e),sn(()=>Ke(...e.map(n=>n.onSelectionChange)))):this._initialized.pipe(sn(()=>this.optionSelectionChanges))});openedChange=new A;_openedStream=this.openedChange.pipe(Me(e=>e),Fe(()=>{}));_closedStream=this.openedChange.pipe(Me(e=>!e),Fe(()=>{}));selectionChange=new A;valueChange=new A;constructor(){let e=l(hm),n=l(no,{optional:!0}),r=l(io,{optional:!0}),a=l(new di("tabindex"),{optional:!0}),o=l(Qd,{optional:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new yo(e,this.ngControl,r,n,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=a==null?0:parseInt(a)||0,this._popoverLocation=o?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Ur(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(_e(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(_e(this._destroy)).subscribe(e=>{e.added.forEach(n=>n.select()),e.removed.forEach(n=>n.deselect())}),this.options.changes.pipe(Le(null),_e(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),n=this.ngControl;if(e!==this._triggerAriaLabelledBy){let r=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?r.setAttribute("aria-labelledby",e):r.removeAttribute("aria-labelledby")}n&&(this._previousControl!==n.control&&(this._previousControl!==void 0&&n.disabled!==null&&n.disabled!==this.disabled&&(this.disabled=n.disabled),this._previousControl=n.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete(),this._clearFromModal()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._applyModalPanelOwnership(),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Ne(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}_trackedModal=null;_applyModalPanelOwnership(){let e=this._elementRef.nativeElement.closest('body > .cdk-overlay-container [aria-modal="true"]');if(!e)return;let n=`${this.id}-panel`;this._trackedModal&&Fa(this._trackedModal,"aria-owns",n),Ds(e,"aria-owns",n),this._trackedModal=e}_clearFromModal(){if(!this._trackedModal)return;let e=`${this.id}-panel`;Fa(this._trackedModal,"aria-owns",e),this._trackedModal=null}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{n(),clearTimeout(r),this._cleanupDetach=void 0};let e=this.panel.nativeElement,n=this._renderer.listen(e,"animationend",a=>{a.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),r=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(n=>n.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let n=e.keyCode,r=n===40||n===38||n===37||n===39,a=n===13||n===32,o=this._keyManager;if(!o.isTyping()&&a&&!De(e)||(this.multiple||e.altKey)&&r)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;o.onKeydown(e);let d=this.selected;d&&s!==d&&this._liveAnnouncer.announce(d.viewValue,1e4)}}_handleOpenKeydown(e){let n=this._keyManager,r=e.keyCode,a=r===40||r===38,o=n.isTyping();if(a&&e.altKey)e.preventDefault(),this.close();else if(!o&&(r===13||r===32)&&n.activeItem&&!De(e))e.preventDefault(),n.activeItem._selectViaInteraction();else if(!o&&this._multiple&&r===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(d=>!d.disabled&&!d.selected);this.options.forEach(d=>{d.disabled||(s?d.select():d.deselect())})}else{let s=n.activeItemIndex;n.onKeydown(e),this._multiple&&a&&e.shiftKey&&n.activeItem&&n.activeItemIndex!==s&&n.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!De(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(n=>n.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(n=>this._selectOptionByValue(n)),this._sortValues();else{let n=this._selectOptionByValue(e);n?this._keyManager.updateActiveItem(n):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let n=this.options.find(r=>{if(this._selectionModel.isSelected(r))return!1;try{return(r.value!=null||this.canSelectNullableOptions)&&this._compareWith(r.value,e)}catch{return!1}});return n&&this._selectionModel.select(n),n}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof ls?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new yr(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=Ke(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(_e(e)).subscribe(n=>{this._onSelect(n.source,n.isUserInput),n.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),Ke(...this.options.map(n=>n._stateChanges)).pipe(_e(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,n){let r=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(r!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),n&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),n&&this.focus())),r!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((n,r)=>this.sortComparator?this.sortComparator(n,r,e):e.indexOf(n)-e.indexOf(r)),this.stateChanges.next()}}_propagateChanges(e){let n;this.multiple?n=this.selected.map(r=>r.value):n=this.selected?this.selected.value:e,this._value=n,this.valueChange.emit(n),this._onChange(n),this.selectionChange.emit(this._getChangeEvent(n)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let n=0;n<this.options.length;n++)if(!this.options.get(n).disabled){e=n;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,n=e?e+" ":"";return this.ariaLabelledby?n+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute("aria-describedby",e.join(" ")):n.removeAttribute("aria-describedby")}onContainerClick(e){let n=lt(e);n&&(n.tagName==="MAT-OPTION"||n.classList.contains("cdk-overlay-backdrop")||n.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-select"]],contentQueries:function(n,r,a){if(n&1&&dn(a,Dm,5)(a,Ni,5)(a,wl,5),n&2){let o;z(o=H())&&(r.customTrigger=o.first),z(o=H())&&(r.options=o),z(o=H())&&(r.optionGroups=o)}},viewQuery:function(n,r){if(n&1&&ke(fb,5)(gb,5)(ds,5),n&2){let a;z(a=H())&&(r.trigger=a.first),z(a=H())&&(r.panel=a.first),z(a=H())&&(r._overlayDir=a.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(n,r){n&1&&F("keydown",function(o){return r._handleKeydown(o)})("focus",function(){return r._onFocus()})("blur",function(){return r._onBlur()}),n&2&&(B("id",r.id)("tabindex",r.disabled?-1:r.tabIndex)("aria-controls",r.panelOpen?r.id+"-panel":null)("aria-expanded",r.panelOpen)("aria-label",r.ariaLabel||null)("aria-required",r.required.toString())("aria-disabled",r.disabled.toString())("aria-invalid",r.errorState)("aria-activedescendant",r._getAriaActiveDescendant()),w("mat-mdc-select-disabled",r.disabled)("mat-mdc-select-invalid",r.errorState)("mat-mdc-select-required",r.required)("mat-mdc-select-empty",r.empty)("mat-mdc-select-multiple",r.multiple)("mat-select-open",r.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",q],disableRipple:[2,"disableRipple","disableRipple",q],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:yt(e)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",q],placeholder:"placeholder",required:[2,"required","required",q],multiple:[2,"multiple","multiple",q],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",q],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",yt],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",q]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[ae([{provide:vo,useExisting:i},{provide:Ml,useExisting:i}]),pe],ngContentSelectors:bb,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(n,r){if(n&1&&(ve(_b),p(0,"div",2,0),F("click",function(){return r.open()}),p(3,"div",3),_(4,vb,2,1,"span",4)(5,xb,3,1,"span",5),h(),p(6,"div",6)(7,"div",7),bt(),p(8,"svg",8),v(9,"path",9),h()()()(),Se(10,Db,3,16,"ng-template",10),F("detach",function(){return r.close()})("backdropClick",function(){return r.close()})("overlayKeydown",function(o){return r._handleOverlayKeydown(o)})),n&2){let a=Ze(1);c(3),B("id",r._valueId),c(),b(r.empty?4:5),c(6),g("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",r._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",r._scrollStrategy)("cdkConnectedOverlayOrigin",r._preferredOverlayOrigin||a)("cdkConnectedOverlayPositions",r._positions)("cdkConnectedOverlayWidth",r._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",r._popoverLocation)}},dependencies:[ls,ds],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--mat-select-enabled-trigger-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-select-trigger-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-select-trigger-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-select-trigger-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-select-trigger-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-select-trigger-text-tracking, var(--mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--mat-select-invalid-arrow-color, var(--mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--mat-select-enabled-arrow-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--mat-select-focused-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--mat-select-disabled-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--mat-select-panel-background-color, var(--mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--mat-select-placeholder-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2,changeDetection:0})}return i})(),yI=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["mat-select-trigger"]],features:[ae([{provide:Dm,useExisting:i}])]})}return i})(),wm=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[Yt,El,ge,ui,Nt,El]})}return i})();function kb(i,t){if(i&1&&(p(0,"mat-option",2),E(1),h()),i&2){let e=t.$implicit;g("value",e),c(),Te(" ",e," ")}}function Ob(i,t){if(i&1&&(p(0,"vitamui-information-bloc",5),E(1),I(2,"translate"),h()),i&2){let e=m();c(),J(V(2,1,e.hint()))}}var Li=class i{constructor(){this.control=C.required();this.options=C([]);this.multiple=C(!1);this.required=C(!1);this.label=C(void 0);this.hint=C(void 0)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-select"]],inputs:{control:[1,"control"],options:[1,"options"],multiple:[1,"multiple"],required:[1,"required"],label:[1,"label"],hint:[1,"hint"]},decls:15,vars:9,consts:[[1,"mb-4","w-100","vitamui-mat-select"],["panelClass","vitamui-mat-select",3,"formControl","multiple"],[3,"value"],[1,"select-arrow"],[1,"material-icons"],["color","neutral","icon","info","decoration","small",1,"mt-1"],[3,"control"]],template:function(e,n){e&1&&(p(0,"mat-form-field",0)(1,"mat-label"),E(2),I(3,"translate"),I(4,"empty"),h(),p(5,"mat-select",1),Be(6,kb,2,2,"mat-option",2,st),h(),p(8,"div",3)(9,"i",4),E(10,"keyboard_arrow_up"),h(),p(11,"i",4),E(12,"keyboard_arrow_down"),h()()(),_(13,Ob,3,3,"vitamui-information-bloc",5),v(14,"vitamui-form-errors",6)),e&2&&(c(2),J(V(4,7,V(3,5,n.label()))),c(3),g("formControl",n.control())("multiple",n.multiple()),c(),je(n.options()),c(7),b(n.hint()&&n.control().valid?13:-1),c(),g("control",n.control()))},dependencies:[it,Je,tt,rt,gn,Nt,Hr,Fi,wm,Mm,Ni,In,Oe,nt],encapsulation:2})}};var PI=new M("MAT_DATE_LOCALE",{providedIn:"root",factory:()=>l(Bd)}),Bi="Method not implemented",pt=class{locale;_localeChanges=new P;localeChanges=this._localeChanges;setTime(t,e,n,r){throw new Error(Bi)}getHours(t){throw new Error(Bi)}getMinutes(t){throw new Error(Bi)}getSeconds(t){throw new Error(Bi)}parseTime(t,e){throw new Error(Bi)}addSeconds(t,e){throw new Error(Bi)}getValidDateOrNull(t){return this.isDateInstance(t)&&this.isValid(t)?t:null}deserialize(t){return t==null||this.isDateInstance(t)&&this.isValid(t)?t:this.invalid()}setLocale(t){this.locale=t,this._localeChanges.next()}compareDate(t,e){return this.getYear(t)-this.getYear(e)||this.getMonth(t)-this.getMonth(e)||this.getDate(t)-this.getDate(e)}compareTime(t,e){return this.getHours(t)-this.getHours(e)||this.getMinutes(t)-this.getMinutes(e)||this.getSeconds(t)-this.getSeconds(e)}sameDate(t,e){if(t&&e){let n=this.isValid(t),r=this.isValid(e);return n&&r?!this.compareDate(t,e):n==r}return t==e}sameTime(t,e){if(t&&e){let n=this.isValid(t),r=this.isValid(e);return n&&r?!this.compareTime(t,e):n==r}return t==e}clampDate(t,e,n){return e&&this.compareDate(t,e)<0?e:n&&this.compareDate(t,n)>0?n:t}},ji=new M("mat-date-formats");var Ib=["tooltip"],Ab=20;var Sb=new M("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let i=l(U);return()=>hn(i,{scrollThrottle:Ab})}}),Tb=new M("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var Em="tooltip-panel",Fb={passive:!0},Pb=8,Vb=8,Rb=24,Nb=200,km=(()=>{class i{_elementRef=l(L);_ngZone=l(X);_platform=l(ye);_ariaDescriber=l(Ic);_focusMonitor=l(St);_dir=l(Qe);_injector=l(U);_viewContainerRef=l(ai);_mediaMatcher=l(_i);_document=l(be);_renderer=l(Ee);_animationsDisabled=Ce();_defaultOptions=l(Tb,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=Lb;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Ct(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let n=Ct(e);this._disabled!==n&&(this._disabled=n,n?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=un(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=un(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let n=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(n)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new P;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Pb}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(_e(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(n=>n()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,n){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(n);this._detach(),this._portal=this._portal||new mn(this._tooltipComponent,this._viewContainerRef);let a=this._tooltipInstance=r.attach(this._portal).instance;a._triggerElement=this._elementRef.nativeElement,a._mouseLeaveHideDelay=this._hideDelay,a.afterHidden().pipe(_e(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),a.show(e)}hide(e=this.hideDelay){let n=this._tooltipInstance;n&&(n.isVisible()?n.hide(e):(n._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let o=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&o._origin instanceof L)return this._overlayRef;this._detach()}let n=this._injector.get(os).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${Em}`,a=hi(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(n).withPopoverLocation("global");return a.positionChanges.pipe(_e(this._destroyed)).subscribe(o=>{this._updateCurrentPositionClass(o.connectionPair),this._tooltipInstance&&o.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=fn(this._injector,{direction:this._dir,positionStrategy:a,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(Sb)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(_e(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(_e(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(_e(this._destroyed)).subscribe(o=>{o.preventDefault(),o.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(_e(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let n=e.getConfig().positionStrategy,r=this._getOrigin(),a=this._getOverlayPosition();n.withPositions([this._addOffset(f(f({},r.main),a.main)),this._addOffset(f(f({},r.fallback),a.fallback))])}_addOffset(e){let n=Vb,r=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-n:e.originY==="bottom"?e.offsetY=n:e.originX==="start"?e.offsetX=r?-n:n:e.originX==="end"&&(e.offsetX=r?n:-n),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",n=this.position,r;n=="above"||n=="below"?r={originX:"center",originY:n=="above"?"top":"bottom"}:n=="before"||n=="left"&&e||n=="right"&&!e?r={originX:"start",originY:"center"}:(n=="after"||n=="right"&&e||n=="left"&&!e)&&(r={originX:"end",originY:"center"});let{x:a,y:o}=this._invertPosition(r.originX,r.originY);return{main:r,fallback:{originX:a,originY:o}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",n=this.position,r;n=="above"?r={overlayX:"center",overlayY:"bottom"}:n=="below"?r={overlayX:"center",overlayY:"top"}:n=="before"||n=="left"&&e||n=="right"&&!e?r={overlayX:"end",overlayY:"center"}:(n=="after"||n=="right"&&e||n=="left"&&!e)&&(r={overlayX:"start",overlayY:"center"});let{x:a,y:o}=this._invertPosition(r.overlayX,r.overlayY);return{main:r,fallback:{overlayX:a,overlayY:o}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),ot(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,n){return this.position==="above"||this.position==="below"?n==="top"?n="bottom":n==="bottom"&&(n="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:n}}_updateCurrentPositionClass(e){let{overlayY:n,originX:r,originY:a}=e,o;if(n==="center"?this._dir&&this._dir.value==="rtl"?o=r==="end"?"left":"right":o=r==="start"?"left":"right":o=n==="bottom"&&a==="top"?"above":"below",o!==this._currentPosition){let s=this._overlayRef;if(s){let d=`${this._cssClassPrefix}-${Em}-`;s.removePanelClass(d+this._currentPosition),s.addPanelClass(d+o)}this._currentPosition=o}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let n=e.targetTouches?.[0],r=n?{x:n.clientX,y:n.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let a=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r)},this._defaultOptions?.touchLongPressShowDelay??a)})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let n;e.x!==void 0&&e.y!==void 0&&(n=e),this.show(void 0,n)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let n=e.relatedTarget;(!n||!this._overlayRef?.overlayElement.contains(n))&&this.hide()}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let n=this._document.elementFromPoint(e.clientX,e.clientY),r=this._elementRef.nativeElement;n!==r&&!r.contains(n)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",e),this._addListener("touchcancel",e)}}}_addListener(e,n){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,n,Fb))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let n=this._elementRef.nativeElement,r=n.style;(e==="on"||n.nodeName!=="INPUT"&&n.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(e==="on"||!n.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent"}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||ot({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!De(e):!0;static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(n,r){n&2&&w("mat-mdc-tooltip-disabled",r.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return i})(),Lb=(()=>{class i{_changeDetectorRef=l(ie);_elementRef=l(L);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=Ce();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new P;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";constructor(){}show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>Rb&&e.width>=Nb}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let n=this._tooltip.nativeElement,r=this._showAnimation,a=this._hideAnimation;if(n.classList.remove(e?a:r),n.classList.add(e?r:a),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let o=getComputedStyle(n);(o.getPropertyValue("animation-duration")==="0s"||o.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(n.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-tooltip-component"]],viewQuery:function(n,r){if(n&1&&ke(Ib,7),n&2){let a;z(a=H())&&(r._tooltip=a.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(n,r){n&1&&F("mouseleave",function(o){return r._handleMouseLeave(o)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(n,r){n&1&&(le(0,"div",1,0),si("animationend",function(o){return r._handleAnimationEnd(o)}),le(2,"div",2),E(3),he()()),n&2&&(fe(r.tooltipClass),w("mdc-tooltip--multiline",r._isMultiline),c(3),J(r.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--mat-tooltip-container-color, var(--mat-sys-inverse-surface));
  color: var(--mat-tooltip-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-tooltip-container-shape, var(--mat-sys-corner-extra-small));
  font-family: var(--mat-tooltip-supporting-text-font, var(--mat-sys-body-small-font));
  font-size: var(--mat-tooltip-supporting-text-size, var(--mat-sys-body-small-size));
  font-weight: var(--mat-tooltip-supporting-text-weight, var(--mat-sys-body-small-weight));
  line-height: var(--mat-tooltip-supporting-text-line-height, var(--mat-sys-body-small-line-height));
  letter-spacing: var(--mat-tooltip-supporting-text-tracking, var(--mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2,changeDetection:0})}return i})();var Bb=["mat-calendar-body",""];function jb(i,t){return this._trackRow(t)}var Pm=(i,t)=>t.id;function zb(i,t){if(i&1&&(le(0,"tr",0)(1,"td",3),E(2),he()()),i&2){let e=m();c(),It("padding-top",e._cellPadding)("padding-bottom",e._cellPadding),B("colspan",e.numCols),c(),Te(" ",e.label," ")}}function Hb(i,t){if(i&1&&(le(0,"td",3),E(1),he()),i&2){let e=m(2);It("padding-top",e._cellPadding)("padding-bottom",e._cellPadding),B("colspan",e._firstRowOffset),c(),Te(" ",e._firstRowOffset>=e.labelMinRequiredCells?e.label:""," ")}}function Ub(i,t){if(i&1){let e=ze();le(0,"td",6)(1,"button",7),si("click",function(r){let a=ee(e).$implicit,o=m(2);return te(o._cellClicked(a,r))})("focus",function(r){let a=ee(e).$implicit,o=m(2);return te(o._emitActiveDateChange(a,r))}),le(2,"span",8),E(3),he(),Pe(4,"span",9),he()()}if(i&2){let e=t.$implicit,n=t.$index,r=m().$index,a=m();It("width",a._cellWidth)("padding-top",a._cellPadding)("padding-bottom",a._cellPadding),B("data-mat-row",r)("data-mat-col",n),c(),fe(e.cssClasses),w("mat-calendar-body-disabled",!e.enabled)("mat-calendar-body-active",a._isActiveCell(r,n))("mat-calendar-body-range-start",a._isRangeStart(e.compareValue))("mat-calendar-body-range-end",a._isRangeEnd(e.compareValue))("mat-calendar-body-in-range",a._isInRange(e.compareValue))("mat-calendar-body-comparison-bridge-start",a._isComparisonBridgeStart(e.compareValue,r,n))("mat-calendar-body-comparison-bridge-end",a._isComparisonBridgeEnd(e.compareValue,r,n))("mat-calendar-body-comparison-start",a._isComparisonStart(e.compareValue))("mat-calendar-body-comparison-end",a._isComparisonEnd(e.compareValue))("mat-calendar-body-in-comparison-range",a._isInComparisonRange(e.compareValue))("mat-calendar-body-preview-start",a._isPreviewStart(e.compareValue))("mat-calendar-body-preview-end",a._isPreviewEnd(e.compareValue))("mat-calendar-body-in-preview",a._isInPreview(e.compareValue)),He("tabIndex",a._isActiveCell(r,n)?0:-1),B("aria-label",e.ariaLabel)("aria-disabled",!e.enabled||null)("aria-pressed",a._isSelected(e.compareValue))("aria-current",a.todayValue===e.compareValue?"date":null)("aria-describedby",a._getDescribedby(e.compareValue)),c(),w("mat-calendar-body-selected",a._isSelected(e.compareValue))("mat-calendar-body-comparison-identical",a._isComparisonIdentical(e.compareValue))("mat-calendar-body-today",a.todayValue===e.compareValue),c(),Te(" ",e.displayValue," ")}}function Wb(i,t){if(i&1&&(le(0,"tr",1),_(1,Hb,2,6,"td",4),Be(2,Ub,5,49,"td",5,Pm),he()),i&2){let e=t.$implicit,n=t.$index,r=m();c(),b(n===0&&r._firstRowOffset?1:-1),c(),je(e)}}function Yb(i,t){if(i&1&&(p(0,"th",2)(1,"span",6),E(2),h(),p(3,"span",3),E(4),h()()),i&2){let e=t.$implicit;c(2),J(e.long),c(2),J(e.narrow)}}var qb=["*"];function Gb(i,t){}function $b(i,t){if(i&1){let e=ze();p(0,"mat-month-view",4),pa("activeDateChange",function(r){ee(e);let a=m();return ma(a.activeDate,r)||(a.activeDate=r),te(r)}),F("_userSelection",function(r){ee(e);let a=m();return te(a._dateSelected(r))})("dragStarted",function(r){ee(e);let a=m();return te(a._dragStarted(r))})("dragEnded",function(r){ee(e);let a=m();return te(a._dragEnded(r))}),h()}if(i&2){let e=m();ua("activeDate",e.activeDate),g("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)("comparisonStart",e.comparisonStart)("comparisonEnd",e.comparisonEnd)("startDateAccessibleName",e.startDateAccessibleName)("endDateAccessibleName",e.endDateAccessibleName)("activeDrag",e._activeDrag)}}function Kb(i,t){if(i&1){let e=ze();p(0,"mat-year-view",5),pa("activeDateChange",function(r){ee(e);let a=m();return ma(a.activeDate,r)||(a.activeDate=r),te(r)}),F("monthSelected",function(r){ee(e);let a=m();return te(a._monthSelectedInYearView(r))})("selectedChange",function(r){ee(e);let a=m();return te(a._goToDateInView(r,"month"))}),h()}if(i&2){let e=m();ua("activeDate",e.activeDate),g("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)}}function Zb(i,t){if(i&1){let e=ze();p(0,"mat-multi-year-view",6),pa("activeDateChange",function(r){ee(e);let a=m();return ma(a.activeDate,r)||(a.activeDate=r),te(r)}),F("yearSelected",function(r){ee(e);let a=m();return te(a._yearSelectedInMultiYearView(r))})("selectedChange",function(r){ee(e);let a=m();return te(a._goToDateInView(r,"year"))}),h()}if(i&2){let e=m();ua("activeDate",e.activeDate),g("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)}}function Qb(i,t){}var Xb=["button"],Jb=[[["","matDatepickerToggleIcon",""]]],ev=["[matDatepickerToggleIcon]"];function tv(i,t){i&1&&(bt(),p(0,"svg",2),v(1,"path",3),h())}var Ui=(()=>{class i{changes=new P;calendarLabel="Calendar";openCalendarLabel="Open calendar";closeCalendarLabel="Close calendar";prevMonthLabel="Previous month";nextMonthLabel="Next month";prevYearLabel="Previous year";nextYearLabel="Next year";prevMultiYearLabel="Previous 24 years";nextMultiYearLabel="Next 24 years";switchToMonthViewLabel="Choose date";switchToMultiYearViewLabel="Choose month and year";startDateLabel="Start date";endDateLabel="End date";comparisonDateLabel="Comparison range";formatYearRange(e,n){return`${e} \u2013 ${n}`}formatYearRangeLabel(e,n){return`${e} to ${n}`}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),nv=0,Yr=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=nv++;cssClasses;constructor(t,e,n,r,a,o=t,s){this.value=t,this.displayValue=e,this.ariaLabel=n,this.enabled=r,this.compareValue=o,this.rawValue=s,this.cssClasses=a instanceof Set?Array.from(a):a}},iv={passive:!1,capture:!0},xo={passive:!0,capture:!0},Om={passive:!0},Hi=(()=>{class i{_elementRef=l(L);_ngZone=l(X);_platform=l(ye);_intl=l(Ui);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new A;previewChange=new A;activeDateChange=new A;dragStarted=new A;dragEnded=new A;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=l(U);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=l(Ee),n=l(Ve);this._startDateLabelId=n.getId("mat-calendar-body-start-"),this._endDateLabelId=n.getId("mat-calendar-body-end-"),this._comparisonStartDateLabelId=n.getId("mat-calendar-body-comparison-start-"),this._comparisonEndDateLabelId=n.getId("mat-calendar-body-comparison-end-"),l(Ue).load(vn),this._ngZone.runOutsideAngular(()=>{let r=this._elementRef.nativeElement,a=[e.listen(r,"touchmove",this._touchmoveHandler,iv),e.listen(r,"mouseenter",this._enterHandler,xo),e.listen(r,"focus",this._enterHandler,xo),e.listen(r,"mouseleave",this._leaveHandler,xo),e.listen(r,"blur",this._leaveHandler,xo),e.listen(r,"mousedown",this._mousedownHandler,Om),e.listen(r,"touchstart",this._mousedownHandler,Om)];this._platform.isBrowser&&a.push(e.listen("window","mouseup",this._mouseupHandler),e.listen("window","touchend",this._touchendHandler)),this._eventCleanups=a})}_cellClicked(e,n){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:n})}_emitActiveDateChange(e,n){e.enabled&&this.activeDateChange.emit({value:e.value,event:n})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let n=e.numCols,{rows:r,numCols:a}=this;(e.rows||n)&&(this._firstRowOffset=r&&r.length&&r[0].length?a-r[0].length:0),(e.cellAspectRatio||n||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/a}%`),(n||!this._cellWidth)&&(this._cellWidth=`${100/a}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,n){let r=e*this.numCols+n;return e&&(r-=this._firstRowOffset),r==this.activeCell}_focusActiveCell(e=!0){ot(()=>{setTimeout(()=>{let n=this._elementRef.nativeElement.querySelector(".mat-calendar-body-active");n&&(e||(this._skipNextFocus=!0),n.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return Al(e,this.startValue,this.endValue)}_isRangeEnd(e){return Sl(e,this.startValue,this.endValue)}_isInRange(e){return Tl(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return Al(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,n,r){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let a=this.rows[n][r-1];if(!a){let o=this.rows[n-1];a=o&&o[o.length-1]}return a&&!this._isRangeEnd(a.compareValue)}_isComparisonBridgeEnd(e,n,r){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let a=this.rows[n][r+1];if(!a){let o=this.rows[n+1];a=o&&o[0]}return a&&!this._isRangeStart(a.compareValue)}_isComparisonEnd(e){return Sl(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Tl(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return Al(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return Sl(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Tl(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type==="focus"){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let n=this._getCellFromElement(e.target);n&&this._ngZone.run(()=>this.previewChange.emit({value:n.enabled?n:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let n=Im(e),r=n?this._getCellFromElement(n):null;n!==e.target&&(this._didDragSinceMouseDown=!0),Il(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:r?.enabled?r:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!=="blur"&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let n=e.target&&this._getCellFromElement(e.target);!n||!this._isInRange(n.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:n.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let n=Il(e.target);if(!n){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}n.closest(".mat-calendar-body")===this._elementRef.nativeElement&&this._ngZone.run(()=>{let r=this._getCellFromElement(n);this.dragEnded.emit({value:r?.rawValue??null,event:e})})};_touchendHandler=e=>{let n=Im(e);n&&this._mouseupHandler({target:n})};_getCellFromElement(e){let n=Il(e);if(n){let r=n.getAttribute("data-mat-row"),a=n.getAttribute("data-mat-col");if(r&&a)return this.rows[parseInt(r)]?.[parseInt(a)]||null}return null}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["","mat-calendar-body",""]],hostAttrs:[1,"mat-calendar-body"],inputs:{label:"label",rows:"rows",todayValue:"todayValue",startValue:"startValue",endValue:"endValue",labelMinRequiredCells:"labelMinRequiredCells",numCols:"numCols",activeCell:"activeCell",isRange:"isRange",cellAspectRatio:"cellAspectRatio",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",previewStart:"previewStart",previewEnd:"previewEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedValueChange:"selectedValueChange",previewChange:"previewChange",activeDateChange:"activeDateChange",dragStarted:"dragStarted",dragEnded:"dragEnded"},exportAs:["matCalendarBody"],features:[pe],attrs:Bb,decls:11,vars:11,consts:[["aria-hidden","true"],["role","row"],[1,"mat-calendar-body-hidden-label",3,"id"],[1,"mat-calendar-body-label"],[1,"mat-calendar-body-label",3,"paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container",3,"width","paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container"],["type","button",1,"mat-calendar-body-cell",3,"click","focus","tabindex"],[1,"mat-calendar-body-cell-content","mat-focus-indicator"],["aria-hidden","true",1,"mat-calendar-body-cell-preview"]],template:function(n,r){n&1&&(_(0,zb,3,6,"tr",0),Be(1,Wb,4,1,"tr",1,jb,!0),le(3,"span",2),E(4),he(),le(5,"span",2),E(6),he(),le(7,"span",2),E(8),he(),le(9,"span",2),E(10),he()),n&2&&(b(r._firstRowOffset<r.labelMinRequiredCells?0:-1),c(),je(r.rows),c(2),He("id",r._startDateLabelId),c(),Te(" ",r.startDateAccessibleName,`
`),c(),He("id",r._endDateLabelId),c(),Te(" ",r.endDateAccessibleName,`
`),c(),He("id",r._comparisonStartDateLabelId),c(),Ln(" ",r.comparisonDateAccessibleName," ",r.startDateAccessibleName,`
`),c(),He("id",r._comparisonEndDateLabelId),c(),Ln(" ",r.comparisonDateAccessibleName," ",r.endDateAccessibleName,`
`))},styles:[`.mat-calendar-body {
  min-width: 224px;
}

.mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--mat-datepicker-calendar-date-today-outline-color, var(--mat-sys-primary));
}

.mat-calendar-body-label {
  height: 0;
  line-height: 0;
  text-align: start;
  padding-left: 4.7142857143%;
  padding-right: 4.7142857143%;
  font-size: var(--mat-datepicker-calendar-body-label-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-datepicker-calendar-body-label-text-weight, var(--mat-sys-title-small-weight));
  color: var(--mat-datepicker-calendar-body-label-text-color, var(--mat-sys-on-surface));
}

.mat-calendar-body-hidden-label {
  display: none;
}

.mat-calendar-body-cell-container {
  position: relative;
  height: 0;
  line-height: 0;
}

.mat-calendar-body-cell {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: none;
  text-align: center;
  outline: none;
  margin: 0;
  font-family: var(--mat-datepicker-calendar-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-datepicker-calendar-text-size, var(--mat-sys-body-medium-size));
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-calendar-body-cell::-moz-focus-inner {
  border: 0;
}

.mat-calendar-body-cell::before,
.mat-calendar-body-cell::after,
.mat-calendar-body-cell-preview {
  content: "";
  position: absolute;
  top: 5%;
  left: 0;
  z-index: 0;
  box-sizing: border-box;
  display: block;
  height: 90%;
  width: 100%;
}

.mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-start::after,
.mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
.mat-calendar-body-comparison-start::after,
.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 5%;
  width: 95%;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
[dir=rtl] .mat-calendar-body-comparison-start::after,
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 0;
  border-radius: 0;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
.mat-calendar-body-comparison-end::after,
.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
[dir=rtl] .mat-calendar-body-comparison-end::after,
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  left: 5%;
  border-radius: 0;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

[dir=rtl] .mat-calendar-body-comparison-bridge-start.mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-bridge-end.mat-calendar-body-range-start::after {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-comparison-start.mat-calendar-body-range-end::after, [dir=rtl] .mat-calendar-body-comparison-start.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end.mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-end.mat-calendar-body-range-start::after {
  width: 90%;
}

.mat-calendar-body-in-preview {
  color: var(--mat-datepicker-calendar-date-preview-state-outline-color, var(--mat-sys-primary));
}
.mat-calendar-body-in-preview .mat-calendar-body-cell-preview {
  border-top: dashed 1px;
  border-bottom: dashed 1px;
}

.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: 0;
  border-right: dashed 1px;
}

.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: 0;
  border-left: dashed 1px;
}

.mat-calendar-body-disabled {
  cursor: default;
}
.mat-calendar-body-disabled > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  color: var(--mat-datepicker-calendar-date-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-disabled > .mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--mat-datepicker-calendar-date-today-disabled-state-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-calendar-body-disabled {
    opacity: 0.5;
  }
}

.mat-calendar-body-cell-content {
  top: 5%;
  left: 5%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 90%;
  height: 90%;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 999px;
  color: var(--mat-datepicker-calendar-date-text-color, var(--mat-sys-on-surface));
  border-color: var(--mat-datepicker-calendar-date-outline-color, transparent);
}
.mat-calendar-body-cell-content.mat-focus-indicator {
  position: absolute;
}
@media (forced-colors: active) {
  .mat-calendar-body-cell-content {
    border: none;
  }
}

.cdk-keyboard-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical), .cdk-program-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  background-color: var(--mat-datepicker-calendar-date-focus-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}

@media (hover: hover) {
  .mat-calendar-body-cell:not(.mat-calendar-body-disabled):hover > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
    background-color: var(--mat-datepicker-calendar-date-hover-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
  }
}
.mat-calendar-body-selected {
  background-color: var(--mat-datepicker-calendar-date-selected-state-background-color, var(--mat-sys-primary));
  color: var(--mat-datepicker-calendar-date-selected-state-text-color, var(--mat-sys-on-primary));
}
.mat-calendar-body-disabled > .mat-calendar-body-selected {
  background-color: var(--mat-datepicker-calendar-date-selected-disabled-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-selected.mat-calendar-body-today {
  box-shadow: inset 0 0 0 1px var(--mat-datepicker-calendar-date-today-selected-state-outline-color, var(--mat-sys-primary));
}

.mat-calendar-body-in-range::before {
  background: var(--mat-datepicker-calendar-date-in-range-state-background-color, var(--mat-sys-primary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-bridge-start::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-end::before {
  background: linear-gradient(to right, var(--mat-datepicker-calendar-date-in-range-state-background-color, var(--mat-sys-primary-container)) 50%, var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-comparison-bridge-end::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-start::before {
  background: linear-gradient(to left, var(--mat-datepicker-calendar-date-in-range-state-background-color, var(--mat-sys-primary-container)) 50%, var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-in-range > .mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range.mat-calendar-body-in-range::after {
  background: var(--mat-datepicker-calendar-date-in-overlap-range-state-background-color, var(--mat-sys-secondary-container));
}

.mat-calendar-body-comparison-identical.mat-calendar-body-selected,
.mat-calendar-body-in-comparison-range > .mat-calendar-body-selected {
  background: var(--mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color, var(--mat-sys-secondary));
}

@media (forced-colors: active) {
  .mat-datepicker-popup:not(:empty),
  .mat-calendar-body-cell:not(.mat-calendar-body-in-range) .mat-calendar-body-selected {
    outline: solid 1px;
  }
  .mat-calendar-body-today {
    outline: dotted 1px;
  }
  .mat-calendar-body-cell::before,
  .mat-calendar-body-cell::after,
  .mat-calendar-body-selected {
    background: none;
  }
  .mat-calendar-body-in-range::before,
  .mat-calendar-body-comparison-bridge-start::before,
  .mat-calendar-body-comparison-bridge-end::before {
    border-top: solid 1px;
    border-bottom: solid 1px;
  }
  .mat-calendar-body-range-start::before {
    border-left: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-start::before {
    border-left: 0;
    border-right: solid 1px;
  }
  .mat-calendar-body-range-end::before {
    border-right: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-end::before {
    border-right: 0;
    border-left: solid 1px;
  }
  .mat-calendar-body-in-comparison-range::before {
    border-top: dashed 1px;
    border-bottom: dashed 1px;
  }
  .mat-calendar-body-comparison-start::before {
    border-left: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-start::before {
    border-left: 0;
    border-right: dashed 1px;
  }
  .mat-calendar-body-comparison-end::before {
    border-right: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-end::before {
    border-right: 0;
    border-left: dashed 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();function Ol(i){return i?.nodeName==="TD"}function Il(i){let t;return Ol(i)?t=i:Ol(i.parentNode)?t=i.parentNode:Ol(i.parentNode?.parentNode)&&(t=i.parentNode.parentNode),t?.getAttribute("data-mat-row")!=null?t:null}function Al(i,t,e){return e!==null&&t!==e&&i<e&&i===t}function Sl(i,t,e){return t!==null&&t!==e&&i>=t&&i===e}function Tl(i,t,e,n){return n&&t!==null&&e!==null&&t!==e&&i>=t&&i<=e}function Im(i){let t=i.changedTouches[0];return document.elementFromPoint(t.clientX,t.clientY)}var Mt=class{start;end;_disableStructuralEquivalency;constructor(t,e){this.start=t,this.end=e}},qr=(()=>{class i{selection;_adapter;_selectionChanged=new P;selectionChanged=this._selectionChanged;constructor(e,n){this.selection=e,this._adapter=n,this.selection=e}updateSelection(e,n){let r=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:n,oldValue:r})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static \u0275fac=function(n){da()};static \u0275prov=Z({token:i,factory:i.\u0275fac})}return i})(),rv=(()=>{class i extends qr{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new i(this._adapter);return e.updateSelection(this.selection,this),e}static \u0275fac=function(n){return new(n||i)(Vn(pt))};static \u0275prov=Z({token:i,factory:i.\u0275fac})}return i})();var Vm={provide:qr,useFactory:()=>l(qr,{optional:!0,skipSelf:!0})||new rv(l(pt))};var Rm=new M("MAT_DATE_RANGE_SELECTION_STRATEGY");var Fl=7,av=0,Am=(()=>{class i{_changeDetectorRef=l(ie);_dateFormats=l(ji,{optional:!0});_dateAdapter=l(pt,{optional:!0});_dir=l(Qe,{optional:!0});_rangeStrategy=l(Rm,{optional:!0});_rerenderSubscription=se.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let n=this._activeDate,r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(r,this.minDate,this.maxDate),this._hasSameMonthAndYear(n,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof Mt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new A;_userSelection=new A;dragStarted=new A;dragEnded=new A;activeDateChange=new A;_matCalendarBody;_monthLabel=N("");_weeks=N([]);_firstWeekOffset=N(0);_rangeStart=N(null);_rangeEnd=N(null);_comparisonRangeStart=N(null);_comparisonRangeEnd=N(null);_previewStart=N(null);_previewEnd=N(null);_isRange=N(!1);_todayDate=N(null);_weekdays=N([]);constructor(){l(Ue).load(qt),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnChanges(e){let n=e.comparisonStart||e.comparisonEnd;n&&!n.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let n=e.value,r=this._getDateFromDayOfMonth(n),a,o;this._selected instanceof Mt?(a=this._getDateInCurrentMonth(this._selected.start),o=this._getDateInCurrentMonth(this._selected.end)):a=o=this._getDateInCurrentMonth(this._selected),(a!==n||o!==n)&&this.selectedChange.emit(r),this._userSelection.emit({value:r,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let n=e.value,r=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(n),this._dateAdapter.compareDate(r,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let n=this._activeDate,r=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,r?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,r?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!De(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(n,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames("short")[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Fl+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%Fl),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:n}){if(this._rangeStrategy){let r=n?n.rawValue:null,a=this._rangeStrategy.createPreview(r,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(a.start)),this._previewEnd.set(this._getCellCompareValue(a.end)),this.activeDrag&&r){let o=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,r,e);o&&(this._previewStart.set(this._getCellCompareValue(o.start)),this._previewEnd.set(this._getCellCompareValue(o.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let n=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:n??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),n=this._dateAdapter.getDayOfWeekNames("narrow"),a=this._dateAdapter.getDayOfWeekNames("long").map((o,s)=>({long:o,narrow:n[s],id:av++}));this._weekdays.set(a.slice(e).concat(a.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),n=this._dateAdapter.getDateNames(),r=[[]];for(let a=0,o=this._firstWeekOffset();a<e;a++,o++){o==Fl&&(r.push([]),o=0);let s=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),a+1),d=this._shouldEnableDate(s),u=this._dateAdapter.format(s,this._dateFormats.display.dateA11yLabel),y=this.dateClass?this.dateClass(s,"month"):void 0;r[r.length-1].push(new Yr(a+1,n[a],u,d,y,this._getCellCompareValue(s),s))}this._weeks.set(r)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,n){return!!(e&&n&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(n)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(n))}_getCellCompareValue(e){if(e){let n=this._dateAdapter.getYear(e),r=this._dateAdapter.getMonth(e),a=this._dateAdapter.getDate(e);return new Date(n,r,a).getTime()}return null}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setRanges(e){e instanceof Mt?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-month-view"]],viewQuery:function(n,r){if(n&1&&ke(Hi,5),n&2){let a;z(a=H())&&(r._matCalendarBody=a.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName",activeDrag:"activeDrag"},outputs:{selectedChange:"selectedChange",_userSelection:"_userSelection",dragStarted:"dragStarted",dragEnded:"dragEnded",activeDateChange:"activeDateChange"},exportAs:["matMonthView"],features:[pe],decls:8,vars:14,consts:[["role","grid",1,"mat-calendar-table"],[1,"mat-calendar-table-header"],["scope","col"],["aria-hidden","true"],["colspan","7",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","previewChange","dragStarted","dragEnded","keyup","keydown","label","rows","todayValue","startValue","endValue","comparisonStart","comparisonEnd","previewStart","previewEnd","isRange","labelMinRequiredCells","activeCell","startDateAccessibleName","endDateAccessibleName"],[1,"cdk-visually-hidden"]],template:function(n,r){n&1&&(p(0,"table",0)(1,"thead",1)(2,"tr"),Be(3,Yb,5,2,"th",2,Pm),h(),p(5,"tr",3),v(6,"th",4),h()(),p(7,"tbody",5),F("selectedValueChange",function(o){return r._dateSelected(o)})("activeDateChange",function(o){return r._updateActiveDate(o)})("previewChange",function(o){return r._previewChanged(o)})("dragStarted",function(o){return r.dragStarted.emit(o)})("dragEnded",function(o){return r._dragEnded(o)})("keyup",function(o){return r._handleCalendarBodyKeyup(o)})("keydown",function(o){return r._handleCalendarBodyKeydown(o)}),h()()),n&2&&(c(3),je(r._weekdays()),c(4),g("label",r._monthLabel())("rows",r._weeks())("todayValue",r._todayDate())("startValue",r._rangeStart())("endValue",r._rangeEnd())("comparisonStart",r._comparisonRangeStart())("comparisonEnd",r._comparisonRangeEnd())("previewStart",r._previewStart())("previewEnd",r._previewEnd())("isRange",r._isRange())("labelMinRequiredCells",3)("activeCell",r._dateAdapter.getDate(r.activeDate)-1)("startDateAccessibleName",r.startDateAccessibleName)("endDateAccessibleName",r.endDateAccessibleName))},dependencies:[Hi],encapsulation:2,changeDetection:0})}return i})(),ht=24,Pl=4,Sm=(()=>{class i{_changeDetectorRef=l(ie);_dateAdapter=l(pt,{optional:!0});_dir=l(Qe,{optional:!0});_rerenderSubscription=se.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let n=this._activeDate,r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(r,this.minDate,this.maxDate),Nm(this._dateAdapter,n,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof Mt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new A;yearSelected=new A;activeDateChange=new A;_matCalendarBody;_years=N([]);_todayYear=N(0);_selectedYear=N(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let n=this._dateAdapter.getYear(this._activeDate)-Wr(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),r=[];for(let a=0,o=[];a<ht;a++)o.push(n+a),o.length==Pl&&(r.push(o.map(s=>this._createCellForYear(s))),o=[]);this._years.set(r),this._changeDetectorRef.markForCheck()}_yearSelected(e){let n=e.value,r=this._dateAdapter.createDate(n,0,1),a=this._getDateFromYear(n);this.yearSelected.emit(r),this.selectedChange.emit(a)}_updateActiveDate(e){let n=e.value,r=this._activeDate;this.activeDate=this._getDateFromYear(n),this._dateAdapter.compareDate(r,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let n=this._activeDate,r=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,r?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,r?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Pl);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Pl);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Wr(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,ht-Wr(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-ht*10:-ht);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?ht*10:ht);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(n,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return Wr(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let n=this._dateAdapter.getMonth(this.activeDate),r=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,n,1));return this._dateAdapter.createDate(e,n,Math.min(this._dateAdapter.getDate(this.activeDate),r))}_createCellForYear(e){let n=this._dateAdapter.createDate(e,0,1),r=this._dateAdapter.getYearName(n),a=this.dateClass?this.dateClass(n,"multi-year"):void 0;return new Yr(e,r,r,this._shouldEnableYear(e),a)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let n=this._dateAdapter.createDate(e,0,1);for(let r=n;this._dateAdapter.getYear(r)==e;r=this._dateAdapter.addCalendarDays(r,1))if(this.dateFilter(r))return!0;return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof Mt){let n=e.start||e.end;n&&this._selectedYear.set(this._dateAdapter.getYear(n))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-multi-year-view"]],viewQuery:function(n,r){if(n&1&&ke(Hi,5),n&2){let a;z(a=H())&&(r._matCalendarBody=a.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",activeDateChange:"activeDateChange"},exportAs:["matMultiYearView"],decls:5,vars:7,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","rows","todayValue","startValue","endValue","numCols","cellAspectRatio","activeCell"]],template:function(n,r){n&1&&(p(0,"table",0)(1,"thead",1)(2,"tr"),v(3,"th",2),h()(),p(4,"tbody",3),F("selectedValueChange",function(o){return r._yearSelected(o)})("activeDateChange",function(o){return r._updateActiveDate(o)})("keyup",function(o){return r._handleCalendarBodyKeyup(o)})("keydown",function(o){return r._handleCalendarBodyKeydown(o)}),h()()),n&2&&(c(4),g("rows",r._years())("todayValue",r._todayYear())("startValue",r._selectedYear())("endValue",r._selectedYear())("numCols",4)("cellAspectRatio",4/7)("activeCell",r._getActiveCell()))},dependencies:[Hi],encapsulation:2,changeDetection:0})}return i})();function Nm(i,t,e,n,r){let a=i.getYear(t),o=i.getYear(e),s=Lm(i,n,r);return Math.floor((a-s)/ht)===Math.floor((o-s)/ht)}function Wr(i,t,e,n){let r=i.getYear(t);return ov(r-Lm(i,e,n),ht)}function Lm(i,t,e){let n=0;return e?n=i.getYear(e)-ht+1:t&&(n=i.getYear(t)),n}function ov(i,t){return(i%t+t)%t}var Tm=(()=>{class i{_changeDetectorRef=l(ie);_dateFormats=l(ji,{optional:!0});_dateAdapter=l(pt,{optional:!0});_dir=l(Qe,{optional:!0});_rerenderSubscription=se.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let n=this._activeDate,r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(r,this.minDate,this.maxDate),this._dateAdapter.getYear(n)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof Mt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new A;monthSelected=new A;activeDateChange=new A;_matCalendarBody;_months=N([]);_yearLabel=N("");_todayMonth=N(null);_selectedMonth=N(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let n=e.value,r=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),n,1);this.monthSelected.emit(r);let a=this._getDateFromMonth(n);this.selectedChange.emit(a)}_updateActiveDate(e){let n=e.value,r=this._activeDate;this.activeDate=this._getDateFromMonth(n),this._dateAdapter.compareDate(r,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let n=this._activeDate,r=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,r?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,r?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(n,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames("short");this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(n=>n.map(r=>this._createCellForMonth(r,e[r])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let n=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),r=this._dateAdapter.getNumDaysInMonth(n);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),r))}_createCellForMonth(e,n){let r=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.format(r,this._dateFormats.display.monthYearA11yLabel),o=this.dateClass?this.dateClass(r,"year"):void 0;return new Yr(e,n.toLocaleUpperCase(),a,this._shouldEnableMonth(e),o)}_shouldEnableMonth(e){let n=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(n,e)||this._isYearAndMonthBeforeMinDate(n,e))return!1;if(!this.dateFilter)return!0;let r=this._dateAdapter.createDate(n,e,1);for(let a=r;this._dateAdapter.getMonth(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isYearAndMonthAfterMaxDate(e,n){if(this.maxDate){let r=this._dateAdapter.getYear(this.maxDate),a=this._dateAdapter.getMonth(this.maxDate);return e>r||e===r&&n>a}return!1}_isYearAndMonthBeforeMinDate(e,n){if(this.minDate){let r=this._dateAdapter.getYear(this.minDate),a=this._dateAdapter.getMonth(this.minDate);return e<r||e===r&&n<a}return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedMonth(e){e instanceof Mt?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-year-view"]],viewQuery:function(n,r){if(n&1&&ke(Hi,5),n&2){let a;z(a=H())&&(r._matCalendarBody=a.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",monthSelected:"monthSelected",activeDateChange:"activeDateChange"},exportAs:["matYearView"],decls:5,vars:9,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","label","rows","todayValue","startValue","endValue","labelMinRequiredCells","numCols","cellAspectRatio","activeCell"]],template:function(n,r){n&1&&(p(0,"table",0)(1,"thead",1)(2,"tr"),v(3,"th",2),h()(),p(4,"tbody",3),F("selectedValueChange",function(o){return r._monthSelected(o)})("activeDateChange",function(o){return r._updateActiveDate(o)})("keyup",function(o){return r._handleCalendarBodyKeyup(o)})("keydown",function(o){return r._handleCalendarBodyKeydown(o)}),h()()),n&2&&(c(4),g("label",r._yearLabel())("rows",r._months())("todayValue",r._todayMonth())("startValue",r._selectedMonth())("endValue",r._selectedMonth())("labelMinRequiredCells",2)("numCols",4)("cellAspectRatio",4/7)("activeCell",r._dateAdapter.getMonth(r.activeDate)))},dependencies:[Hi],encapsulation:2,changeDetection:0})}return i})(),Bm=(()=>{class i{_intl=l(Ui);calendar=l(Vl);_dateAdapter=l(pt,{optional:!0});_dateFormats=l(ji,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){l(Ue).load(qt);let e=l(ie);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView=="month"?"multi-year":"month"}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?-1:-ht))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?1:ht))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,n=this._intl,r=this._dateAdapter;e.currentView==="month"?(this._periodButtonText=r.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=r.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=n.switchToMultiYearViewLabel,this._prevButtonLabel=n.prevMonthLabel,this._nextButtonLabel=n.nextMonthLabel):e.currentView==="year"?(this._periodButtonText=r.getYearName(e.activeDate),this._periodButtonDescription=r.getYearName(e.activeDate),this._periodButtonLabel=n.switchToMonthViewLabel,this._prevButtonLabel=n.prevYearLabel,this._nextButtonLabel=n.nextYearLabel):(this._periodButtonText=n.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=n.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=n.switchToMonthViewLabel,this._prevButtonLabel=n.prevMultiYearLabel,this._nextButtonLabel=n.nextMultiYearLabel)}_isSameView(e,n){return this.calendar.currentView=="month"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(n)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(n):this.calendar.currentView=="year"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(n):Nm(this._dateAdapter,e,n,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let n=this._dateAdapter.getYear(this.calendar.activeDate)-Wr(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),r=n+ht-1,a=this._dateAdapter.getYearName(this._dateAdapter.createDate(n,0,1)),o=this._dateAdapter.getYearName(this._dateAdapter.createDate(r,0,1));return[a,o]}_periodButtonLabelId=l(Ve).getId("mat-calendar-period-label-");static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-calendar-header"]],exportAs:["matCalendarHeader"],ngContentSelectors:qb,decls:17,vars:13,consts:[[1,"mat-calendar-header"],[1,"mat-calendar-controls"],["aria-live","polite",1,"cdk-visually-hidden",3,"id"],["matButton","","type","button",1,"mat-calendar-period-button",3,"click"],["aria-hidden","true"],["viewBox","0 0 10 5","focusable","false","aria-hidden","true",1,"mat-calendar-arrow"],["points","0,0 5,5 10,0"],[1,"mat-calendar-spacer"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-previous-button",3,"click","disabled","matTooltip"],["viewBox","0 0 24 24","focusable","false","aria-hidden","true"],["d","M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-next-button",3,"click","disabled","matTooltip"],["d","M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"]],template:function(n,r){n&1&&(ve(),p(0,"div",0)(1,"div",1)(2,"span",2),E(3),h(),p(4,"button",3),F("click",function(){return r.currentPeriodClicked()}),p(5,"span",4),E(6),h(),bt(),p(7,"svg",5),v(8,"polygon",6),h()(),dr(),v(9,"div",7),W(10),p(11,"button",8),F("click",function(){return r.previousClicked()}),bt(),p(12,"svg",9),v(13,"path",10),h()(),dr(),p(14,"button",11),F("click",function(){return r.nextClicked()}),bt(),p(15,"svg",9),v(16,"path",12),h()()()()),n&2&&(c(2),g("id",r._periodButtonLabelId),c(),J(r.periodButtonDescription),c(),B("aria-label",r.periodButtonLabel)("aria-describedby",r._periodButtonLabelId),c(2),J(r.periodButtonText),c(),w("mat-calendar-invert",r.calendar.currentView!=="month"),c(4),g("disabled",!r.previousEnabled())("matTooltip",r.prevButtonLabel),B("aria-label",r.prevButtonLabel),c(3),g("disabled",!r.nextEnabled())("matTooltip",r.nextButtonLabel),B("aria-label",r.nextButtonLabel))},dependencies:[Ss,Ba,km],encapsulation:2,changeDetection:0})}return i})(),Vl=(()=>{class i{_dateAdapter=l(pt,{optional:!0});_dateFormats=l(ji,{optional:!0});_changeDetectorRef=l(ie);_elementRef=l(L);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get selected(){return this._selected}set selected(e){e instanceof Mt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new A;yearSelected=new A;monthSelected=new A;viewChanged=new A(!0);_userSelection=new A;_userDragDrop=new A;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let n=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),n&&(this.stateChanges.next(),this.viewChanged.emit(n))}_currentView;_activeDrag=null;stateChanges=new P;constructor(){this._intlChanges=l(Ui).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new mn(this.headerComponent||Bm),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let n=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,r=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,a=n||r||e.dateFilter;if(a&&!a.firstChange){let o=this._getCurrentViewComponent();o&&(this._elementRef.nativeElement.contains(Wt())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),o._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let n=e.value;(this.selected instanceof Mt||n&&!this._dateAdapter.sameDate(n,this.selected))&&this.selectedChange.emit(n),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,n){this.activeDate=e,this.currentView=n}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-calendar"]],viewQuery:function(n,r){if(n&1&&ke(Am,5)(Tm,5)(Sm,5),n&2){let a;z(a=H())&&(r.monthView=a.first),z(a=H())&&(r.yearView=a.first),z(a=H())&&(r.multiYearView=a.first)}},hostAttrs:[1,"mat-calendar"],inputs:{headerComponent:"headerComponent",startAt:"startAt",startView:"startView",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",_userSelection:"_userSelection",_userDragDrop:"_userDragDrop"},exportAs:["matCalendar"],features:[ae([Vm]),pe],decls:5,vars:2,consts:[[3,"cdkPortalOutlet"],["cdkMonitorSubtreeFocus","","tabindex","-1",1,"mat-calendar-content"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","_userSelection","dragStarted","dragEnded","activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDateChange","monthSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","yearSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"]],template:function(n,r){if(n&1&&(Se(0,Gb,0,0,"ng-template",0),p(1,"div",1),_(2,$b,1,11,"mat-month-view",2)(3,Kb,1,6,"mat-year-view",3)(4,Zb,1,6,"mat-multi-year-view",3),h()),n&2){let a;g("cdkPortalOutlet",r._calendarHeaderPortal),c(2),b((a=r.currentView)==="month"?2:a==="year"?3:a==="multi-year"?4:-1)}},dependencies:[pn,us,Am,Tm,Sm],styles:[`.mat-calendar {
  display: block;
  line-height: normal;
  font-family: var(--mat-datepicker-calendar-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-datepicker-calendar-text-size, var(--mat-sys-body-medium-size));
}

.mat-calendar-header {
  padding: 8px 8px 0 8px;
}

.mat-calendar-content {
  padding: 0 8px 8px 8px;
  outline: none;
}

.mat-calendar-controls {
  display: flex;
  align-items: center;
  margin: 5% calc(4.7142857143% - 16px);
}

.mat-calendar-spacer {
  flex: 1 1 auto;
}

.mat-calendar-period-button {
  min-width: 0;
  margin: 0 8px;
  font-size: var(--mat-datepicker-calendar-period-button-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-datepicker-calendar-period-button-text-weight, var(--mat-sys-title-small-weight));
  --mat-button-text-label-text-color: var(--mat-datepicker-calendar-period-button-text-color, var(--mat-sys-on-surface-variant));
}

.mat-calendar-arrow {
  display: inline-block;
  width: 10px;
  height: 5px;
  margin: 0 0 0 5px;
  vertical-align: middle;
  fill: var(--mat-datepicker-calendar-period-button-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-calendar-arrow.mat-calendar-invert {
  transform: rotate(180deg);
}
[dir=rtl] .mat-calendar-arrow {
  margin: 0 5px 0 0;
}
@media (forced-colors: active) {
  .mat-calendar-arrow {
    fill: CanvasText;
  }
}

.mat-datepicker-content .mat-calendar-previous-button:not(.mat-mdc-button-disabled),
.mat-datepicker-content .mat-calendar-next-button:not(.mat-mdc-button-disabled) {
  color: var(--mat-datepicker-calendar-navigation-button-icon-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-calendar-previous-button,
[dir=rtl] .mat-calendar-next-button {
  transform: rotate(180deg);
}

.mat-calendar-table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
}

.mat-calendar-table-header th {
  text-align: center;
  padding: 0 0 8px 0;
  color: var(--mat-datepicker-calendar-header-text-color, var(--mat-sys-on-surface-variant));
  font-size: var(--mat-datepicker-calendar-header-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-datepicker-calendar-header-text-weight, var(--mat-sys-title-small-weight));
}

.mat-calendar-table-header-divider {
  position: relative;
  height: 1px;
}
.mat-calendar-table-header-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -8px;
  right: -8px;
  height: 1px;
  background: var(--mat-datepicker-calendar-header-divider-color, transparent);
}

.mat-calendar-body-cell-content::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-calendar-body-cell:focus-visible .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return i})(),sv=new M("mat-datepicker-scroll-strategy",{providedIn:"root",factory:()=>{let i=l(U);return()=>hn(i)}}),jm=(()=>{class i{_elementRef=l(L);_animationsDisabled=Ce();_changeDetectorRef=l(ie);_globalModel=l(qr);_dateAdapter=l(pt);_ngZone=l(X);_rangeSelectionStrategy=l(Rm,{optional:!0});_stateChanges;_model;_eventCleanups;_animationFallback;_calendar;color;datepicker;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;_isAbove=!1;_animationDone=new P;_isAnimating=!1;_closeButtonText;_closeButtonFocused=!1;_actionsPortal=null;_dialogLabelId=null;constructor(){if(l(Ue).load(qt),this._closeButtonText=l(Ui).closeCalendarLabel,!this._animationsDisabled){let e=this._elementRef.nativeElement,n=l(Ee);this._eventCleanups=this._ngZone.runOutsideAngular(()=>[n.listen(e,"animationstart",this._handleAnimationEvent),n.listen(e,"animationend",this._handleAnimationEvent),n.listen(e,"animationcancel",this._handleAnimationEvent)])}}ngAfterViewInit(){this._stateChanges=this.datepicker.stateChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()}),this._calendar.focusActiveCell()}ngOnDestroy(){clearTimeout(this._animationFallback),this._eventCleanups?.forEach(e=>e()),this._stateChanges?.unsubscribe(),this._animationDone.complete()}_handleUserSelection(e){let n=this._model.selection,r=e.value,a=n instanceof Mt;if(a&&this._rangeSelectionStrategy){let o=this._rangeSelectionStrategy.selectionFinished(r,n,e.event);this._model.updateSelection(o,this)}else r&&(a||!this._dateAdapter.sameDate(r,n))&&this._model.add(r);(!this._model||this._model.isComplete())&&!this._actionsPortal&&this.datepicker.close()}_handleUserDragDrop(e){this._model.updateSelection(e.value,this)}_startExitAnimation(){this._elementRef.nativeElement.classList.add("mat-datepicker-content-exit"),this._animationsDisabled?this._animationDone.next():(clearTimeout(this._animationFallback),this._animationFallback=setTimeout(()=>{this._isAnimating||this._animationDone.next()},200))}_handleAnimationEvent=e=>{let n=this._elementRef.nativeElement;e.target!==n||!e.animationName.startsWith("_mat-datepicker-content")||(clearTimeout(this._animationFallback),this._isAnimating=e.type==="animationstart",n.classList.toggle("mat-datepicker-content-animating",this._isAnimating),this._isAnimating||this._animationDone.next())};_getSelected(){return this._model.selection}_applyPendingSelection(){this._model!==this._globalModel&&this._globalModel.updateSelection(this._model.selection,this)}_assignActions(e,n){this._model=e?this._globalModel.clone():this._globalModel,this._actionsPortal=e,n&&this._changeDetectorRef.detectChanges()}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-datepicker-content"]],viewQuery:function(n,r){if(n&1&&ke(Vl,5),n&2){let a;z(a=H())&&(r._calendar=a.first)}},hostAttrs:[1,"mat-datepicker-content"],hostVars:6,hostBindings:function(n,r){n&2&&(fe(r.color?"mat-"+r.color:""),w("mat-datepicker-content-touch",r.datepicker.touchUi)("mat-datepicker-content-animations-enabled",!r._animationsDisabled))},inputs:{color:"color"},exportAs:["matDatepickerContent"],decls:5,vars:26,consts:[["cdkTrapFocus","","role","dialog",1,"mat-datepicker-content-container"],[3,"yearSelected","monthSelected","viewChanged","_userSelection","_userDragDrop","id","startAt","startView","minDate","maxDate","dateFilter","headerComponent","selected","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName"],[3,"cdkPortalOutlet"],["type","button","matButton","elevated",1,"mat-datepicker-close-button",3,"focus","blur","click","color"]],template:function(n,r){n&1&&(p(0,"div",0)(1,"mat-calendar",1),F("yearSelected",function(o){return r.datepicker._selectYear(o)})("monthSelected",function(o){return r.datepicker._selectMonth(o)})("viewChanged",function(o){return r.datepicker._viewChanged(o)})("_userSelection",function(o){return r._handleUserSelection(o)})("_userDragDrop",function(o){return r._handleUserDragDrop(o)}),h(),Se(2,Qb,0,0,"ng-template",2),p(3,"button",3),F("focus",function(){return r._closeButtonFocused=!0})("blur",function(){return r._closeButtonFocused=!1})("click",function(){return r.datepicker.close()}),E(4),h()()),n&2&&(w("mat-datepicker-content-container-with-custom-header",r.datepicker.calendarHeaderComponent)("mat-datepicker-content-container-with-actions",r._actionsPortal),B("aria-modal",!0)("aria-labelledby",r._dialogLabelId??void 0),c(),fe(r.datepicker.panelClass),g("id",r.datepicker.id)("startAt",r.datepicker.startAt)("startView",r.datepicker.startView)("minDate",r.datepicker._getMinDate())("maxDate",r.datepicker._getMaxDate())("dateFilter",r.datepicker._getDateFilter())("headerComponent",r.datepicker.calendarHeaderComponent)("selected",r._getSelected())("dateClass",r.datepicker.dateClass)("comparisonStart",r.comparisonStart)("comparisonEnd",r.comparisonEnd)("startDateAccessibleName",r.startDateAccessibleName)("endDateAccessibleName",r.endDateAccessibleName),c(),g("cdkPortalOutlet",r._actionsPortal),c(),w("cdk-visually-hidden",!r._closeButtonFocused),g("color",r.color||"primary"),c(),J(r._closeButtonText))},dependencies:[hs,Vl,pn,Ss],styles:[`@keyframes _mat-datepicker-content-dropdown-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-dialog-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-datepicker-content {
  display: block;
  background-color: var(--mat-datepicker-calendar-container-background-color, var(--mat-sys-surface-container-high));
  color: var(--mat-datepicker-calendar-container-text-color, var(--mat-sys-on-surface));
  box-shadow: var(--mat-datepicker-calendar-container-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--mat-datepicker-calendar-container-shape, var(--mat-sys-corner-large));
}
.mat-datepicker-content.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dropdown-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content .mat-calendar {
  width: 296px;
  height: 354px;
}
.mat-datepicker-content .mat-datepicker-content-container-with-custom-header .mat-calendar {
  height: auto;
}
.mat-datepicker-content .mat-datepicker-close-button {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.mat-datepicker-content-animating .mat-datepicker-content .mat-datepicker-close-button {
  display: none;
}

.mat-datepicker-content-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mat-datepicker-content-touch {
  display: block;
  max-height: 80vh;
  box-shadow: var(--mat-datepicker-calendar-container-touch-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--mat-datepicker-calendar-container-touch-shape, var(--mat-sys-corner-extra-large));
  position: relative;
  overflow: visible;
  min-height: fit-content;
}
.mat-datepicker-content-touch.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dialog-enter 150ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content-touch .mat-datepicker-content-container {
  min-height: 312px;
  max-height: 788px;
  min-width: 250px;
  max-width: 750px;
}
.mat-datepicker-content-touch .mat-calendar {
  width: 100%;
  height: auto;
}

.mat-datepicker-content-exit.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-exit 100ms linear;
}

@media all and (orientation: landscape) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 64vh;
    height: 80vh;
  }
}
@media all and (orientation: portrait) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 80vw;
    height: 100vw;
  }
  .mat-datepicker-content-touch .mat-datepicker-content-container-with-actions {
    height: 115vw;
  }
}
`],encapsulation:2,changeDetection:0})}return i})(),Fm=(()=>{class i{_injector=l(U);_viewContainerRef=l(ai);_dateAdapter=l(pt,{optional:!0});_dir=l(Qe,{optional:!0});_model=l(qr);_animationsDisabled=Ce();_scrollStrategy=l(sv);_inputStateChanges=se.EMPTY;_document=l(be);calendarHeaderComponent;get startAt(){return this._startAt||(this.datepickerInput?this.datepickerInput.getStartValue():null)}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get color(){return this._color||(this.datepickerInput?this.datepickerInput.getThemePalette():void 0)}set color(e){this._color=e}_color;touchUi=!1;get disabled(){return this._disabled===void 0&&this.datepickerInput?this.datepickerInput.disabled:!!this._disabled}set disabled(e){e!==this._disabled&&(this._disabled=e,this.stateChanges.next(void 0))}_disabled;xPosition="start";yPosition="below";restoreFocus=!0;yearSelected=new A;monthSelected=new A;viewChanged=new A(!0);dateClass;openedStream=new A;closedStream=new A;get panelClass(){return this._panelClass}set panelClass(e){this._panelClass=Xd(e)}_panelClass;get opened(){return this._opened}set opened(e){e?this.open():this.close()}_opened=!1;id=l(Ve).getId("mat-datepicker-");_getMinDate(){return this.datepickerInput&&this.datepickerInput.min}_getMaxDate(){return this.datepickerInput&&this.datepickerInput.max}_getDateFilter(){return this.datepickerInput&&this.datepickerInput.dateFilter}_overlayRef=null;_componentRef=null;_focusedElementBeforeOpen=null;_backdropHarnessClass=`${this.id}-backdrop`;_actionsPortal=null;datepickerInput;stateChanges=new P;_changeDetectorRef=l(ie);constructor(){this._dateAdapter,this._model.selectionChanged.subscribe(()=>{this._changeDetectorRef.markForCheck()})}ngOnChanges(e){let n=e.xPosition||e.yPosition;if(n&&!n.firstChange&&this._overlayRef){let r=this._overlayRef.getConfig().positionStrategy;r instanceof Zd&&(this._setConnectedPositions(r),this.opened&&this._overlayRef.updatePosition())}this.stateChanges.next(void 0)}ngOnDestroy(){this._destroyOverlay(),this.close(),this._inputStateChanges.unsubscribe(),this.stateChanges.complete()}select(e){this._model.add(e)}_selectYear(e){this.yearSelected.emit(e)}_selectMonth(e){this.monthSelected.emit(e)}_viewChanged(e){this.viewChanged.emit(e)}registerInput(e){return this.datepickerInput,this._inputStateChanges.unsubscribe(),this.datepickerInput=e,this._inputStateChanges=e.stateChanges.subscribe(()=>this.stateChanges.next(void 0)),this._model}registerActions(e){this._actionsPortal,this._actionsPortal=e,this._componentRef?.instance._assignActions(e,!0)}removeActions(e){e===this._actionsPortal&&(this._actionsPortal=null,this._componentRef?.instance._assignActions(null,!0))}open(){this._opened||this.disabled||this._componentRef?.instance._isAnimating||(this.datepickerInput,this._focusedElementBeforeOpen=Wt(),this._openOverlay(),this._opened=!0,this.openedStream.emit())}close(){if(!this._opened||this._componentRef?.instance._isAnimating)return;let e=this.restoreFocus&&this._focusedElementBeforeOpen&&typeof this._focusedElementBeforeOpen.focus=="function",n=()=>{this._opened&&(this._opened=!1,this.closedStream.emit())};if(this._componentRef){let{instance:r,location:a}=this._componentRef;r._animationDone.pipe(Ne(1)).subscribe(()=>{let o=this._document.activeElement;e&&(!o||o===this._document.activeElement||a.nativeElement.contains(o))&&this._focusedElementBeforeOpen.focus(),this._focusedElementBeforeOpen=null,this._destroyOverlay()}),r._startExitAnimation()}e?setTimeout(n):n()}_applyPendingSelection(){this._componentRef?.instance?._applyPendingSelection()}_forwardContentValues(e){e.datepicker=this,e.color=this.color,e._dialogLabelId=this.datepickerInput.getOverlayLabelId(),e._assignActions(this._actionsPortal,!1)}_openOverlay(){this._destroyOverlay();let e=this.touchUi,n=new mn(jm,this._viewContainerRef),r=this._overlayRef=fn(this._injector,new pi({positionStrategy:e?this._getDialogStrategy():this._getDropdownStrategy(),hasBackdrop:!0,backdropClass:[e?"cdk-overlay-dark-backdrop":"mat-overlay-transparent-backdrop",this._backdropHarnessClass],direction:this._dir||"ltr",scrollStrategy:e?mi(this._injector):this._scrollStrategy(),panelClass:`mat-datepicker-${e?"dialog":"popup"}`,disableAnimations:this._animationsDisabled}));this._getCloseStream(r).subscribe(a=>{a&&a.preventDefault(),this.close()}),r.keydownEvents().subscribe(a=>{let o=a.keyCode;(o===38||o===40||o===37||o===39||o===33||o===34)&&a.preventDefault()}),this._componentRef=r.attach(n),this._forwardContentValues(this._componentRef.instance),e||ot(()=>{r.updatePosition()},{injector:this._injector})}_destroyOverlay(){this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=this._componentRef=null)}_getDialogStrategy(){return fi(this._injector).centerHorizontally().centerVertically()}_getDropdownStrategy(){let e=hi(this._injector,this.datepickerInput.getConnectedOverlayOrigin()).withTransformOriginOn(".mat-datepicker-content").withFlexibleDimensions(!1).withViewportMargin(8).withLockedPosition();return this._setConnectedPositions(e)}_setConnectedPositions(e){let n=this.xPosition==="end"?"end":"start",r=n==="start"?"end":"start",a=this.yPosition==="above"?"bottom":"top",o=a==="top"?"bottom":"top";return e.withPositions([{originX:n,originY:o,overlayX:n,overlayY:a},{originX:n,originY:a,overlayX:n,overlayY:o},{originX:r,originY:o,overlayX:r,overlayY:a},{originX:r,originY:a,overlayX:r,overlayY:o}])}_getCloseStream(e){let n=["ctrlKey","shiftKey","metaKey"];return Ke(e.backdropClick(),e.detachments(),e.keydownEvents().pipe(Me(r=>r.keyCode===27&&!De(r)||this.datepickerInput&&De(r,"altKey")&&r.keyCode===38&&n.every(a=>!De(r,a)))))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,inputs:{calendarHeaderComponent:"calendarHeaderComponent",startAt:"startAt",startView:"startView",color:"color",touchUi:[2,"touchUi","touchUi",q],disabled:[2,"disabled","disabled",q],xPosition:"xPosition",yPosition:"yPosition",restoreFocus:[2,"restoreFocus","restoreFocus",q],dateClass:"dateClass",panelClass:"panelClass",opened:[2,"opened","opened",q]},outputs:{yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",openedStream:"opened",closedStream:"closed"},features:[pe]})}return i})(),zm=(()=>{class i extends Fm{static \u0275fac=(()=>{let e;return function(r){return(e||(e=vt(i)))(r||i)}})();static \u0275cmp=x({type:i,selectors:[["mat-datepicker"]],exportAs:["matDatepicker"],features:[ae([Vm,{provide:Fm,useExisting:i}]),ne],decls:0,vars:0,template:function(n,r){},encapsulation:2,changeDetection:0})}return i})(),zi=class{target;targetElement;value=null;constructor(t,e){this.target=t,this.targetElement=e,this.value=this.target.value}},lv=(()=>{class i{_elementRef=l(L);_dateAdapter=l(pt,{optional:!0});_dateFormats=l(ji,{optional:!0});_isInitialized=!1;get value(){return this._model?this._getValueFromModel(this._model.selection):this._pendingValue}set value(e){this._assignValueProgrammatically(e,!0)}_model;get disabled(){return!!this._disabled||this._parentDisabled()}set disabled(e){let n=e,r=this._elementRef.nativeElement;this._disabled!==n&&(this._disabled=n,this.stateChanges.next(void 0)),n&&this._isInitialized&&r.blur&&r.blur()}_disabled;dateChange=new A;dateInput=new A;stateChanges=new P;_onTouched=()=>{};_validatorOnChange=()=>{};_cvaOnChange=()=>{};_valueChangesSubscription=se.EMPTY;_localeSubscription=se.EMPTY;_pendingValue=null;_parseValidator=()=>this._lastValueValid?null:{matDatepickerParse:{text:this._elementRef.nativeElement.value}};_filterValidator=e=>{let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value));return!n||this._matchesFilter(n)?null:{matDatepickerFilter:!0}};_minValidator=e=>{let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),r=this._getMinDate();return!r||!n||this._dateAdapter.compareDate(r,n)<=0?null:{matDatepickerMin:{min:r,actual:n}}};_maxValidator=e=>{let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),r=this._getMaxDate();return!r||!n||this._dateAdapter.compareDate(r,n)>=0?null:{matDatepickerMax:{max:r,actual:n}}};_getValidators(){return[this._parseValidator,this._minValidator,this._maxValidator,this._filterValidator]}_registerModel(e){this._model=e,this._valueChangesSubscription.unsubscribe(),this._pendingValue&&this._assignValue(this._pendingValue),this._valueChangesSubscription=this._model.selectionChanged.subscribe(n=>{if(this._shouldHandleChangeEvent(n)){let r=this._getValueFromModel(n.selection);this._lastValueValid=this._isValidValue(r),this._cvaOnChange(r),this._onTouched(),this._formatValue(r),this.dateInput.emit(new zi(this,this._elementRef.nativeElement)),this.dateChange.emit(new zi(this,this._elementRef.nativeElement))}})}_lastValueValid=!1;constructor(){this._localeSubscription=this._dateAdapter.localeChanges.subscribe(()=>{this._assignValueProgrammatically(this.value,!0)})}ngAfterViewInit(){this._isInitialized=!0}ngOnChanges(e){dv(e,this._dateAdapter)&&this.stateChanges.next(void 0)}ngOnDestroy(){this._valueChangesSubscription.unsubscribe(),this._localeSubscription.unsubscribe(),this.stateChanges.complete()}registerOnValidatorChange(e){this._validatorOnChange=e}validate(e){return this._validator?this._validator(e):null}writeValue(e){this._assignValueProgrammatically(e,e!==this.value)}registerOnChange(e){this._cvaOnChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_onKeydown(e){let n=["ctrlKey","shiftKey","metaKey"];De(e,"altKey")&&e.keyCode===40&&n.every(a=>!De(e,a))&&!this._elementRef.nativeElement.readOnly&&(this._openPopup(),e.preventDefault())}_onInput(e){let n=e.target.value,r=this._lastValueValid,a=this._dateAdapter.parse(n,this._dateFormats.parse.dateInput);this._lastValueValid=this._isValidValue(a),a=this._dateAdapter.getValidDateOrNull(a);let o=!this._dateAdapter.sameDate(a,this.value);!a||o?this._cvaOnChange(a):(n&&!this.value&&this._cvaOnChange(a),r!==this._lastValueValid&&this._validatorOnChange()),o&&(this._assignValue(a),this.dateInput.emit(new zi(this,this._elementRef.nativeElement)))}_onChange(){this.dateChange.emit(new zi(this,this._elementRef.nativeElement))}_onBlur(){this.value&&this._formatValue(this.value),this._onTouched()}_formatValue(e){this._elementRef.nativeElement.value=e!=null?this._dateAdapter.format(e,this._dateFormats.display.dateInput):""}_assignValue(e){this._model?(this._assignValueToModel(e),this._pendingValue=null):this._pendingValue=e}_isValidValue(e){return!e||this._dateAdapter.isValid(e)}_parentDisabled(){return!1}_assignValueProgrammatically(e,n){e=this._dateAdapter.deserialize(e),this._lastValueValid=this._isValidValue(e),e=this._dateAdapter.getValidDateOrNull(e),this._assignValue(e),n&&this._formatValue(e)}_matchesFilter(e){let n=this._getDateFilter();return!n||n(e)}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,inputs:{value:"value",disabled:[2,"disabled","disabled",q]},outputs:{dateChange:"dateChange",dateInput:"dateInput"},features:[pe]})}return i})();function dv(i,t){let e=Object.keys(i);for(let n of e){let{previousValue:r,currentValue:a}=i[n];if(t.isDateInstance(r)&&t.isDateInstance(a)){if(!t.sameDate(r,a))return!0}else return!0}return!1}var cv={provide:ut,useExisting:qe(()=>Do),multi:!0},uv={provide:en,useExisting:qe(()=>Do),multi:!0},Do=(()=>{class i extends lv{_formField=l(zr,{optional:!0});_closedSubscription=se.EMPTY;_openedSubscription=se.EMPTY;set matDatepicker(e){e&&(this._datepicker=e,this._ariaOwns.set(e.opened?e.id:null),this._closedSubscription=e.closedStream.subscribe(()=>{this._onTouched(),this._ariaOwns.set(null)}),this._openedSubscription=e.openedStream.subscribe(()=>{this._ariaOwns.set(e.id)}),this._registerModel(e.registerInput(this)))}_datepicker;_ariaOwns=N(null);get min(){return this._min}set min(e){let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(n,this._min)||(this._min=n,this._validatorOnChange())}_min=null;get max(){return this._max}set max(e){let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(n,this._max)||(this._max=n,this._validatorOnChange())}_max=null;get dateFilter(){return this._dateFilter}set dateFilter(e){let n=this._matchesFilter(this.value);this._dateFilter=e,this._matchesFilter(this.value)!==n&&this._validatorOnChange()}_dateFilter;_validator=null;constructor(){super(),this._validator=ce.compose(super._getValidators())}getConnectedOverlayOrigin(){return this._formField?this._formField.getConnectedOverlayOrigin():this._elementRef}getOverlayLabelId(){return this._formField?this._formField.getLabelId():this._elementRef.nativeElement.getAttribute("aria-labelledby")}getThemePalette(){return this._formField?this._formField.color:void 0}getStartValue(){return this.value}ngOnDestroy(){super.ngOnDestroy(),this._closedSubscription.unsubscribe(),this._openedSubscription.unsubscribe()}_openPopup(){this._datepicker&&this._datepicker.open()}_getValueFromModel(e){return e}_assignValueToModel(e){this._model&&this._model.updateSelection(e,this)}_getMinDate(){return this._min}_getMaxDate(){return this._max}_getDateFilter(){return this._dateFilter}_shouldHandleChangeEvent(e){return e.source!==this}static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["input","matDatepicker",""]],hostAttrs:[1,"mat-datepicker-input"],hostVars:6,hostBindings:function(n,r){n&1&&F("input",function(o){return r._onInput(o)})("change",function(){return r._onChange()})("blur",function(){return r._onBlur()})("keydown",function(o){return r._onKeydown(o)}),n&2&&(He("disabled",r.disabled),B("aria-haspopup",r._datepicker?"dialog":null)("aria-owns",r._ariaOwns())("min",r.min?r._dateAdapter.toIso8601(r.min):null)("max",r.max?r._dateAdapter.toIso8601(r.max):null)("data-mat-calendar",r._datepicker?r._datepicker.id:null))},inputs:{matDatepicker:"matDatepicker",min:"min",max:"max",dateFilter:[0,"matDatepickerFilter","dateFilter"]},exportAs:["matDatepickerInput"],features:[ae([cv,uv,{provide:pm,useExisting:i}]),ne]})}return i})(),Rl=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=O({type:i,selectors:[["","matDatepickerToggleIcon",""]]})}return i})(),Nl=(()=>{class i{_intl=l(Ui);_changeDetectorRef=l(ie);_stateChanges=se.EMPTY;datepicker;tabIndex=null;ariaLabel;get disabled(){return this._disabled===void 0&&this.datepicker?this.datepicker.disabled:!!this._disabled}set disabled(e){this._disabled=e}_disabled;disableRipple=!1;_customIcon;_button;constructor(){let e=l(new di("tabindex"),{optional:!0}),n=Number(e);this.tabIndex=n||n===0?n:null}ngOnChanges(e){e.datepicker&&this._watchStateChanges()}ngOnDestroy(){this._stateChanges.unsubscribe()}ngAfterContentInit(){this._watchStateChanges()}_open(e){this.datepicker&&!this.disabled&&(this.datepicker.open(),e.stopPropagation())}_watchStateChanges(){let e=this.datepicker?this.datepicker.stateChanges:Ae(),n=this.datepicker&&this.datepicker.datepickerInput?this.datepicker.datepickerInput.stateChanges:Ae(),r=this.datepicker?Ke(this.datepicker.openedStream,this.datepicker.closedStream):Ae();this._stateChanges.unsubscribe(),this._stateChanges=Ke(this._intl.changes,e,n,r).subscribe(()=>this._changeDetectorRef.markForCheck())}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-datepicker-toggle"]],contentQueries:function(n,r,a){if(n&1&&dn(a,Rl,5),n&2){let o;z(o=H())&&(r._customIcon=o.first)}},viewQuery:function(n,r){if(n&1&&ke(Xb,5),n&2){let a;z(a=H())&&(r._button=a.first)}},hostAttrs:[1,"mat-datepicker-toggle"],hostVars:8,hostBindings:function(n,r){n&1&&F("click",function(o){return r._open(o)}),n&2&&(B("tabindex",null)("data-mat-calendar",r.datepicker?r.datepicker.id:null),w("mat-datepicker-toggle-active",r.datepicker&&r.datepicker.opened)("mat-accent",r.datepicker&&r.datepicker.color==="accent")("mat-warn",r.datepicker&&r.datepicker.color==="warn"))},inputs:{datepicker:[0,"for","datepicker"],tabIndex:"tabIndex",ariaLabel:[0,"aria-label","ariaLabel"],disabled:[2,"disabled","disabled",q],disableRipple:"disableRipple"},exportAs:["matDatepickerToggle"],features:[pe],ngContentSelectors:ev,decls:4,vars:7,consts:[["button",""],["matIconButton","","type","button",3,"tabIndex","disabled","disableRipple"],["viewBox","0 0 24 24","width","24px","height","24px","fill","currentColor","focusable","false","aria-hidden","true",1,"mat-datepicker-toggle-default-icon"],["d","M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"]],template:function(n,r){n&1&&(ve(Jb),p(0,"button",1,0),_(2,tv,2,0,":svg:svg",2),W(3),h()),n&2&&(g("tabIndex",r.disabled?-1:r.tabIndex)("disabled",r.disabled)("disableRipple",r.disableRipple),B("aria-haspopup",r.datepicker?"dialog":null)("aria-label",r.ariaLabel||r._intl.openCalendarLabel)("aria-expanded",r.datepicker?r.datepicker.opened:null),c(2),b(r._customIcon?-1:2))},dependencies:[Ba],styles:[`.mat-datepicker-toggle {
  pointer-events: auto;
  color: var(--mat-datepicker-toggle-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-datepicker-toggle button {
  color: inherit;
}

.mat-datepicker-toggle-active {
  color: var(--mat-datepicker-toggle-active-state-icon-color, var(--mat-sys-primary));
}

@media (forced-colors: active) {
  .mat-datepicker-toggle-default-icon {
    color: CanvasText;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var Hm=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({providers:[Ui],imports:[ja,Yt,fr,jn,jm,Nl,Bm,ge,ui]})}return i})();var an=class extends Error{},Gl=class extends an{constructor(t){super(`Invalid DateTime: ${t.toMessage()}`)}},$l=class extends an{constructor(t){super(`Invalid Interval: ${t.toMessage()}`)}},Kl=class extends an{constructor(t){super(`Invalid Duration: ${t.toMessage()}`)}},Tn=class extends an{},So=class extends an{constructor(t){super(`Invalid unit ${t}`)}},We=class extends an{},Kt=class extends an{constructor(){super("Zone is an abstract class")}},D="numeric",jt="short",_t="long",To={year:D,month:D,day:D},vp={year:D,month:jt,day:D},pv={year:D,month:jt,day:D,weekday:jt},yp={year:D,month:_t,day:D},Cp={year:D,month:_t,day:D,weekday:_t},xp={hour:D,minute:D},Dp={hour:D,minute:D,second:D},Mp={hour:D,minute:D,second:D,timeZoneName:jt},wp={hour:D,minute:D,second:D,timeZoneName:_t},Ep={hour:D,minute:D,hourCycle:"h23"},kp={hour:D,minute:D,second:D,hourCycle:"h23"},Op={hour:D,minute:D,second:D,hourCycle:"h23",timeZoneName:jt},Ip={hour:D,minute:D,second:D,hourCycle:"h23",timeZoneName:_t},Ap={year:D,month:D,day:D,hour:D,minute:D},Sp={year:D,month:D,day:D,hour:D,minute:D,second:D},Tp={year:D,month:jt,day:D,hour:D,minute:D},Fp={year:D,month:jt,day:D,hour:D,minute:D,second:D},hv={year:D,month:jt,day:D,weekday:jt,hour:D,minute:D},Pp={year:D,month:_t,day:D,hour:D,minute:D,timeZoneName:jt},Vp={year:D,month:_t,day:D,hour:D,minute:D,second:D,timeZoneName:jt},Rp={year:D,month:_t,day:D,weekday:_t,hour:D,minute:D,timeZoneName:_t},Np={year:D,month:_t,day:D,weekday:_t,hour:D,minute:D,second:D,timeZoneName:_t},Jn=class{get type(){throw new Kt}get name(){throw new Kt}get ianaName(){return this.name}get isUniversal(){throw new Kt}offsetName(t,e){throw new Kt}formatOffset(t,e){throw new Kt}offset(t){throw new Kt}equals(t){throw new Kt}get isValid(){throw new Kt}},Ll=null,Fo=class i extends Jn{static get instance(){return Ll===null&&(Ll=new i),Ll}get type(){return"system"}get name(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}get isUniversal(){return!1}offsetName(t,{format:e,locale:n}){return $p(t,e,n)}formatOffset(t,e){return Qr(this.offset(t),e)}offset(t){return-new Date(t).getTimezoneOffset()}equals(t){return t.type==="system"}get isValid(){return!0}},Zl=new Map;function fv(i){let t=Zl.get(i);return t===void 0&&(t=new Intl.DateTimeFormat("en-US",{hour12:!1,timeZone:i,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",era:"short"}),Zl.set(i,t)),t}var gv={year:0,month:1,day:2,era:3,hour:4,minute:5,second:6};function _v(i,t){let e=i.format(t).replace(/\u200E/g,""),n=/(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(e),[,r,a,o,s,d,u,y]=n;return[o,r,a,s,d,u,y]}function bv(i,t){let e=i.formatToParts(t),n=[];for(let r=0;r<e.length;r++){let{type:a,value:o}=e[r],s=gv[a];a==="era"?n[s]=o:j(s)||(n[s]=parseInt(o,10))}return n}var Bl=new Map,Pn=class i extends Jn{static create(t){let e=Bl.get(t);return e===void 0&&Bl.set(t,e=new i(t)),e}static resetCache(){Bl.clear(),Zl.clear()}static isValidSpecifier(t){return this.isValidZone(t)}static isValidZone(t){if(!t)return!1;try{return new Intl.DateTimeFormat("en-US",{timeZone:t}).format(),!0}catch{return!1}}constructor(t){super(),this.zoneName=t,this.valid=i.isValidZone(t)}get type(){return"iana"}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(t,{format:e,locale:n}){return $p(t,e,n,this.name)}formatOffset(t,e){return Qr(this.offset(t),e)}offset(t){if(!this.valid)return NaN;let e=new Date(t);if(isNaN(e))return NaN;let n=fv(this.name),[r,a,o,s,d,u,y]=n.formatToParts?bv(n,e):_v(n,e);s==="BC"&&(r=-Math.abs(r)+1);let Q=Bo({year:r,month:a,day:o,hour:d===24?0:d,minute:u,second:y,millisecond:0}),S=+e,me=S%1e3;return S-=me>=0?me:1e3+me,(Q-S)/(60*1e3)}equals(t){return t.type==="iana"&&t.name===this.name}get isValid(){return this.valid}},Um={};function vv(i,t={}){let e=JSON.stringify([i,t]),n=Um[e];return n||(n=new Intl.ListFormat(i,t),Um[e]=n),n}var Ql=new Map;function Xl(i,t={}){let e=JSON.stringify([i,t]),n=Ql.get(e);return n===void 0&&(n=new Intl.DateTimeFormat(i,t),Ql.set(e,n)),n}var Jl=new Map;function yv(i,t={}){let e=JSON.stringify([i,t]),n=Jl.get(e);return n===void 0&&(n=new Intl.NumberFormat(i,t),Jl.set(e,n)),n}var ed=new Map;function Cv(i,t={}){let o=t,{base:e}=o,n=sr(o,["base"]),r=JSON.stringify([i,n]),a=ed.get(r);return a===void 0&&(a=new Intl.RelativeTimeFormat(i,t),ed.set(r,a)),a}var $r=null;function xv(){return $r||($r=new Intl.DateTimeFormat().resolvedOptions().locale,$r)}var td=new Map;function Lp(i){let t=td.get(i);return t===void 0&&(t=new Intl.DateTimeFormat(i).resolvedOptions(),td.set(i,t)),t}var nd=new Map;function Dv(i){let t=nd.get(i);if(!t){let e=new Intl.Locale(i);t="getWeekInfo"in e?e.getWeekInfo():e.weekInfo,"minimalDays"in t||(t=f(f({},Bp),t)),nd.set(i,t)}return t}function Mv(i){let t=i.indexOf("-x-");t!==-1&&(i=i.substring(0,t));let e=i.indexOf("-u-");if(e===-1)return[i];{let n,r;try{n=Xl(i).resolvedOptions(),r=i}catch{let d=i.substring(0,e);n=Xl(d).resolvedOptions(),r=d}let{numberingSystem:a,calendar:o}=n;return[r,a,o]}}function wv(i,t,e){return(e||t)&&(i.includes("-u-")||(i+="-u"),e&&(i+=`-ca-${e}`),t&&(i+=`-nu-${t}`)),i}function Ev(i){let t=[];for(let e=1;e<=12;e++){let n=de.utc(2009,e,1);t.push(i(n))}return t}function kv(i){let t=[];for(let e=1;e<=7;e++){let n=de.utc(2016,11,13+e);t.push(i(n))}return t}function Mo(i,t,e,n){let r=i.listingMode();return r==="error"?null:r==="en"?e(t):n(t)}function Ov(i){return i.numberingSystem&&i.numberingSystem!=="latn"?!1:i.numberingSystem==="latn"||!i.locale||i.locale.startsWith("en")||Lp(i.locale).numberingSystem==="latn"}var id=class{constructor(t,e,n){this.padTo=n.padTo||0,this.floor=n.floor||!1;let s=n,{padTo:r,floor:a}=s,o=sr(s,["padTo","floor"]);if(!e||Object.keys(o).length>0){let d=f({useGrouping:!1},n);n.padTo>0&&(d.minimumIntegerDigits=n.padTo),this.inf=yv(t,d)}}format(t){if(this.inf){let e=this.floor?Math.floor(t):t;return this.inf.format(e)}else{let e=this.floor?Math.floor(t):fd(t,3);return Re(e,this.padTo)}}},rd=class{constructor(t,e,n){this.opts=n,this.originalZone=void 0;let r;if(this.opts.timeZone)this.dt=t;else if(t.zone.type==="fixed"){let o=-1*(t.offset/60),s=o>=0?`Etc/GMT+${o}`:`Etc/GMT${o}`;t.offset!==0&&Pn.create(s).valid?(r=s,this.dt=t):(r="UTC",this.dt=t.offset===0?t:t.setZone("UTC").plus({minutes:t.offset}),this.originalZone=t.zone)}else t.zone.type==="system"?this.dt=t:t.zone.type==="iana"?(this.dt=t,r=t.zone.name):(r="UTC",this.dt=t.setZone("UTC").plus({minutes:t.offset}),this.originalZone=t.zone);let a=f({},this.opts);a.timeZone=a.timeZone||r,this.dtf=Xl(e,a)}format(){return this.originalZone?this.formatToParts().map(({value:t})=>t).join(""):this.dtf.format(this.dt.toJSDate())}formatToParts(){let t=this.dtf.formatToParts(this.dt.toJSDate());return this.originalZone?t.map(e=>{if(e.type==="timeZoneName"){let n=this.originalZone.offsetName(this.dt.ts,{locale:this.dt.locale,format:this.opts.timeZoneName});return G(f({},e),{value:n})}else return e}):t}resolvedOptions(){return this.dtf.resolvedOptions()}},ad=class{constructor(t,e,n){this.opts=f({style:"long"},n),!e&&qp()&&(this.rtf=Cv(t,n))}format(t,e){return this.rtf?this.rtf.format(t,e):Kv(e,t,this.opts.numeric,this.opts.style!=="long")}formatToParts(t,e){return this.rtf?this.rtf.formatToParts(t,e):[]}},Bp={firstDay:1,minimalDays:4,weekend:[6,7]},ue=class i{static fromOpts(t){return i.create(t.locale,t.numberingSystem,t.outputCalendar,t.weekSettings,t.defaultToEN)}static create(t,e,n,r,a=!1){let o=t||xe.defaultLocale,s=o||(a?"en-US":xv()),d=e||xe.defaultNumberingSystem,u=n||xe.defaultOutputCalendar,y=ld(r)||xe.defaultWeekSettings;return new i(s,d,u,y,o)}static resetCache(){$r=null,Ql.clear(),Jl.clear(),ed.clear(),td.clear(),nd.clear()}static fromObject({locale:t,numberingSystem:e,outputCalendar:n,weekSettings:r}={}){return i.create(t,e,n,r)}constructor(t,e,n,r,a){let[o,s,d]=Mv(t);this.locale=o,this.numberingSystem=e||s||null,this.outputCalendar=n||d||null,this.weekSettings=r,this.intl=wv(this.locale,this.numberingSystem,this.outputCalendar),this.weekdaysCache={format:{},standalone:{}},this.monthsCache={format:{},standalone:{}},this.meridiemCache=null,this.eraCache={},this.specifiedLocale=a,this.fastNumbersCached=null}get fastNumbers(){return this.fastNumbersCached==null&&(this.fastNumbersCached=Ov(this)),this.fastNumbersCached}listingMode(){let t=this.isEnglish(),e=(this.numberingSystem===null||this.numberingSystem==="latn")&&(this.outputCalendar===null||this.outputCalendar==="gregory");return t&&e?"en":"intl"}clone(t){return!t||Object.getOwnPropertyNames(t).length===0?this:i.create(t.locale||this.specifiedLocale,t.numberingSystem||this.numberingSystem,t.outputCalendar||this.outputCalendar,ld(t.weekSettings)||this.weekSettings,t.defaultToEN||!1)}redefaultToEN(t={}){return this.clone(G(f({},t),{defaultToEN:!0}))}redefaultToSystem(t={}){return this.clone(G(f({},t),{defaultToEN:!1}))}months(t,e=!1){return Mo(this,t,Qp,()=>{let n=this.intl==="ja"||this.intl.startsWith("ja-");e&=!n;let r=e?{month:t,day:"numeric"}:{month:t},a=e?"format":"standalone";if(!this.monthsCache[a][t]){let o=n?s=>this.dtFormatter(s,r).format():s=>this.extract(s,r,"month");this.monthsCache[a][t]=Ev(o)}return this.monthsCache[a][t]})}weekdays(t,e=!1){return Mo(this,t,eh,()=>{let n=e?{weekday:t,year:"numeric",month:"long",day:"numeric"}:{weekday:t},r=e?"format":"standalone";return this.weekdaysCache[r][t]||(this.weekdaysCache[r][t]=kv(a=>this.extract(a,n,"weekday"))),this.weekdaysCache[r][t]})}meridiems(){return Mo(this,void 0,()=>th,()=>{if(!this.meridiemCache){let t={hour:"numeric",hourCycle:"h12"};this.meridiemCache=[de.utc(2016,11,13,9),de.utc(2016,11,13,19)].map(e=>this.extract(e,t,"dayperiod"))}return this.meridiemCache})}eras(t){return Mo(this,t,nh,()=>{let e={era:t};return this.eraCache[t]||(this.eraCache[t]=[de.utc(-40,1,1),de.utc(2017,1,1)].map(n=>this.extract(n,e,"era"))),this.eraCache[t]})}extract(t,e,n){let r=this.dtFormatter(t,e),a=r.formatToParts(),o=a.find(s=>s.type.toLowerCase()===n);return o?o.value:null}numberFormatter(t={}){return new id(this.intl,t.forceSimple||this.fastNumbers,t)}dtFormatter(t,e={}){return new rd(t,this.intl,e)}relFormatter(t={}){return new ad(this.intl,this.isEnglish(),t)}listFormatter(t={}){return vv(this.intl,t)}isEnglish(){return this.locale==="en"||this.locale.toLowerCase()==="en-us"||Lp(this.intl).locale.startsWith("en-us")}getWeekSettings(){return this.weekSettings?this.weekSettings:Gp()?Dv(this.locale):Bp}getStartOfWeek(){return this.getWeekSettings().firstDay}getMinDaysInFirstWeek(){return this.getWeekSettings().minimalDays}getWeekendDays(){return this.getWeekSettings().weekend}equals(t){return this.locale===t.locale&&this.numberingSystem===t.numberingSystem&&this.outputCalendar===t.outputCalendar}toString(){return`Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`}},jl=null,Ot=class i extends Jn{static get utcInstance(){return jl===null&&(jl=new i(0)),jl}static instance(t){return t===0?i.utcInstance:new i(t)}static parseSpecifier(t){if(t){let e=t.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);if(e)return new i(jo(e[1],e[2]))}return null}constructor(t){super(),this.fixed=t}get type(){return"fixed"}get name(){return this.fixed===0?"UTC":`UTC${Qr(this.fixed,"narrow")}`}get ianaName(){return this.fixed===0?"Etc/UTC":`Etc/GMT${Qr(-this.fixed,"narrow")}`}offsetName(){return this.name}formatOffset(t,e){return Qr(this.fixed,e)}get isUniversal(){return!0}offset(){return this.fixed}equals(t){return t.type==="fixed"&&t.fixed===this.fixed}get isValid(){return!0}},od=class extends Jn{constructor(t){super(),this.zoneName=t}get type(){return"invalid"}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(){return null}formatOffset(){return""}offset(){return NaN}equals(){return!1}get isValid(){return!1}};function Sn(i,t){if(j(i)||i===null)return t;if(i instanceof Jn)return i;if(Pv(i)){let e=i.toLowerCase();return e==="default"?t:e==="local"||e==="system"?Fo.instance:e==="utc"||e==="gmt"?Ot.utcInstance:Ot.parseSpecifier(e)||Pn.create(i)}else return Fn(i)?Ot.instance(i):typeof i=="object"&&"offset"in i&&typeof i.offset=="function"?i:new od(i)}var ud={arab:"[\u0660-\u0669]",arabext:"[\u06F0-\u06F9]",bali:"[\u1B50-\u1B59]",beng:"[\u09E6-\u09EF]",deva:"[\u0966-\u096F]",fullwide:"[\uFF10-\uFF19]",gujr:"[\u0AE6-\u0AEF]",hanidec:"[\u3007|\u4E00|\u4E8C|\u4E09|\u56DB|\u4E94|\u516D|\u4E03|\u516B|\u4E5D]",khmr:"[\u17E0-\u17E9]",knda:"[\u0CE6-\u0CEF]",laoo:"[\u0ED0-\u0ED9]",limb:"[\u1946-\u194F]",mlym:"[\u0D66-\u0D6F]",mong:"[\u1810-\u1819]",mymr:"[\u1040-\u1049]",orya:"[\u0B66-\u0B6F]",tamldec:"[\u0BE6-\u0BEF]",telu:"[\u0C66-\u0C6F]",thai:"[\u0E50-\u0E59]",tibt:"[\u0F20-\u0F29]",latn:"\\d"},Wm={arab:[1632,1641],arabext:[1776,1785],bali:[6992,7001],beng:[2534,2543],deva:[2406,2415],fullwide:[65296,65303],gujr:[2790,2799],khmr:[6112,6121],knda:[3302,3311],laoo:[3792,3801],limb:[6470,6479],mlym:[3430,3439],mong:[6160,6169],mymr:[4160,4169],orya:[2918,2927],tamldec:[3046,3055],telu:[3174,3183],thai:[3664,3673],tibt:[3872,3881]},Iv=ud.hanidec.replace(/[\[|\]]/g,"").split("");function Av(i){let t=parseInt(i,10);if(isNaN(t)){t="";for(let e=0;e<i.length;e++){let n=i.charCodeAt(e);if(i[e].search(ud.hanidec)!==-1)t+=Iv.indexOf(i[e]);else for(let r in Wm){let[a,o]=Wm[r];n>=a&&n<=o&&(t+=n-a)}}return parseInt(t,10)}else return t}var sd=new Map;function Sv(){sd.clear()}function Lt({numberingSystem:i},t=""){let e=i||"latn",n=sd.get(e);n===void 0&&(n=new Map,sd.set(e,n));let r=n.get(t);return r===void 0&&(r=new RegExp(`${ud[e]}${t}`),n.set(t,r)),r}var Ym=()=>Date.now(),qm="system",Gm=null,$m=null,Km=null,Zm=60,Qm,Xm=null,xe=class{static get now(){return Ym}static set now(t){Ym=t}static set defaultZone(t){qm=t}static get defaultZone(){return Sn(qm,Fo.instance)}static get defaultLocale(){return Gm}static set defaultLocale(t){Gm=t}static get defaultNumberingSystem(){return $m}static set defaultNumberingSystem(t){$m=t}static get defaultOutputCalendar(){return Km}static set defaultOutputCalendar(t){Km=t}static get defaultWeekSettings(){return Xm}static set defaultWeekSettings(t){Xm=ld(t)}static get twoDigitCutoffYear(){return Zm}static set twoDigitCutoffYear(t){Zm=t%100}static get throwOnInvalid(){return Qm}static set throwOnInvalid(t){Qm=t}static resetCaches(){ue.resetCache(),Pn.resetCache(),de.resetCache(),Sv()}},gt=class{constructor(t,e){this.reason=t,this.explanation=e}toMessage(){return this.explanation?`${this.reason}: ${this.explanation}`:this.reason}},jp=[0,31,59,90,120,151,181,212,243,273,304,334],zp=[0,31,60,91,121,152,182,213,244,274,305,335];function Et(i,t){return new gt("unit out of range",`you specified ${t} (of type ${typeof t}) as a ${i}, which is invalid`)}function md(i,t,e){let n=new Date(Date.UTC(i,t-1,e));i<100&&i>=0&&n.setUTCFullYear(n.getUTCFullYear()-1900);let r=n.getUTCDay();return r===0?7:r}function Hp(i,t,e){return e+(Jr(i)?zp:jp)[t-1]}function Up(i,t){let e=Jr(i)?zp:jp,n=e.findIndex(a=>a<t),r=t-e[n];return{month:n+1,day:r}}function pd(i,t){return(i-t+7)%7+1}function Po(i,t=4,e=1){let{year:n,month:r,day:a}=i,o=Hp(n,r,a),s=pd(md(n,r,a),e),d=Math.floor((o-s+14-t)/7),u;return d<1?(u=n-1,d=Xr(u,t,e)):d>Xr(n,t,e)?(u=n+1,d=1):u=n,f({weekYear:u,weekNumber:d,weekday:s},zo(i))}function Jm(i,t=4,e=1){let{weekYear:n,weekNumber:r,weekday:a}=i,o=pd(md(n,1,t),e),s=$i(n),d=r*7+a-o-7+t,u;d<1?(u=n-1,d+=$i(u)):d>s?(u=n+1,d-=$i(n)):u=n;let{month:y,day:T}=Up(u,d);return f({year:u,month:y,day:T},zo(i))}function zl(i){let{year:t,month:e,day:n}=i,r=Hp(t,e,n);return f({year:t,ordinal:r},zo(i))}function ep(i){let{year:t,ordinal:e}=i,{month:n,day:r}=Up(t,e);return f({year:t,month:n,day:r},zo(i))}function tp(i,t){if(!j(i.localWeekday)||!j(i.localWeekNumber)||!j(i.localWeekYear)){if(!j(i.weekday)||!j(i.weekNumber)||!j(i.weekYear))throw new Tn("Cannot mix locale-based week fields with ISO-based week fields");return j(i.localWeekday)||(i.weekday=i.localWeekday),j(i.localWeekNumber)||(i.weekNumber=i.localWeekNumber),j(i.localWeekYear)||(i.weekYear=i.localWeekYear),delete i.localWeekday,delete i.localWeekNumber,delete i.localWeekYear,{minDaysInFirstWeek:t.getMinDaysInFirstWeek(),startOfWeek:t.getStartOfWeek()}}else return{minDaysInFirstWeek:4,startOfWeek:1}}function Tv(i,t=4,e=1){let n=Lo(i.weekYear),r=kt(i.weekNumber,1,Xr(i.weekYear,t,e)),a=kt(i.weekday,1,7);return n?r?a?!1:Et("weekday",i.weekday):Et("week",i.weekNumber):Et("weekYear",i.weekYear)}function Fv(i){let t=Lo(i.year),e=kt(i.ordinal,1,$i(i.year));return t?e?!1:Et("ordinal",i.ordinal):Et("year",i.year)}function Wp(i){let t=Lo(i.year),e=kt(i.month,1,12),n=kt(i.day,1,Vo(i.year,i.month));return t?e?n?!1:Et("day",i.day):Et("month",i.month):Et("year",i.year)}function Yp(i){let{hour:t,minute:e,second:n,millisecond:r}=i,a=kt(t,0,23)||t===24&&e===0&&n===0&&r===0,o=kt(e,0,59),s=kt(n,0,59),d=kt(r,0,999);return a?o?s?d?!1:Et("millisecond",r):Et("second",n):Et("minute",e):Et("hour",t)}function j(i){return typeof i>"u"}function Fn(i){return typeof i=="number"}function Lo(i){return typeof i=="number"&&i%1===0}function Pv(i){return typeof i=="string"}function Vv(i){return Object.prototype.toString.call(i)==="[object Date]"}function qp(){try{return typeof Intl<"u"&&!!Intl.RelativeTimeFormat}catch{return!1}}function Gp(){try{return typeof Intl<"u"&&!!Intl.Locale&&("weekInfo"in Intl.Locale.prototype||"getWeekInfo"in Intl.Locale.prototype)}catch{return!1}}function Rv(i){return Array.isArray(i)?i:[i]}function np(i,t,e){if(i.length!==0)return i.reduce((n,r)=>{let a=[t(r),r];return n&&e(n[0],a[0])===n[0]?n:a},null)[1]}function Nv(i,t){return t.reduce((e,n)=>(e[n]=i[n],e),{})}function Qi(i,t){return Object.prototype.hasOwnProperty.call(i,t)}function ld(i){if(i==null)return null;if(typeof i!="object")throw new We("Week settings must be an object");if(!kt(i.firstDay,1,7)||!kt(i.minimalDays,1,7)||!Array.isArray(i.weekend)||i.weekend.some(t=>!kt(t,1,7)))throw new We("Invalid week settings");return{firstDay:i.firstDay,minimalDays:i.minimalDays,weekend:Array.from(i.weekend)}}function kt(i,t,e){return Lo(i)&&i>=t&&i<=e}function Lv(i,t){return i-t*Math.floor(i/t)}function Re(i,t=2){let e=i<0,n;return e?n="-"+(""+-i).padStart(t,"0"):n=(""+i).padStart(t,"0"),n}function An(i){if(!(j(i)||i===null||i===""))return parseInt(i,10)}function Zn(i){if(!(j(i)||i===null||i===""))return parseFloat(i)}function hd(i){if(!(j(i)||i===null||i==="")){let t=parseFloat("0."+i)*1e3;return Math.floor(t)}}function fd(i,t,e="round"){let n=10**t;switch(e){case"expand":return i>0?Math.ceil(i*n)/n:Math.floor(i*n)/n;case"trunc":return Math.trunc(i*n)/n;case"round":return Math.round(i*n)/n;case"floor":return Math.floor(i*n)/n;case"ceil":return Math.ceil(i*n)/n;default:throw new RangeError(`Value rounding ${e} is out of range`)}}function Jr(i){return i%4===0&&(i%100!==0||i%400===0)}function $i(i){return Jr(i)?366:365}function Vo(i,t){let e=Lv(t-1,12)+1,n=i+(t-e)/12;return e===2?Jr(n)?29:28:[31,null,31,30,31,30,31,31,30,31,30,31][e-1]}function Bo(i){let t=Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second,i.millisecond);return i.year<100&&i.year>=0&&(t=new Date(t),t.setUTCFullYear(i.year,i.month-1,i.day)),+t}function ip(i,t,e){return-pd(md(i,1,t),e)+t-1}function Xr(i,t=4,e=1){let n=ip(i,t,e),r=ip(i+1,t,e);return($i(i)-n+r)/7}function dd(i){return i>99?i:i>xe.twoDigitCutoffYear?1900+i:2e3+i}function $p(i,t,e,n=null){let r=new Date(i),a={hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"};n&&(a.timeZone=n);let o=f({timeZoneName:t},a),s=new Intl.DateTimeFormat(e,o).formatToParts(r).find(d=>d.type.toLowerCase()==="timezonename");return s?s.value:null}function jo(i,t){let e=parseInt(i,10);Number.isNaN(e)&&(e=0);let n=parseInt(t,10)||0,r=e<0||Object.is(e,-0)?-n:n;return e*60+r}function Kp(i){let t=Number(i);if(typeof i=="boolean"||i===""||!Number.isFinite(t))throw new We(`Invalid unit value ${i}`);return t}function Ro(i,t){let e={};for(let n in i)if(Qi(i,n)){let r=i[n];if(r==null)continue;e[t(n)]=Kp(r)}return e}function Qr(i,t){let e=Math.trunc(Math.abs(i/60)),n=Math.trunc(Math.abs(i%60)),r=i>=0?"+":"-";switch(t){case"short":return`${r}${Re(e,2)}:${Re(n,2)}`;case"narrow":return`${r}${e}${n>0?`:${n}`:""}`;case"techie":return`${r}${Re(e,2)}${Re(n,2)}`;default:throw new RangeError(`Value format ${t} is out of range for property format`)}}function zo(i){return Nv(i,["hour","minute","second","millisecond"])}var Bv=["January","February","March","April","May","June","July","August","September","October","November","December"],Zp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],jv=["J","F","M","A","M","J","J","A","S","O","N","D"];function Qp(i){switch(i){case"narrow":return[...jv];case"short":return[...Zp];case"long":return[...Bv];case"numeric":return["1","2","3","4","5","6","7","8","9","10","11","12"];case"2-digit":return["01","02","03","04","05","06","07","08","09","10","11","12"];default:return null}}var Xp=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],Jp=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],zv=["M","T","W","T","F","S","S"];function eh(i){switch(i){case"narrow":return[...zv];case"short":return[...Jp];case"long":return[...Xp];case"numeric":return["1","2","3","4","5","6","7"];default:return null}}var th=["AM","PM"],Hv=["Before Christ","Anno Domini"],Uv=["BC","AD"],Wv=["B","A"];function nh(i){switch(i){case"narrow":return[...Wv];case"short":return[...Uv];case"long":return[...Hv];default:return null}}function Yv(i){return th[i.hour<12?0:1]}function qv(i,t){return eh(t)[i.weekday-1]}function Gv(i,t){return Qp(t)[i.month-1]}function $v(i,t){return nh(t)[i.year<0?0:1]}function Kv(i,t,e="always",n=!1){let r={years:["year","yr."],quarters:["quarter","qtr."],months:["month","mo."],weeks:["week","wk."],days:["day","day","days"],hours:["hour","hr."],minutes:["minute","min."],seconds:["second","sec."]},a=["hours","minutes","seconds"].indexOf(i)===-1;if(e==="auto"&&a){let T=i==="days";switch(t){case 1:return T?"tomorrow":`next ${r[i][0]}`;case-1:return T?"yesterday":`last ${r[i][0]}`;case 0:return T?"today":`this ${r[i][0]}`}}let o=Object.is(t,-0)||t<0,s=Math.abs(t),d=s===1,u=r[i],y=n?d?u[1]:u[2]||u[1]:d?r[i][0]:i;return o?`${s} ${y} ago`:`in ${s} ${y}`}function rp(i,t){let e="";for(let n of i)n.literal?e+=n.val:e+=t(n.val);return e}var Zv={D:To,DD:vp,DDD:yp,DDDD:Cp,t:xp,tt:Dp,ttt:Mp,tttt:wp,T:Ep,TT:kp,TTT:Op,TTTT:Ip,f:Ap,ff:Tp,fff:Pp,ffff:Rp,F:Sp,FF:Fp,FFF:Vp,FFFF:Np},ft=class i{static create(t,e={}){return new i(t,e)}static parseFormat(t){let e=null,n="",r=!1,a=[];for(let o=0;o<t.length;o++){let s=t.charAt(o);s==="'"?((n.length>0||r)&&a.push({literal:r||/^\s+$/.test(n),val:n===""?"'":n}),e=null,n="",r=!r):r||s===e?n+=s:(n.length>0&&a.push({literal:/^\s+$/.test(n),val:n}),n=s,e=s)}return n.length>0&&a.push({literal:r||/^\s+$/.test(n),val:n}),a}static macroTokenToFormatOpts(t){return Zv[t]}constructor(t,e){this.opts=e,this.loc=t,this.systemLoc=null}formatWithSystemDefault(t,e){return this.systemLoc===null&&(this.systemLoc=this.loc.redefaultToSystem()),this.systemLoc.dtFormatter(t,f(f({},this.opts),e)).format()}dtFormatter(t,e={}){return this.loc.dtFormatter(t,f(f({},this.opts),e))}formatDateTime(t,e){return this.dtFormatter(t,e).format()}formatDateTimeParts(t,e){return this.dtFormatter(t,e).formatToParts()}formatInterval(t,e){return this.dtFormatter(t.start,e).dtf.formatRange(t.start.toJSDate(),t.end.toJSDate())}resolvedOptions(t,e){return this.dtFormatter(t,e).resolvedOptions()}num(t,e=0,n=void 0){if(this.opts.forceSimple)return Re(t,e);let r=f({},this.opts);return e>0&&(r.padTo=e),n&&(r.signDisplay=n),this.loc.numberFormatter(r).format(t)}formatDateTimeFromString(t,e){let n=this.loc.listingMode()==="en",r=this.loc.outputCalendar&&this.loc.outputCalendar!=="gregory",a=(S,me)=>this.loc.extract(t,S,me),o=S=>t.isOffsetFixed&&t.offset===0&&S.allowZ?"Z":t.isValid?t.zone.formatOffset(t.ts,S.format):"",s=()=>n?Yv(t):a({hour:"numeric",hourCycle:"h12"},"dayperiod"),d=(S,me)=>n?Gv(t,S):a(me?{month:S}:{month:S,day:"numeric"},"month"),u=(S,me)=>n?qv(t,S):a(me?{weekday:S}:{weekday:S,month:"long",day:"numeric"},"weekday"),y=S=>{let me=i.macroTokenToFormatOpts(S);return me?this.formatWithSystemDefault(t,me):S},T=S=>n?$v(t,S):a({era:S},"era"),Q=S=>{switch(S){case"S":return this.num(t.millisecond);case"u":case"SSS":return this.num(t.millisecond,3);case"s":return this.num(t.second);case"ss":return this.num(t.second,2);case"uu":return this.num(Math.floor(t.millisecond/10),2);case"uuu":return this.num(Math.floor(t.millisecond/100));case"m":return this.num(t.minute);case"mm":return this.num(t.minute,2);case"h":return this.num(t.hour%12===0?12:t.hour%12);case"hh":return this.num(t.hour%12===0?12:t.hour%12,2);case"H":return this.num(t.hour);case"HH":return this.num(t.hour,2);case"Z":return o({format:"narrow",allowZ:this.opts.allowZ});case"ZZ":return o({format:"short",allowZ:this.opts.allowZ});case"ZZZ":return o({format:"techie",allowZ:this.opts.allowZ});case"ZZZZ":return t.zone.offsetName(t.ts,{format:"short",locale:this.loc.locale});case"ZZZZZ":return t.zone.offsetName(t.ts,{format:"long",locale:this.loc.locale});case"z":return t.zoneName;case"a":return s();case"d":return r?a({day:"numeric"},"day"):this.num(t.day);case"dd":return r?a({day:"2-digit"},"day"):this.num(t.day,2);case"c":return this.num(t.weekday);case"ccc":return u("short",!0);case"cccc":return u("long",!0);case"ccccc":return u("narrow",!0);case"E":return this.num(t.weekday);case"EEE":return u("short",!1);case"EEEE":return u("long",!1);case"EEEEE":return u("narrow",!1);case"L":return r?a({month:"numeric",day:"numeric"},"month"):this.num(t.month);case"LL":return r?a({month:"2-digit",day:"numeric"},"month"):this.num(t.month,2);case"LLL":return d("short",!0);case"LLLL":return d("long",!0);case"LLLLL":return d("narrow",!0);case"M":return r?a({month:"numeric"},"month"):this.num(t.month);case"MM":return r?a({month:"2-digit"},"month"):this.num(t.month,2);case"MMM":return d("short",!1);case"MMMM":return d("long",!1);case"MMMMM":return d("narrow",!1);case"y":return r?a({year:"numeric"},"year"):this.num(t.year);case"yy":return r?a({year:"2-digit"},"year"):this.num(t.year.toString().slice(-2),2);case"yyyy":return r?a({year:"numeric"},"year"):this.num(t.year,4);case"yyyyyy":return r?a({year:"numeric"},"year"):this.num(t.year,6);case"G":return T("short");case"GG":return T("long");case"GGGGG":return T("narrow");case"kk":return this.num(t.weekYear.toString().slice(-2),2);case"kkkk":return this.num(t.weekYear,4);case"W":return this.num(t.weekNumber);case"WW":return this.num(t.weekNumber,2);case"n":return this.num(t.localWeekNumber);case"nn":return this.num(t.localWeekNumber,2);case"ii":return this.num(t.localWeekYear.toString().slice(-2),2);case"iiii":return this.num(t.localWeekYear,4);case"o":return this.num(t.ordinal);case"ooo":return this.num(t.ordinal,3);case"q":return this.num(t.quarter);case"qq":return this.num(t.quarter,2);case"X":return this.num(Math.floor(t.ts/1e3));case"x":return this.num(t.ts);default:return y(S)}};return rp(i.parseFormat(e),Q)}formatDurationFromString(t,e){let n=this.opts.signMode==="negativeLargestOnly"?-1:1,r=y=>{switch(y[0]){case"S":return"milliseconds";case"s":return"seconds";case"m":return"minutes";case"h":return"hours";case"d":return"days";case"w":return"weeks";case"M":return"months";case"y":return"years";default:return null}},a=(y,T)=>Q=>{let S=r(Q);if(S){let me=T.isNegativeDuration&&S!==T.largestUnit?n:1,Ie;return this.opts.signMode==="negativeLargestOnly"&&S!==T.largestUnit?Ie="never":this.opts.signMode==="all"?Ie="always":Ie="auto",this.num(y.get(S)*me,Q.length,Ie)}else return Q},o=i.parseFormat(e),s=o.reduce((y,{literal:T,val:Q})=>T?y:y.concat(Q),[]),d=t.shiftTo(...s.map(r).filter(y=>y)),u={isNegativeDuration:d<0,largestUnit:Object.keys(d.values)[0]};return rp(o,a(d,u))}},ih=/[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;function Xi(...i){let t=i.reduce((e,n)=>e+n.source,"");return RegExp(`^${t}$`)}function Ji(...i){return t=>i.reduce(([e,n,r],a)=>{let[o,s,d]=a(t,r);return[f(f({},e),o),s||n,d]},[{},null,1]).slice(0,2)}function er(i,...t){if(i==null)return[null,null];for(let[e,n]of t){let r=e.exec(i);if(r)return n(r)}return[null,null]}function rh(...i){return(t,e)=>{let n={},r;for(r=0;r<i.length;r++)n[i[r]]=An(t[e+r]);return[n,null,e+r]}}var ah=/(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/,Qv=`(?:${ah.source}?(?:\\[(${ih.source})\\])?)?`,gd=/(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/,oh=RegExp(`${gd.source}${Qv}`),_d=RegExp(`(?:[Tt]${oh.source})?`),Xv=/([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/,Jv=/(\d{4})-?W(\d\d)(?:-?(\d))?/,ey=/(\d{4})-?(\d{3})/,ty=rh("weekYear","weekNumber","weekDay"),ny=rh("year","ordinal"),iy=/(\d{4})-(\d\d)-(\d\d)/,sh=RegExp(`${gd.source} ?(?:${ah.source}|(${ih.source}))?`),ry=RegExp(`(?: ${sh.source})?`);function Ki(i,t,e){let n=i[t];return j(n)?e:An(n)}function ay(i,t){return[{year:Ki(i,t),month:Ki(i,t+1,1),day:Ki(i,t+2,1)},null,t+3]}function tr(i,t){return[{hours:Ki(i,t,0),minutes:Ki(i,t+1,0),seconds:Ki(i,t+2,0),milliseconds:hd(i[t+3])},null,t+4]}function ea(i,t){let e=!i[t]&&!i[t+1],n=jo(i[t+1],i[t+2]),r=e?null:Ot.instance(n);return[{},r,t+3]}function ta(i,t){let e=i[t]?Pn.create(i[t]):null;return[{},e,t+1]}var oy=RegExp(`^T?${gd.source}$`),sy=/^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;function ly(i){let[t,e,n,r,a,o,s,d,u]=i,y=t[0]==="-",T=d&&d[0]==="-",Q=(S,me=!1)=>S!==void 0&&(me||S&&y)?-S:S;return[{years:Q(Zn(e)),months:Q(Zn(n)),weeks:Q(Zn(r)),days:Q(Zn(a)),hours:Q(Zn(o)),minutes:Q(Zn(s)),seconds:Q(Zn(d),d==="-0"),milliseconds:Q(hd(u),T)}]}var dy={GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480};function bd(i,t,e,n,r,a,o){let s={year:t.length===2?dd(An(t)):An(t),month:Zp.indexOf(e)+1,day:An(n),hour:An(r),minute:An(a)};return o&&(s.second=An(o)),i&&(s.weekday=i.length>3?Xp.indexOf(i)+1:Jp.indexOf(i)+1),s}var cy=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;function uy(i){let[,t,e,n,r,a,o,s,d,u,y,T]=i,Q=bd(t,r,n,e,a,o,s),S;return d?S=dy[d]:u?S=0:S=jo(y,T),[Q,new Ot(S)]}function my(i){return i.replace(/\([^()]*\)|[\n\t]/g," ").replace(/(\s\s+)/g," ").trim()}var py=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/,hy=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/,fy=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;function ap(i){let[,t,e,n,r,a,o,s]=i;return[bd(t,r,n,e,a,o,s),Ot.utcInstance]}function gy(i){let[,t,e,n,r,a,o,s]=i;return[bd(t,s,e,n,r,a,o),Ot.utcInstance]}var _y=Xi(Xv,_d),by=Xi(Jv,_d),vy=Xi(ey,_d),yy=Xi(oh),lh=Ji(ay,tr,ea,ta),Cy=Ji(ty,tr,ea,ta),xy=Ji(ny,tr,ea,ta),Dy=Ji(tr,ea,ta);function My(i){return er(i,[_y,lh],[by,Cy],[vy,xy],[yy,Dy])}function wy(i){return er(my(i),[cy,uy])}function Ey(i){return er(i,[py,ap],[hy,ap],[fy,gy])}function ky(i){return er(i,[sy,ly])}var Oy=Ji(tr);function Iy(i){return er(i,[oy,Oy])}var Ay=Xi(iy,ry),Sy=Xi(sh),Ty=Ji(tr,ea,ta);function Fy(i){return er(i,[Ay,lh],[Sy,Ty])}var op="Invalid Duration",dh={weeks:{days:7,hours:168,minutes:10080,seconds:10080*60,milliseconds:10080*60*1e3},days:{hours:24,minutes:1440,seconds:1440*60,milliseconds:1440*60*1e3},hours:{minutes:60,seconds:3600,milliseconds:3600*1e3},minutes:{seconds:60,milliseconds:60*1e3},seconds:{milliseconds:1e3}},Py=f({years:{quarters:4,months:12,weeks:52,days:365,hours:365*24,minutes:365*24*60,seconds:365*24*60*60,milliseconds:365*24*60*60*1e3},quarters:{months:3,weeks:13,days:91,hours:2184,minutes:2184*60,seconds:2184*60*60,milliseconds:2184*60*60*1e3},months:{weeks:4,days:30,hours:720,minutes:720*60,seconds:720*60*60,milliseconds:720*60*60*1e3}},dh),wt=146097/400,Wi=146097/4800,Vy=f({years:{quarters:4,months:12,weeks:wt/7,days:wt,hours:wt*24,minutes:wt*24*60,seconds:wt*24*60*60,milliseconds:wt*24*60*60*1e3},quarters:{months:3,weeks:wt/28,days:wt/4,hours:wt*24/4,minutes:wt*24*60/4,seconds:wt*24*60*60/4,milliseconds:wt*24*60*60*1e3/4},months:{weeks:Wi/7,days:Wi,hours:Wi*24,minutes:Wi*24*60,seconds:Wi*24*60*60,milliseconds:Wi*24*60*60*1e3}},dh),Xn=["years","quarters","months","weeks","days","hours","minutes","seconds","milliseconds"],Ry=Xn.slice(0).reverse();function rn(i,t,e=!1){let n={values:e?t.values:f(f({},i.values),t.values||{}),loc:i.loc.clone(t.loc),conversionAccuracy:t.conversionAccuracy||i.conversionAccuracy,matrix:t.matrix||i.matrix};return new Ye(n)}function ch(i,t){let e=t.milliseconds??0;for(let n of Ry.slice(1))t[n]&&(e+=t[n]*i[n].milliseconds);return e}function sp(i,t){let e=ch(i,t)<0?-1:1;Xn.reduceRight((n,r)=>{if(j(t[r]))return n;if(n){let a=t[n]*e,o=i[r][n],s=Math.floor(a/o);t[r]+=s*e,t[n]-=s*o*e}return r},null),Xn.reduce((n,r)=>{if(j(t[r]))return n;if(n){let a=t[n]%1;t[n]-=a,t[r]+=a*i[n][r]}return r},null)}function lp(i){let t={};for(let[e,n]of Object.entries(i))n!==0&&(t[e]=n);return t}var Ye=class i{constructor(t){let e=t.conversionAccuracy==="longterm"||!1,n=e?Vy:Py;t.matrix&&(n=t.matrix),this.values=t.values,this.loc=t.loc||ue.create(),this.conversionAccuracy=e?"longterm":"casual",this.invalid=t.invalid||null,this.matrix=n,this.isLuxonDuration=!0}static fromMillis(t,e){return i.fromObject({milliseconds:t},e)}static fromObject(t,e={}){if(t==null||typeof t!="object")throw new We(`Duration.fromObject: argument expected to be an object, got ${t===null?"null":typeof t}`);return new i({values:Ro(t,i.normalizeUnit),loc:ue.fromObject(e),conversionAccuracy:e.conversionAccuracy,matrix:e.matrix})}static fromDurationLike(t){if(Fn(t))return i.fromMillis(t);if(i.isDuration(t))return t;if(typeof t=="object")return i.fromObject(t);throw new We(`Unknown duration argument ${t} of type ${typeof t}`)}static fromISO(t,e){let[n]=ky(t);return n?i.fromObject(n,e):i.invalid("unparsable",`the input "${t}" can't be parsed as ISO 8601`)}static fromISOTime(t,e){let[n]=Iy(t);return n?i.fromObject(n,e):i.invalid("unparsable",`the input "${t}" can't be parsed as ISO 8601`)}static invalid(t,e=null){if(!t)throw new We("need to specify a reason the Duration is invalid");let n=t instanceof gt?t:new gt(t,e);if(xe.throwOnInvalid)throw new Kl(n);return new i({invalid:n})}static normalizeUnit(t){let e={year:"years",years:"years",quarter:"quarters",quarters:"quarters",month:"months",months:"months",week:"weeks",weeks:"weeks",day:"days",days:"days",hour:"hours",hours:"hours",minute:"minutes",minutes:"minutes",second:"seconds",seconds:"seconds",millisecond:"milliseconds",milliseconds:"milliseconds"}[t&&t.toLowerCase()];if(!e)throw new So(t);return e}static isDuration(t){return t&&t.isLuxonDuration||!1}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}toFormat(t,e={}){let n=G(f({},e),{floor:e.round!==!1&&e.floor!==!1});return this.isValid?ft.create(this.loc,n).formatDurationFromString(this,t):op}toHuman(t={}){if(!this.isValid)return op;let e=t.showZeros!==!1,n=Xn.map(r=>{let a=this.values[r];return j(a)||a===0&&!e?null:this.loc.numberFormatter(G(f({style:"unit",unitDisplay:"long"},t),{unit:r.slice(0,-1)})).format(a)}).filter(r=>r);return this.loc.listFormatter(f({type:"conjunction",style:t.listStyle||"narrow"},t)).format(n)}toObject(){return this.isValid?f({},this.values):{}}toISO(){if(!this.isValid)return null;let t="P";return this.years!==0&&(t+=this.years+"Y"),(this.months!==0||this.quarters!==0)&&(t+=this.months+this.quarters*3+"M"),this.weeks!==0&&(t+=this.weeks+"W"),this.days!==0&&(t+=this.days+"D"),(this.hours!==0||this.minutes!==0||this.seconds!==0||this.milliseconds!==0)&&(t+="T"),this.hours!==0&&(t+=this.hours+"H"),this.minutes!==0&&(t+=this.minutes+"M"),(this.seconds!==0||this.milliseconds!==0)&&(t+=fd(this.seconds+this.milliseconds/1e3,3)+"S"),t==="P"&&(t+="T0S"),t}toISOTime(t={}){if(!this.isValid)return null;let e=this.toMillis();return e<0||e>=864e5?null:(t=G(f({suppressMilliseconds:!1,suppressSeconds:!1,includePrefix:!1,format:"extended"},t),{includeOffset:!1}),de.fromMillis(e,{zone:"UTC"}).toISOTime(t))}toJSON(){return this.toISO()}toString(){return this.toISO()}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`Duration { values: ${JSON.stringify(this.values)} }`:`Duration { Invalid, reason: ${this.invalidReason} }`}toMillis(){return this.isValid?ch(this.matrix,this.values):NaN}valueOf(){return this.toMillis()}plus(t){if(!this.isValid)return this;let e=i.fromDurationLike(t),n={};for(let r of Xn)(Qi(e.values,r)||Qi(this.values,r))&&(n[r]=e.get(r)+this.get(r));return rn(this,{values:n},!0)}minus(t){if(!this.isValid)return this;let e=i.fromDurationLike(t);return this.plus(e.negate())}mapUnits(t){if(!this.isValid)return this;let e={};for(let n of Object.keys(this.values))e[n]=Kp(t(this.values[n],n));return rn(this,{values:e},!0)}get(t){return this[i.normalizeUnit(t)]}set(t){if(!this.isValid)return this;let e=f(f({},this.values),Ro(t,i.normalizeUnit));return rn(this,{values:e})}reconfigure({locale:t,numberingSystem:e,conversionAccuracy:n,matrix:r}={}){let o={loc:this.loc.clone({locale:t,numberingSystem:e}),matrix:r,conversionAccuracy:n};return rn(this,o)}as(t){return this.isValid?this.shiftTo(t).get(t):NaN}normalize(){if(!this.isValid)return this;let t=this.toObject();return sp(this.matrix,t),rn(this,{values:t},!0)}rescale(){if(!this.isValid)return this;let t=lp(this.normalize().shiftToAll().toObject());return rn(this,{values:t},!0)}shiftTo(...t){if(!this.isValid)return this;if(t.length===0)return this;t=t.map(o=>i.normalizeUnit(o));let e={},n={},r=this.toObject(),a;for(let o of Xn)if(t.indexOf(o)>=0){a=o;let s=0;for(let u in n)s+=this.matrix[u][o]*n[u],n[u]=0;Fn(r[o])&&(s+=r[o]);let d=Math.trunc(s);e[o]=d,n[o]=(s*1e3-d*1e3)/1e3}else Fn(r[o])&&(n[o]=r[o]);for(let o in n)n[o]!==0&&(e[a]+=o===a?n[o]:n[o]/this.matrix[a][o]);return sp(this.matrix,e),rn(this,{values:e},!0)}shiftToAll(){return this.isValid?this.shiftTo("years","months","weeks","days","hours","minutes","seconds","milliseconds"):this}negate(){if(!this.isValid)return this;let t={};for(let e of Object.keys(this.values))t[e]=this.values[e]===0?0:-this.values[e];return rn(this,{values:t},!0)}removeZeros(){if(!this.isValid)return this;let t=lp(this.values);return rn(this,{values:t},!0)}get years(){return this.isValid?this.values.years||0:NaN}get quarters(){return this.isValid?this.values.quarters||0:NaN}get months(){return this.isValid?this.values.months||0:NaN}get weeks(){return this.isValid?this.values.weeks||0:NaN}get days(){return this.isValid?this.values.days||0:NaN}get hours(){return this.isValid?this.values.hours||0:NaN}get minutes(){return this.isValid?this.values.minutes||0:NaN}get seconds(){return this.isValid?this.values.seconds||0:NaN}get milliseconds(){return this.isValid?this.values.milliseconds||0:NaN}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}equals(t){if(!this.isValid||!t.isValid||!this.loc.equals(t.loc))return!1;function e(n,r){return n===void 0||n===0?r===void 0||r===0:n===r}for(let n of Xn)if(!e(this.values[n],t.values[n]))return!1;return!0}},Yi="Invalid Interval";function Ny(i,t){return!i||!i.isValid?Zi.invalid("missing or invalid start"):!t||!t.isValid?Zi.invalid("missing or invalid end"):t<i?Zi.invalid("end before start",`The end of an interval must be after its start, but you had start=${i.toISO()} and end=${t.toISO()}`):null}var Zi=class i{constructor(t){this.s=t.start,this.e=t.end,this.invalid=t.invalid||null,this.isLuxonInterval=!0}static invalid(t,e=null){if(!t)throw new We("need to specify a reason the Interval is invalid");let n=t instanceof gt?t:new gt(t,e);if(xe.throwOnInvalid)throw new $l(n);return new i({invalid:n})}static fromDateTimes(t,e){let n=Gr(t),r=Gr(e),a=Ny(n,r);return a??new i({start:n,end:r})}static after(t,e){let n=Ye.fromDurationLike(e),r=Gr(t);return i.fromDateTimes(r,r.plus(n))}static before(t,e){let n=Ye.fromDurationLike(e),r=Gr(t);return i.fromDateTimes(r.minus(n),r)}static fromISO(t,e){let[n,r]=(t||"").split("/",2);if(n&&r){let a,o;try{a=de.fromISO(n,e),o=a.isValid}catch{o=!1}let s,d;try{s=de.fromISO(r,e),d=s.isValid}catch{d=!1}if(o&&d)return i.fromDateTimes(a,s);if(o){let u=Ye.fromISO(r,e);if(u.isValid)return i.after(a,u)}else if(d){let u=Ye.fromISO(n,e);if(u.isValid)return i.before(s,u)}}return i.invalid("unparsable",`the input "${t}" can't be parsed as ISO 8601`)}static isInterval(t){return t&&t.isLuxonInterval||!1}get start(){return this.isValid?this.s:null}get end(){return this.isValid?this.e:null}get lastDateTime(){return this.isValid&&this.e?this.e.minus(1):null}get isValid(){return this.invalidReason===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}length(t="milliseconds"){return this.isValid?this.toDuration(t).get(t):NaN}count(t="milliseconds",e){if(!this.isValid)return NaN;let n=this.start.startOf(t,e),r;return e?.useLocaleWeeks?r=this.end.reconfigure({locale:n.locale}):r=this.end,r=r.startOf(t,e),Math.floor(r.diff(n,t).get(t))+(r.valueOf()!==this.end.valueOf())}hasSame(t){return this.isValid?this.isEmpty()||this.e.minus(1).hasSame(this.s,t):!1}isEmpty(){return this.s.valueOf()===this.e.valueOf()}isAfter(t){return this.isValid?this.s>t:!1}isBefore(t){return this.isValid?this.e<=t:!1}contains(t){return this.isValid?this.s<=t&&this.e>t:!1}set({start:t,end:e}={}){return this.isValid?i.fromDateTimes(t||this.s,e||this.e):this}splitAt(...t){if(!this.isValid)return[];let e=t.map(Gr).filter(o=>this.contains(o)).sort((o,s)=>o.toMillis()-s.toMillis()),n=[],{s:r}=this,a=0;for(;r<this.e;){let o=e[a]||this.e,s=+o>+this.e?this.e:o;n.push(i.fromDateTimes(r,s)),r=s,a+=1}return n}splitBy(t){let e=Ye.fromDurationLike(t);if(!this.isValid||!e.isValid||e.as("milliseconds")===0)return[];let{s:n}=this,r=1,a,o=[];for(;n<this.e;){let s=this.start.plus(e.mapUnits(d=>d*r));a=+s>+this.e?this.e:s,o.push(i.fromDateTimes(n,a)),n=a,r+=1}return o}divideEqually(t){return this.isValid?this.splitBy(this.length()/t).slice(0,t):[]}overlaps(t){return this.e>t.s&&this.s<t.e}abutsStart(t){return this.isValid?+this.e==+t.s:!1}abutsEnd(t){return this.isValid?+t.e==+this.s:!1}engulfs(t){return this.isValid?this.s<=t.s&&this.e>=t.e:!1}equals(t){return!this.isValid||!t.isValid?!1:this.s.equals(t.s)&&this.e.equals(t.e)}intersection(t){if(!this.isValid)return this;let e=this.s>t.s?this.s:t.s,n=this.e<t.e?this.e:t.e;return e>=n?null:i.fromDateTimes(e,n)}union(t){if(!this.isValid)return this;let e=this.s<t.s?this.s:t.s,n=this.e>t.e?this.e:t.e;return i.fromDateTimes(e,n)}static merge(t){let[e,n]=t.sort((r,a)=>r.s-a.s).reduce(([r,a],o)=>a?a.overlaps(o)||a.abutsStart(o)?[r,a.union(o)]:[r.concat([a]),o]:[r,o],[[],null]);return n&&e.push(n),e}static xor(t){let e=null,n=0,r=[],a=t.map(d=>[{time:d.s,type:"s"},{time:d.e,type:"e"}]),o=Array.prototype.concat(...a),s=o.sort((d,u)=>d.time-u.time);for(let d of s)n+=d.type==="s"?1:-1,n===1?e=d.time:(e&&+e!=+d.time&&r.push(i.fromDateTimes(e,d.time)),e=null);return i.merge(r)}difference(...t){return i.xor([this].concat(t)).map(e=>this.intersection(e)).filter(e=>e&&!e.isEmpty())}toString(){return this.isValid?`[${this.s.toISO()} \u2013 ${this.e.toISO()})`:Yi}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`:`Interval { Invalid, reason: ${this.invalidReason} }`}toLocaleString(t=To,e={}){return this.isValid?ft.create(this.s.loc.clone(e),t).formatInterval(this):Yi}toISO(t){return this.isValid?`${this.s.toISO(t)}/${this.e.toISO(t)}`:Yi}toISODate(){return this.isValid?`${this.s.toISODate()}/${this.e.toISODate()}`:Yi}toISOTime(t){return this.isValid?`${this.s.toISOTime(t)}/${this.e.toISOTime(t)}`:Yi}toFormat(t,{separator:e=" \u2013 "}={}){return this.isValid?`${this.s.toFormat(t)}${e}${this.e.toFormat(t)}`:Yi}toDuration(t,e){return this.isValid?this.e.diff(this.s,t,e):Ye.invalid(this.invalidReason)}mapEndpoints(t){return i.fromDateTimes(t(this.s),t(this.e))}},Gi=class{static hasDST(t=xe.defaultZone){let e=de.now().setZone(t).set({month:12});return!t.isUniversal&&e.offset!==e.set({month:6}).offset}static isValidIANAZone(t){return Pn.isValidZone(t)}static normalizeZone(t){return Sn(t,xe.defaultZone)}static getStartOfWeek({locale:t=null,locObj:e=null}={}){return(e||ue.create(t)).getStartOfWeek()}static getMinimumDaysInFirstWeek({locale:t=null,locObj:e=null}={}){return(e||ue.create(t)).getMinDaysInFirstWeek()}static getWeekendWeekdays({locale:t=null,locObj:e=null}={}){return(e||ue.create(t)).getWeekendDays().slice()}static months(t="long",{locale:e=null,numberingSystem:n=null,locObj:r=null,outputCalendar:a="gregory"}={}){return(r||ue.create(e,n,a)).months(t)}static monthsFormat(t="long",{locale:e=null,numberingSystem:n=null,locObj:r=null,outputCalendar:a="gregory"}={}){return(r||ue.create(e,n,a)).months(t,!0)}static weekdays(t="long",{locale:e=null,numberingSystem:n=null,locObj:r=null}={}){return(r||ue.create(e,n,null)).weekdays(t)}static weekdaysFormat(t="long",{locale:e=null,numberingSystem:n=null,locObj:r=null}={}){return(r||ue.create(e,n,null)).weekdays(t,!0)}static meridiems({locale:t=null}={}){return ue.create(t).meridiems()}static eras(t="short",{locale:e=null}={}){return ue.create(e,null,"gregory").eras(t)}static features(){return{relative:qp(),localeWeek:Gp()}}};function dp(i,t){let e=r=>r.toUTC(0,{keepLocalTime:!0}).startOf("day").valueOf(),n=e(t)-e(i);return Math.floor(Ye.fromMillis(n).as("days"))}function Ly(i,t,e){let n=[["years",(d,u)=>u.year-d.year],["quarters",(d,u)=>u.quarter-d.quarter+(u.year-d.year)*4],["months",(d,u)=>u.month-d.month+(u.year-d.year)*12],["weeks",(d,u)=>{let y=dp(d,u);return(y-y%7)/7}],["days",dp]],r={},a=i,o,s;for(let[d,u]of n)e.indexOf(d)>=0&&(o=d,r[d]=u(i,t),s=a.plus(r),s>t?(r[d]--,i=a.plus(r),i>t&&(s=i,r[d]--,i=a.plus(r))):i=s);return[i,r,s,o]}function By(i,t,e,n){let[r,a,o,s]=Ly(i,t,e),d=t-r,u=e.filter(T=>["hours","minutes","seconds","milliseconds"].indexOf(T)>=0);u.length===0&&(o<t&&(o=r.plus({[s]:1})),o!==r&&(a[s]=(a[s]||0)+d/(o-r)));let y=Ye.fromObject(a,n);return u.length>0?Ye.fromMillis(d,n).shiftTo(...u).plus(y):y}var jy="missing Intl.DateTimeFormat.formatToParts support";function oe(i,t=e=>e){return{regex:i,deser:([e])=>t(Av(e))}}var zy="\xA0",uh=`[ ${zy}]`,mh=new RegExp(uh,"g");function Hy(i){return i.replace(/\./g,"\\.?").replace(mh,uh)}function cp(i){return i.replace(/\./g,"").replace(mh," ").toLowerCase()}function Bt(i,t){return i===null?null:{regex:RegExp(i.map(Hy).join("|")),deser:([e])=>i.findIndex(n=>cp(e)===cp(n))+t}}function up(i,t){return{regex:i,deser:([,e,n])=>jo(e,n),groups:t}}function wo(i){return{regex:i,deser:([t])=>t}}function Uy(i){return i.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g,"\\$&")}function Wy(i,t){let e=Lt(t),n=Lt(t,"{2}"),r=Lt(t,"{3}"),a=Lt(t,"{4}"),o=Lt(t,"{6}"),s=Lt(t,"{1,2}"),d=Lt(t,"{1,3}"),u=Lt(t,"{1,6}"),y=Lt(t,"{1,9}"),T=Lt(t,"{2,4}"),Q=Lt(t,"{4,6}"),S=et=>({regex:RegExp(Uy(et.val)),deser:([Zt])=>Zt,literal:!0}),Ie=(et=>{if(i.literal)return S(et);switch(et.val){case"G":return Bt(t.eras("short"),0);case"GG":return Bt(t.eras("long"),0);case"y":return oe(u);case"yy":return oe(T,dd);case"yyyy":return oe(a);case"yyyyy":return oe(Q);case"yyyyyy":return oe(o);case"M":return oe(s);case"MM":return oe(n);case"MMM":return Bt(t.months("short",!0),1);case"MMMM":return Bt(t.months("long",!0),1);case"L":return oe(s);case"LL":return oe(n);case"LLL":return Bt(t.months("short",!1),1);case"LLLL":return Bt(t.months("long",!1),1);case"d":return oe(s);case"dd":return oe(n);case"o":return oe(d);case"ooo":return oe(r);case"HH":return oe(n);case"H":return oe(s);case"hh":return oe(n);case"h":return oe(s);case"mm":return oe(n);case"m":return oe(s);case"q":return oe(s);case"qq":return oe(n);case"s":return oe(s);case"ss":return oe(n);case"S":return oe(d);case"SSS":return oe(r);case"u":return wo(y);case"uu":return wo(s);case"uuu":return oe(e);case"a":return Bt(t.meridiems(),0);case"kkkk":return oe(a);case"kk":return oe(T,dd);case"W":return oe(s);case"WW":return oe(n);case"E":case"c":return oe(e);case"EEE":return Bt(t.weekdays("short",!1),1);case"EEEE":return Bt(t.weekdays("long",!1),1);case"ccc":return Bt(t.weekdays("short",!0),1);case"cccc":return Bt(t.weekdays("long",!0),1);case"Z":case"ZZ":return up(new RegExp(`([+-]${s.source})(?::(${n.source}))?`),2);case"ZZZ":return up(new RegExp(`([+-]${s.source})(${n.source})?`),2);case"z":return wo(/[a-z_+-/]{1,256}?/i);case" ":return wo(/[^\S\n\r]/);default:return S(et)}})(i)||{invalidReason:jy};return Ie.token=i,Ie}var Yy={year:{"2-digit":"yy",numeric:"yyyyy"},month:{numeric:"M","2-digit":"MM",short:"MMM",long:"MMMM"},day:{numeric:"d","2-digit":"dd"},weekday:{short:"EEE",long:"EEEE"},dayperiod:"a",dayPeriod:"a",hour12:{numeric:"h","2-digit":"hh"},hour24:{numeric:"H","2-digit":"HH"},minute:{numeric:"m","2-digit":"mm"},second:{numeric:"s","2-digit":"ss"},timeZoneName:{long:"ZZZZZ",short:"ZZZ"}};function qy(i,t,e){let{type:n,value:r}=i;if(n==="literal"){let d=/^\s+$/.test(r);return{literal:!d,val:d?" ":r}}let a=t[n],o=n;n==="hour"&&(t.hour12!=null?o=t.hour12?"hour12":"hour24":t.hourCycle!=null?t.hourCycle==="h11"||t.hourCycle==="h12"?o="hour12":o="hour24":o=e.hour12?"hour12":"hour24");let s=Yy[o];if(typeof s=="object"&&(s=s[a]),s)return{literal:!1,val:s}}function Gy(i){return[`^${i.map(e=>e.regex).reduce((e,n)=>`${e}(${n.source})`,"")}$`,i]}function $y(i,t,e){let n=i.match(t);if(n){let r={},a=1;for(let o in e)if(Qi(e,o)){let s=e[o],d=s.groups?s.groups+1:1;!s.literal&&s.token&&(r[s.token.val[0]]=s.deser(n.slice(a,a+d))),a+=d}return[n,r]}else return[n,{}]}function Ky(i){let t=a=>{switch(a){case"S":return"millisecond";case"s":return"second";case"m":return"minute";case"h":case"H":return"hour";case"d":return"day";case"o":return"ordinal";case"L":case"M":return"month";case"y":return"year";case"E":case"c":return"weekday";case"W":return"weekNumber";case"k":return"weekYear";case"q":return"quarter";default:return null}},e=null,n;return j(i.z)||(e=Pn.create(i.z)),j(i.Z)||(e||(e=new Ot(i.Z)),n=i.Z),j(i.q)||(i.M=(i.q-1)*3+1),j(i.h)||(i.h<12&&i.a===1?i.h+=12:i.h===12&&i.a===0&&(i.h=0)),i.G===0&&i.y&&(i.y=-i.y),j(i.u)||(i.S=hd(i.u)),[Object.keys(i).reduce((a,o)=>{let s=t(o);return s&&(a[s]=i[o]),a},{}),e,n]}var Hl=null;function Zy(){return Hl||(Hl=de.fromMillis(1555555555555)),Hl}function Qy(i,t){if(i.literal)return i;let e=ft.macroTokenToFormatOpts(i.val),n=fh(e,t);return n==null||n.includes(void 0)?i:n}function ph(i,t){return Array.prototype.concat(...i.map(e=>Qy(e,t)))}var No=class{constructor(t,e){if(this.locale=t,this.format=e,this.tokens=ph(ft.parseFormat(e),t),this.units=this.tokens.map(n=>Wy(n,t)),this.disqualifyingUnit=this.units.find(n=>n.invalidReason),!this.disqualifyingUnit){let[n,r]=Gy(this.units);this.regex=RegExp(n,"i"),this.handlers=r}}explainFromTokens(t){if(this.isValid){let[e,n]=$y(t,this.regex,this.handlers),[r,a,o]=n?Ky(n):[null,null,void 0];if(Qi(n,"a")&&Qi(n,"H"))throw new Tn("Can't include meridiem when specifying 24-hour format");return{input:t,tokens:this.tokens,regex:this.regex,rawMatches:e,matches:n,result:r,zone:a,specificOffset:o}}else return{input:t,tokens:this.tokens,invalidReason:this.invalidReason}}get isValid(){return!this.disqualifyingUnit}get invalidReason(){return this.disqualifyingUnit?this.disqualifyingUnit.invalidReason:null}};function hh(i,t,e){return new No(i,e).explainFromTokens(t)}function Xy(i,t,e){let{result:n,zone:r,specificOffset:a,invalidReason:o}=hh(i,t,e);return[n,r,a,o]}function fh(i,t){if(!i)return null;let n=ft.create(t,i).dtFormatter(Zy()),r=n.formatToParts(),a=n.resolvedOptions();return r.map(o=>qy(o,i,a))}var Ul="Invalid DateTime",mp=864e13;function Kr(i){return new gt("unsupported zone",`the zone "${i.name}" is not supported`)}function Wl(i){return i.weekData===null&&(i.weekData=Po(i.c)),i.weekData}function Yl(i){return i.localWeekData===null&&(i.localWeekData=Po(i.c,i.loc.getMinDaysInFirstWeek(),i.loc.getStartOfWeek())),i.localWeekData}function Qn(i,t){let e={ts:i.ts,zone:i.zone,c:i.c,o:i.o,loc:i.loc,invalid:i.invalid};return new de(G(f(f({},e),t),{old:e}))}function gh(i,t,e){let n=i-t*60*1e3,r=e.offset(n);if(t===r)return[n,t];n-=(r-t)*60*1e3;let a=e.offset(n);return r===a?[n,r]:[i-Math.min(r,a)*60*1e3,Math.max(r,a)]}function Eo(i,t){i+=t*60*1e3;let e=new Date(i);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours(),minute:e.getUTCMinutes(),second:e.getUTCSeconds(),millisecond:e.getUTCMilliseconds()}}function Oo(i,t,e){return gh(Bo(i),t,e)}function pp(i,t){let e=i.o,n=i.c.year+Math.trunc(t.years),r=i.c.month+Math.trunc(t.months)+Math.trunc(t.quarters)*3,a=G(f({},i.c),{year:n,month:r,day:Math.min(i.c.day,Vo(n,r))+Math.trunc(t.days)+Math.trunc(t.weeks)*7}),o=Ye.fromObject({years:t.years-Math.trunc(t.years),quarters:t.quarters-Math.trunc(t.quarters),months:t.months-Math.trunc(t.months),weeks:t.weeks-Math.trunc(t.weeks),days:t.days-Math.trunc(t.days),hours:t.hours,minutes:t.minutes,seconds:t.seconds,milliseconds:t.milliseconds}).as("milliseconds"),s=Bo(a),[d,u]=gh(s,e,i.zone);return o!==0&&(d+=o,u=i.zone.offset(d)),{ts:d,o:u}}function qi(i,t,e,n,r,a){let{setZone:o,zone:s}=e;if(i&&Object.keys(i).length!==0||t){let d=t||s,u=de.fromObject(i,G(f({},e),{zone:d,specificOffset:a}));return o?u:u.setZone(s)}else return de.invalid(new gt("unparsable",`the input "${r}" can't be parsed as ${n}`))}function ko(i,t,e=!0){return i.isValid?ft.create(ue.create("en-US"),{allowZ:e,forceSimple:!0}).formatDateTimeFromString(i,t):null}function ql(i,t,e){let n=i.c.year>9999||i.c.year<0,r="";if(n&&i.c.year>=0&&(r+="+"),r+=Re(i.c.year,n?6:4),e==="year")return r;if(t){if(r+="-",r+=Re(i.c.month),e==="month")return r;r+="-"}else if(r+=Re(i.c.month),e==="month")return r;return r+=Re(i.c.day),r}function hp(i,t,e,n,r,a,o){let s=!e||i.c.millisecond!==0||i.c.second!==0,d="";switch(o){case"day":case"month":case"year":break;default:if(d+=Re(i.c.hour),o==="hour")break;if(t){if(d+=":",d+=Re(i.c.minute),o==="minute")break;s&&(d+=":",d+=Re(i.c.second))}else{if(d+=Re(i.c.minute),o==="minute")break;s&&(d+=Re(i.c.second))}if(o==="second")break;s&&(!n||i.c.millisecond!==0)&&(d+=".",d+=Re(i.c.millisecond,3))}return r&&(i.isOffsetFixed&&i.offset===0&&!a?d+="Z":i.o<0?(d+="-",d+=Re(Math.trunc(-i.o/60)),d+=":",d+=Re(Math.trunc(-i.o%60))):(d+="+",d+=Re(Math.trunc(i.o/60)),d+=":",d+=Re(Math.trunc(i.o%60)))),a&&(d+="["+i.zone.ianaName+"]"),d}var _h={month:1,day:1,hour:0,minute:0,second:0,millisecond:0},Jy={weekNumber:1,weekday:1,hour:0,minute:0,second:0,millisecond:0},e0={ordinal:1,hour:0,minute:0,second:0,millisecond:0},Io=["year","month","day","hour","minute","second","millisecond"],t0=["weekYear","weekNumber","weekday","hour","minute","second","millisecond"],n0=["year","ordinal","hour","minute","second","millisecond"];function Ao(i){let t={year:"year",years:"year",month:"month",months:"month",day:"day",days:"day",hour:"hour",hours:"hour",minute:"minute",minutes:"minute",quarter:"quarter",quarters:"quarter",second:"second",seconds:"second",millisecond:"millisecond",milliseconds:"millisecond",weekday:"weekday",weekdays:"weekday",weeknumber:"weekNumber",weeksnumber:"weekNumber",weeknumbers:"weekNumber",weekyear:"weekYear",weekyears:"weekYear",ordinal:"ordinal"}[i.toLowerCase()];if(!t)throw new So(i);return t}function fp(i){switch(i.toLowerCase()){case"localweekday":case"localweekdays":return"localWeekday";case"localweeknumber":case"localweeknumbers":return"localWeekNumber";case"localweekyear":case"localweekyears":return"localWeekYear";default:return Ao(i)}}function i0(i){if(Zr===void 0&&(Zr=xe.now()),i.type!=="iana")return i.offset(Zr);let t=i.name,e=cd.get(t);return e===void 0&&(e=i.offset(Zr),cd.set(t,e)),e}function gp(i,t){let e=Sn(t.zone,xe.defaultZone);if(!e.isValid)return de.invalid(Kr(e));let n=ue.fromObject(t),r,a;if(j(i.year))r=xe.now();else{for(let d of Io)j(i[d])&&(i[d]=_h[d]);let o=Wp(i)||Yp(i);if(o)return de.invalid(o);let s=i0(e);[r,a]=Oo(i,s,e)}return new de({ts:r,zone:e,loc:n,o:a})}function _p(i,t,e){let n=j(e.round)?!0:e.round,r=j(e.rounding)?"trunc":e.rounding,a=(s,d)=>(s=fd(s,n||e.calendary?0:2,e.calendary?"round":r),t.loc.clone(e).relFormatter(e).format(s,d)),o=s=>e.calendary?t.hasSame(i,s)?0:t.startOf(s).diff(i.startOf(s),s).get(s):t.diff(i,s).get(s);if(e.unit)return a(o(e.unit),e.unit);for(let s of e.units){let d=o(s);if(Math.abs(d)>=1)return a(d,s)}return a(i>t?-0:0,e.units[e.units.length-1])}function bp(i){let t={},e;return i.length>0&&typeof i[i.length-1]=="object"?(t=i[i.length-1],e=Array.from(i).slice(0,i.length-1)):e=Array.from(i),[t,e]}var Zr,cd=new Map,de=class i{constructor(t){let e=t.zone||xe.defaultZone,n=t.invalid||(Number.isNaN(t.ts)?new gt("invalid input"):null)||(e.isValid?null:Kr(e));this.ts=j(t.ts)?xe.now():t.ts;let r=null,a=null;if(!n)if(t.old&&t.old.ts===this.ts&&t.old.zone.equals(e))[r,a]=[t.old.c,t.old.o];else{let s=Fn(t.o)&&!t.old?t.o:e.offset(this.ts);r=Eo(this.ts,s),n=Number.isNaN(r.year)?new gt("invalid input"):null,r=n?null:r,a=n?null:s}this._zone=e,this.loc=t.loc||ue.create(),this.invalid=n,this.weekData=null,this.localWeekData=null,this.c=r,this.o=a,this.isLuxonDateTime=!0}static now(){return new i({})}static local(){let[t,e]=bp(arguments),[n,r,a,o,s,d,u]=e;return gp({year:n,month:r,day:a,hour:o,minute:s,second:d,millisecond:u},t)}static utc(){let[t,e]=bp(arguments),[n,r,a,o,s,d,u]=e;return t.zone=Ot.utcInstance,gp({year:n,month:r,day:a,hour:o,minute:s,second:d,millisecond:u},t)}static fromJSDate(t,e={}){let n=Vv(t)?t.valueOf():NaN;if(Number.isNaN(n))return i.invalid("invalid input");let r=Sn(e.zone,xe.defaultZone);return r.isValid?new i({ts:n,zone:r,loc:ue.fromObject(e)}):i.invalid(Kr(r))}static fromMillis(t,e={}){if(Fn(t))return t<-mp||t>mp?i.invalid("Timestamp out of range"):new i({ts:t,zone:Sn(e.zone,xe.defaultZone),loc:ue.fromObject(e)});throw new We(`fromMillis requires a numerical input, but received a ${typeof t} with value ${t}`)}static fromSeconds(t,e={}){if(Fn(t))return new i({ts:t*1e3,zone:Sn(e.zone,xe.defaultZone),loc:ue.fromObject(e)});throw new We("fromSeconds requires a numerical input")}static fromObject(t,e={}){t=t||{};let n=Sn(e.zone,xe.defaultZone);if(!n.isValid)return i.invalid(Kr(n));let r=ue.fromObject(e),a=Ro(t,fp),{minDaysInFirstWeek:o,startOfWeek:s}=tp(a,r),d=xe.now(),u=j(e.specificOffset)?n.offset(d):e.specificOffset,y=!j(a.ordinal),T=!j(a.year),Q=!j(a.month)||!j(a.day),S=T||Q,me=a.weekYear||a.weekNumber;if((S||y)&&me)throw new Tn("Can't mix weekYear/weekNumber units with year/month/day or ordinals");if(Q&&y)throw new Tn("Can't mix ordinal dates with month/day");let Ie=me||a.weekday&&!S,et,Zt,Qt=Eo(d,u);Ie?(et=t0,Zt=Jy,Qt=Po(Qt,o,s)):y?(et=n0,Zt=e0,Qt=zl(Qt)):(et=Io,Zt=_h);let rr=!1;for(let or of et){let Bh=a[or];j(Bh)?rr?a[or]=Zt[or]:a[or]=Qt[or]:rr=!0}let Vh=Ie?Tv(a,o,s):y?Fv(a):Wp(a),vd=Vh||Yp(a);if(vd)return i.invalid(vd);let Rh=Ie?Jm(a,o,s):y?ep(a):a,[Nh,Lh]=Oo(Rh,u,n),ar=new i({ts:Nh,zone:n,o:Lh,loc:r});return a.weekday&&S&&t.weekday!==ar.weekday?i.invalid("mismatched weekday",`you can't specify both a weekday of ${a.weekday} and a date of ${ar.toISO()}`):ar.isValid?ar:i.invalid(ar.invalid)}static fromISO(t,e={}){let[n,r]=My(t);return qi(n,r,e,"ISO 8601",t)}static fromRFC2822(t,e={}){let[n,r]=wy(t);return qi(n,r,e,"RFC 2822",t)}static fromHTTP(t,e={}){let[n,r]=Ey(t);return qi(n,r,e,"HTTP",e)}static fromFormat(t,e,n={}){if(j(t)||j(e))throw new We("fromFormat requires an input string and a format");let{locale:r=null,numberingSystem:a=null}=n,o=ue.fromOpts({locale:r,numberingSystem:a,defaultToEN:!0}),[s,d,u,y]=Xy(o,t,e);return y?i.invalid(y):qi(s,d,n,`format ${e}`,t,u)}static fromString(t,e,n={}){return i.fromFormat(t,e,n)}static fromSQL(t,e={}){let[n,r]=Fy(t);return qi(n,r,e,"SQL",t)}static invalid(t,e=null){if(!t)throw new We("need to specify a reason the DateTime is invalid");let n=t instanceof gt?t:new gt(t,e);if(xe.throwOnInvalid)throw new Gl(n);return new i({invalid:n})}static isDateTime(t){return t&&t.isLuxonDateTime||!1}static parseFormatForOpts(t,e={}){let n=fh(t,ue.fromObject(e));return n?n.map(r=>r?r.val:null).join(""):null}static expandFormat(t,e={}){return ph(ft.parseFormat(t),ue.fromObject(e)).map(r=>r.val).join("")}static resetCache(){Zr=void 0,cd.clear()}get(t){return this[t]}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}get outputCalendar(){return this.isValid?this.loc.outputCalendar:null}get zone(){return this._zone}get zoneName(){return this.isValid?this.zone.name:null}get year(){return this.isValid?this.c.year:NaN}get quarter(){return this.isValid?Math.ceil(this.c.month/3):NaN}get month(){return this.isValid?this.c.month:NaN}get day(){return this.isValid?this.c.day:NaN}get hour(){return this.isValid?this.c.hour:NaN}get minute(){return this.isValid?this.c.minute:NaN}get second(){return this.isValid?this.c.second:NaN}get millisecond(){return this.isValid?this.c.millisecond:NaN}get weekYear(){return this.isValid?Wl(this).weekYear:NaN}get weekNumber(){return this.isValid?Wl(this).weekNumber:NaN}get weekday(){return this.isValid?Wl(this).weekday:NaN}get isWeekend(){return this.isValid&&this.loc.getWeekendDays().includes(this.weekday)}get localWeekday(){return this.isValid?Yl(this).weekday:NaN}get localWeekNumber(){return this.isValid?Yl(this).weekNumber:NaN}get localWeekYear(){return this.isValid?Yl(this).weekYear:NaN}get ordinal(){return this.isValid?zl(this.c).ordinal:NaN}get monthShort(){return this.isValid?Gi.months("short",{locObj:this.loc})[this.month-1]:null}get monthLong(){return this.isValid?Gi.months("long",{locObj:this.loc})[this.month-1]:null}get weekdayShort(){return this.isValid?Gi.weekdays("short",{locObj:this.loc})[this.weekday-1]:null}get weekdayLong(){return this.isValid?Gi.weekdays("long",{locObj:this.loc})[this.weekday-1]:null}get offset(){return this.isValid?+this.o:NaN}get offsetNameShort(){return this.isValid?this.zone.offsetName(this.ts,{format:"short",locale:this.locale}):null}get offsetNameLong(){return this.isValid?this.zone.offsetName(this.ts,{format:"long",locale:this.locale}):null}get isOffsetFixed(){return this.isValid?this.zone.isUniversal:null}get isInDST(){return this.isOffsetFixed?!1:this.offset>this.set({month:1,day:1}).offset||this.offset>this.set({month:5}).offset}getPossibleOffsets(){if(!this.isValid||this.isOffsetFixed)return[this];let t=864e5,e=6e4,n=Bo(this.c),r=this.zone.offset(n-t),a=this.zone.offset(n+t),o=this.zone.offset(n-r*e),s=this.zone.offset(n-a*e);if(o===s)return[this];let d=n-o*e,u=n-s*e,y=Eo(d,o),T=Eo(u,s);return y.hour===T.hour&&y.minute===T.minute&&y.second===T.second&&y.millisecond===T.millisecond?[Qn(this,{ts:d}),Qn(this,{ts:u})]:[this]}get isInLeapYear(){return Jr(this.year)}get daysInMonth(){return Vo(this.year,this.month)}get daysInYear(){return this.isValid?$i(this.year):NaN}get weeksInWeekYear(){return this.isValid?Xr(this.weekYear):NaN}get weeksInLocalWeekYear(){return this.isValid?Xr(this.localWeekYear,this.loc.getMinDaysInFirstWeek(),this.loc.getStartOfWeek()):NaN}resolvedLocaleOptions(t={}){let{locale:e,numberingSystem:n,calendar:r}=ft.create(this.loc.clone(t),t).resolvedOptions(this);return{locale:e,numberingSystem:n,outputCalendar:r}}toUTC(t=0,e={}){return this.setZone(Ot.instance(t),e)}toLocal(){return this.setZone(xe.defaultZone)}setZone(t,{keepLocalTime:e=!1,keepCalendarTime:n=!1}={}){if(t=Sn(t,xe.defaultZone),t.equals(this.zone))return this;if(t.isValid){let r=this.ts;if(e||n){let a=t.offset(this.ts),o=this.toObject();[r]=Oo(o,a,t)}return Qn(this,{ts:r,zone:t})}else return i.invalid(Kr(t))}reconfigure({locale:t,numberingSystem:e,outputCalendar:n}={}){let r=this.loc.clone({locale:t,numberingSystem:e,outputCalendar:n});return Qn(this,{loc:r})}setLocale(t){return this.reconfigure({locale:t})}set(t){if(!this.isValid)return this;let e=Ro(t,fp),{minDaysInFirstWeek:n,startOfWeek:r}=tp(e,this.loc),a=!j(e.weekYear)||!j(e.weekNumber)||!j(e.weekday),o=!j(e.ordinal),s=!j(e.year),d=!j(e.month)||!j(e.day),u=s||d,y=e.weekYear||e.weekNumber;if((u||o)&&y)throw new Tn("Can't mix weekYear/weekNumber units with year/month/day or ordinals");if(d&&o)throw new Tn("Can't mix ordinal dates with month/day");let T;a?T=Jm(f(f({},Po(this.c,n,r)),e),n,r):j(e.ordinal)?(T=f(f({},this.toObject()),e),j(e.day)&&(T.day=Math.min(Vo(T.year,T.month),T.day))):T=ep(f(f({},zl(this.c)),e));let[Q,S]=Oo(T,this.o,this.zone);return Qn(this,{ts:Q,o:S})}plus(t){if(!this.isValid)return this;let e=Ye.fromDurationLike(t);return Qn(this,pp(this,e))}minus(t){if(!this.isValid)return this;let e=Ye.fromDurationLike(t).negate();return Qn(this,pp(this,e))}startOf(t,{useLocaleWeeks:e=!1}={}){if(!this.isValid)return this;let n={},r=Ye.normalizeUnit(t);switch(r){case"years":n.month=1;case"quarters":case"months":n.day=1;case"weeks":case"days":n.hour=0;case"hours":n.minute=0;case"minutes":n.second=0;case"seconds":n.millisecond=0;break}if(r==="weeks")if(e){let a=this.loc.getStartOfWeek(),{weekday:o}=this;o<a&&(n.weekNumber=this.weekNumber-1),n.weekday=a}else n.weekday=1;if(r==="quarters"){let a=Math.ceil(this.month/3);n.month=(a-1)*3+1}return this.set(n)}endOf(t,e){return this.isValid?this.plus({[t]:1}).startOf(t,e).minus(1):this}toFormat(t,e={}){return this.isValid?ft.create(this.loc.redefaultToEN(e)).formatDateTimeFromString(this,t):Ul}toLocaleString(t=To,e={}){return this.isValid?ft.create(this.loc.clone(e),t).formatDateTime(this):Ul}toLocaleParts(t={}){return this.isValid?ft.create(this.loc.clone(t),t).formatDateTimeParts(this):[]}toISO({format:t="extended",suppressSeconds:e=!1,suppressMilliseconds:n=!1,includeOffset:r=!0,extendedZone:a=!1,precision:o="milliseconds"}={}){if(!this.isValid)return null;o=Ao(o);let s=t==="extended",d=ql(this,s,o);return Io.indexOf(o)>=3&&(d+="T"),d+=hp(this,s,e,n,r,a,o),d}toISODate({format:t="extended",precision:e="day"}={}){return this.isValid?ql(this,t==="extended",Ao(e)):null}toISOWeekDate(){return ko(this,"kkkk-'W'WW-c")}toISOTime({suppressMilliseconds:t=!1,suppressSeconds:e=!1,includeOffset:n=!0,includePrefix:r=!1,extendedZone:a=!1,format:o="extended",precision:s="milliseconds"}={}){return this.isValid?(s=Ao(s),(r&&Io.indexOf(s)>=3?"T":"")+hp(this,o==="extended",e,t,n,a,s)):null}toRFC2822(){return ko(this,"EEE, dd LLL yyyy HH:mm:ss ZZZ",!1)}toHTTP(){return ko(this.toUTC(),"EEE, dd LLL yyyy HH:mm:ss 'GMT'")}toSQLDate(){return this.isValid?ql(this,!0):null}toSQLTime({includeOffset:t=!0,includeZone:e=!1,includeOffsetSpace:n=!0}={}){let r="HH:mm:ss.SSS";return(e||t)&&(n&&(r+=" "),e?r+="z":t&&(r+="ZZ")),ko(this,r,!0)}toSQL(t={}){return this.isValid?`${this.toSQLDate()} ${this.toSQLTime(t)}`:null}toString(){return this.isValid?this.toISO():Ul}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`:`DateTime { Invalid, reason: ${this.invalidReason} }`}valueOf(){return this.toMillis()}toMillis(){return this.isValid?this.ts:NaN}toSeconds(){return this.isValid?this.ts/1e3:NaN}toUnixInteger(){return this.isValid?Math.floor(this.ts/1e3):NaN}toJSON(){return this.toISO()}toBSON(){return this.toJSDate()}toObject(t={}){if(!this.isValid)return{};let e=f({},this.c);return t.includeConfig&&(e.outputCalendar=this.outputCalendar,e.numberingSystem=this.loc.numberingSystem,e.locale=this.loc.locale),e}toJSDate(){return new Date(this.isValid?this.ts:NaN)}diff(t,e="milliseconds",n={}){if(!this.isValid||!t.isValid)return Ye.invalid("created by diffing an invalid DateTime");let r=f({locale:this.locale,numberingSystem:this.numberingSystem},n),a=Rv(e).map(Ye.normalizeUnit),o=t.valueOf()>this.valueOf(),s=o?this:t,d=o?t:this,u=By(s,d,a,r);return o?u.negate():u}diffNow(t="milliseconds",e={}){return this.diff(i.now(),t,e)}until(t){return this.isValid?Zi.fromDateTimes(this,t):this}hasSame(t,e,n){if(!this.isValid)return!1;let r=t.valueOf(),a=this.setZone(t.zone,{keepLocalTime:!0});return a.startOf(e,n)<=r&&r<=a.endOf(e,n)}equals(t){return this.isValid&&t.isValid&&this.valueOf()===t.valueOf()&&this.zone.equals(t.zone)&&this.loc.equals(t.loc)}toRelative(t={}){if(!this.isValid)return null;let e=t.base||i.fromObject({},{zone:this.zone}),n=t.padding?this<e?-t.padding:t.padding:0,r=["years","months","days","hours","minutes","seconds"],a=t.unit;return Array.isArray(t.unit)&&(r=t.unit,a=void 0),_p(e,this.plus(n),G(f({},t),{numeric:"always",units:r,unit:a}))}toRelativeCalendar(t={}){return this.isValid?_p(t.base||i.fromObject({},{zone:this.zone}),this,G(f({},t),{numeric:"auto",units:["years","months","days"],calendary:!0})):null}static min(...t){if(!t.every(i.isDateTime))throw new We("min requires all arguments be DateTimes");return np(t,e=>e.valueOf(),Math.min)}static max(...t){if(!t.every(i.isDateTime))throw new We("max requires all arguments be DateTimes");return np(t,e=>e.valueOf(),Math.max)}static fromFormatExplain(t,e,n={}){let{locale:r=null,numberingSystem:a=null}=n,o=ue.fromOpts({locale:r,numberingSystem:a,defaultToEN:!0});return hh(o,t,e)}static fromStringExplain(t,e,n={}){return i.fromFormatExplain(t,e,n)}static buildFormatParser(t,e={}){let{locale:n=null,numberingSystem:r=null}=e,a=ue.fromOpts({locale:n,numberingSystem:r,defaultToEN:!0});return new No(a,t)}static fromFormatParser(t,e,n={}){if(j(t)||j(e))throw new We("fromFormatParser requires an input string and a format parser");let{locale:r=null,numberingSystem:a=null}=n,o=ue.fromOpts({locale:r,numberingSystem:a,defaultToEN:!0});if(!o.equals(e.locale))throw new We(`fromFormatParser called with a locale of ${o}, but the format parser was created for ${e.locale}`);let{result:s,zone:d,specificOffset:u,invalidReason:y}=e.explainFromTokens(t);return y?i.invalid(y):qi(s,d,n,`format ${e.format}`,t,u)}static get DATE_SHORT(){return To}static get DATE_MED(){return vp}static get DATE_MED_WITH_WEEKDAY(){return pv}static get DATE_FULL(){return yp}static get DATE_HUGE(){return Cp}static get TIME_SIMPLE(){return xp}static get TIME_WITH_SECONDS(){return Dp}static get TIME_WITH_SHORT_OFFSET(){return Mp}static get TIME_WITH_LONG_OFFSET(){return wp}static get TIME_24_SIMPLE(){return Ep}static get TIME_24_WITH_SECONDS(){return kp}static get TIME_24_WITH_SHORT_OFFSET(){return Op}static get TIME_24_WITH_LONG_OFFSET(){return Ip}static get DATETIME_SHORT(){return Ap}static get DATETIME_SHORT_WITH_SECONDS(){return Sp}static get DATETIME_MED(){return Tp}static get DATETIME_MED_WITH_SECONDS(){return Fp}static get DATETIME_MED_WITH_WEEKDAY(){return hv}static get DATETIME_FULL(){return Pp}static get DATETIME_FULL_WITH_SECONDS(){return Vp}static get DATETIME_HUGE(){return Rp}static get DATETIME_HUGE_WITH_SECONDS(){return Np}};function Gr(i){if(de.isDateTime(i))return i;if(i&&i.valueOf&&Fn(i.valueOf()))return de.fromJSDate(i);if(i&&typeof i=="object")return de.fromObject(i);throw new We(`Unknown datetime argument: ${i}, of type ${typeof i}`)}var Ho=class{static pattern(t,e){return n=>{if(!n.value)return null;let r=ce.pattern(t)(n);return r?{pattern:G(f({},r.pattern),{message:e||r.pattern.requiredPattern})}:null}}static date(t){let e=t.replace("yyyy","([1-9]\\d{3})").replace("MM","(0[1-9]|1[0-2])").replace("dd","(0[1-9]|[1-2]\\d|3[0-1])");return n=>{if(!n.value)return null;let r=/^.*[\\/-].*[\\/-].*$/.test(e),a=ce.pattern(e)(n);return r?a||(de.fromFormat(n.value,t).isValid?null:{invalidDate:!0}):a}}};function bh(i){return Error(`Unable to find icon with the name "${i}"`)}function r0(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function vh(i){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${i}".`)}function yh(i){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${i}".`)}var on=class{url;svgText;options;svgElement=null;constructor(t,e,n){this.url=t,this.svgText=e,this.options=n}},xh=(()=>{class i{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,n,r,a){this._httpClient=e,this._sanitizer=n,this._errorHandler=a,this._document=r}addSvgIcon(e,n,r){return this.addSvgIconInNamespace("",e,n,r)}addSvgIconLiteral(e,n,r){return this.addSvgIconLiteralInNamespace("",e,n,r)}addSvgIconInNamespace(e,n,r,a){return this._addSvgIconConfig(e,n,new on(r,null,a))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,n,r,a){let o=this._sanitizer.sanitize(ln.HTML,r);if(!o)throw yh(r);let s=Un(o);return this._addSvgIconConfig(e,n,new on("",s,a))}addSvgIconSet(e,n){return this.addSvgIconSetInNamespace("",e,n)}addSvgIconSetLiteral(e,n){return this.addSvgIconSetLiteralInNamespace("",e,n)}addSvgIconSetInNamespace(e,n,r){return this._addSvgIconSetConfig(e,new on(n,null,r))}addSvgIconSetLiteralInNamespace(e,n,r){let a=this._sanitizer.sanitize(ln.HTML,n);if(!a)throw yh(n);let o=Un(a);return this._addSvgIconSetConfig(e,new on("",o,r))}registerFontClassAlias(e,n=e){return this._fontCssClassesByAlias.set(e,n),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let n=this._sanitizer.sanitize(ln.RESOURCE_URL,e);if(!n)throw vh(e);let r=this._cachedIconsByUrl.get(n);return r?Ae(Uo(r)):this._loadSvgIconFromConfig(new on(e,null)).pipe(ri(a=>this._cachedIconsByUrl.set(n,a)),Fe(a=>Uo(a)))}getNamedSvgIcon(e,n=""){let r=Ch(n,e),a=this._svgIconConfigs.get(r);if(a)return this._getSvgFromConfig(a);if(a=this._getIconConfigFromResolvers(n,e),a)return this._svgIconConfigs.set(r,a),this._getSvgFromConfig(a);let o=this._iconSetConfigs.get(n);return o?this._getSvgFromIconSetConfigs(e,o):xd(bh(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Ae(Uo(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(Fe(n=>Uo(n)))}_getSvgFromIconSetConfigs(e,n){let r=this._extractIconWithNameFromAnySet(e,n);if(r)return Ae(r);let a=n.filter(o=>!o.svgText).map(o=>this._loadSvgIconSetFromConfig(o).pipe(wd(s=>{let u=`Loading icon set URL: ${this._sanitizer.sanitize(ln.RESOURCE_URL,o.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(u)),Ae(null)})));return ia(a).pipe(Fe(()=>{let o=this._extractIconWithNameFromAnySet(e,n);if(!o)throw bh(e);return o}))}_extractIconWithNameFromAnySet(e,n){for(let r=n.length-1;r>=0;r--){let a=n[r];if(a.svgText&&a.svgText.toString().indexOf(e)>-1){let o=this._svgElementFromConfig(a),s=this._extractSvgIconFromSet(o,e,a.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(ri(n=>e.svgText=n),Fe(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Ae(null):this._fetchIcon(e).pipe(ri(n=>e.svgText=n))}_extractSvgIconFromSet(e,n,r){let a=e.querySelector(`[id="${n}"]`);if(!a)return null;let o=a.cloneNode(!0);if(o.removeAttribute("id"),o.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(o,r);if(o.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(o),r);let s=this._svgElementFromString(Un("<svg></svg>"));return s.appendChild(o),this._setSvgAttributes(s,r)}_svgElementFromString(e){let n=this._document.createElement("DIV");n.innerHTML=e;let r=n.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let n=this._svgElementFromString(Un("<svg></svg>")),r=e.attributes;for(let a=0;a<r.length;a++){let{name:o,value:s}=r[a];o!=="id"&&n.setAttribute(o,s)}for(let a=0;a<e.childNodes.length;a++)e.childNodes[a].nodeType===this._document.ELEMENT_NODE&&n.appendChild(e.childNodes[a].cloneNode(!0));return n}_setSvgAttributes(e,n){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),n&&n.viewBox&&e.setAttribute("viewBox",n.viewBox),e}_fetchIcon(e){let{url:n,options:r}=e,a=r?.withCredentials??!1;if(!this._httpClient)throw r0();if(n==null)throw Error(`Cannot fetch icon from URL "${n}".`);let o=this._sanitizer.sanitize(ln.RESOURCE_URL,n);if(!o)throw vh(n);let s=this._inProgressUrlFetches.get(o);if(s)return s;let d=this._httpClient.get(o,{responseType:"text",withCredentials:a}).pipe(Fe(u=>Un(u)),kd(()=>this._inProgressUrlFetches.delete(o)),Id());return this._inProgressUrlFetches.set(o,d),d}_addSvgIconConfig(e,n,r){return this._svgIconConfigs.set(Ch(e,n),r),this}_addSvgIconSetConfig(e,n){let r=this._iconSetConfigs.get(e);return r?r.push(n):this._iconSetConfigs.set(e,[n]),this}_svgElementFromConfig(e){if(!e.svgElement){let n=this._svgElementFromString(e.svgText);this._setSvgAttributes(n,e.options),e.svgElement=n}return e.svgElement}_getIconConfigFromResolvers(e,n){for(let r=0;r<this._resolvers.length;r++){let a=this._resolvers[r](n,e);if(a)return a0(a)?new on(a.url,null,a.options):new on(a,null)}}static \u0275fac=function(n){return new(n||i)(Vn(Yd,8),Vn(va),Vn(be,8),Vn(aa))};static \u0275prov=Z({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Uo(i){return i.cloneNode(!0)}function Ch(i,t){return i+":"+t}function a0(i){return!!(i.url&&i.options)}var o0=["*"],s0=new M("MAT_ICON_DEFAULT_OPTIONS"),l0=new M("mat-icon-location",{providedIn:"root",factory:()=>{let i=l(be),t=i?i.location:null;return{getPathname:()=>t?t.pathname+t.search:""}}}),Dh=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],d0=Dh.map(i=>`[${i}]`).join(", "),c0=/^url\(['"]?#(.*?)['"]?\)$/,Mh=(()=>{class i{_elementRef=l(L);_iconRegistry=l(xh);_location=l(l0);_errorHandler=l(aa);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let n=this._cleanupFontValue(e);n!==this._fontSet&&(this._fontSet=n,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let n=this._cleanupFontValue(e);n!==this._fontIcon&&(this._fontIcon=n,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=se.EMPTY;constructor(){let e=l(new di("aria-hidden"),{optional:!0}),n=l(s0,{optional:!0});n&&(n.color&&(this.color=this._defaultColor=n.color),n.fontSet&&(this.fontSet=n.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let n=e.split(":");switch(n.length){case 1:return["",n[0]];case 2:return n;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let n=this._location.getPathname();n!==this._previousPath&&(this._previousPath=n,this._prependPathToReferences(n))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let n=this._location.getPathname();this._previousPath=n,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(n),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,n=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();n--;){let r=e.childNodes[n];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,n=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),n.forEach(r=>e.classList.add(r)),this._previousFontSetClass=n,this.fontIcon!==this._previousFontIconClass&&!n.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let n=this._elementsWithExternalReferences;n&&n.forEach((r,a)=>{r.forEach(o=>{a.setAttribute(o.name,`url('${e}#${o.value}')`)})})}_cacheChildrenWithExternalReferences(e){let n=e.querySelectorAll(d0),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let a=0;a<n.length;a++)Dh.forEach(o=>{let s=n[a],d=s.getAttribute(o),u=d?d.match(c0):null;if(u){let y=r.get(s);y||(y=[],r.set(s,y)),y.push({name:o,value:u[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[n,r]=this._splitIconName(e);n&&(this._svgNamespace=n),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,n).pipe(Ne(1)).subscribe(a=>this._setSvgElement(a),a=>{let o=`Error retrieving icon ${n}:${r}! ${a.message}`;this._errorHandler.handleError(new Error(o))})}}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(n,r){n&2&&(B("data-mat-icon-type",r._usingFontIcon()?"font":"svg")("data-mat-icon-name",r._svgName||r.fontIcon)("data-mat-icon-namespace",r._svgNamespace||r.fontSet)("fontIcon",r._usingFontIcon()?r.fontIcon:null),fe(r.color?"mat-"+r.color:""),w("mat-icon-inline",r.inline)("mat-icon-no-color",r.color!=="primary"&&r.color!=="accent"&&r.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",q],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:o0,decls:1,vars:0,template:function(n,r){n&1&&(ve(),W(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2,changeDetection:0})}return i})(),wh=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[ge]})}return i})();var m0=["vitamUIInput"],p0=["datepicker"],h0=["hintArea"],f0=i=>({format:i}),g0=(i,t)=>({pattern:i,invalidDate:t});function _0(i,t){i&1&&(p(0,"span",4),E(1,"*"),h())}function b0(i,t){if(i&1&&(p(0,"mat-hint"),E(1),I(2,"translate"),h()),i&2){let e=m(2);c(),Te(" ",V(2,1,e.hint())," ")}}function v0(i,t){if(i&1&&(p(0,"div",12),v(1,"i",14),_(2,b0,3,3,"mat-hint"),h()),i&2){let e=m();c(2),b(e.hint()?2:-1)}}function Eh(i){return typeof i=="number"?new Date(i):i??null}var y0={provide:ut,useExisting:qe(()=>ei),multi:!0},ei=class i extends Ti{constructor(){let e=l(U);super(e);this.datePipe=l(Ud);this.cdr=l(ie);this.pickerType=C("day");this.format=C();this.startView=Hd(void 0);this.label=C("DATE.DATE");this.hint=C(void 0);this.min=C(void 0);this.max=C(void 0);this.minDate=k(()=>Eh(this.min()));this.maxDate=k(()=>Eh(this.max()));this.outputType=C("String");this.displayedValue="";this.vitamUIInput=At("vitamUIInput");this.datepicker=At("datepicker");this.hintArea=At("hintArea");this.startViewMapping=new Map([["year","multi-year"],["month","year"],["day","month"]]);this.defaultFormatMapping=new Map([["day","yyyy-MM-dd"],["month","yyyy-MM"],["year","yyyy"]]);this.selectedFormat=k(()=>this.format()||this.defaultFormatMapping.get(this.pickerType()))}get labelFloat(){return!!this.displayedValue}onClick(e){this.hintArea().nativeElement.contains(e)||this.vitamUIInput().nativeElement.focus()}ngOnInit(){super.ngOnInit(),this.startView()||this.startView.set(this.startViewMapping.get(this.pickerType())),this.control.addValidators(e=>{let n=this.outputType()==="Date"?{value:this.formatDateToString(e.value)}:e;return Ho.date(this.selectedFormat())(n)})}writeValue(e){this.displayedValue=this.formatDateToString(e),this.datePickerValue=e?e instanceof Date?e:de.fromFormat(e,this.selectedFormat()).toJSDate():null,this.cdr.markForCheck()}onFocus(){this.control.disabled||this.onTouched()}onBlur(){if(this.onTouched(),this.displayedValue!==(this.outputType()==="Date"?this.formatDateToString(this.control.value):this.control.value)){let e=de.fromFormat(this.displayedValue,this.selectedFormat());e.isValid?this.changeValue(e.toJSDate()):this.changeValue(null)}}onTextChange(e){if(this.displayedValue=e,de.fromFormat(e,this.selectedFormat()).isValid){let n=e.replaceAll("-","/"),a=/\d{4,}$/.test(e)?n.split("/").reverse().join("/"):n;this.changeValue(new Date(a))}else this.changeValue(null)}onDateChange(e,n){if(this.pickerType()===e){this.changeValue(n);let r=this.datepicker();r.opened&&r.close()}}formatDateToString(e){return e instanceof Date?this.datePipe.transform(e,this.selectedFormat()):e}changeValue(e){this.datePickerValue=e,e&&(this.displayedValue=this.formatDateToString(e));let n=this.outputType()==="Date"?e:this.displayedValue;this.control.setValue(n),this.onChange(n)}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-datepicker"]],viewQuery:function(n,r){n&1&&li(r.vitamUIInput,m0,5)(r.datepicker,p0,5)(r.hintArea,h0,5),n&2&&Nn(3)},hostVars:2,hostBindings:function(n,r){n&1&&F("click",function(o){return r.onClick(o.target)}),n&2&&w("vitamui-float",r.labelFloat)},inputs:{pickerType:[1,"pickerType"],format:[1,"format"],startView:[1,"startView"],label:[1,"label"],hint:[1,"hint"],min:[1,"min"],max:[1,"max"],outputType:[1,"outputType"]},outputs:{startView:"startViewChange"},features:[ae([y0]),ne],decls:20,vars:31,consts:[["vitamUIInput",""],["datepicker",""],["hintArea",""],[1,"vitamui-input"],[1,"required-marker"],[1,"hidden-input",3,"dateChange","matDatepicker","value","min","max"],[3,"focus","blur","ngModelChange","disabled","required","ngModel"],["matSuffix","",3,"for"],["matDatepickerToggleIcon",""],[1,"vitamui-icon","vitamui-icon-calendar"],["panelClass","picker",3,"yearSelected","monthSelected","startView","disabled"],[1,"hint-area"],[1,"info"],[3,"control","errorMessageMap"],[1,"vitamui-icon","vitamui-icon-info"]],template:function(n,r){if(n&1&&(p(0,"div",3)(1,"label"),E(2),I(3,"translate"),_(4,_0,2,0,"span",4),h(),p(5,"input",5),F("dateChange",function(o){return r.onDateChange("day",o.value)}),h(),p(6,"input",6,0),F("focus",function(){return r.onFocus()})("blur",function(){return r.onBlur()})("ngModelChange",function(o){return r.onTextChange(o)}),h(),p(8,"mat-datepicker-toggle",7)(9,"mat-icon",8),v(10,"i",9),h()(),p(11,"mat-datepicker",10,1),F("yearSelected",function(o){return r.onDateChange("year",o)})("monthSelected",function(o){return r.onDateChange("month",o)}),h()(),p(13,"div",11,2),_(15,v0,3,1,"div",12),h(),v(16,"vitamui-form-errors",13),I(17,"translate"),I(18,"translate"),I(19,"translate")),n&2){let a=Ze(12);w("disabled",r.control.disabled),c(2),Te(" ",V(3,17,r.label())," "),c(2),b(r.isRequired()?4:-1),c(),g("matDatepicker",a)("value",r.datePickerValue)("min",r.minDate())("max",r.maxDate()),c(),g("disabled",r.control.disabled)("required",r.isRequired())("ngModel",r.displayedValue),c(2),g("for",a),c(3),g("startView",r.startView())("disabled",r.control.disabled),c(4),b(r.hint()&&(r.control.valid||r.control.disabled||r.control.pristine)?15:-1),c(),g("control",r.control)("errorMessageMap",ga(28,g0,Ht(18,21,"DATE.EXPECTED_FORMAT",fa(26,f0,V(17,19,"DATE.FORMAT."+r.selectedFormat()))),V(19,24,"DATE.INVALID")))}},dependencies:[In,xn,wi,Je,mt,Gn,Hm,zm,Do,Nl,Rl,Nt,Pi,bo,wh,Mh,fm,it,Oe],styles:[".vitamui-input[_ngcontent-%COMP%], .vitamui-input[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{cursor:text}.hidden-input[_ngcontent-%COMP%]{visibility:hidden;position:absolute;pointer-events:none}mat-datepicker-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{vertical-align:unset;font-size:18px;color:var(--vitamui-primary)}  .mat-datepicker-content{box-shadow:0 2px 8px rgba(var(--vitamui-grey-900-rgb),.2),0 4px 16px rgba(var(--vitamui-grey-900-rgb),.05)!important;--mat-datepicker-calendar-navigation-button-icon-color: var(--vitamui-primary);--mat-datepicker-calendar-navigation-button-disabled-icon-color: red}  .mat-datepicker-content .mat-calendar{height:fit-content!important}  .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-period-button{font-weight:700}  .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-previous-button,   .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-next-button{color:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-previous-button[disabled],   .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-next-button[disabled]{color:var(--vitamui-grey)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tbody>tr:not(.no-hover):hover{background-color:transparent}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr th:first-child:not(.no-first-cell-padding){padding-left:0}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr td:first-child:not(.no-first-cell-padding){padding-left:15px}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr td:not(.no-border):before,   .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr th:not(.no-border):before{border:none}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-cell-content:hover,   .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-active .mat-calendar-body-cell-content{background:var(--vitamui-grey-300)!important}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-today{border-color:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-selected.mat-calendar-body-today{box-shadow:none!important}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-selected{background:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-selected:hover{color:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-active .mat-calendar-body-selected{color:var(--vitamui-primary)}.hint-area[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:5px;color:var(--vitamui-grey-700);font-size:12px;padding-top:5px}.hint-area[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .hint-area[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%]{color:var(--vitamui-grey-700)}.hint-area[_ngcontent-%COMP%]   .error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .hint-area[_ngcontent-%COMP%]   .error[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%]{color:var(--vitamui-red)}"]})}};function C0(i,t){if(i&1&&v(0,"vitamui-editor-input",0),i&2){let e,n=m(2);g("control",n.control)("label",(e=n.editObject().displayRule)==null||e.ui==null?null:e.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}}function x0(i,t){if(i&1&&v(0,"vitamui-editor-textarea",0),i&2){let e,n=m(2);g("control",n.control)("label",(e=n.editObject().displayRule)==null||e.ui==null?null:e.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}}function D0(i,t){if(i&1&&v(0,"vitamui-editor-select",1),i&2){let e,n=m(2);g("control",n.control)("label",(e=n.editObject().displayRule)==null||e.ui==null?null:e.ui.label)("options",n.editObject().options)("hint",n.editObject().hint)("multiple",n.editObject().cardinality.includes("MANY"))("required",n.editObject().required)}}function M0(i,t){if(i&1&&(p(0,"vitamui-information-bloc",3),E(1),I(2,"translate"),h()),i&2){let e=m(3);c(),J(V(2,1,e.editObject().hint))}}function w0(i,t){if(i&1&&(v(0,"vitamui-datepicker",2),I(1,"translate"),I(2,"empty"),_(3,M0,3,3,"vitamui-information-bloc",3)),i&2){let e=m(2);g("formControl",e.control)("label",V(2,7,V(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("pickerType",e.getPickerType(e.editObject())),c(3),b(e.editObject().hint&&e.editObject().control.valid?3:-1)}}function E0(i,t){if(i&1&&(p(0,"vitamui-information-bloc",3),E(1),I(2,"translate"),h()),i&2){let e=m(3);c(),J(V(2,1,e.editObject().hint))}}function k0(i,t){if(i&1&&(v(0,"vitamui-datepicker",2),I(1,"translate"),I(2,"empty"),_(3,E0,3,3,"vitamui-information-bloc",3)),i&2){let e=m(2);g("formControl",e.control)("label",V(2,7,V(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("pickerType",e.getPickerType(e.editObject())),c(3),b(e.editObject().hint&&e.editObject().control.valid?3:-1)}}function O0(i,t){if(i&1&&_(0,C0,1,4,"vitamui-editor-input",0)(1,x0,1,4,"vitamui-editor-textarea",0)(2,D0,1,6,"vitamui-editor-select",1)(3,w0,4,9)(4,k0,4,9),i&2){let e,n=m();b((e=n.uiComponent)==="textfield"?0:e==="textarea"?1:e==="select"?2:e==="datepicker"?3:e==="datetime"?4:-1)}}var nr=class i{constructor(){this.logger=l(Jd);this.dateDisplayService=l(ic);this.editObject=C(void 0);this.FormControl=$e}ngOnInit(){let t=this.editObject();t&&(t.control||this.logger.warn(this,t.path,"No control assigned !"),this.uiComponent=t.displayRule?.ui?.component,this.dateFormat=this.dateDisplayService.getFormat(this.uiComponent))}get control(){return this.editObject().control}getPickerType(t){if(t.pattern){if(t.pattern==="^[0-9]{4}$")return"year";if(t.pattern==="^[0-9]{4}-[0-9]{2}-[0-9]{2}$")return"day";if(t.pattern==="^[0-9]{4}-[0-9]{2}$")return"month"}return"day"}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-primitive-editor"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:1,consts:[[3,"control","label","hint","required"],[3,"control","label","options","hint","multiple","required"],["outputType","String",3,"formControl","label","required","pickerType"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){if(e&1&&_(0,O0,5,1),e&2){let r;b((r=n.editObject())!=null&&r.control&&n.editObject().cardinality!=="ZERO"?0:-1)}},dependencies:[Vi,Ri,Li,ei,xn,Je,mt,it,tt,rt,nt,Oe],styles:["[_nghost-%COMP%]{width:100%}"]})}};var Wo=class i{constructor(){this.editObject=C.required();this.subscriptions=new se}ngOnInit(){let e=[...this.editObject().control.value].shift(),n=Object.keys(this.editObject()).reduce((r,a)=>{let o=this.editObject();return a==="required"&&o[a]&&r.push(ce.required),a==="pattern"&&o[a]&&r.push(ce.pattern(o[a])),r},[]);this.control=new $e(e,n),this.subscriptions.add(this.control.valueChanges.subscribe(r=>{this.editObject().control.setValue(r?[r]:[]),this.editObject().control.markAsDirty()}))}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-input"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:4,consts:[[3,"control","label","hint","required"]],template:function(e,n){if(e&1&&v(0,"vitamui-editor-input",0),e&2){let r;g("control",n.control)("label",(r=n.editObject().displayRule)==null||r.ui==null?null:r.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}},dependencies:[Vi],encapsulation:2})}};var Yo=class i{constructor(){this.editObject=C.required();this.subscriptions=new se}ngOnInit(){let e=[...this.editObject().control.value].shift(),n=Object.keys(this.editObject()).reduce((r,a)=>{let o=this.editObject();return a==="required"&&o[a]&&r.push(ce.required),a==="pattern"&&o[a]&&r.push(ce.pattern(o[a])),r},[]);this.control=new $e(e,n),this.subscriptions.add(this.control.valueChanges.subscribe(r=>{this.editObject().control.setValue(r?[r]:[]),this.editObject().control.markAsDirty()}))}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-textarea"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:4,consts:[[3,"control","label","hint","required"]],template:function(e,n){if(e&1&&v(0,"vitamui-editor-textarea",0),e&2){let r;g("control",n.control)("label",(r=n.editObject().displayRule)==null||r.ui==null?null:r.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}},dependencies:[Ri],encapsulation:2})}};var qo=class i{constructor(){this.editObject=C.required();this.subscriptions=new se}get selectedControl(){return this.control||this.editObject().control}ngOnInit(){let t=this.editObject().cardinality.includes("MANY"),e=this.editObject().options.filter(r=>this.editObject().control.value.includes(r)),n=this.editObject();if(!e.length&&n.options.length&&(e=[n.options[0]]),t)n.control.setValue(e);else{let r=Object.keys(n).reduce((o,s)=>(s==="required"&&this.editObject()[s]&&o.push(ce.required),o),[]),a=e[0]||n.options[0]||null;this.control=new $e(null,r),this.subscriptions.add(this.control.valueChanges.subscribe(o=>{let s=this.editObject();s.control.value!==o&&(s.control.setValue([o]),s.control.markAsDirty())})),this.control.setValue(a)}}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-select"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:6,consts:[[3,"control","label","hint","options","multiple","required"]],template:function(e,n){if(e&1&&v(0,"vitamui-editor-select",0),e&2){let r;g("control",n.selectedControl)("label",(r=n.editObject().displayRule)==null||r.ui==null?null:r.ui.label)("hint",n.editObject().hint)("options",n.editObject().options)("multiple",n.editObject().cardinality.includes("MANY"))("required",n.editObject().required)}},dependencies:[Li],encapsulation:2})}};function I0(i,t){if(i&1&&(p(0,"vitamui-information-bloc",1),E(1),I(2,"translate"),h()),i&2){let e=m();c(),J(V(2,1,e.editObject().hint))}}var Go=class i{constructor(){this.editObject=C.required();this.subscriptions=new se}ngOnInit(){let e=[...this.editObject().control.value].shift(),n=Object.keys(this.editObject()).reduce((r,a)=>{let o=this.editObject();return a==="required"&&o[a]&&r.push(ce.required),a==="pattern"&&o[a]&&r.push(ce.pattern(o[a])),r},[]);this.control=new $e(e,n),this.subscriptions.add(this.control.valueChanges.subscribe(r=>{this.editObject().control.setValue(r?[r]:[]),this.editObject().control.markAsDirty()}))}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-date"]],inputs:{editObject:[1,"editObject"]},decls:4,vars:8,consts:[["pickerType","day","outputType","String","format","yyyy-MM-dd",3,"formControl","label","required"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){e&1&&(v(0,"vitamui-datepicker",0),I(1,"translate"),I(2,"empty"),_(3,I0,3,3,"vitamui-information-bloc",1)),e&2&&(g("formControl",n.control)("label",V(2,6,V(1,4,n.editObject().displayRule.ui.label)))("required",n.editObject().required),c(3),b(n.editObject().hint&&n.control.valid&&n.editObject().control.valid?3:-1))},dependencies:[rt,ei,gn,it,Je,mt,tt,nt,Oe],encapsulation:2})}};var ir=class i{transform(t,e=!0){return`${t}${e?" *":""}`}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275pipe=Fd({name:"appendStar",type:i,pure:!0})}};var kh=()=>[import("./chunk-OIPYFNDI.js").then(i=>i.GroupEditorComponent)],A0=(i,t)=>({"display-none":i,disabled:t}),Oh=()=>["textfield","textarea"],Ih=()=>["textfield"],Ah=()=>["textarea"];function S0(i,t){if(i&1&&(p(0,"div",7),E(1),I(2,"translate"),I(3,"empty"),h()),i&2){let e=m(2);c(),Ln("",V(2,2,e.favoritePath),": ",V(3,4,e.favoriteEntry[1]))}}function T0(i,t){i&1&&v(0,"div")}function F0(i,t){if(i&1){let e=ze();p(0,"div",1),F("click",function(){ee(e);let r=m();return te(r.addFirst())}),p(1,"div",2)(2,"div",3)(3,"div",2)(4,"div",4),v(5,"i",5),p(6,"span",6),E(7),I(8,"translate"),I(9,"empty"),I(10,"appendStar"),h()(),_(11,S0,4,6,"div",7),h()()()(),p(12,"div",8),Se(13,T0,1,0,"div",9),h()}if(i&2){let e=m(),n=Ze(3);g("ngClass",ga(11,A0,e.editObject().children.length>0,e.editObject().children.length===0)),c(7),J(Ht(10,8,V(9,6,V(8,4,e.editObject().displayRule.ui.label)),e.editObject().required)),c(4),b(e.favoriteEntry?11:-1),c(2),g("ngTemplateOutlet",n)}}function P0(i,t){if(i&1&&v(0,"vitamui-common-group-editor",11),i&2){let e=m(2).$implicit;g("editObject",e)}}function V0(i,t){i&1&&(oi(0,P0,1,1),ts(1,0,kh),ns())}function R0(i,t){if(i&1&&v(0,"vitamui-common-list-editor",11),i&2){let e=m().$implicit;g("editObject",e)}}function N0(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",11),i&2){let e=m().$implicit;g("editObject",e)}}function L0(i,t){if(i&1&&(p(0,"div",12)(1,"div",13),_(2,V0,3,0),_(3,R0,1,1,"vitamui-common-list-editor",11),_(4,N0,1,1,"vitamui-common-primitive-editor",11),h()()),i&2){let e=t.$implicit,n=m(3);c(2),b(e.type===n.DisplayObjectType.GROUP?2:-1),c(),b(e.type===n.DisplayObjectType.LIST?3:-1),c(),b(e.type===n.DisplayObjectType.PRIMITIVE?4:-1)}}function B0(i,t){if(i&1&&Be(0,L0,5,3,"div",12,st),i&2){let e=m(2);je(e.editObject().children)}}function j0(i,t){if(i&1&&(v(0,"vitamui-input",10),I(1,"translate"),I(2,"empty")),i&2){let e=m(2);g("multiple",!0)("placeholder",V(2,7,V(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("textarea",e.editObject().displayRule.ui.layout.size==="large")("formControl",e.formControl)}}function z0(i,t){if(i&1&&v(0,"vitamui-editor-list-input",11),i&2){let e=m(2);g("editObject",e.editObject())}}function H0(i,t){if(i&1&&v(0,"vitamui-editor-list-textarea",11),i&2){let e=m(2);g("editObject",e.editObject())}}function U0(i,t){if(i&1&&v(0,"vitamui-editor-list-select",11),i&2){let e=m(2);g("editObject",e.editObject())}}function W0(i,t){if(i&1&&v(0,"vitamui-editor-list-date",11),i&2){let e=m(2);g("editObject",e.editObject())}}function Y0(i,t){if(i&1&&(_(0,B0,2,0),_(1,j0,3,9,"vitamui-input",10),_(2,z0,1,1,"vitamui-editor-list-input",11),_(3,H0,1,1,"vitamui-editor-list-textarea",11),_(4,U0,1,1,"vitamui-editor-list-select",11),_(5,W0,1,1,"vitamui-editor-list-date",11)),i&2){let e,n,r,a,o,s,d=m();b(((e=d.editObject())==null?null:e.kind)==="object-array"?0:-1),c(),b(((n=d.editObject())==null?null:n.kind)==="primitive-array"&&((n=d.editObject())!=null&&n.cardinality.includes("MANY"))&&Bn(6,Oh).includes((n=d.editObject())==null||n.displayRule==null||n.displayRule.ui==null?null:n.displayRule.ui.component)?1:-1),c(),b(((r=d.editObject())==null?null:r.kind)==="primitive-array"&&((r=d.editObject())!=null&&r.cardinality.includes("ONE"))&&Bn(7,Ih).includes((r=d.editObject())==null||r.displayRule==null||r.displayRule.ui==null?null:r.displayRule.ui.component)?2:-1),c(),b(((a=d.editObject())==null?null:a.kind)==="primitive-array"&&((a=d.editObject())!=null&&a.cardinality.includes("ONE"))&&Bn(8,Ah).includes((a=d.editObject())==null||a.displayRule==null||a.displayRule.ui==null?null:a.displayRule.ui.component)?3:-1),c(),b(((o=d.editObject())==null?null:o.kind)==="primitive-array"&&((o=d.editObject())==null||o.displayRule==null||o.displayRule.ui==null?null:o.displayRule.ui.component)==="select"?4:-1),c(),b(((s=d.editObject())==null?null:s.kind)==="primitive-array"&&((s=d.editObject())==null||s.displayRule==null||s.displayRule.ui==null?null:s.displayRule.ui.component)==="datetime"?5:-1)}}function q0(i,t){if(i&1&&v(0,"vitamui-common-group-editor",11),i&2){let e=m(2).$implicit;g("editObject",e)}}function G0(i,t){i&1&&(oi(0,q0,1,1),ts(1,0,kh),ns())}function $0(i,t){if(i&1&&v(0,"vitamui-common-list-editor",11),i&2){let e=m().$implicit;g("editObject",e)}}function K0(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",11),i&2){let e=m().$implicit;g("editObject",e)}}function Z0(i,t){if(i&1&&(p(0,"div",12)(1,"div",13),_(2,G0,3,0),_(3,$0,1,1,"vitamui-common-list-editor",11),_(4,K0,1,1,"vitamui-common-primitive-editor",11),h()()),i&2){let e=t.$implicit,n=m(3);c(2),b(e.type===n.DisplayObjectType.GROUP?2:-1),c(),b(e.type===n.DisplayObjectType.LIST?3:-1),c(),b(e.type===n.DisplayObjectType.PRIMITIVE?4:-1)}}function Q0(i,t){if(i&1&&Be(0,Z0,5,3,"div",12,st),i&2){let e=m(2);je(e.editObject().children)}}function X0(i,t){if(i&1&&(v(0,"vitamui-input",10),I(1,"translate"),I(2,"empty")),i&2){let e=m(2);g("multiple",!0)("placeholder",V(2,7,V(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("textarea",e.editObject().displayRule.ui.layout.size==="large")("formControl",e.formControl)}}function J0(i,t){if(i&1&&v(0,"vitamui-editor-list-input",11),i&2){let e=m(2);g("editObject",e.editObject())}}function eC(i,t){if(i&1&&v(0,"vitamui-editor-list-textarea",11),i&2){let e=m(2);g("editObject",e.editObject())}}function tC(i,t){if(i&1&&v(0,"vitamui-editor-list-select",11),i&2){let e=m(2);g("editObject",e.editObject())}}function nC(i,t){if(i&1&&v(0,"vitamui-editor-list-date",11),i&2){let e=m(2);g("editObject",e.editObject())}}function iC(i,t){if(i&1&&(_(0,Q0,2,0),_(1,X0,3,9,"vitamui-input",10),_(2,J0,1,1,"vitamui-editor-list-input",11),_(3,eC,1,1,"vitamui-editor-list-textarea",11),_(4,tC,1,1,"vitamui-editor-list-select",11),_(5,nC,1,1,"vitamui-editor-list-date",11)),i&2){let e,n,r,a,o,s,d=m();b(((e=d.editObject())==null?null:e.kind)==="object-array"?0:-1),c(),b(((n=d.editObject())==null?null:n.kind)==="primitive-array"&&((n=d.editObject())!=null&&n.cardinality.includes("MANY"))&&Bn(6,Oh).includes((n=d.editObject())==null||n.displayRule==null||n.displayRule.ui==null?null:n.displayRule.ui.component)?1:-1),c(),b(((r=d.editObject())==null?null:r.kind)==="primitive-array"&&((r=d.editObject())!=null&&r.cardinality.includes("ONE"))&&Bn(7,Ih).includes((r=d.editObject())==null||r.displayRule==null||r.displayRule.ui==null?null:r.displayRule.ui.component)?2:-1),c(),b(((a=d.editObject())==null?null:a.kind)==="primitive-array"&&((a=d.editObject())!=null&&a.cardinality.includes("ONE"))&&Bn(8,Ah).includes((a=d.editObject())==null||a.displayRule==null||a.displayRule.ui==null?null:a.displayRule.ui.component)?3:-1),c(),b(((o=d.editObject())==null?null:o.kind)==="primitive-array"&&((o=d.editObject())==null||o.displayRule==null||o.displayRule.ui==null?null:o.displayRule.ui.component)==="select"?4:-1),c(),b(((s=d.editObject())==null?null:s.kind)==="primitive-array"&&((s=d.editObject())==null||s.displayRule==null||s.displayRule.ui==null?null:s.displayRule.ui.component)==="datetime"?5:-1)}}var $o=class i{constructor(){this.favoriteEntryService=l(xa);this.editObject=C(void 0);this.DisplayObjectType=Ca}get formControl(){return this.editObject().control}ngOnChanges(t){let{editObject:e}=t;e&&this.favoriteEntryService.favoriteEntry(this.editObject())}addFirst(){let t=this.editObject();t.children.length===0&&t.actions.add.handler()}add(t){this.editObject().actions.add.handler(),t.stopPropagation()}removeAt(t,e){this.editObject().actions.removeAt.handler(e),t.stopPropagation()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-list-editor"]],inputs:{editObject:[1,"editObject"]},features:[pe],decls:4,vars:1,consts:[["content",""],[1,"header","mat-elevation-z1",3,"click","ngClass"],[1,"v-row"],[1,"v-col"],[1,"v-col","align-items-center"],[1,"vitamui-icon","icon","vitamui-icon-chevron-right"],[1,"object-name"],[1,"v-col","align-items-center","favorite-entry"],[1,"content"],[4,"ngTemplateOutlet"],[3,"multiple","placeholder","required","textarea","formControl"],[3,"editObject"],[1,"row"],[1,"col"]],template:function(e,n){if(e&1&&(_(0,F0,14,14)(1,Y0,6,9),Se(2,iC,6,9,"ng-template",null,0,Xt)),e&2){let r;b((r=n.editObject())!=null&&r.key&&((r=n.editObject())==null?null:r.kind)==="object-array"?0:1)}},dependencies:()=>[i,ci,cn,nr,nn,xn,Je,mt,it,tt,Wo,Yo,qo,Go,nt,ir,Oe],styles:["[_nghost-%COMP%]{width:100%;display:flex;flex-direction:column}.v-col[_ngcontent-%COMP%]{display:flex;flex:1}.v-col[_ngcontent-%COMP%]:not(:last-child){margin-right:10px}.v-row[_ngcontent-%COMP%]{display:flex;flex-direction:row;flex-wrap:wrap;width:100%}.align-items-center[_ngcontent-%COMP%]{align-items:center}.display-none[_ngcontent-%COMP%]{display:none}.content[_ngcontent-%COMP%]{background-color:transparent;display:flex;flex-direction:column;gap:10px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{min-height:40px;border-radius:unset;font-size:16px;line-height:24px;font-weight:700;padding-left:16px;padding-right:16px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header.opened[_ngcontent-%COMP%]{border-left:2px solid var(--vitamui-primary);color:var(--vitamui-primary)}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .favorite-entry[_ngcontent-%COMP%]{font-size:14px;line-height:22px;font-weight:700}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{min-height:30px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{min-height:20px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{background-color:#fff;padding:20px 30px}.header[_ngcontent-%COMP%]{min-height:50px;padding:0 16px;border-radius:5px;display:flex;background-color:#fff;flex-direction:row;font-size:20px;line-height:28px;font-weight:700;cursor:pointer;border-left:2px solid transparent}.header.opened[_ngcontent-%COMP%]{border-left:2px solid var(--vitamui-primary);color:var(--vitamui-primary);margin-bottom:5px}.header.disabled[_ngcontent-%COMP%]{border-left:2px solid transparent;color:var(--vitamui-grey)}.header.display-none[_ngcontent-%COMP%]{display:none}.icon[_ngcontent-%COMP%]{font-size:24px;margin-left:5px;margin-right:5px}"]})}};function rC(i,t){i&1&&Pe(0,"div",2)}var aC=new M("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var Th=(()=>{class i{_elementRef=l(L);_ngZone=l(X);_changeDetectorRef=l(ie);_renderer=l(Ee);_cleanupTransitionEnd;constructor(){let e=_r(),n=l(aC,{optional:!0});this._isNoopAnimation=e==="di-disabled",e==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),n&&(n.color&&(this.color=this._defaultColor=n.color),this.mode=n.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";get value(){return this._value}set value(e){this._value=Sh(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=Sh(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new A;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(n,r){n&2&&(B("aria-valuenow",r._isIndeterminate()?null:r.value)("mode",r.mode),fe("mat-"+r.color),w("_mat-animation-noopable",r._isNoopAnimation)("mdc-linear-progress--animation-ready",!r._isNoopAnimation)("mdc-linear-progress--indeterminate",r._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",yt],bufferValue:[2,"bufferValue","bufferValue",yt],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(n,r){n&1&&(le(0,"div",0),Pe(1,"div",1),_(2,rC,1,0,"div",2),he(),le(3,"div",3),Pe(4,"span",4),he(),le(5,"div",5),Pe(6,"span",4),he()),n&2&&(c(),It("flex-basis",r._getBufferBarFlexBasis()),c(),b(r.mode==="buffer"?2:-1),c(),It("transform",r._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--mat-progress-bar-track-height, 4px), var(--mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--mat-progress-bar-track-height, 4px);
  border-radius: var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2,changeDetection:0})}return i})();function Sh(i,t=0,e=100){return Math.max(t,Math.min(e,i))}var Fh=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=K({type:i});static \u0275inj=$({imports:[ge]})}return i})();function sC(i,t){if(i&1&&(E(0),I(1,"translate")),i&2){let e=m(2);Nd(" ",V(1,3,"PROGRESS_BAR.STEP")," ",e.index()+1," / ",e.count()," ")}}function lC(i,t){if(i&1&&(E(0),I(1,"number")),i&2){let e=m(2);Te(" ",Ht(1,1,e.progressValue(),"1.0-0")," % ")}}function dC(i,t){if(i&1&&(p(0,"div",2),_(1,sC,2,5)(2,lC,2,4),h()),i&2){let e=m();w("right",!e.count()),c(),b(e.count()?1:2)}}var cC=100,Ko=class i{constructor(){this.hideCounter=C(!1);this.index=C();this.count=C();this.percent=C(void 0);this.progressValue=k(()=>this.index()!==void 0||this.count()!==void 0?this.getProgressValue(this.index(),this.count()):this.percent())}getProgressValue(t,e){return(t+1)/e*cC}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-progress-bar"]],inputs:{hideCounter:[1,"hideCounter"],index:[1,"index"],count:[1,"count"],percent:[1,"percent"]},decls:2,vars:2,consts:[[1,"text","caption","bold","primary","steps",3,"right"],["mode","determinate",3,"value"],[1,"text","caption","bold","primary","steps"]],template:function(e,n){e&1&&(_(0,dC,3,3,"div",0),v(1,"mat-progress-bar",1)),e&2&&(b(n.hideCounter()?-1:0),c(),g("value",n.progressValue()))},dependencies:[ba,Fh,Th,Wd,Oe],styles:[".steps[_ngcontent-%COMP%]{margin:0 0 5px}.right[_ngcontent-%COMP%]{text-align:right}"]})}};function uC(i,t){if(i&1&&v(0,"vitamui-common-progress-bar",1),i&2){let e=m();g("index",e.stepper().selectedIndex)("count",e.stepper().steps.length)}}function mC(i,t){if(i&1&&(p(0,"div",2),E(1),h()),i&2){let e=m();c(),J(e.subhead())}}function pC(i,t){if(i&1&&v(0,"div",3),i&2){let e=m();g("innerHTML",e.getTitle(),sa)}}var Zo=class i{constructor(){this.stepper=C(void 0);this.title=C(void 0);this.subhead=C(void 0)}getTitle(){let t=this.stepper(),e=this.title();return Array.isArray(e)?t?e[t.selectedIndex]??`MISSING TITLE AT INDEX ${t.selectedIndex}`:"TITLE SHOULDN'T BE AN ARRAY":e}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-dialog-header"]],inputs:{stepper:[1,"stepper"],title:[1,"title"],subhead:[1,"subhead"]},decls:4,vars:5,consts:[["mat-dialog-title",""],[3,"index","count"],[1,"text","medium","light"],[1,"text","large","bold",3,"innerHTML"]],template:function(e,n){if(e&1&&(p(0,"div",0),_(1,uC,1,2,"vitamui-common-progress-bar",1),_(2,mC,2,1,"div",2),_(3,pC,1,1,"div",3),h()),e&2){let r;w("with-progress-bar",n.stepper()&&n.stepper().steps.length),c(),b(!((r=n.stepper())==null||r.steps==null)&&r.steps.length?1:-1),c(),b(n.subhead()?2:-1),c(),b(n.title()?3:-1)}},dependencies:[jc,Nc,Ko],styles:[".gap-0[_ngcontent-%COMP%]:not(.row){display:flex;gap:0;flex-direction:column;align-items:flex-start}.hgap-0[_ngcontent-%COMP%]:not(.row){display:flex;gap:0;flex-direction:row;align-items:center}.gap-0.row[_ngcontent-%COMP%]{row-gap:0}.gap-1[_ngcontent-%COMP%]:not(.row){display:flex;gap:5px;flex-direction:column;align-items:flex-start}.hgap-1[_ngcontent-%COMP%]:not(.row){display:flex;gap:5px;flex-direction:row;align-items:center}.gap-1.row[_ngcontent-%COMP%]{row-gap:5px}.gap-2[_ngcontent-%COMP%]:not(.row){display:flex;gap:10px;flex-direction:column;align-items:flex-start}.hgap-2[_ngcontent-%COMP%]:not(.row){display:flex;gap:10px;flex-direction:row;align-items:center}.gap-2.row[_ngcontent-%COMP%]{row-gap:10px}.gap-3[_ngcontent-%COMP%]:not(.row){display:flex;gap:15px;flex-direction:column;align-items:flex-start}.hgap-3[_ngcontent-%COMP%]:not(.row){display:flex;gap:15px;flex-direction:row;align-items:center}.gap-3.row[_ngcontent-%COMP%]{row-gap:15px}.gap-4[_ngcontent-%COMP%]:not(.row){display:flex;gap:20px;flex-direction:column;align-items:flex-start}.hgap-4[_ngcontent-%COMP%]:not(.row){display:flex;gap:20px;flex-direction:row;align-items:center}.gap-4.row[_ngcontent-%COMP%]{row-gap:20px}.gap-5[_ngcontent-%COMP%]:not(.row){display:flex;gap:30px;flex-direction:column;align-items:flex-start}.hgap-5[_ngcontent-%COMP%]:not(.row){display:flex;gap:30px;flex-direction:row;align-items:center}.gap-5.row[_ngcontent-%COMP%]{row-gap:30px}.gap-6[_ngcontent-%COMP%]:not(.row){display:flex;gap:40px;flex-direction:column;align-items:flex-start}.hgap-6[_ngcontent-%COMP%]:not(.row){display:flex;gap:40px;flex-direction:row;align-items:center}.gap-6.row[_ngcontent-%COMP%]{row-gap:40px}.gap-7[_ngcontent-%COMP%]:not(.row){display:flex;gap:50px;flex-direction:column;align-items:flex-start}.hgap-7[_ngcontent-%COMP%]:not(.row){display:flex;gap:50px;flex-direction:row;align-items:center}.gap-7.row[_ngcontent-%COMP%]{row-gap:50px}.gap-8[_ngcontent-%COMP%]:not(.row){display:flex;gap:60px;flex-direction:column;align-items:flex-start}.hgap-8[_ngcontent-%COMP%]:not(.row){display:flex;gap:60px;flex-direction:row;align-items:center}.gap-8.row[_ngcontent-%COMP%]{row-gap:60px}.m-0[_ngcontent-%COMP%]{margin:0!important}.mt-0[_ngcontent-%COMP%], .my-0[_ngcontent-%COMP%]{margin-top:0!important}.mr-0[_ngcontent-%COMP%], .mx-0[_ngcontent-%COMP%]{margin-right:0!important}.mb-0[_ngcontent-%COMP%], .my-0[_ngcontent-%COMP%]{margin-bottom:0!important}.ml-0[_ngcontent-%COMP%], .mx-0[_ngcontent-%COMP%]{margin-left:0!important}.m-1[_ngcontent-%COMP%]{margin:5px!important}.mt-1[_ngcontent-%COMP%], .my-1[_ngcontent-%COMP%]{margin-top:5px!important}.mr-1[_ngcontent-%COMP%], .mx-1[_ngcontent-%COMP%]{margin-right:5px!important}.mb-1[_ngcontent-%COMP%], .my-1[_ngcontent-%COMP%]{margin-bottom:5px!important}.ml-1[_ngcontent-%COMP%], .mx-1[_ngcontent-%COMP%]{margin-left:5px!important}.m-2[_ngcontent-%COMP%]{margin:10px!important}.mt-2[_ngcontent-%COMP%], .my-2[_ngcontent-%COMP%]{margin-top:10px!important}.mr-2[_ngcontent-%COMP%], .mx-2[_ngcontent-%COMP%]{margin-right:10px!important}.mb-2[_ngcontent-%COMP%], .my-2[_ngcontent-%COMP%]{margin-bottom:10px!important}.ml-2[_ngcontent-%COMP%], .mx-2[_ngcontent-%COMP%]{margin-left:10px!important}.m-3[_ngcontent-%COMP%]{margin:15px!important}.mt-3[_ngcontent-%COMP%], .my-3[_ngcontent-%COMP%]{margin-top:15px!important}.mr-3[_ngcontent-%COMP%], .mx-3[_ngcontent-%COMP%]{margin-right:15px!important}.mb-3[_ngcontent-%COMP%], .my-3[_ngcontent-%COMP%]{margin-bottom:15px!important}.ml-3[_ngcontent-%COMP%], .mx-3[_ngcontent-%COMP%]{margin-left:15px!important}.m-4[_ngcontent-%COMP%]{margin:20px!important}.mt-4[_ngcontent-%COMP%], .my-4[_ngcontent-%COMP%]{margin-top:20px!important}.mr-4[_ngcontent-%COMP%], .mx-4[_ngcontent-%COMP%]{margin-right:20px!important}.mb-4[_ngcontent-%COMP%], vitamui-common-progress-bar[_ngcontent-%COMP%], .my-4[_ngcontent-%COMP%]{margin-bottom:20px!important}.ml-4[_ngcontent-%COMP%], .mx-4[_ngcontent-%COMP%]{margin-left:20px!important}.m-5[_ngcontent-%COMP%]{margin:30px!important}.mt-5[_ngcontent-%COMP%], .my-5[_ngcontent-%COMP%]{margin-top:30px!important}.mr-5[_ngcontent-%COMP%], .mx-5[_ngcontent-%COMP%]{margin-right:30px!important}.mb-5[_ngcontent-%COMP%], .my-5[_ngcontent-%COMP%]{margin-bottom:30px!important}.ml-5[_ngcontent-%COMP%], .mx-5[_ngcontent-%COMP%]{margin-left:30px!important}.m-6[_ngcontent-%COMP%]{margin:40px!important}.mt-6[_ngcontent-%COMP%], .my-6[_ngcontent-%COMP%]{margin-top:40px!important}.mr-6[_ngcontent-%COMP%], .mx-6[_ngcontent-%COMP%]{margin-right:40px!important}.mb-6[_ngcontent-%COMP%], .my-6[_ngcontent-%COMP%]{margin-bottom:40px!important}.ml-6[_ngcontent-%COMP%], .mx-6[_ngcontent-%COMP%]{margin-left:40px!important}.m-7[_ngcontent-%COMP%]{margin:50px!important}.mt-7[_ngcontent-%COMP%], .my-7[_ngcontent-%COMP%]{margin-top:50px!important}.mr-7[_ngcontent-%COMP%], .mx-7[_ngcontent-%COMP%]{margin-right:50px!important}.mb-7[_ngcontent-%COMP%], .my-7[_ngcontent-%COMP%]{margin-bottom:50px!important}.ml-7[_ngcontent-%COMP%], .mx-7[_ngcontent-%COMP%]{margin-left:50px!important}.m-8[_ngcontent-%COMP%]{margin:60px!important}.mt-8[_ngcontent-%COMP%], .my-8[_ngcontent-%COMP%]{margin-top:60px!important}.mr-8[_ngcontent-%COMP%], .mx-8[_ngcontent-%COMP%]{margin-right:60px!important}.mb-8[_ngcontent-%COMP%], .my-8[_ngcontent-%COMP%]{margin-bottom:60px!important}.ml-8[_ngcontent-%COMP%], .mx-8[_ngcontent-%COMP%]{margin-left:60px!important}.p-0[_ngcontent-%COMP%]{padding:0!important}.pt-0[_ngcontent-%COMP%], .py-0[_ngcontent-%COMP%]{padding-top:0!important}.pr-0[_ngcontent-%COMP%], .px-0[_ngcontent-%COMP%]{padding-right:0!important}.pb-0[_ngcontent-%COMP%], .py-0[_ngcontent-%COMP%]{padding-bottom:0!important}.pl-0[_ngcontent-%COMP%], .px-0[_ngcontent-%COMP%]{padding-left:0!important}.p-1[_ngcontent-%COMP%]{padding:5px!important}.pt-1[_ngcontent-%COMP%], .py-1[_ngcontent-%COMP%]{padding-top:5px!important}.pr-1[_ngcontent-%COMP%], .px-1[_ngcontent-%COMP%]{padding-right:5px!important}.pb-1[_ngcontent-%COMP%], .py-1[_ngcontent-%COMP%]{padding-bottom:5px!important}.pl-1[_ngcontent-%COMP%], .px-1[_ngcontent-%COMP%]{padding-left:5px!important}.p-2[_ngcontent-%COMP%]{padding:10px!important}.pt-2[_ngcontent-%COMP%], .py-2[_ngcontent-%COMP%]{padding-top:10px!important}.pr-2[_ngcontent-%COMP%], .px-2[_ngcontent-%COMP%]{padding-right:10px!important}.pb-2[_ngcontent-%COMP%], .py-2[_ngcontent-%COMP%]{padding-bottom:10px!important}.pl-2[_ngcontent-%COMP%], .px-2[_ngcontent-%COMP%]{padding-left:10px!important}.p-3[_ngcontent-%COMP%]{padding:15px!important}.pt-3[_ngcontent-%COMP%], .py-3[_ngcontent-%COMP%]{padding-top:15px!important}.pr-3[_ngcontent-%COMP%], .px-3[_ngcontent-%COMP%]{padding-right:15px!important}.pb-3[_ngcontent-%COMP%], .py-3[_ngcontent-%COMP%]{padding-bottom:15px!important}.pl-3[_ngcontent-%COMP%], .px-3[_ngcontent-%COMP%]{padding-left:15px!important}.p-4[_ngcontent-%COMP%]{padding:20px!important}.pt-4[_ngcontent-%COMP%], .py-4[_ngcontent-%COMP%]{padding-top:20px!important}.pr-4[_ngcontent-%COMP%], .px-4[_ngcontent-%COMP%]{padding-right:20px!important}.pb-4[_ngcontent-%COMP%], .py-4[_ngcontent-%COMP%]{padding-bottom:20px!important}.pl-4[_ngcontent-%COMP%], .px-4[_ngcontent-%COMP%]{padding-left:20px!important}.p-5[_ngcontent-%COMP%]{padding:30px!important}.pt-5[_ngcontent-%COMP%], .py-5[_ngcontent-%COMP%]{padding-top:30px!important}.pr-5[_ngcontent-%COMP%], .px-5[_ngcontent-%COMP%]{padding-right:30px!important}.pb-5[_ngcontent-%COMP%], .py-5[_ngcontent-%COMP%]{padding-bottom:30px!important}.pl-5[_ngcontent-%COMP%], .px-5[_ngcontent-%COMP%]{padding-left:30px!important}.p-6[_ngcontent-%COMP%]{padding:40px!important}.pt-6[_ngcontent-%COMP%], .py-6[_ngcontent-%COMP%]{padding-top:40px!important}.pr-6[_ngcontent-%COMP%], .px-6[_ngcontent-%COMP%]{padding-right:40px!important}.pb-6[_ngcontent-%COMP%], .py-6[_ngcontent-%COMP%]{padding-bottom:40px!important}.pl-6[_ngcontent-%COMP%], .px-6[_ngcontent-%COMP%]{padding-left:40px!important}.p-7[_ngcontent-%COMP%]{padding:50px!important}.pt-7[_ngcontent-%COMP%], .py-7[_ngcontent-%COMP%]{padding-top:50px!important}.pr-7[_ngcontent-%COMP%], .px-7[_ngcontent-%COMP%]{padding-right:50px!important}.pb-7[_ngcontent-%COMP%], .py-7[_ngcontent-%COMP%]{padding-bottom:50px!important}.pl-7[_ngcontent-%COMP%], .px-7[_ngcontent-%COMP%]{padding-left:50px!important}.p-8[_ngcontent-%COMP%]{padding:60px!important}.pt-8[_ngcontent-%COMP%], .py-8[_ngcontent-%COMP%]{padding-top:60px!important}.pr-8[_ngcontent-%COMP%], .px-8[_ngcontent-%COMP%]{padding-right:60px!important}.pb-8[_ngcontent-%COMP%], .py-8[_ngcontent-%COMP%]{padding-bottom:60px!important}.pl-8[_ngcontent-%COMP%], .px-8[_ngcontent-%COMP%]{padding-left:60px!important}[_nghost-%COMP%]{display:block}.with-progress-bar[_ngcontent-%COMP%]{margin-top:-21px}vitamui-common-progress-bar[_ngcontent-%COMP%]{display:block}"]})}};var hC=["removeDialog"],fC=i=>({empty:i});function gC(i,t){if(i&1&&(p(0,"span"),E(1),I(2,"translate"),I(3,"empty"),h()),i&2){let e=m(2);c(),Ln("",V(2,2,e.favoritePath),": ",V(3,4,e.favoriteEntry[1]))}}function _C(i,t){if(i&1){let e=ze();p(0,"button",10),F("click",function(){let r=ee(e).$implicit;return te(r.handler())}),E(1),I(2,"translate"),h()}if(i&2){let e=t.$implicit;c(),J(V(2,1,e.label))}}function bC(i,t){if(i&1){let e=ze();p(0,"vitamui-menu-button",8),F("click",function(r){ee(e);let a=m(2);return te(a.stopPropagation(r))}),Be(1,_C,3,3,"button",9,st),h()}if(i&2){let e=m(2);c(),je(e.actionList)}}function vC(i,t){i&1&&v(0,"div")}function yC(i,t){if(i&1&&(p(0,"vitamui-common-accordion",2)(1,"span",3),E(2),I(3,"translate"),I(4,"empty"),I(5,"appendStar"),h(),p(6,"div",4),_(7,gC,4,6,"span"),_(8,bC,3,0,"vitamui-menu-button",5),h(),p(9,"div",6),Se(10,vC,1,0,"div",7),h()()),i&2){let e,n=m(),r=Ze(3);g("opened",n.editObject().open),c(),g("ngClass",fa(13,fC,n.isEmptyObject((e=n.editObject())==null?null:e.value))),c(),J(Ht(5,10,V(4,8,V(3,6,n.editObject().displayRule.ui.label)),n.editObject().required)),c(5),b(n.favoriteEntry?7:-1),c(),b(n.actionList.length?8:-1),c(2),g("ngTemplateOutlet",r)}}function CC(i,t){i&1&&v(0,"div")}function xC(i,t){if(i&1&&v(0,"vitamui-common-group-editor",13),i&2){let e=m(2).$implicit;g("editObject",e)}}function DC(i,t){if(i&1&&v(0,"vitamui-common-list-editor",13),i&2){let e=m(2).$implicit;g("editObject",e)}}function MC(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",13),i&2){let e=m(2).$implicit;g("editObject",e)}}function wC(i,t){if(i&1&&_(0,xC,1,1,"vitamui-common-group-editor",13)(1,DC,1,1,"vitamui-common-list-editor",13)(2,MC,1,1,"vitamui-common-primitive-editor",13),i&2){let e,n=m().$implicit,r=m(3);b((e=n.type)===r.DisplayObjectType.GROUP?0:e===r.DisplayObjectType.LIST?1:e===r.DisplayObjectType.PRIMITIVE?2:-1)}}function EC(i,t){if(i&1&&(p(0,"div",12),_(1,CC,1,0,"div"),_(2,wC,3,1),h()),i&2){let e=t.$implicit;c(),b(e?-1:1),c(),b(e?2:-1)}}function kC(i,t){if(i&1&&(p(0,"div",11),Be(1,EC,3,2,"div",12,st),h()),i&2){let e=t.$implicit;c(),je(e)}}function OC(i,t){if(i&1&&(p(0,"div"),E(1),I(2,"empty"),h()),i&2){let e=m(2);c(),J(V(2,1,e.editObject().value))}}function IC(i,t){if(i&1&&(Be(0,kC,3,0,"div",11,st),_(2,OC,3,3,"div")),i&2){let e=m();je(e.rows),c(2),b(e.editObject()&&(e.editObject().value===null||e.editObject().value===void 0)?2:-1)}}function AC(i,t){i&1&&v(0,"div")}function SC(i,t){if(i&1&&v(0,"vitamui-common-group-editor",13),i&2){let e=m(2).$implicit;g("editObject",e)}}function TC(i,t){if(i&1&&v(0,"vitamui-common-list-editor",13),i&2){let e=m(2).$implicit;g("editObject",e)}}function FC(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",13),i&2){let e=m(2).$implicit;g("editObject",e)}}function PC(i,t){if(i&1&&_(0,SC,1,1,"vitamui-common-group-editor",13)(1,TC,1,1,"vitamui-common-list-editor",13)(2,FC,1,1,"vitamui-common-primitive-editor",13),i&2){let e,n=m().$implicit,r=m(3);b((e=n.type)===r.DisplayObjectType.GROUP?0:e===r.DisplayObjectType.LIST?1:e===r.DisplayObjectType.PRIMITIVE?2:-1)}}function VC(i,t){if(i&1&&(p(0,"div",12),_(1,AC,1,0,"div"),_(2,PC,3,1),h()),i&2){let e=t.$implicit;c(),b(e?-1:1),c(),b(e?2:-1)}}function RC(i,t){if(i&1&&(p(0,"div",11),Be(1,VC,3,2,"div",12,st),h()),i&2){let e=t.$implicit;c(),je(e)}}function NC(i,t){if(i&1&&(p(0,"div"),E(1),I(2,"empty"),h()),i&2){let e=m(2);c(),J(V(2,1,e.editObject().value))}}function LC(i,t){if(i&1&&(Be(0,RC,3,0,"div",11,st),_(2,NC,3,3,"div")),i&2){let e=m();je(e.rows),c(2),b(e.editObject()&&(e.editObject().value===null||e.editObject().value===void 0)?2:-1)}}function BC(i,t){i&1&&(v(0,"vitamui-dialog-header",14),I(1,"translate"),I(2,"translate"),p(3,"mat-dialog-actions")(4,"button",15),E(5),I(6,"translate"),h(),p(7,"button",16),E(8),I(9,"translate"),h()()),i&2&&(g("subhead",V(1,5,"ARCHIVE_UNIT.DIALOGS.REMOVE.TITLE"))("title",V(2,7,"ARCHIVE_UNIT.DIALOGS.REMOVE.CONTENT")),c(4),g("matDialogClose",!0),c(),Te(" ",V(6,9,"ARCHIVE_UNIT.DIALOGS.REMOVE.BUTTONS.CONFIRM")," "),c(3),J(V(9,11,"ARCHIVE_UNIT.DIALOGS.REMOVE.BUTTONS.CANCEL")))}var Ph=class i{constructor(){this.layoutService=l(tc);this.favoriteEntryService=l(xa);this.typeService=l(ec);this.matDialog=l(Dr);this.cdr=l(ie);this.editObject=C(void 0);this.removeDialog=At("removeDialog");this.entries=[];this.rows=[[]];this.actionList=[];this.DisplayObjectType=Ca;this.dialogConfig={autoFocus:!1}}ngOnChanges(t){let{editObject:e}=t;if(e){let n=this.editObject();n?.childrenChange&&(this.subscription&&this.subscription.unsubscribe(),this.subscription=n.childrenChange.subscribe(()=>{this.computeLayout(),this.computeActions(),this.isEmptyObject(e.currentValue),this.cdr.markForCheck()})),this.computeLayout()}}ngAfterViewInit(){this.computeActions(),this.cdr.markForCheck()}ngOnDestroy(){this.subscription&&this.subscription.unsubscribe()}computeLayout(){this.favoriteEntry=this.favoriteEntryService.favoriteEntry(this.editObject()),this.favoritePath=this.favoriteEntryService.favoritePath(this.editObject()),this.rows=this.layoutService.compute(this.editObject())}computeActions(){let t=this.editObject();if(!t?.actions)return;let e=t.actions.remove;if(e){let n=this.withValidation(e,()=>this.typeService.isConsistent(this.editObject().control.value));this.replaceAction(e,n)}this.actionList=Object.values(t.actions)}toggle(){this.editObject().open=!this.editObject().open}stopPropagation(t){t.stopPropagation()}isEmptyObject(t){return Object.values(t).every(e=>e===null||Array.isArray(e)&&e.length===0||typeof e=="object"&&Object.keys(e).length===0)}withValidation(t,e){let{label:n,handler:r}=t;return{name:`${t.name}WithValidation`,label:n,handler:()=>{if(!e())return r();let a=this.matDialog.open(this.removeDialog(),this.dialogConfig).afterClosed().pipe(Me(o=>o),sn(()=>Ae(r()))).subscribe(()=>{this.cdr.markForCheck(),a.unsubscribe()})}}}replaceAction(t,e){delete this.editObject().actions[t.name],this.editObject().actions[e.name]=e}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-group-editor"]],viewQuery:function(e,n){e&1&&li(n.removeDialog,hC,5),e&2&&Nn()},inputs:{editObject:[1,"editObject"]},features:[pe],decls:6,vars:1,consts:[["content",""],["removeDialog",""],[3,"opened"],[1,"title",3,"ngClass"],[1,"title-extra","v-col","align-items-center","justify-content-end","favorite-entry"],["overlayPos","end","icon","vitamui-icon-more-vert","menuButtonSize","small","menuColor","secondary"],[1,"content"],[4,"ngTemplateOutlet"],["overlayPos","end","icon","vitamui-icon-more-vert","menuButtonSize","small","menuColor","secondary",3,"click"],["type","button","mat-menu-item",""],["type","button","mat-menu-item","",3,"click"],[1,"v-row"],[1,"v-col"],[3,"editObject"],[3,"subhead","title"],[1,"btn","primary","btn-confirm-dialog",3,"matDialogClose"],["matDialogClose","",1,"btn","link","cancel","cancel-popup"]],template:function(e,n){if(e&1&&(_(0,yC,11,15,"vitamui-common-accordion",2)(1,IC,3,1),Se(2,LC,3,1,"ng-template",null,0,Xt)(4,BC,10,13,"ng-template",null,1,Xt)),e&2){let r;b((r=n.editObject())!=null&&r.key?0:1)}},dependencies:()=>[i,nc,ci,Ha,Yn,cn,$o,nr,Zo,Lc,Vc,nt,ir,Oe],styles:["[_nghost-%COMP%]{width:100%;display:flex;gap:10px;flex-direction:column}.v-col[_ngcontent-%COMP%]{display:flex;flex:1}.v-row[_ngcontent-%COMP%]{display:flex;flex-direction:row;flex-wrap:wrap;width:100%;gap:10px}.empty[_ngcontent-%COMP%]{color:var(--vitamui-grey)}"]})}};export{zn as a,Hn as b,St as c,us as d,ms as e,Ox as f,wa as g,ka as h,Oa as i,hs as j,fs as k,fr as l,Dc as m,dD as n,Ce as o,Cr as p,vs as q,LD as r,xr as s,pf as t,hf as u,Dr as v,Vc as w,yM as x,Lc as y,jc as z,Th as A,Fh as B,Ko as C,Zo as D,Ur as E,ut as F,wi as G,en as H,ce as I,Dt as J,Je as K,h1 as L,$e as M,Gn as N,g1 as O,gg as P,tt as Q,io as R,mt as S,Mg as T,_1 as U,xn as V,it as W,lb as X,bm as Y,wr as Z,ks as _,Ra as $,vn as aa,Ba as ba,yi as ca,Ss as da,gw as ea,ja as fa,kn as ga,sl as ha,Yg as ia,qg as ja,N1 as ka,L1 as la,po as ma,Kg as na,Qg as oa,B1 as pa,j1 as qa,z1 as ra,H1 as sa,U1 as ta,W1 as ua,Y1 as va,q1 as wa,Q1 as xa,Ti as ya,_m as za,Tk as Aa,Qu as Ba,Fi as Ca,bo as Da,Hr as Ea,Nt as Fa,fm as Ga,rt as Ha,Co as Ia,In as Ja,PI as Ka,pt as La,ji as Ma,Hm as Na,vm as Oa,Ni as Pa,xm as Qa,El as Ra,Mm as Sa,yI as Ta,wm as Ua,Yn as Va,xi as Wa,Qc as Xa,Xc as Ya,Ha as Za,nn as _a,Vi as $a,Ri as ab,Li as bb,Ho as cb,Mh as db,wh as eb,ei as fb,nr as gb,Wo as hb,Yo as ib,qo as jb,Go as kb,$o as lb,Ph as mb};
