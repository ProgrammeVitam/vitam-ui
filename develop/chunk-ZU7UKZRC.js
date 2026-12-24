import{$b as Na,$c as kt,$d as Ke,Ab as xo,Ae as dd,B as tt,Ba as Z,Be as Ga,Ca as K,Cc as za,Cd as id,Ce as cd,Da as ft,De as Jn,Df as on,Ea as Yi,Eb as Do,Ec as Ql,Ed as qa,Ee as ud,Fa as q,Fb as Mo,Fe as ei,Ff as Dd,G as zn,Ga as nt,Gc as ne,Gf as Xa,H as Aa,Ha as Co,Hb as V,Hc as On,He as So,Hf as Md,Ib as _,Ic as Ha,Ie as Ao,If as Ja,Ja as I,Jb as b,Jc as Wa,Je as Rt,Jf as wd,Ka as be,Ke as $a,Kf as kd,L as He,La as Ta,Lb as it,Le as Za,Lf as Od,Mb as Se,Me as Io,N as Pe,Na as R,Nb as Ae,Nc as O,Ne as An,Nf as Ed,Oa as en,Ob as f,Oc as T,Od as ad,Oe as md,Pb as p,Pc as Ft,Pe as ti,Q as Nl,Qa as me,Qb as h,Qc as Ht,Qe as ni,Ra as gt,Rb as v,Sb as ce,Sd as rd,Ta as z,Tb as pe,Tc as Xl,Te as pd,Ua as Hl,Ub as ke,Uc as W,Ud as Vt,Ue as hd,V as Ze,Va as Wl,Vc as w,Ve as fd,Wc as Pt,Wd as En,We as gd,Xb as Ra,Xd as Gn,Xe as _d,Ya as Fa,Yb as Ie,Yc as qn,Yd as at,Ye as Ka,Z as Ll,Zb as Ve,Zc as Jl,Zd as ko,Ze as Wt,_b as F,_c as C,_d as Oo,_e as bd,a as g,ac as m,af as Qa,b as U,ba as Bl,bc as he,bd as ed,bf as Me,cb as c,cc as H,ce as Ya,cf as vd,d as Ui,da as jl,dc as nn,dd as td,df as yd,ea as zl,eb as tn,ec as Oe,ed as ie,ee as ue,fb as Gi,fc as B,gb as Ul,gc as j,gd as J,gf as Cd,h as vo,ha as Le,hb as we,hc as Zl,hd as _t,he as od,hf as To,i as de,ia as Jt,ib as te,ic as Un,id as Ua,ie as Eo,ja as ht,jb as Pa,jc as wn,k as Pl,ka as Ia,kc as We,kd as wo,l as G,la as _e,lc as wt,mb as Va,mc as M,me as $n,n as yo,na as Be,oa as Ce,oc as fe,oe as Te,pa as $,pb as x,pc as k,pe as Zn,qb as Q,qc as ee,qe as $i,ra as E,rb as P,rc as De,rd as Yn,re as sd,rf as ve,s as Vl,sa as Mn,sb as ql,sc as kn,t as Ge,ta as d,tb as Yl,tc as Kl,td as an,te as rn,tf as xd,u as Rl,ub as Gl,ue as Sn,vb as X,vc as La,ve as Fe,wb as xe,wc as Ba,we as Kn,wf as Qe,xa as qi,xb as Wn,xc as ja,xe as Qn,ya as Hn,yd as nd,ye as Xn,zb as $l,ze as ld}from"./chunk-G53PORUE.js";function Lp(i,t){}var sn=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext};var Po=(()=>{class i extends sd{_elementRef=d(z);_focusTrapFactory=d(fd);_config;_interactivityChecker=d(hd);_ngZone=d(be);_focusMonitor=d(An);_renderer=d(we);_changeDetectorRef=d(ie);_injector=d(q);_platform=d(Vt);_document=d(nt);_portalOutlet;_focusTrapped=new G;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=d(sn,{optional:!0})||new sn,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let n=this._ariaLabelledByQueue.indexOf(e);n>-1&&(this._ariaLabelledByQueue.splice(n,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let n=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),n}attachTemplatePortal(e){this._portalOutlet.hasAttached();let n=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),n}attachDomPortal=e=>{this._portalOutlet.hasAttached();let n=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),n};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,n){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let a=()=>{r(),o(),e.removeAttribute("tabindex")},r=this._renderer.listen(e,"blur",a),o=this._renderer.listen(e,"mousedown",a)})),e.focus(n)}_focusByCssSelector(e,n){let a=this._elementRef.nativeElement.querySelector(e);a&&this._forceFocus(a,n)}_trapFocus(e){this._isDestroyed||tn(()=>{let n=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||n.focus(e);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,n=null;if(typeof e=="string"?n=this._document.querySelector(e):typeof e=="boolean"?n=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(n=e),this._config.restoreFocus&&n&&typeof n.focus=="function"){let a=En(),r=this._elementRef.nativeElement;(!a||a===this._document.body||a===r||r.contains(a))&&(this._focusMonitor?(this._focusMonitor.focusVia(n,this._closeInteractionType),this._closeInteractionType=null):n.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,n=En();return e===n||e.contains(n)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=En()))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["cdk-dialog-container"]],viewQuery:function(n,a){if(n&1&&Oe(rn,7),n&2){let r;B(r=j())&&(a._portalOutlet=r.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(n,a){n&2&&V("id",a._config.id||null)("role",a._config.role)("aria-modal",a._config.ariaModal)("aria-labelledby",a._config.ariaLabel?null:a._ariaLabelledByQueue[0])("aria-label",a._config.ariaLabel)("aria-describedby",a._config.ariaDescribedBy||null)},features:[X],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(n,a){n&1&&xe(0,Lp,0,0,"ng-template",0)},dependencies:[rn],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2})}return i})(),Zi=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new G;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(t,e){this.overlayRef=t,this.config=e,this.disableClose=e.disableClose,this.backdropClick=t.backdropClick(),this.keydownEvents=t.keydownEvents(),this.outsidePointerEvents=t.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(n=>{n.keyCode===27&&!this.disableClose&&!Fe(n)&&(n.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=t.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(t,e){if(this._canClose(t)){let n=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),n.next(t),n.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(t="",e=""){return this.overlayRef.updateSize({width:t,height:e}),this}addPanelClass(t){return this.overlayRef.addPanelClass(t),this}removePanelClass(t){return this.overlayRef.removePanelClass(t),this}_canClose(t){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(t,e,this.componentInstance))}},Bp=new E("DialogScrollStrategy",{providedIn:"root",factory:()=>{let i=d(q);return()=>Kn(i)}}),jp=new E("DialogData"),zp=new E("DefaultDialogConfig");function Hp(i){let t=R(i),e=new I;return{valueSignal:t,get value(){return t()},change:e,ngOnDestroy(){e.complete()}}}var Vo=(()=>{class i{_injector=d(q);_defaultOptions=d(zp,{optional:!0});_parentDialog=d(i,{optional:!0,skipSelf:!0});_overlayContainer=d(ld);_idGenerator=d(Te);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new G;_afterOpenedAtThisLevel=new G;_ariaHiddenElements=new Map;_scrollStrategy=d(Bp);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=zn(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Le(void 0)));constructor(){}open(e,n){let a=this._defaultOptions||new sn;n=g(g({},a),n),n.id=n.id||this._idGenerator.getId("cdk-dialog-"),n.id&&this.getDialogById(n.id);let r=this._getOverlayConfig(n),o=ei(this._injector,r),s=new Zi(o,n),l=this._attachContainer(o,s,n);if(s.containerInstance=l,!this.openDialogs.length){let u=this._overlayContainer.getContainerElement();l._focusTrapped?l._focusTrapped.pipe(Ze(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(u)}):this._hideNonDialogContentFromAssistiveTechnology(u)}return this._attachDialogContent(e,s,l,n),this.openDialogs.push(s),s.closed.subscribe(()=>this._removeOpenDialog(s,!0)),this.afterOpened.next(s),s}closeAll(){Fo(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(n=>n.id===e)}ngOnDestroy(){Fo(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),Fo(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let n=new Xn({positionStrategy:e.positionStrategy||Jn().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(n.backdropClass=e.backdropClass),n}_attachContainer(e,n,a){let r=a.injector||a.viewContainerRef?.injector,o=[{provide:sn,useValue:a},{provide:Zi,useValue:n},{provide:dd,useValue:e}],s;a.container?typeof a.container=="function"?s=a.container:(s=a.container.type,o.push(...a.container.providers(a))):s=Po;let l=new Zn(s,a.viewContainerRef,q.create({parent:r||this._injector,providers:o}));return e.attach(l).instance}_attachDialogContent(e,n,a,r){if(e instanceof Gi){let o=this._createInjector(r,n,a,void 0),s={$implicit:r.data,dialogRef:n};r.templateContext&&(s=g(g({},s),typeof r.templateContext=="function"?r.templateContext():r.templateContext)),a.attachTemplatePortal(new $i(e,null,s,o))}else{let o=this._createInjector(r,n,a,this._injector),s=a.attachComponentPortal(new Zn(e,r.viewContainerRef,o));n.componentRef=s,n.componentInstance=s.instance}}_createInjector(e,n,a,r){let o=e.injector||e.viewContainerRef?.injector,s=[{provide:jp,useValue:e.data},{provide:Zi,useValue:n}];return e.providers&&(typeof e.providers=="function"?s.push(...e.providers(n,e,a)):s.push(...e.providers)),e.direction&&(!o||!o.get(Ke,null,{optional:!0}))&&s.push({provide:Ke,useValue:Hp(e.direction)}),q.create({parent:o||r,providers:s})}_removeOpenDialog(e,n){let a=this.openDialogs.indexOf(e);a>-1&&(this.openDialogs.splice(a,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((r,o)=>{r?o.setAttribute("aria-hidden",r):o.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),n&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let n=e.parentElement.children;for(let a=n.length-1;a>-1;a--){let r=n[a];r!==e&&r.nodeName!=="SCRIPT"&&r.nodeName!=="STYLE"&&!r.hasAttribute("aria-live")&&!r.hasAttribute("popover")&&(this._ariaHiddenElements.set(r,r.getAttribute("aria-hidden")),r.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Fo(i,t){let e=i.length;for(;e--;)t(i[e])}var Sd=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({providers:[Vo],imports:[Rt,Sn,Ka,Sn]})}return i})();function Wp(i,t){}var tr=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration},Ro="mdc-dialog--open",Ad="mdc-dialog--opening",Id="mdc-dialog--closing",Up=150,qp=75,Yp=(()=>{class i extends Po{_animationStateChanged=new I;_animationsEnabled=!Me();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Fd(this._config.enterAnimationDuration)??Up:0;_exitAnimationDuration=this._animationsEnabled?Fd(this._config.exitAnimationDuration)??qp:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Td,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Ad,Ro)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Ro),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(Ro),this._animationsEnabled?(this._hostElement.style.setProperty(Td,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Id)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Ad,Id)}_waitForAnimationToComplete(e,n){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(n,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let n=super.attachComponentPortal(e);return n.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),n}static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275cmp=x({type:i,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(n,a){n&2&&(Ve("id",a._config.id),V("aria-modal",a._config.ariaModal)("role",a._config.role)("aria-labelledby",a._config.ariaLabel?null:a._ariaLabelledByQueue[0])("aria-label",a._config.ariaLabel)("aria-describedby",a._config.ariaDescribedBy||null),M("_mat-animation-noopable",!a._animationsEnabled)("mat-mdc-dialog-container-with-actions",a._actionSectionCount>0))},features:[X],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(n,a){n&1&&(p(0,"div",0)(1,"div",1),xe(2,Wp,0,0,"ng-template",2),h()())},dependencies:[rn],styles:[`.mat-mdc-dialog-container {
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
`],encapsulation:2})}return i})(),Td="--mat-dialog-transition-duration";function Fd(i){return i==null?null:typeof i=="number"?i:i.endsWith("ms")?ko(i.substring(0,i.length-2)):i.endsWith("s")?ko(i.substring(0,i.length-1))*1e3:i==="0"?0:null}var er=(function(i){return i[i.OPEN=0]="OPEN",i[i.CLOSING=1]="CLOSING",i[i.CLOSED=2]="CLOSED",i})(er||{}),Ki=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new yo(1);_beforeClosed=new yo(1);_result;_closeFallbackTimeout;_state=er.OPEN;_closeInteractionType;constructor(t,e,n){this._ref=t,this._config=e,this._containerInstance=n,this.disableClose=e.disableClose,this.id=t.id,t.addPanelClass("mat-mdc-dialog-panel"),n._animationStateChanged.pipe(Pe(a=>a.state==="opened"),Ze(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),n._animationStateChanged.pipe(Pe(a=>a.state==="closed"),Ze(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),t.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),He(this.backdropClick(),this.keydownEvents().pipe(Pe(a=>a.keyCode===27&&!this.disableClose&&!Fe(a)))).subscribe(a=>{this.disableClose||(a.preventDefault(),Pd(this,a.type==="keydown"?"keyboard":"mouse"))})}close(t){let e=this._config.closePredicate;e&&!e(t,this._config,this.componentInstance)||(this._result=t,this._containerInstance._animationStateChanged.pipe(Pe(n=>n.state==="closing"),Ze(1)).subscribe(n=>{this._beforeClosed.next(t),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),n.totalTime+100)}),this._state=er.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(t){let e=this._ref.config.positionStrategy;return t&&(t.left||t.right)?t.left?e.left(t.left):e.right(t.right):e.centerHorizontally(),t&&(t.top||t.bottom)?t.top?e.top(t.top):e.bottom(t.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(t="",e=""){return this._ref.updateSize(t,e),this}addPanelClass(t){return this._ref.addPanelClass(t),this}removePanelClass(t){return this._ref.removePanelClass(t),this}getState(){return this._state}_finishDialogClose(){this._state=er.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Pd(i,t,e){return i._closeInteractionType=t,i.close(e)}var Gp=new E("MatMdcDialogData"),$p=new E("mat-mdc-dialog-default-options"),Zp=new E("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let i=d(q);return()=>Kn(i)}}),Qi=(()=>{class i{_defaultOptions=d($p,{optional:!0});_scrollStrategy=d(Zp);_parentDialog=d(i,{optional:!0,skipSelf:!0});_idGenerator=d(Te);_injector=d(q);_dialog=d(Vo);_animationsDisabled=Me();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new G;_afterOpenedAtThisLevel=new G;dialogConfigClass=tr;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=zn(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Le(void 0)));constructor(){this._dialogRefConstructor=Ki,this._dialogContainerType=Yp,this._dialogDataToken=Gp}open(e,n){let a;n=g(g({},this._defaultOptions||new tr),n),n.id=n.id||this._idGenerator.getId("mat-mdc-dialog-"),n.scrollStrategy=n.scrollStrategy||this._scrollStrategy();let r=this._dialog.open(e,U(g({},n),{positionStrategy:Jn(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||n.enterAnimationDuration?.toLocaleString()==="0"||n.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:n},{provide:sn,useValue:n}]},templateContext:()=>({dialogRef:a}),providers:(o,s,l)=>(a=new this._dialogRefConstructor(o,n,l),a.updatePosition(n?.position),[{provide:this._dialogContainerType,useValue:l},{provide:this._dialogDataToken,useValue:s.data},{provide:this._dialogRefConstructor,useValue:a}])}));return a.componentRef=r.componentRef,a.componentInstance=r.componentInstance,this.openDialogs.push(a),this.afterOpened.next(a),a.afterClosed().subscribe(()=>{let o=this.openDialogs.indexOf(a);o>-1&&(this.openDialogs.splice(o,1),this.openDialogs.length||this._getAfterAllClosed().next())}),a}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(n=>n.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let n=e.length;for(;n--;)e[n].close()}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),Vd=(()=>{class i{dialogRef=d(Ki,{optional:!0});_elementRef=d(z);_dialog=d(Qi);ariaLabel;type="button";dialogResult;_matDialogClose;constructor(){}ngOnInit(){this.dialogRef||(this.dialogRef=Bd(this._elementRef,this._dialog.openDialogs))}ngOnChanges(e){let n=e._matDialogClose||e._matDialogCloseResult;n&&(this.dialogResult=n.currentValue)}_onButtonClick(e){Pd(this.dialogRef,e.screenX===0&&e.screenY===0?"keyboard":"mouse",this.dialogResult)}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","mat-dialog-close",""],["","matDialogClose",""]],hostVars:2,hostBindings:function(n,a){n&1&&F("click",function(o){return a._onButtonClick(o)}),n&2&&V("aria-label",a.ariaLabel||null)("type",a.type)},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],type:"type",dialogResult:[0,"mat-dialog-close","dialogResult"],_matDialogClose:[0,"matDialogClose","_matDialogClose"]},exportAs:["matDialogClose"],features:[me]})}return i})(),Rd=(()=>{class i{_dialogRef=d(Ki,{optional:!0});_elementRef=d(z);_dialog=d(Qi);constructor(){}ngOnInit(){this._dialogRef||(this._dialogRef=Bd(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i})}return i})(),Nd=(()=>{class i extends Rd{id=d(Te).getId("mat-mdc-dialog-title-");_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,selectors:[["","mat-dialog-title",""],["","matDialogTitle",""]],hostAttrs:[1,"mat-mdc-dialog-title","mdc-dialog__title"],hostVars:1,hostBindings:function(n,a){n&2&&Ve("id",a.id)},inputs:{id:"id"},exportAs:["matDialogTitle"],features:[X]})}return i})(),Q0=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","mat-dialog-content",""],["mat-dialog-content"],["","matDialogContent",""]],hostAttrs:[1,"mat-mdc-dialog-content","mdc-dialog__content"],features:[Gl([od])]})}return i})(),Ld=(()=>{class i extends Rd{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,selectors:[["","mat-dialog-actions",""],["mat-dialog-actions"],["","matDialogActions",""]],hostAttrs:[1,"mat-mdc-dialog-actions","mdc-dialog__actions"],hostVars:6,hostBindings:function(n,a){n&2&&M("mat-mdc-dialog-actions-align-start",a.align==="start")("mat-mdc-dialog-actions-align-center",a.align==="center")("mat-mdc-dialog-actions-align-end",a.align==="end")},inputs:{align:"align"},features:[X]})}return i})();function Bd(i,t){let e=i.nativeElement.parentElement;for(;e&&!e.classList.contains("mat-mdc-dialog-container");)e=e.parentElement;return e?t.find(n=>n.id===e.id):null}var jd=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({providers:[Qi],imports:[Sd,Rt,Sn,ue]})}return i})();var bt=(function(i){return i[i.FADING_IN=0]="FADING_IN",i[i.VISIBLE=1]="VISIBLE",i[i.FADING_OUT=2]="FADING_OUT",i[i.HIDDEN=3]="HIDDEN",i})(bt||{}),No=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=bt.HIDDEN;constructor(t,e,n,a=!1){this._renderer=t,this.element=e,this.config=n,this._animationForciblyDisabledThroughCss=a}fadeOut(){this._renderer.fadeOutRipple(this)}},zd=Io({passive:!0,capture:!0}),Lo=class{_events=new Map;addHandler(t,e,n,a){let r=this._events.get(e);if(r){let o=r.get(n);o?o.add(a):r.set(n,new Set([a]))}else this._events.set(e,new Map([[n,new Set([a])]])),t.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,zd)})}removeHandler(t,e,n){let a=this._events.get(t);if(!a)return;let r=a.get(e);r&&(r.delete(n),r.size===0&&a.delete(e),a.size===0&&(this._events.delete(t),document.removeEventListener(t,this._delegateEventHandler,zd)))}_delegateEventHandler=t=>{let e=Gn(t);e&&this._events.get(t.type)?.forEach((n,a)=>{(a===e||a.contains(e))&&n.forEach(r=>r.handleEvent(t))})}},Xi={enterDuration:225,exitDuration:150},Qp=800,Hd=Io({passive:!0,capture:!0}),Wd=["mousedown","touchstart"],Ud=["mouseup","mouseleave","touchend","touchcancel"],Xp=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(n,a){},styles:[`.mat-ripple {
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
`],encapsulation:2,changeDetection:0})}return i})(),Ji=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Lo;constructor(t,e,n,a,r){this._target=t,this._ngZone=e,this._platform=a,a.isBrowser&&(this._containerElement=Oo(n)),r&&r.get(at).load(Xp)}fadeInRipple(t,e,n={}){let a=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),r=g(g({},Xi),n.animation);n.centered&&(t=a.left+a.width/2,e=a.top+a.height/2);let o=n.radius||Jp(t,e,a),s=t-a.left,l=e-a.top,u=r.enterDuration,y=document.createElement("div");y.classList.add("mat-ripple-element"),y.style.left=`${s-o}px`,y.style.top=`${l-o}px`,y.style.height=`${o*2}px`,y.style.width=`${o*2}px`,n.color!=null&&(y.style.backgroundColor=n.color),y.style.transitionDuration=`${u}ms`,this._containerElement.appendChild(y);let A=window.getComputedStyle(y),Y=A.transitionProperty,S=A.transitionDuration,le=Y==="none"||S==="0s"||S==="0s, 0s"||a.width===0&&a.height===0,ye=new No(this,y,n,le);y.style.transform="scale3d(1, 1, 1)",ye.state=bt.FADING_IN,n.persistent||(this._mostRecentTransientRipple=ye);let Ye=null;return!le&&(u||r.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let jt=()=>{Ye&&(Ye.fallbackTimer=null),clearTimeout(zi),this._finishRippleTransition(ye)},zt=()=>this._destroyRipple(ye),zi=setTimeout(zt,u+100);y.addEventListener("transitionend",jt),y.addEventListener("transitioncancel",zt),Ye={onTransitionEnd:jt,onTransitionCancel:zt,fallbackTimer:zi}}),this._activeRipples.set(ye,Ye),(le||!u)&&this._finishRippleTransition(ye),ye}fadeOutRipple(t){if(t.state===bt.FADING_OUT||t.state===bt.HIDDEN)return;let e=t.element,n=g(g({},Xi),t.config.animation);e.style.transitionDuration=`${n.exitDuration}ms`,e.style.opacity="0",t.state=bt.FADING_OUT,(t._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(t)}fadeOutAll(){this._getActiveRipples().forEach(t=>t.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(t=>{t.config.persistent||t.fadeOut()})}setupTriggerEvents(t){let e=Oo(t);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Wd.forEach(n=>{i._eventManager.addHandler(this._ngZone,n,e,this)}))}handleEvent(t){t.type==="mousedown"?this._onMousedown(t):t.type==="touchstart"?this._onTouchStart(t):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Ud.forEach(e=>{this._triggerElement.addEventListener(e,this,Hd)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(t){t.state===bt.FADING_IN?this._startFadeOutTransition(t):t.state===bt.FADING_OUT&&this._destroyRipple(t)}_startFadeOutTransition(t){let e=t===this._mostRecentTransientRipple,{persistent:n}=t.config;t.state=bt.VISIBLE,!n&&(!e||!this._isPointerDown)&&t.fadeOut()}_destroyRipple(t){let e=this._activeRipples.get(t)??null;this._activeRipples.delete(t),this._activeRipples.size||(this._containerRect=null),t===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),t.state=bt.HIDDEN,e!==null&&(t.element.removeEventListener("transitionend",e.onTransitionEnd),t.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),t.element.remove()}_onMousedown(t){let e=$a(t),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Qp;!this._target.rippleDisabled&&!e&&!n&&(this._isPointerDown=!0,this.fadeInRipple(t.clientX,t.clientY,this._target.rippleConfig))}_onTouchStart(t){if(!this._target.rippleDisabled&&!Za(t)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=t.changedTouches;if(e)for(let n=0;n<e.length;n++)this.fadeInRipple(e[n].clientX,e[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(t=>{let e=t.state===bt.VISIBLE||t.config.terminateOnPointerUp&&t.state===bt.FADING_IN;!t.config.persistent&&e&&t.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let t=this._triggerElement;t&&(Wd.forEach(e=>i._eventManager.removeHandler(e,t,this)),this._pointerUpEventsRegistered&&(Ud.forEach(e=>t.removeEventListener(e,this,Hd)),this._pointerUpEventsRegistered=!1))}};function Jp(i,t,e){let n=Math.max(Math.abs(i-e.left),Math.abs(i-e.right)),a=Math.max(Math.abs(t-e.top),Math.abs(t-e.bottom));return Math.sqrt(n*n+a*a)}var Bo=new E("mat-ripple-global-options"),nr=(()=>{class i{_elementRef=d(z);_animationsDisabled=Me();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=d(be),n=d(Vt),a=d(Bo,{optional:!0}),r=d(q);this._globalOptions=a||{},this._rippleRenderer=new Ji(this,e,this._elementRef,n,r)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:g(g(g({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,n=0,a){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,n,g(g({},this.rippleConfig),a)):this._rippleRenderer.fadeInRipple(0,0,g(g({},this.rippleConfig),e))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(n,a){n&2&&M("mat-ripple-unbounded",a.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return i})();var eh={capture:!0},th=["focus","mousedown","mouseenter","touchstart"],jo="mat-ripple-loader-uninitialized",zo="mat-ripple-loader-class-name",qd="mat-ripple-loader-centered",ir="mat-ripple-loader-disabled",Yd=(()=>{class i{_document=d(nt);_animationsDisabled=Me();_globalRippleOptions=d(Bo,{optional:!0});_platform=d(Vt);_ngZone=d(be);_injector=d(q);_eventCleanups;_hosts=new Map;constructor(){let e=d(Ul).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>th.map(n=>e.listen(this._document,n,this._onInteraction,eh)))}ngOnDestroy(){let e=this._hosts.keys();for(let n of e)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(e,n){e.setAttribute(jo,this._globalRippleOptions?.namespace??""),(n.className||!e.hasAttribute(zo))&&e.setAttribute(zo,n.className||""),n.centered&&e.setAttribute(qd,""),n.disabled&&e.setAttribute(ir,"")}setDisabled(e,n){let a=this._hosts.get(e);a?(a.target.rippleDisabled=n,!n&&!a.hasSetUpEvents&&(a.hasSetUpEvents=!0,a.renderer.setupTriggerEvents(e))):n?e.setAttribute(ir,""):e.removeAttribute(ir)}_onInteraction=e=>{let n=Gn(e);if(n instanceof HTMLElement){let a=n.closest(`[${jo}="${this._globalRippleOptions?.namespace??""}"]`);a&&this._createRipple(a)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let n=this._document.createElement("span");n.classList.add("mat-ripple",e.getAttribute(zo)),e.append(n);let a=this._globalRippleOptions,r=this._animationsDisabled?0:a?.animation?.enterDuration??Xi.enterDuration,o=this._animationsDisabled?0:a?.animation?.exitDuration??Xi.exitDuration,s={rippleDisabled:this._animationsDisabled||a?.disabled||e.hasAttribute(ir),rippleConfig:{centered:e.hasAttribute(qd),terminateOnPointerUp:a?.terminateOnPointerUp,animation:{enterDuration:r,exitDuration:o}}},l=new Ji(s,this._ngZone,n,this._platform,this._injector),u=!s.rippleDisabled;u&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:u}),e.removeAttribute(jo)}destroyRipple(e){let n=this._hosts.get(e);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var ln=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["structural-styles"]],decls:0,vars:0,template:function(n,a){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2,changeDetection:0})}return i})();var nh=["mat-icon-button",""],ih=["*"],ah=new E("MAT_BUTTON_CONFIG");function Gd(i){return i==null?void 0:_t(i)}var ar=(()=>{class i{_elementRef=d(z);_ngZone=d(be);_animationsDisabled=Me();_config=d(ah,{optional:!0});_focusMonitor=d(An);_cleanupClick;_renderer=d(we);_rippleLoader=d(Yd);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){d(at).load(ln);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",n){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(n,a){n&2&&(V("disabled",a._getDisabledAttribute())("aria-disabled",a._getAriaDisabled())("tabindex",a._getTabIndex()),fe(a.color?"mat-"+a.color:""),M("mat-mdc-button-disabled",a.disabled)("mat-mdc-button-disabled-interactive",a.disabledInteractive)("mat-unthemed",!a.color)("_mat-animation-noopable",a._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",J],disabled:[2,"disabled","disabled",J],ariaDisabled:[2,"aria-disabled","ariaDisabled",J],disabledInteractive:[2,"disabledInteractive","disabledInteractive",J],tabIndex:[2,"tabIndex","tabIndex",Gd],_tabindex:[2,"tabindex","_tabindex",Gd]}})}return i})(),rr=(()=>{class i extends ar{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[X],attrs:nh,ngContentSelectors:ih,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,a){n&1&&(he(),ke(0,"span",0),H(1),ke(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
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
`],encapsulation:2,changeDetection:0})}return i})();var ii=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ue]})}return i})();var rh=["matButton",""],Zd=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],Kd=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var oh=["mat-mini-fab",""],sh=`.mat-mdc-fab-base {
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
`,$d=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Wo=(()=>{class i extends ar{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=lh(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let n=this._elementRef.nativeElement.classList,a=this._appearance?$d.get(this._appearance):null,r=$d.get(e);a&&n.remove(...a),n.add(...r),this._appearance=e}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[X],attrs:rh,ngContentSelectors:Kd,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,a){n&1&&(he(Zd),ke(0,"span",0),H(1),ce(2,"span",1),H(3,1),pe(),H(4,2),ke(5,"span",2)(6,"span",3)),n&2&&M("mdc-button__ripple",!a._isFab)("mdc-fab__ripple",a._isFab)},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2,changeDetection:0})}return i})();function lh(i){return i.hasAttribute("mat-raised-button")?"elevated":i.hasAttribute("mat-stroked-button")?"outlined":i.hasAttribute("mat-flat-button")?"filled":i.hasAttribute("mat-button")?"text":null}var dh=new E("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>Ho}),Ho={color:"accent"};var HC=(()=>{class i extends ar{_options=d(dh,{optional:!0});_isFab=!0;constructor(){super(),this._options=this._options||Ho,this.color=this._options.color||Ho.color}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["button","mat-mini-fab",""],["a","mat-mini-fab",""],["button","matMiniFab",""],["a","matMiniFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mdc-fab--mini","mat-mdc-mini-fab"],exportAs:["matButton","matAnchor"],features:[X],attrs:oh,ngContentSelectors:Kd,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,a){n&1&&(he(Zd),ke(0,"span",0),H(1),ce(2,"span",1),H(3,1),pe(),H(4,2),ke(5,"span",2)(6,"span",3)),n&2&&M("mdc-button__ripple",!a._isFab)("mdc-fab__ripple",a._isFab)},styles:[sh],encapsulation:2,changeDetection:0})}return i})();var or=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ii,ue]})}return i})();var uh=["mat-menu-item",""],mh=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],ph=["mat-icon, [matMenuItemIcon]","*"];function hh(i,t){i&1&&(ft(),p(0,"svg",2),v(1,"polygon",3),h())}var fh=["*"];function gh(i,t){if(i&1){let e=Ie();ce(0,"div",0),Na("click",function(){Z(e);let a=m();return K(a.closed.emit("click"))})("animationstart",function(a){Z(e);let r=m();return K(r._onAnimationStart(a.animationName))})("animationend",function(a){Z(e);let r=m();return K(r._onAnimationDone(a.animationName))})("animationcancel",function(a){Z(e);let r=m();return K(r._onAnimationDone(a.animationName))}),ce(1,"div",1),H(2),pe()()}if(i&2){let e=m();fe(e._classList),M("mat-menu-panel-animations-disabled",e._animationsDisabled)("mat-menu-panel-exit-animation",e._panelAnimationState==="void")("mat-menu-panel-animating",e._isAnimating()),Ve("id",e.panelId),V("aria-label",e.ariaLabel||null)("aria-labelledby",e.ariaLabelledby||null)("aria-describedby",e.ariaDescribedby||null)}}var qo=new E("MAT_MENU_PANEL"),In=(()=>{class i{_elementRef=d(z);_document=d(nt);_focusMonitor=d(An);_parentMenu=d(qo,{optional:!0});_changeDetectorRef=d(ie);role="menuitem";disabled=!1;disableRipple=!1;_hovered=new G;_focused=new G;_highlighted=!1;_triggersSubmenu=!1;constructor(){d(at).load(ln),this._parentMenu?.addItem?.(this)}focus(e,n){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,n):this._getHostElement().focus(n),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),n=e.querySelectorAll("mat-icon, .material-icons");for(let a=0;a<n.length;a++)n[a].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:8,hostBindings:function(n,a){n&1&&F("click",function(o){return a._checkDisabled(o)})("mouseenter",function(){return a._handleMouseEnter()}),n&2&&(V("role",a.role)("tabindex",a._getTabIndex())("aria-disabled",a.disabled)("disabled",a.disabled||null),M("mat-mdc-menu-item-highlighted",a._highlighted)("mat-mdc-menu-item-submenu-trigger",a._triggersSubmenu))},inputs:{role:"role",disabled:[2,"disabled","disabled",J],disableRipple:[2,"disableRipple","disableRipple",J]},exportAs:["matMenuItem"],attrs:uh,ngContentSelectors:ph,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(n,a){n&1&&(he(mh),H(0),p(1,"span",0),H(2,1),h(),v(3,"div",1),_(4,hh,2,0,":svg:svg",2)),n&2&&(c(3),f("matRippleDisabled",a.disableRipple||a.disabled)("matRippleTrigger",a._getHostElement()),c(),b(a._triggersSubmenu?4:-1))},dependencies:[nr],encapsulation:2,changeDetection:0})}return i})();var _h=new E("MatMenuContent");var bh=new E("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),Uo="_mat-menu-enter",sr="_mat-menu-exit",ri=(()=>{class i{_elementRef=d(z);_changeDetectorRef=d(ie);_injector=d(q);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=Me();_allItems;_directDescendantItems=new Hl;_classList={};_panelAnimationState="void";_animationDone=new G;_isAnimating=R(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;set panelClass(e){let n=this._previousPanelClass,a=g({},this._classList);n&&n.length&&n.split(" ").forEach(r=>{a[r]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(r=>{a[r]=!0}),this._elementRef.nativeElement.className=""),this._classList=a}_previousPanelClass;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new I;close=this.closed;panelId=d(Te).getId("mat-menu-panel-");constructor(){let e=d(bh);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new yd(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd(),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(Le(this._directDescendantItems),Jt(e=>He(...e.map(n=>n._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let n=this._keyManager;if(this._panelAnimationState==="enter"&&n.activeItem?._hasFocus()){let a=e.toArray(),r=Math.max(0,Math.min(a.length-1,n.activeItemIndex||0));a[r]&&!a[r].disabled?n.setActiveItem(r):n.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(Le(this._directDescendantItems),Jt(n=>He(...n.map(a=>a._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let n=e.keyCode,a=this._keyManager;switch(n){case 27:Fe(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(n===38||n===40)&&a.setFocusOrigin("keyboard"),a.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=tn(()=>{let n=this._resolvePanel();if(!n||!n.contains(document.activeElement)){let a=this._keyManager;a.setFocusOrigin(e).setFirstItemActive(),!a.activeItem&&n&&n.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,n=this.yPosition){this._classList=U(g({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":n==="above","mat-menu-below":n==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let n=e===sr;(n||e===Uo)&&(n&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(n?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===Uo||e===sr)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let n=this._resolvePanel();n&&(n.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(sr),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?Uo:sr)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(Le(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(n=>n._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-menu"]],contentQueries:function(n,a,r){if(n&1&&nn(r,_h,5)(r,In,5)(r,In,4),n&2){let o;B(o=j())&&(a.lazyContent=o.first),B(o=j())&&(a._allItems=o),B(o=j())&&(a.items=o)}},viewQuery:function(n,a){if(n&1&&Oe(Gi,5),n&2){let r;B(r=j())&&(a.templateRef=r.first)}},hostVars:3,hostBindings:function(n,a){n&2&&V("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",J],hasBackdrop:[2,"hasBackdrop","hasBackdrop",e=>e==null?null:J(e)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[ne([{provide:qo,useExisting:i}])],ngContentSelectors:fh,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(n,a){n&1&&(he(),Wn(0,gh,3,12,"ng-template"))},styles:[`mat-menu {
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
`],encapsulation:2,changeDetection:0})}return i})(),vh=new E("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let i=d(q);return()=>Qn(i)}});var ai=new WeakMap,yh=(()=>{class i{_canHaveBackdrop;_element=d(z);_viewContainerRef=d(Va);_menuItemInstance=d(In,{optional:!0,self:!0});_dir=d(Ke,{optional:!0});_focusMonitor=d(An);_ngZone=d(be);_injector=d(q);_scrollStrategy=d(vh);_changeDetectorRef=d(ie);_animationsDisabled=Me();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=de.EMPTY;_menuCloseSubscription=de.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e&&(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(n=>{this._destroyMenu(n),(n==="click"||n==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(n)})),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let n=d(qo,{optional:!0});this._parentMaterialMenu=n instanceof ri?n:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&ai.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let n=this._menu;if(this._menuOpen||!n)return;this._pendingRemoval?.unsubscribe();let a=ai.get(n);ai.set(n,this),a&&a!==this&&a._closeMenu();let r=this._createOverlay(n),o=r.getConfig(),s=o.positionStrategy;this._setPosition(n,s),this._canHaveBackdrop?o.hasBackdrop=n.hasBackdrop==null?!this._triggersSubmenu():n.hasBackdrop:o.hasBackdrop=n.hasBackdrop??!1,r.hasAttached()||(r.attach(this._getPortal(n)),n.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),n.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,n.direction=this.dir,e&&n.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),n instanceof ri&&(n._setIsOpen(!0),n._directDescendantItems.changes.pipe(ht(n.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,n){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,n):this._element.nativeElement.focus(n)}_destroyMenu(e){let n=this._overlayRef,a=this._menu;!n||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),a instanceof ri&&this._ownsMenu(a)?(this._pendingRemoval=a._animationDone.pipe(Ze(1)).subscribe(()=>{n.detach(),ai.has(a)||a.lazyContent?.detach()}),a._setIsOpen(!1)):(n.detach(),a?.lazyContent?.detach()),a&&this._ownsMenu(a)&&ai.delete(a),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let n=this._getOverlayConfig(e);this._subscribeToPositions(e,n.positionStrategy),this._overlayRef=ei(this._injector,n),this._overlayRef.keydownEvents().subscribe(a=>{this._menu instanceof ri&&this._menu._handleKeydown(a)})}return this._overlayRef}_getOverlayConfig(e){return new Xn({positionStrategy:Ga(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,n){e.setPositionClasses&&n.positionChanges.subscribe(a=>{this._ngZone.run(()=>{let r=a.connectionPair.overlayX==="start"?"after":"before",o=a.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(r,o)})})}_setPosition(e,n){let[a,r]=e.xPosition==="before"?["end","start"]:["start","end"],[o,s]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[l,u]=[o,s],[y,A]=[a,r],Y=0;if(this._triggersSubmenu()){if(A=a=e.xPosition==="before"?"start":"end",r=y=a==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let S=this._parentMaterialMenu.items.first;this._parentInnerPadding=S?S._getHostElement().offsetTop:0}Y=o==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=o==="top"?"bottom":"top",u=s==="top"?"bottom":"top");n.withPositions([{originX:a,originY:l,overlayX:y,overlayY:o,offsetY:Y},{originX:r,originY:l,overlayX:A,overlayY:o,offsetY:Y},{originX:a,originY:u,overlayX:y,overlayY:s,offsetY:-Y},{originX:r,originY:u,overlayX:A,overlayY:s,offsetY:-Y}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),n=this._overlayRef.detachments(),a=this._parentMaterialMenu?this._parentMaterialMenu.closed:Ge(),r=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Pe(o=>this._menuOpen&&o!==this._menuItemInstance)):Ge();return He(e,a,r,n)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new $i(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return ai.get(e)===this}_triggerIsAriaDisabled(){return J(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(n){Pa()};static \u0275dir=P({type:i})}return i})(),Qd=(()=>{class i extends yh{_cleanupTouchstart;_hoverSubscription=de.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new I;onMenuOpen=this.menuOpened;menuClosed=new I;onMenuClose=this.menuClosed;constructor(){super(!0);let e=d(we);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",n=>{Za(n)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){$a(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let n=e.keyCode;(n===13||n===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(n===39&&this.dir==="ltr"||n===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(n,a){n&1&&F("click",function(o){return a._handleClick(o)})("mousedown",function(o){return a._handleMousedown(o)})("keydown",function(o){return a._handleKeydown(o)}),n&2&&V("aria-haspopup",a.menu?"menu":null)("aria-expanded",a.menuOpen)("aria-controls",a.menuOpen?a.menu==null?null:a.menu.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[X]})}return i})();var Xd=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ii,Rt,ue,$n]})}return i})();var Dh=["*"];function Mh(i,t){if(i&1&&v(0,"i"),i&2){let e=m();fe(za("vitamui-icon ",e.icon())),M("mr-3",e.label())}}function wh(i,t){if(i&1&&(p(0,"div",6)(1,"button",7),v(2,"i",8),h()()),i&2){let e=m();M("justify-content-end",e.overlayPos()==="end")}}var lr=class i{constructor(){this.overlayPos=C("start");this.icon=C();this.label=C();this.disabled=C(!1,{transform:Wt});this.menuColor=C("secondary");this.menuButtonOutline=C(!1,{transform:Wt});this.menuButtonSize=C("large");this.simpleOverlay=C(!1,{transform:Wt})}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-menu-button"]],inputs:{overlayPos:[1,"overlayPos"],icon:[1,"icon"],label:[1,"label"],disabled:[1,"disabled"],menuColor:[1,"menuColor"],menuButtonOutline:[1,"menuButtonOutline"],menuButtonSize:[1,"menuButtonSize"],simpleOverlay:[1,"simpleOverlay"]},ngContentSelectors:Dh,decls:8,vars:19,consts:[["trigger","matMenuTrigger"],["moreMenu","matMenu"],["aria-label","more menu",1,"btn",3,"matMenuTriggerFor","ngClass","disabled"],[3,"class","mr-3"],[3,"xPosition","overlapTrigger"],[1,"d-flex",3,"justify-content-end"],[1,"d-flex"],["mat-menu-item","","disableRipple","",1,"menu-cancel-button"],[1,"vitamui-icon","vitamui-icon-close"]],template:function(e,n){if(e&1&&(he(),p(0,"button",2,0),_(2,Mh,1,5,"i",3),k(3),h(),p(4,"mat-menu",4,1),_(6,wh,3,2,"div",5),H(7),h()),e&2){let a=We(1),r=We(5);fe(n.menuButtonSize()),M("btn-circle",n.icon()&&!n.label())("hidden",!n.simpleOverlay()&&a.menuOpen),f("matMenuTriggerFor",r)("ngClass",n.menuButtonOutline()?`outline-${n.menuColor()}`:n.menuColor())("disabled",n.disabled()),c(2),b(n.icon()?2:-1),c(),De(" ",n.label(),`
`),c(),fe(Ql("more-action-menu ",n.overlayPos()," ",n.menuColor()," ",n.simpleOverlay()?"simple":"")),f("xPosition",n.overlayPos()==="start"?"after":"before")("overlapTrigger",!n.simpleOverlay()),c(2),b(n.simpleOverlay()?-1:6)}},dependencies:[qa,Yn,or,Xd,ri,In,Qd],styles:["[_nghost-%COMP%]{display:block;width:fit-content}  .more-action-menu.mat-mdc-menu-panel.primary{--item-color: var(--vitamui-primary);--button-simple-bg-color: var(--vitamui-primary-50)}  .more-action-menu.mat-mdc-menu-panel.secondary{--item-color: var(--vitamui-secondary);--button-simple-bg-color: var(--vitamui-secondary-50)}  .more-action-menu.mat-mdc-menu-panel{max-width:max-content;background:none;box-shadow:none!important;border:none;overflow:visible}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-content{min-width:152px;padding:0}  .more-action-menu.mat-mdc-menu-panel.simple{border-radius:5px!important;box-shadow:0 0 2px rgba(var(--vitamui-grey-900-rgb),.2),0 1px 4px rgba(var(--vitamui-grey-900-rgb),.05)!important}  .more-action-menu.mat-mdc-menu-panel.simple .mat-mdc-menu-item{border-left-width:0!important;border-right-width:0!important;border-bottom-width:0!important}  .more-action-menu.mat-mdc-menu-panel.simple .mat-mdc-menu-item:nth-of-type(1){border-top-width:0!important}  .more-action-menu.mat-mdc-menu-panel.simple .mat-mdc-menu-item:nth-of-type(1){border-radius:5px 5px 0 0!important}  .more-action-menu.mat-mdc-menu-panel.simple button{background:var(--button-simple-bg-color)}  .more-action-menu.mat-mdc-menu-panel.start .mat-mdc-menu-item:nth-of-type(1){border-radius:0 5px 0 0}  .more-action-menu.mat-mdc-menu-panel .btn-circle.large>i{font-size:xx-large}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item{border-left:1px solid var(--item-color);border-right:1px solid var(--item-color);border-top:1px solid var(--vitamui-grey-300);border-bottom:none;background-color:#fff;--mat-menu-item-label-text-size: 16px}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item:nth-of-type(1){border-top:1px solid var(--item-color);border-radius:5px 0 0}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item:last-of-type{border-bottom:1px solid var(--item-color);border-radius:0 0 5px 5px}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item.menu-cancel-button{border:1px solid var(--item-color);border-bottom:none;border-radius:5px 5px 0 0!important;width:50px;height:50px;display:flex;align-items:center;justify-content:center}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item.menu-cancel-button i{font-size:14px;color:var(--item-color)}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item:hover:not([disabled]):not(.menu-cancel-button){background-color:var(--vitamui-grey-300)}  .more-action-menu.mat-mdc-menu-panel .mat-mdc-menu-item[disabled]{background-color:var(--vitamui-grey-400);opacity:1}"]})}};var oc=(()=>{class i{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(n){return new(n||i)(te(we),te(z))};static \u0275dir=P({type:i})}return i})(),sc=(()=>{class i extends oc{static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,features:[X]})}return i})(),st=new E("");var kh={provide:st,useExisting:Be(()=>li),multi:!0};function Oh(){let i=wo()?wo().getUserAgent():"";return/android (\d+)/.test(i.toLowerCase())}var Eh=new E(""),li=(()=>{class i extends oc{_compositionMode;_composing=!1;constructor(e,n,a){super(e,n),this._compositionMode=a,this._compositionMode==null&&(this._compositionMode=!Oh())}writeValue(e){let n=e??"";this.setProperty("value",n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(n){return new(n||i)(te(we),te(z),te(Eh,8))};static \u0275dir=P({type:i,selectors:[["input","formControlName","",3,"type","checkbox"],["textarea","formControlName",""],["input","formControl","",3,"type","checkbox"],["textarea","formControl",""],["input","ngModel","",3,"type","checkbox"],["textarea","ngModel",""],["","ngDefaultControl",""]],hostBindings:function(n,a){n&1&&F("input",function(o){return a._handleInput(o.target.value)})("blur",function(){return a.onTouched()})("compositionstart",function(){return a._compositionStart()})("compositionend",function(o){return a._compositionEnd(o.target.value)})},standalone:!1,features:[ne([kh]),X]})}return i})();function $o(i){return i==null||Zo(i)===0}function Zo(i){return i==null?null:Array.isArray(i)||typeof i=="string"?i.length:i instanceof Set?i.size:null}var Gt=new E(""),sa=new E(""),Sh=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,oe=class{static min(t){return Ah(t)}static max(t){return Ih(t)}static required(t){return lc(t)}static requiredTrue(t){return Th(t)}static email(t){return Fh(t)}static minLength(t){return Ph(t)}static maxLength(t){return dc(t)}static pattern(t){return Vh(t)}static nullValidator(t){return cr()}static compose(t){return fc(t)}static composeAsync(t){return gc(t)}};function Ah(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<i?{min:{min:i,actual:t.value}}:null}}function Ih(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>i?{max:{max:i,actual:t.value}}:null}}function lc(i){return $o(i.value)?{required:!0}:null}function Th(i){return i.value===!0?null:{required:!0}}function Fh(i){return $o(i.value)||Sh.test(i.value)?null:{email:!0}}function Ph(i){return t=>{let e=t.value?.length??Zo(t.value);return e===null||e===0?null:e<i?{minlength:{requiredLength:i,actualLength:e}}:null}}function dc(i){return t=>{let e=t.value?.length??Zo(t.value);return e!==null&&e>i?{maxlength:{requiredLength:i,actualLength:e}}:null}}function Vh(i){if(!i)return cr;let t,e;return typeof i=="string"?(e="",i.charAt(0)!=="^"&&(e+="^"),e+=i,i.charAt(i.length-1)!=="$"&&(e+="$"),t=new RegExp(e)):(e=i.toString(),t=i),n=>{if($o(n.value))return null;let a=n.value;return t.test(a)?null:{pattern:{requiredPattern:e,actualValue:a}}}}function cr(i){return null}function cc(i){return i!=null}function uc(i){return xo(i)?Vl(i):i}function mc(i){let t={};return i.forEach(e=>{t=e!=null?g(g({},t),e):t}),Object.keys(t).length===0?null:t}function pc(i,t){return t.map(e=>e(i))}function Rh(i){return!i.validate}function hc(i){return i.map(t=>Rh(t)?t:e=>t.validate(e))}function fc(i){if(!i)return null;let t=i.filter(cc);return t.length==0?null:function(e){return mc(pc(e,t))}}function Ko(i){return i!=null?fc(hc(i)):null}function gc(i){if(!i)return null;let t=i.filter(cc);return t.length==0?null:function(e){let n=pc(e,t).map(uc);return Aa(n).pipe(tt(mc))}}function Qo(i){return i!=null?gc(hc(i)):null}function Jd(i,t){return i===null?[t]:Array.isArray(i)?[...i,t]:[i,t]}function _c(i){return i._rawValidators}function bc(i){return i._rawAsyncValidators}function Yo(i){return i?Array.isArray(i)?i:[i]:[]}function ur(i,t){return Array.isArray(i)?i.includes(t):i===t}function ec(i,t){let e=Yo(t);return Yo(i).forEach(a=>{ur(e,a)||e.push(a)}),e}function tc(i,t){return Yo(t).filter(e=>!ur(i,e))}var mr=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=Ko(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=Qo(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}},vt=class extends mr{name;get formDirective(){return null}get path(){return null}},Ue=class extends mr{_parent=null;name=null;valueAccessor=null},pr=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var qe=(()=>{class i extends pr{constructor(e){super(e)}static \u0275fac=function(n){return new(n||i)(te(Ue,2))};static \u0275dir=P({type:i,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(n,a){n&2&&M("ng-untouched",a.isUntouched)("ng-touched",a.isTouched)("ng-pristine",a.isPristine)("ng-dirty",a.isDirty)("ng-valid",a.isValid)("ng-invalid",a.isInvalid)("ng-pending",a.isPending)},standalone:!1,features:[X]})}return i})(),zx=(()=>{class i extends pr{constructor(e){super(e)}static \u0275fac=function(n){return new(n||i)(te(vt,10))};static \u0275dir=P({type:i,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(n,a){n&2&&M("ng-untouched",a.isUntouched)("ng-touched",a.isTouched)("ng-pristine",a.isPristine)("ng-dirty",a.isDirty)("ng-valid",a.isValid)("ng-invalid",a.isInvalid)("ng-pending",a.isPending)("ng-submitted",a.isSubmitted)},standalone:!1,features:[X]})}return i})();var ea="VALID",dr="INVALID",oi="PENDING",ta="DISABLED",dn=class{},hr=class extends dn{value;source;constructor(t,e){super(),this.value=t,this.source=e}},ia=class extends dn{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}},aa=class extends dn{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}},si=class extends dn{status;source;constructor(t,e){super(),this.status=t,this.source=e}},fr=class extends dn{source;constructor(t){super(),this.source=t}},ra=class extends dn{source;constructor(t){super(),this.source=t}};function Xo(i){return(yr(i)?i.validators:i)||null}function Nh(i){return Array.isArray(i)?Ko(i):i||null}function Jo(i,t){return(yr(t)?t.asyncValidators:i)||null}function Lh(i){return Array.isArray(i)?Qo(i):i||null}function yr(i){return i!=null&&!Array.isArray(i)&&typeof i=="object"}function vc(i,t,e){let n=i.controls;if(!(t?Object.keys(n):n).length)throw new _e(1e3,"");if(!n[e])throw new _e(1001,"")}function yc(i,t,e){i._forEachChild((n,a)=>{if(e[a]===void 0)throw new _e(-1002,"")})}var cn=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return W(this.statusReactive)}set status(t){W(()=>this.statusReactive.set(t))}_status=w(()=>this.statusReactive());statusReactive=R(void 0);get valid(){return this.status===ea}get invalid(){return this.status===dr}get pending(){return this.status===oi}get disabled(){return this.status===ta}get enabled(){return this.status!==ta}errors;get pristine(){return W(this.pristineReactive)}set pristine(t){W(()=>this.pristineReactive.set(t))}_pristine=w(()=>this.pristineReactive());pristineReactive=R(!0);get dirty(){return!this.pristine}get touched(){return W(this.touchedReactive)}set touched(t){W(()=>this.touchedReactive.set(t))}_touched=w(()=>this.touchedReactive());touchedReactive=R(!1);get untouched(){return!this.touched}_events=new G;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(ec(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(ec(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(tc(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(tc(t,this._rawAsyncValidators))}hasValidator(t){return ur(this._rawValidators,t)}hasAsyncValidator(t){return ur(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(U(g({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new aa(!0,n))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let n=t.sourceControl??this;this._forEachChild(a=>{a.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:n})}),t.onlySelf||this._parent?._updateTouched(t,n),e&&t.emitEvent!==!1&&this._events.next(new aa(!1,n))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(U(g({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new ia(!1,n))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let n=t.sourceControl??this;this._forEachChild(a=>{a.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,n),e&&t.emitEvent!==!1&&this._events.next(new ia(!0,n))}markAsPending(t={}){this.status=oi;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new si(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(U(g({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=ta,this.errors=null,this._forEachChild(a=>{a.disable(U(g({},t),{onlySelf:!0}))}),this._updateValue();let n=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new hr(this.value,n)),this._events.next(new si(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(U(g({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(a=>a(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=ea,this._forEachChild(n=>{n.enable(U(g({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(U(g({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(n=>n(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let n=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===ea||this.status===oi)&&this._runAsyncValidator(n,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new hr(this.value,e)),this._events.next(new si(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(U(g({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?ta:ea}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=oi,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let n=uc(this.asyncValidator(this));this._asyncValidationSubscription=n.subscribe(a=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(a,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((n,a)=>n&&n._find(a),this)}getError(t,e){let n=e?this.get(e):this;return n?.errors?n.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,n){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||n)&&this._events.next(new si(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,n)}_initObservables(){this.valueChanges=new I,this.statusChanges=new I}_calculateStatus(){return this._allControlsDisabled()?ta:this.errors?dr:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(oi)?oi:this._anyControlsHaveStatus(dr)?dr:ea}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let n=!this._anyControlsDirty(),a=this.pristine!==n;this.pristine=n,t.onlySelf||this._parent?._updatePristine(t,e),a&&this._events.next(new ia(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new aa(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){yr(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=Nh(this._rawValidators)}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=Lh(this._rawAsyncValidators)}},Tn=class extends cn{constructor(t,e,n){super(Xo(e),Jo(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this.controls[t]?this.controls[t]:(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,n={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){this.controls[t]&&this.controls[t]._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,n={}){this.controls[t]&&this.controls[t]._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}contains(t){return this.controls.hasOwnProperty(t)&&this.controls[t].enabled}setValue(t,e={}){yc(this,!0,t),Object.keys(t).forEach(n=>{vc(this,!0,n),this.controls[n].setValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(n=>{let a=this.controls[n];a&&a.patchValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((n,a)=>{n.reset(t?t[a]:null,U(g({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new ra(this))}getRawValue(){return this._reduceChildren({},(t,e,n)=>(t[n]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,n)=>n._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let n=this.controls[e];n&&t(n,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,n]of Object.entries(this.controls))if(this.contains(e)&&t(n))return!0;return!1}_reduceValue(){let t={};return this._reduceChildren(t,(e,n,a)=>((n.enabled||this.disabled)&&(e[a]=n.value),e))}_reduceChildren(t,e){let n=t;return this._forEachChild((a,r)=>{n=e(n,a,r)}),n}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return this.controls.hasOwnProperty(t)?this.controls[t]:null}};var Go=class extends Tn{};var di=new E("",{factory:()=>Cr}),Cr="always";function Cc(i,t){return[...t.path,i]}function oa(i,t,e=Cr){es(i,t),t.valueAccessor.writeValue(i.value),(i.disabled||e==="always")&&t.valueAccessor.setDisabledState?.(i.disabled),jh(i,t),Hh(i,t),zh(i,t),Bh(i,t)}function gr(i,t,e=!0){let n=()=>{};t?.valueAccessor?.registerOnChange(n),t?.valueAccessor?.registerOnTouched(n),br(i,t),i&&(t._invokeOnDestroyCallbacks(),i._registerOnCollectionChange(()=>{}))}function _r(i,t){i.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function Bh(i,t){if(t.valueAccessor.setDisabledState){let e=n=>{t.valueAccessor.setDisabledState(n)};i.registerOnDisabledChange(e),t._registerOnDestroy(()=>{i._unregisterOnDisabledChange(e)})}}function es(i,t){let e=_c(i);t.validator!==null?i.setValidators(Jd(e,t.validator)):typeof e=="function"&&i.setValidators([e]);let n=bc(i);t.asyncValidator!==null?i.setAsyncValidators(Jd(n,t.asyncValidator)):typeof n=="function"&&i.setAsyncValidators([n]);let a=()=>i.updateValueAndValidity();_r(t._rawValidators,a),_r(t._rawAsyncValidators,a)}function br(i,t){let e=!1;if(i!==null){if(t.validator!==null){let a=_c(i);if(Array.isArray(a)&&a.length>0){let r=a.filter(o=>o!==t.validator);r.length!==a.length&&(e=!0,i.setValidators(r))}}if(t.asyncValidator!==null){let a=bc(i);if(Array.isArray(a)&&a.length>0){let r=a.filter(o=>o!==t.asyncValidator);r.length!==a.length&&(e=!0,i.setAsyncValidators(r))}}}let n=()=>{};return _r(t._rawValidators,n),_r(t._rawAsyncValidators,n),e}function jh(i,t){t.valueAccessor.registerOnChange(e=>{i._pendingValue=e,i._pendingChange=!0,i._pendingDirty=!0,i.updateOn==="change"&&xc(i,t)})}function zh(i,t){t.valueAccessor.registerOnTouched(()=>{i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&xc(i,t),i.updateOn!=="submit"&&i.markAsTouched()})}function xc(i,t){i._pendingDirty&&i.markAsDirty(),i.setValue(i._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(i._pendingValue),i._pendingChange=!1}function Hh(i,t){let e=(n,a)=>{t.valueAccessor.writeValue(n),a&&t.viewToModelUpdate(n)};i.registerOnChange(e),t._registerOnDestroy(()=>{i._unregisterOnChange(e)})}function Dc(i,t){i==null,es(i,t)}function Wh(i,t){return br(i,t)}function ts(i,t){if(!i.hasOwnProperty("model"))return!1;let e=i.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function Uh(i){return Object.getPrototypeOf(i.constructor)===sc}function Mc(i,t){i._syncPendingControls(),t.forEach(e=>{let n=e.control;n.updateOn==="submit"&&n._pendingChange&&(e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1)})}function ns(i,t){if(!t)return null;Array.isArray(t);let e,n,a;return t.forEach(r=>{r.constructor===li?e=r:Uh(r)?n=r:a=r}),a||n||e||null}function qh(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}var Yh={provide:vt,useExisting:Be(()=>xr)},na=Promise.resolve(),xr=(()=>{class i extends vt{callSetDisabledState;get submitted(){return W(this.submittedReactive)}_submitted=w(()=>this.submittedReactive());submittedReactive=R(!1);_directives=new Set;form;ngSubmit=new I;options;constructor(e,n,a){super(),this.callSetDisabledState=a,this.form=new Tn({},Ko(e),Qo(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){na.then(()=>{let n=this._findContainer(e.path);e.control=n.registerControl(e.name,e.control),oa(e.control,e,this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){na.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){na.then(()=>{let n=this._findContainer(e.path),a=new Tn({});Dc(a,e),n.registerControl(e.name,a),a.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){na.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){na.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),Mc(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new fr(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(n){return new(n||i)(te(Gt,10),te(sa,10),te(di,8))};static \u0275dir=P({type:i,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(n,a){n&1&&F("submit",function(o){return a.onSubmit(o)})("reset",function(){return a.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ne([Yh]),X]})}return i})();function nc(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}function ic(i){return typeof i=="object"&&i!==null&&Object.keys(i).length===2&&"value"in i&&"disabled"in i}var ze=class extends cn{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,n){super(Xo(e),Jo(n,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),yr(e)&&(e.nonNullable||e.initialValueIsDefault)&&(ic(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(n=>n(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new ra(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){nc(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){nc(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){ic(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var Gh=i=>i instanceof ze;var $h={provide:Ue,useExisting:Be(()=>Fn)},ac=Promise.resolve(),Fn=(()=>{class i extends Ue{_changeDetectorRef;callSetDisabledState;control=new ze;static ngAcceptInputType_isDisabled;_registered=!1;viewModel;name="";isDisabled;model;options;update=new I;constructor(e,n,a,r,o,s){super(),this._changeDetectorRef=o,this.callSetDisabledState=s,this._parent=e,this._setValidators(n),this._setAsyncValidators(a),this.valueAccessor=ns(this,r)}ngOnChanges(e){if(this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let n=e.name.previousValue;this.formDirective.removeControl({name:n,path:this._getPath(n)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),ts(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){oa(this.control,this,this.callSetDisabledState),this.control.updateValueAndValidity({emitEvent:!1})}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){ac.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let n=e.isDisabled.currentValue,a=n!==0&&J(n);ac.then(()=>{a&&!this.control.disabled?this.control.disable():!a&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Cc(e,this._parent):[e]}static \u0275fac=function(n){return new(n||i)(te(vt,9),te(Gt,10),te(sa,10),te(st,10),te(ie,8),te(di,8))};static \u0275dir=P({type:i,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[ne([$h]),X,me]})}return i})();var Wx=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return i})(),Zh={provide:st,useExisting:Be(()=>Kh),multi:!0},Kh=(()=>{class i extends sc{writeValue(e){let n=e??"";this.setProperty("value",n)}registerOnChange(e){this.onChange=n=>{e(n==""?null:parseFloat(n))}}static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,selectors:[["input","type","number","formControlName",""],["input","type","number","formControl",""],["input","type","number","ngModel",""]],hostBindings:function(n,a){n&1&&F("input",function(o){return a.onChange(o.target.value)})("blur",function(){return a.onTouched()})},standalone:!1,features:[ne([Zh]),X]})}return i})();var vr=class extends cn{constructor(t,e,n){super(Xo(e),Jo(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(t){return this.controls[this._adjustIndex(t)]}push(t,e={}){Array.isArray(t)?t.forEach(n=>{this.controls.push(n),this._registerControl(n)}):(this.controls.push(t),this._registerControl(t)),this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}insert(t,e,n={}){this.controls.splice(t,0,e),this._registerControl(e),this.updateValueAndValidity({emitEvent:n.emitEvent})}removeAt(t,e={}){let n=this._adjustIndex(t);n<0&&(n=0),this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),this.controls.splice(n,1),this.updateValueAndValidity({emitEvent:e.emitEvent})}setControl(t,e,n={}){let a=this._adjustIndex(t);a<0&&(a=0),this.controls[a]&&this.controls[a]._registerOnCollectionChange(()=>{}),this.controls.splice(a,1),e&&(this.controls.splice(a,0,e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(t,e={}){yc(this,!1,t),t.forEach((n,a)=>{vc(this,!1,a),this.at(a).setValue(n,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)}patchValue(t,e={}){t!=null&&(t.forEach((n,a)=>{this.at(a)&&this.at(a).patchValue(n,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t=[],e={}){this._forEachChild((n,a)=>{n.reset(t[a],U(g({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new ra(this))}getRawValue(){return this.controls.map(t=>t.getRawValue())}clear(t={}){this.controls.length<1||(this._forEachChild(e=>e._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:t.emitEvent}))}_adjustIndex(t){return t<0?t+this.length:t}_syncPendingControls(){let t=this.controls.reduce((e,n)=>n._syncPendingControls()?!0:e,!1);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){this.controls.forEach((e,n)=>{t(e,n)})}_updateValue(){this.value=this.controls.filter(t=>t.enabled||this.disabled).map(t=>t.value)}_anyControls(t){return this.controls.some(e=>e.enabled&&t(e))}_setUpControls(){this._forEachChild(t=>this._registerControl(t))}_allControlsDisabled(){for(let t of this.controls)if(t.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(t){t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)}_find(t){return this.at(t)??null}};var Qh=(()=>{class i extends vt{callSetDisabledState;get submitted(){return W(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=w(()=>this._submittedReactive());_submittedReactive=R(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,a){super(),this.callSetDisabledState=a,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),e.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(br(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);return oa(n,e,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){gr(e.control||null,e,!1),qh(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Mc(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new fr(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,a=this.form.get(e.path);n!==a&&(gr(n||null,e),Gh(a)&&(oa(a,e,this.callSetDisabledState),e.control=a))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);Dc(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&Wh(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){es(this.form,this),this._oldForm&&br(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(n){return new(n||i)(te(Gt,10),te(sa,10),te(di,8))};static \u0275dir=P({type:i,features:[X,me]})}return i})();var is=new E(""),Xh={provide:Ue,useExisting:Be(()=>$e)},$e=(()=>{class i extends Ue{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new I;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,a,r,o){super(),this._ngModelWarningConfig=r,this.callSetDisabledState=o,this._setValidators(e),this._setAsyncValidators(n),this.valueAccessor=ns(this,a)}ngOnChanges(e){if(this._isControlChanged(e)){let n=e.form.previousValue;n&&gr(n,this,!1),oa(this.form,this,this.callSetDisabledState),this.form.updateValueAndValidity({emitEvent:!1})}ts(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&gr(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return e.hasOwnProperty("form")}static \u0275fac=function(n){return new(n||i)(te(Gt,10),te(sa,10),te(st,10),te(is,8),te(di,8))};static \u0275dir=P({type:i,selectors:[["","formControl",""]],inputs:{form:[0,"formControl","form"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},exportAs:["ngForm"],standalone:!1,features:[ne([Xh]),X,me]})}return i})();var Jh={provide:Ue,useExisting:Be(()=>as)},as=(()=>{class i extends Ue{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new I;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,a,r,o){super(),this._ngModelWarningConfig=o,this._parent=e,this._setValidators(n),this._setAsyncValidators(a),this.valueAccessor=ns(this,r)}ngOnChanges(e){this._added||this._setUpControl(),ts(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return Cc(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}static \u0275fac=function(n){return new(n||i)(te(vt,13),te(Gt,10),te(sa,10),te(st,10),te(is,8))};static \u0275dir=P({type:i,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[ne([Jh]),X,me]})}return i})();var ef={provide:vt,useExisting:Be(()=>Dr)},Dr=(()=>{class i extends Qh{form=null;ngSubmit=new I;get control(){return this.form}static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,selectors:[["","formGroup",""]],hostBindings:function(n,a){n&1&&F("submit",function(o){return a.onSubmit(o)})("reset",function(){return a.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ne([ef]),X]})}return i})();function tf(i){return typeof i=="number"?i:parseInt(i,10)}var wc=(()=>{class i{_validator=cr;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(n),this._validator=this._enabled?this.createValidator(n):cr,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,features:[me]})}return i})();var nf={provide:Gt,useExisting:Be(()=>lt),multi:!0};var lt=(()=>{class i extends wc{required;inputName="required";normalizeInput=J;createValidator=e=>lc;enabled(e){return e}static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(n,a){n&2&&V("required",a._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[ne([nf]),X]})}return i})();var af={provide:Gt,useExisting:Be(()=>rf),multi:!0},rf=(()=>{class i extends wc{maxlength;inputName="maxlength";normalizeInput=e=>tf(e);createValidator=e=>dc(e);static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275dir=P({type:i,selectors:[["","maxlength","","formControlName",""],["","maxlength","","formControl",""],["","maxlength","","ngModel",""]],hostVars:1,hostBindings:function(n,a){n&2&&V("maxlength",a._enabled?a.maxlength:null)},inputs:{maxlength:"maxlength"},standalone:!1,features:[ne([af]),X]})}return i})();var kc=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({})}return i})();function rc(i){return!!i&&(i.asyncValidators!==void 0||i.validators!==void 0||i.updateOn!==void 0)}var Ux=(()=>{class i{useNonNullable=!1;get nonNullable(){let e=new i;return e.useNonNullable=!0,e}group(e,n=null){let a=this._reduceControls(e),r={};return rc(n)?r=n:n!==null&&(r.validators=n.validator,r.asyncValidators=n.asyncValidator),new Tn(a,r)}record(e,n=null){let a=this._reduceControls(e);return new Go(a,n)}control(e,n,a){let r={};return this.useNonNullable?(rc(n)?r=n:(r.validators=n,r.asyncValidators=a),new ze(e,U(g({},r),{nonNullable:!0}))):new ze(e,n,a)}array(e,n,a){let r=e.map(o=>this._createControl(o));return new vr(r,n,a)}_reduceControls(e){let n={};return Object.keys(e).forEach(a=>{n[a]=this._createControl(e[a])}),n}_createControl(e){if(e instanceof ze)return e;if(e instanceof cn)return e;if(Array.isArray(e)){let n=e[0],a=e.length>1?e[1]:null,r=e.length>2?e[2]:null;return this.control(n,a,r)}else return this.control(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var un=(()=>{class i{static withConfig(e){return{ngModule:i,providers:[{provide:di,useValue:e.callSetDisabledState??Cr}]}}static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[kc]})}return i})(),Xe=(()=>{class i{static withConfig(e){return{ngModule:i,providers:[{provide:is,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:di,useValue:e.callSetDisabledState??Cr}]}}static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[kc]})}return i})();var of=["*"],Je=class i{constructor(){this.color=C("danger");this.icon=C("exclamation-point");this.decoration=C("default");this.classes=w(()=>{let t=this.decoration();switch(t){case"light":return[t,"hgap-2"];case"small":return[t,"hgap-1"];default:return[t,"hgap-2","py-2","px-4"]}})}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-information-bloc"]],hostVars:2,hostBindings:function(e,n){e&2&&fe(n.color())},inputs:{color:[1,"color"],icon:[1,"icon"],decoration:[1,"decoration"]},ngContentSelectors:of,decls:4,vars:5,consts:[[1,"style"],["aria-hidden","true"],[1,"message"]],template:function(e,n){e&1&&(he(),ce(0,"div",0),ke(1,"i",1),ce(2,"div",2),H(3),pe()()),e&2&&(fe(n.classes()),c(),fe(za("vitamui-icon vitamui-icon-",n.icon())))},styles:["h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], h5[_ngcontent-%COMP%]{color:var(--vitamui-grey-900);margin:10px 0}h1.primary[_ngcontent-%COMP%], h2.primary[_ngcontent-%COMP%], h3.primary[_ngcontent-%COMP%], h4.primary[_ngcontent-%COMP%], h5.primary[_ngcontent-%COMP%]{color:var(--vitamui-primary)}h1.secondary[_ngcontent-%COMP%], h2.secondary[_ngcontent-%COMP%], h3.secondary[_ngcontent-%COMP%], h4.secondary[_ngcontent-%COMP%], h5.secondary[_ngcontent-%COMP%]{color:var(--vitamui-secondary)}h1.tertiary[_ngcontent-%COMP%], h2.tertiary[_ngcontent-%COMP%], h3.tertiary[_ngcontent-%COMP%], h4.tertiary[_ngcontent-%COMP%], h5.tertiary[_ngcontent-%COMP%]{color:var(--vitamui-tertiary)}h1.success[_ngcontent-%COMP%], h2.success[_ngcontent-%COMP%], h3.success[_ngcontent-%COMP%], h4.success[_ngcontent-%COMP%], h5.success[_ngcontent-%COMP%]{color:var(--vitamui-green)}h1.warning[_ngcontent-%COMP%], h2.warning[_ngcontent-%COMP%], h3.warning[_ngcontent-%COMP%], h4.warning[_ngcontent-%COMP%], h5.warning[_ngcontent-%COMP%]{color:var(--vitamui-orange)}h1.danger[_ngcontent-%COMP%], h2.danger[_ngcontent-%COMP%], h3.danger[_ngcontent-%COMP%], h4.danger[_ngcontent-%COMP%], h5.danger[_ngcontent-%COMP%]{color:var(--vitamui-red)}h1.light[_ngcontent-%COMP%], h2.light[_ngcontent-%COMP%], h3.light[_ngcontent-%COMP%], h4.light[_ngcontent-%COMP%], h5.light[_ngcontent-%COMP%]{color:var(--vitamui-grey-600)}h1[_ngcontent-%COMP%]{font-size:96px;line-height:112px;font-weight:800;letter-spacing:-1px}h2[_ngcontent-%COMP%]{font-size:60px;line-height:72px;font-weight:900;letter-spacing:-1px}h3[_ngcontent-%COMP%]{font-size:42px;line-height:56px;font-weight:800;letter-spacing:-.5px}h4[_ngcontent-%COMP%]{font-size:30px;line-height:36px;font-weight:700;letter-spacing:-.5px}h5[_ngcontent-%COMP%]{font-size:24px;line-height:32px;font-weight:800;letter-spacing:-.5px}.text[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-family:Mulish,sans-serif;color:var(--vitamui-grey-900);font-weight:400;font-style:inherit}.text.large[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .large.message[_ngcontent-%COMP%]{font-size:20px;line-height:28px}.text.medium[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .medium.message[_ngcontent-%COMP%]{font-size:16px;line-height:24px}.text.normal[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-size:14px;line-height:22px}.text.caption[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .caption.message[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-size:12px;line-height:16px}.text.subcaption[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .subcaption.message[_ngcontent-%COMP%]{font-size:9px;line-height:13px}.text.bold[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .bold.message[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.light[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{font-weight:700}.text.link[_ngcontent-%COMP%]:not(.btn), [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .link.message[_ngcontent-%COMP%]:not(.btn){text-decoration:underline;cursor:pointer}.text.uppercase[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .uppercase.message[_ngcontent-%COMP%]{text-transform:uppercase}.text.break[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .break.message[_ngcontent-%COMP%]{overflow-wrap:break-word}.text.primary[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .primary.message[_ngcontent-%COMP%]{color:var(--vitamui-primary)}.text.secondary[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .secondary.message[_ngcontent-%COMP%]{color:var(--vitamui-secondary)}.text.tertiary[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .tertiary.message[_ngcontent-%COMP%]{color:var(--vitamui-tertiary)}.text.success[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .success.message[_ngcontent-%COMP%]{color:var(--vitamui-green)}.text.warning[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .warning.message[_ngcontent-%COMP%]{color:var(--vitamui-orange)}.text.danger[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .danger.message[_ngcontent-%COMP%]{color:var(--vitamui-red)}.text.light[_ngcontent-%COMP%], [_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .light.message[_ngcontent-%COMP%]{color:var(--vitamui-grey-600)}.no-wrap[_ngcontent-%COMP%]{white-space:nowrap!important}.text-ellipsis[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;word-break:break-word;white-space:normal}.text-ellipsis.break-all[_ngcontent-%COMP%]{word-break:break-all}[_nghost-%COMP%]{display:block}.primary[_nghost-%COMP%]{--color: var(--vitamui-primary);--background-color: var(--vitamui-primary-50)}.secondary[_nghost-%COMP%]{--color: var(--vitamui-secondary);--background-color: var(--vitamui-secondary-50)}.danger[_nghost-%COMP%]{--color: var(--vitamui-red);--background-color: var(--vitamui-red-50)}.success[_nghost-%COMP%]{--color: var(--vitamui-green);--background-color: var(--vitamui-green-50)}.warning[_nghost-%COMP%]{--color: var(--vitamui-orange);--background-color: var(--vitamui-orange-50)}.neutral[_nghost-%COMP%]{--color: var(--vitamui-grey);--message-color: var(--vitamui-grey-700);--background-color: var(--vitamui-grey-50)}[_nghost-%COMP%]   .style[_ngcontent-%COMP%]{border-radius:10px;background-color:var(--background-color)}[_nghost-%COMP%]   .style[_ngcontent-%COMP%]   .vitamui-icon[_ngcontent-%COMP%]{color:var(--color);font-size:20px}[_nghost-%COMP%]   .style.bordered[_ngcontent-%COMP%]{outline:1px solid var(--color);outline-offset:-1px}[_nghost-%COMP%]   .style.light[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]{background-color:transparent;align-items:flex-start}[_nghost-%COMP%]   .style.light[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%], [_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]{color:var(--message-color, var(--color))}[_nghost-%COMP%]   .style.light[_ngcontent-%COMP%]   .vitamui-icon[_ngcontent-%COMP%]{font-size:24px}[_nghost-%COMP%]   .style.small[_ngcontent-%COMP%]   .vitamui-icon[_ngcontent-%COMP%]{font-size:14px;line-height:14px}"]})}};var rs=0;function sf(){return rs}function pn(i,t){return(...e)=>{try{return rs=t,i(...e)}finally{rs=0}}}function lf(i){return!i}function Oc(i){return i}function Ot(i){return Array.isArray(i)}function ci(i){return(typeof i=="object"||typeof i=="function")&&i!=null}var hn=Symbol(),Ar=Symbol(),da=class{predicates;fns=[];constructor(t){this.predicates=t}push(t){this.fns.push(Ec(this.predicates,t))}mergeIn(t){let e=this.predicates?t.fns.map(n=>Ec(this.predicates,n)):t.fns;this.fns.push(...e)}},wr=class extends da{get defaultValue(){return!1}compute(t){return this.fns.some(e=>{let n=e(t);return n&&n!==Ar})}},ui=class i extends da{ignore;static ignoreNull(t){return new i(t,e=>e===null)}constructor(t,e){super(t),this.ignore=e}get defaultValue(){return[]}compute(t){return this.fns.reduce((e,n)=>{let a=n(t);return a===void 0||a===Ar?e:Ot(a)?[...e,...this.ignore?a.filter(r=>!this.ignore(r)):a]:this.ignore&&this.ignore(a)?e:[...e,a]},[])}},os=class extends ui{constructor(t){super(t,void 0)}},ss=class extends da{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(t,e){super(t),this.key=e}compute(t){if(this.fns.length===0)return this.key.reducer.getInitial();let e=this.key.reducer.getInitial();for(let n=0;n<this.fns.length;n++){let a=this.fns[n](t);a!==Ar&&(e=this.key.reducer.reduce(e,a))}return e}};function Ec(i,t){return i.length===0?t:e=>{for(let n of i){let a=e.stateOf(n.path),r=W(a.structure.pathKeys).length-n.depth;for(let o=0;o<r;o++)a=a.structure.parent;if(!n.fn(a.context))return Ar}return t(e)}}var mi=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=new Map;constructor(t){this.predicates=t,this.hidden=new wr(t),this.disabledReasons=new os(t),this.readonly=new wr(t),this.syncErrors=ui.ignoreNull(t),this.syncTreeErrors=ui.ignoreNull(t),this.asyncErrors=ui.ignoreNull(t)}hasMetadata(t){return this.metadata.has(t)}getMetadataKeys(){return this.metadata.keys()}getMetadata(t){return this.metadata.has(t)||this.metadata.set(t,new ss(this.predicates,t)),this.metadata.get(t)}mergeIn(t){this.hidden.mergeIn(t.hidden),this.disabledReasons.mergeIn(t.disabledReasons),this.readonly.mergeIn(t.readonly),this.syncErrors.mergeIn(t.syncErrors),this.syncTreeErrors.mergeIn(t.syncTreeErrors),this.asyncErrors.mergeIn(t.asyncErrors);for(let e of t.getMetadataKeys()){let n=t.metadata.get(e);this.getMetadata(e).mergeIn(n)}}},kr=class{depth;constructor(t){this.depth=t}build(){return new Or(this,[],0)}},pi=class i extends kr{constructor(t){super(t)}current;all=[];addHiddenRule(t){this.getCurrent().addHiddenRule(t)}addDisabledReasonRule(t){this.getCurrent().addDisabledReasonRule(t)}addReadonlyRule(t){this.getCurrent().addReadonlyRule(t)}addSyncErrorRule(t){this.getCurrent().addSyncErrorRule(t)}addSyncTreeErrorRule(t){this.getCurrent().addSyncTreeErrorRule(t)}addAsyncErrorRule(t){this.getCurrent().addAsyncErrorRule(t)}addMetadataRule(t,e){this.getCurrent().addMetadataRule(t,e)}getChild(t){if(t===hn){let e=this.getCurrent().children;e.size>(e.has(hn)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(t)}hasLogic(t){return this===t?!0:this.all.some(({builder:e})=>e.hasLogic(t))}mergeIn(t,e){e?this.all.push({builder:t,predicate:{fn:pn(e.fn,this.depth),path:e.path}}):this.all.push({builder:t}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new ca(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new i(0)}},ca=class extends kr{logic=new mi([]);children=new Map;constructor(t){super(t)}addHiddenRule(t){this.logic.hidden.push(pn(t,this.depth))}addDisabledReasonRule(t){this.logic.disabledReasons.push(pn(t,this.depth))}addReadonlyRule(t){this.logic.readonly.push(pn(t,this.depth))}addSyncErrorRule(t){this.logic.syncErrors.push(pn(t,this.depth))}addSyncTreeErrorRule(t){this.logic.syncTreeErrors.push(pn(t,this.depth))}addAsyncErrorRule(t){this.logic.asyncErrors.push(pn(t,this.depth))}addMetadataRule(t,e){this.logic.getMetadata(t).push(pn(e,this.depth))}getChild(t){return this.children.has(t)||this.children.set(t,new pi(this.depth+1)),this.children.get(t)}hasLogic(t){return this===t}},Or=class i{builder;predicates;depth;logic;constructor(t,e,n){this.builder=t,this.predicates=e,this.depth=n,this.logic=t?df(t,e,n):new mi([])}getChild(t){let e=this.builder?Ic(this.builder,t):[];if(e.length===0)return new i(void 0,[],this.depth+1);if(e.length===1){let{builder:n,predicates:a}=e[0];return new i(n,[...this.predicates,...a.map(r=>ds(r,this.depth))],this.depth+1)}else{let n=e.map(({builder:a,predicates:r})=>new i(a,[...this.predicates,...r.map(o=>ds(o,this.depth))],this.depth+1));return new ls(n)}}hasLogic(t){return this.builder?.hasLogic(t)??!1}},ls=class i{all;logic;constructor(t){this.all=t,this.logic=new mi([]);for(let e of t)this.logic.mergeIn(e.logic)}getChild(t){return new i(this.all.flatMap(e=>e.getChild(t)))}hasLogic(t){return this.all.some(e=>e.hasLogic(t))}};function Ic(i,t){if(i instanceof pi)return i.all.flatMap(({builder:e,predicate:n})=>{let a=Ic(e,t);return n?a.map(({builder:r,predicates:o})=>({builder:r,predicates:[...o,n]})):a});if(i instanceof ca)return[...t!==hn&&i.children.has(hn)?[{builder:i.getChild(hn),predicates:[]}]:[],...i.children.has(t)?[{builder:i.getChild(t),predicates:[]}]:[]];throw new _e(1909,!1)}function df(i,t,e){let n=new mi(t);if(i instanceof pi){let a=i.all.map(({builder:r,predicate:o})=>new Or(r,o?[...t,ds(o,e)]:t,e));for(let r of a)n.mergeIn(r.logic)}else if(i instanceof ca)n.mergeIn(i.logic);else throw new _e(1909,!1);return n}function ds(i,t){return U(g({},i),{depth:t})}var Tc=Symbol("PATH"),et=class i{keys;parent;keyInParent;root;children=new Map;fieldPathProxy=new Proxy(this,cf);logicBuilder;constructor(t,e,n,a){this.keys=t,this.parent=n,this.keyInParent=a,this.root=e??this,n||(this.logicBuilder=pi.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(t){return this.children.has(t)||this.children.set(t,new i([...this.keys,t],this.root,this,t)),this.children.get(t)}mergeIn(t,e){let n=t.compile();this.builder.mergeIn(n.builder,e)}static unwrapFieldPath(t){return t[Tc]}static newRoot(){return new i([],void 0,void 0,void 0)}},cf={get(i,t){return t===Tc?i:i.getChild(t).fieldPathProxy}},Mr,la=new Map,ua=class i{schemaFn;constructor(t){this.schemaFn=t}compile(){if(la.has(this))return la.get(this);let t=et.newRoot();la.set(this,t);let e=Mr;try{Mr=t,this.schemaFn(t.fieldPathProxy)}finally{Mr=e}return t}static create(t){return t instanceof i?t:new i(t)}static rootCompile(t){try{return la.clear(),t===void 0?et.newRoot():t instanceof i?t.compile():new i(t).compile()}finally{la.clear()}}};function uf(i){return i instanceof ua||typeof i=="function"}function fn(i){if(Mr!==et.unwrapFieldPath(i).root)throw new _e(1908,!1)}function gn(i,t,e){return fn(i),et.unwrapFieldPath(i).builder.addMetadataRule(t,e),t}var $t={list(){return{reduce:(i,t)=>t===void 0?i:[...i,t],getInitial:()=>[]}},min(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:Math.min(i,t),getInitial:()=>{}}},max(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:Math.max(i,t),getInitial:()=>{}}},or(){return{reduce:(i,t)=>i||t,getInitial:()=>!1}},and(){return{reduce:(i,t)=>i&&t,getInitial:()=>!0}},override:mf};function mf(i){return{reduce:(t,e)=>e,getInitial:()=>i?.()}}var ma=class{reducer;create;brand;constructor(t,e){this.reducer=t,this.create=e}};function Et(i){return new ma(i??$t.override())}function Fc(i,t){return new ma(t??$t.override(),i)}var vs=Et($t.or()),Pc=Et($t.max()),Vc=Et($t.min()),Rc=Et($t.max()),ys=Et($t.min()),Cs=Et($t.list());function pf(i){return i.errors().length>0?"invalid":i.pending()?"unknown":"valid"}var cs=class{node;constructor(t){this.node=t}rawSyncTreeErrors=w(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]]);syncErrors=w(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...hf(this.node.submitState.submissionErrors())]);syncValid=w(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(t,e)=>e&&t.validationState.syncValid(),lf));syncTreeErrors=w(()=>this.rawSyncTreeErrors().filter(t=>t.fieldTree===this.node.fieldTree));rawAsyncErrors=w(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]]);asyncErrors=w(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(t=>t==="pending"||t.fieldTree===this.node.fieldTree));parseErrors=w(()=>this.node.formFieldBindings().flatMap(t=>t.parseErrors()));errors=w(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(t=>t!=="pending")]);errorSummary=w(()=>{let t=this.node.structure.reduceChildren(this.errors(),(e,n)=>[...n,...e.errorSummary()]);return W(()=>t.sort(ff)),t});pending=w(()=>this.node.structure.reduceChildren(this.asyncErrors().includes("pending"),(t,e)=>e||t.validationState.asyncErrors().includes("pending")));status=w(()=>{if(this.shouldSkipValidation())return"valid";let t=pf(this);return this.node.structure.reduceChildren(t,(e,n)=>n==="invalid"||e.validationState.status()==="invalid"?"invalid":n==="unknown"||e.validationState.status()==="unknown"?"unknown":"valid",e=>e==="invalid")});valid=w(()=>this.status()==="valid");invalid=w(()=>this.status()==="invalid");shouldSkipValidation=w(()=>this.node.hidden()||this.node.disabled()||this.node.readonly())};function hf(i){return i===void 0?[]:Ot(i)?i:[i]}function ha(i,t){if(Ot(i))for(let e of i)e.fieldTree??=t;else i&&(i.fieldTree??=t);return i}function Sc(i){return i.formField?i.formField.element:i.fieldTree().formFieldBindings().reduce((t,e)=>!t||!e.element?t??e.element:t.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e.element:t,void 0)}function ff(i,t){let e=Sc(i),n=Sc(t);return e===n?0:e===void 0||n===void 0?e===void 0?1:-1:e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var Er=Et(),us=class{node;cache=new WeakMap;constructor(t){this.node=t}resolve(t){if(!this.cache.has(t)){let e=w(()=>{let n=et.unwrapFieldPath(t),a=this.node,r=sf();for(;r>0||!a.structure.logic.hasLogic(n.root.builder);)if(r--,a=a.structure.parent,a===void 0)throw new _e(1900,!1);for(let o of n.keys)if(a=a.structure.getChild(o),a===void 0)throw new _e(1901,!1);return a.fieldTree});this.cache.set(t,e)}return this.cache.get(t)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=w(()=>{let t=this.key();if(!Ot(W(this.node.structure.parent.value)))throw new _e(1906,!1);return Number(t)});fieldTreeOf=t=>this.resolve(t);stateOf=t=>this.resolve(t)();valueOf=t=>{let e=this.resolve(t)().value();if(e instanceof cn)throw new _e(1907,!1);return e}},ms=class{node;metadata=new Map;constructor(t){this.node=t;for(let e of this.node.logicNode.logic.getMetadataKeys())if(e.create){let n=this.node.logicNode.logic.getMetadata(e),a=W(()=>qi(this.node.structure.injector,()=>e.create(w(()=>n.compute(this.node.context)))));this.metadata.set(e,a)}}get(t){if(this.has(t)&&!this.metadata.has(t)){if(t.create)throw new _e(1912,!1);let e=this.node.logicNode.logic.getMetadata(t);this.metadata.set(t,w(()=>e.compute(this.node.context)))}return this.metadata.get(t)}has(t){return this.node.logicNode.logic.hasMetadata(t)}},gf={get(i,t,e){let n=i(),a=n.structure.getChild(t);if(a!==void 0)return a.fieldTree;let r=W(n.value);if(Ot(r)){if(t==="length")return n.value().length;if(t===Symbol.iterator)return()=>(n.value(),Array.prototype[Symbol.iterator].apply(n.fieldTree))}if(ci(r)&&t===Symbol.iterator)return function*(){for(let o in e)yield[o,e[o]]}},getOwnPropertyDescriptor(i,t){let e=W(i().value),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&!n.configurable&&(n.configurable=!0),n},ownKeys(i){let t=W(i().value);return typeof t=="object"&&t!==null?Reflect.ownKeys(t):[]}};function _f(i,t){let e=w(()=>i()[t()]);return e[vo]=i[vo],e.set=n=>{i.update(a=>bf(a,n,t()))},e.update=n=>{e.set(n(W(e)))},e.asReadonly=()=>e,e}function bf(i,t,e){if(Ot(i)){let n=[...i];return n[e]=t,n}else return U(g({},i),{[e]:t})}var Sr=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;get injector(){return this._injector??=q.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(t,e,n){this.logic=t,this.node=e,this.createChildNode=n}children(){let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>W(e.reader))}getChild(t){let e=t.toString(),n=W(this.childrenMap)?.byPropertyKey.get(e)?.reader;return n||(n=this.createReader(e)),n()}reduceChildren(t,e,n){let a=this.childrenMap();if(!a)return t;let r=t;for(let o of a.byPropertyKey.values()){if(n?.(r))break;r=e(W(o.reader),r)}return r}destroy(){this.injector.destroy()}createKeyInParent(t,e,n){if(t.kind==="root")return Nc;if(e===void 0){let a=n;return w(()=>{if(this.parent.structure.getChild(a)!==this.node)throw new _e(-1902,!1);return a})}else{let a=n;return w(()=>{let r=this.parent.structure.value();if(!Ot(r))throw new _e(1903,!1);let o=r[a];if(ci(o)&&o.hasOwnProperty(this.parent.structure.identitySymbol)&&o[this.parent.structure.identitySymbol]===e)return a;for(let s=0;s<r.length;s++){let l=r[s];if(ci(l)&&l.hasOwnProperty(this.parent.structure.identitySymbol)&&l[this.parent.structure.identitySymbol]===e)return a=s.toString()}throw new _e(1904,!1)})}}createChildrenMap(){return Pt({source:this.value,computation:(t,e)=>{if(!ci(t))return;let n=e?.value??{byPropertyKey:new Map},a,r=Ot(t);n!==void 0&&(r?a=yf(n,t,this.identitySymbol):a=Cf(n,t));for(let o of Object.keys(t)){let s,l=t[o];if(l===void 0){n.byPropertyKey.has(o)&&(a??=g({},n),a.byPropertyKey.delete(o));continue}r&&ci(l)&&!Ot(l)&&(s=l[this.identitySymbol]??=Symbol(""));let u;s&&(n.byTrackingKey?.has(s)||(a??=g({},n),a.byTrackingKey??=new Map,a.byTrackingKey.set(s,this.createChildNode(o,s,r))),u=(a??n).byTrackingKey.get(s));let y=n.byPropertyKey.get(o);y===void 0?(a??=g({},n),a.byPropertyKey.set(o,{reader:this.createReader(o),node:u??this.createChildNode(o,s,r)})):u&&u!==y.node&&(a??=g({},n),y.node=u)}return a??n}})}createReader(t){return w(()=>this.childrenMap()?.byPropertyKey.get(t)?.node)}},ps=class extends Sr{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return vf}get keyInParent(){return Nc}childrenMap;constructor(t,e,n,a,r){super(e,t,r),this.fieldManager=n,this.value=a,this.childrenMap=this.createChildrenMap()}},hs=class extends Sr{logic;parent;root;pathKeys;keyInParent;value;childrenMap;get fieldManager(){return this.root.structure.fieldManager}constructor(t,e,n,a,r,o){super(e,t,o),this.logic=e,this.parent=n,this.root=this.parent.structure.root,this.keyInParent=this.createKeyInParent({kind:"child",parent:n,pathNode:void 0,logic:e,initialKeyInParent:r,identityInParent:a,fieldAdapter:void 0},a,r),this.pathKeys=w(()=>[...n.structure.pathKeys(),this.keyInParent()]),this.value=_f(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var vf=w(()=>[]),Nc=w(()=>{throw new _e(1905,!1)});function yf(i,t,e){let n,a=new Set(i.byPropertyKey.keys()),r=new Set(i.byTrackingKey?.keys());for(let o=0;o<t.length;o++){let s=t[o];a.delete(o.toString()),ci(s)&&s.hasOwnProperty(e)&&r.delete(s[e])}if(a.size>0){n??=g({},i);for(let o of a)n.byPropertyKey.delete(o)}if(r.size>0){n??=g({},i);for(let o of r)n.byTrackingKey?.delete(o)}return n}function Cf(i,t){let e;for(let n of i.byPropertyKey.keys())t.hasOwnProperty(n)||(e??=g({},i),e.byPropertyKey.delete(n));return e}var fs=class{node;selfSubmitting=R(!1);submissionErrors;constructor(t){this.node=t,this.submissionErrors=Pt({source:this.node.structure.value,computation:()=>[]})}submitting=w(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))},pa=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new us(this)}fieldProxy=new Proxy(()=>this,gf);pathNode;constructor(t){this.pathNode=t.pathNode,this.fieldAdapter=t.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,t),this.validationState=this.fieldAdapter.createValidationState(this,t),this.nodeState=this.fieldAdapter.createNodeState(this,t),this.metadataState=new ms(this),this.submitState=new fs(this),this.controlValue=this.controlValueSignal()}focusBoundControl(t){this.getBindingForFocus()?.focus(t)}getBindingForFocus(){let t=this.formFieldBindings().filter(e=>e.focus!==void 0).reduce(Ac,void 0);return t||this.structure.children().map(e=>e.getBindingForFocus()).reduce(Ac,void 0)}pendingSync=Pt({source:()=>this.value(),computation:(t,e)=>{e?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){return this.metadata(Vc)}get maxLength(){return this.metadata(ys)}get min(){return this.metadata(Pc)}get minLength(){return this.metadata(Rc)}get pattern(){return this.metadata(Cs)??xf}get required(){return this.metadata(vs)??Df}metadata(t){return this.metadataState.get(t)}hasMetadata(t){return this.metadataState.has(t)}markAsTouched(){W(()=>{this.nodeState.markAsTouched(),this.flushSync()})}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(t){W(()=>this._reset(t))}_reset(t){t!==void 0&&this.value.set(t),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let e of this.structure.children())e._reset()}controlValueSignal(){let t=Pt(this.value),{set:e,update:n}=t;return t.set=a=>{e(a),this.markAsDirty(),this.debounceSync()},t.update=a=>{n(a),this.markAsDirty(),this.debounceSync()},t}sync(){this.value.set(this.controlValue())}flushSync(){let t=this.pendingSync();t&&!t.signal.aborted&&(t.abort(),this.sync())}async debounceSync(){let t=W(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(t){let e=new AbortController,n=t(e.signal);if(n&&(this.pendingSync.set(e),await n,e.signal.aborted))return}this.sync()}static newRoot(t,e,n,a){return a.newRoot(t,e,n,a)}createStructure(t){return t.kind==="root"?new ps(this,t.logic,t.fieldManager,t.value,this.newChild.bind(this)):new hs(this,t.logic,t.parent,t.identityInParent,t.initialKeyInParent,this.newChild.bind(this))}newChild(t,e,n){let a,r;return n?(a=this.pathNode.getChild(hn),r=this.structure.logic.getChild(hn)):(a=this.pathNode.getChild(t),r=this.structure.logic.getChild(t)),this.fieldAdapter.newChild({kind:"child",parent:this,pathNode:a,logic:r,initialKeyInParent:t,identityInParent:e,fieldAdapter:this.fieldAdapter})}},xf=w(()=>[]),Df=w(()=>!1);function Ac(i,t){return i?t&&i.element.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t:i:t}var gs=class{node;selfTouched=R(!1);selfDirty=R(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=R([]);constructor(t){this.node=t}dirty=w(()=>{let t=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.dirty(),Oc)});touched=w(()=>{let t=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.touched(),Oc)});disabledReasons=w(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)]);disabled=w(()=>!!this.disabledReasons().length);readonly=w(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=w(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=w(()=>{let t=this.node.structure.parent;return t?`${t.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=w(()=>{if(this.node.logicNode.logic.hasMetadata(Er)){let e=this.node.logicNode.logic.getMetadata(Er).compute(this.node.context);if(e)return n=>e(this.node.context,n)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=w(()=>this.hidden()||this.disabled()||this.readonly())},_s=class{newRoot(t,e,n,a){return new pa({kind:"root",fieldManager:t,value:e,pathNode:n,logic:n.builder.build(),fieldAdapter:a})}newChild(t){return new pa(t)}createNodeState(t){return new gs(t)}createValidationState(t){return new cs(t)}createStructure(t,e){return t.createStructure(e)}},bs=class{injector;rootName;submitOptions;constructor(t,e,n){this.injector=t,this.rootName=e??`${this.injector.get(Wl)}.form${Mf++}`,this.submitOptions=n}structures=new Set;createFieldManagementEffect(t){en(()=>{let e=new Set;this.markStructuresLive(t,e);for(let n of this.structures)e.has(n)||(this.structures.delete(n),W(()=>n.destroy()))},{injector:this.injector})}markStructuresLive(t,e){e.add(t);for(let n of t.children())this.markStructuresLive(n.structure,e)}},Mf=0;function wf(i){let t,e,n;return i.length===3?[t,e,n]=i:i.length===2?uf(i[1])?[t,e]=i:[t,n]=i:[t]=i,[t,e,n]}function kf(...i){let[t,e,n]=wf(i),a=n?.injector??d(q),r=qi(a,()=>ua.rootCompile(e)),o=new bs(a,n?.name,n?.submission),s=n?.adapter??new _s,l=pa.newRoot(o,t,r,s);return o.createFieldManagementEffect(l.structure),l.fieldTree}function Of(i,t){fn(i);let e=et.unwrapFieldPath(i).getChild(hn).fieldPathProxy;Lc(e,t)}function Lc(i,t){fn(i),et.unwrapFieldPath(i).mergeIn(ua.create(t))}async function Bc(i,t){let e=W(i);if(W(e.submitState.submitting))return!1;let n=t===void 0?e.structure.root.fieldProxy:i,a={root:e.structure.root.fieldProxy,submitted:i};t=typeof t=="function"?{action:t}:t??e.structure.fieldManager.submitOptions;let r=t?.action;if(!r)throw new _e(1915,!1);let o=t?.onInvalid,s=t?.ignoreValidators??"pending",l=!0;W(()=>{jc(e),s==="none"?l=e.valid():s==="pending"&&(l=!e.invalid())});try{if(l){e.submitState.selfSubmitting.set(!0);let u=await W(()=>r?.(n,a));return u&&Ef(e,u),!u||Ot(u)&&u.length===0}else W(()=>o?.(n,a));return!1}finally{e.submitState.selfSubmitting.set(!1)}}function jc(i){if(!i.validationState.shouldSkipValidation()){i.markAsTouched();for(let t of i.structure.children())jc(t)}}function Ef(i,t){Ot(t)||(t=[t]);let e=new Map;for(let n of t){let a=ha(n,i.fieldTree),r=a.fieldTree(),o=e.get(r);o||(o=[],e.set(r,o)),o.push(a)}for(let[n,a]of e)n.submitState.submissionErrors.set(a)}var hi=class{kind="compat";control;fieldTree;context;message;constructor({context:t,kind:e,control:n}){this.context=t,this.kind=e,this.control=n}};function zc(i){if(i.length===0)return null;let t={};for(let e of i)t[e.kind]=e instanceof hi?e.context:e;return t}var Uc=new E("");function cD(i){return[{provide:Uc,useValue:i}]}function uD(i,t){fn(i),et.unwrapFieldPath(i).builder.addDisabledReasonRule(n=>{let a=!0;return typeof t=="string"?a=t:t&&(a=t(n)),typeof a=="string"?{fieldTree:n.fieldTree,message:a}:a?{fieldTree:n.fieldTree}:void 0})}function Sf(i){let t=i;return typeof t.length=="number"?t.length:t.size}function _n(i,t){return i instanceof Function?i(t):i}function Ir(i){return typeof i=="number"?isNaN(i):i===""||i===!1||i==null}function Hc(i){return i===void 0?[]:Array.isArray(i)?i:[i]}function Tr(i,t){fn(i),et.unwrapFieldPath(i).builder.addSyncErrorRule(n=>ha(t(n),n.fieldTree))}function Af(i){return new xs(i)}function If(i,t){return new Ds(i,t)}function Tf(i,t){return new Ms(i,t)}function Ff(i){return new ws(i)}var Pn=class{__brand=void 0;kind="";fieldTree;message;constructor(t){t&&Object.assign(this,t)}},xs=class extends Pn{kind="required"};var Ds=class extends Pn{maxLength;kind="maxLength";constructor(t,e){super(e),this.maxLength=t}},Ms=class extends Pn{pattern;kind="pattern";constructor(t,e){super(e),this.pattern=t}},ws=class extends Pn{kind="email"},ks=class extends Pn{kind="parse"};var Pf=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;function mD(i,t){Tr(i,e=>{if(!Ir(e.value())&&!Pf.test(e.value()))return t?.error?_n(t.error,e):Ff({message:_n(t?.message,e)})})}function pD(i,t,e){let n=gn(i,Et(),a=>typeof t=="number"?t:t(a));gn(i,ys,({state:a})=>a.metadata(n)()),Tr(i,a=>{if(Ir(a.value()))return;let r=a.state.metadata(n)();if(r!==void 0&&Sf(a.value())>r)return e?.error?_n(e.error,a):If(r,{message:_n(e?.message,a)})})}function hD(i,t,e){let n=gn(i,Et(),a=>t instanceof RegExp?t:t(a));gn(i,Cs,({state:a})=>a.metadata(n)()),Tr(i,a=>{if(Ir(a.value()))return;let r=a.state.metadata(n)();if(r!==void 0&&!r.test(a.value()))return e?.error?_n(e.error,a):Tf(r,{message:_n(e?.message,a)})})}function fD(i,t){let e=gn(i,Et(),n=>t?.when?t.when(n):!0);gn(i,vs,({state:n})=>n.metadata(e)()),Tr(i,n=>{if(n.state.metadata(e)()&&Ir(n.value()))return t?.error?_n(t.error,n):Af({message:_n(t?.message,n)})})}function gD(i,t){fn(i);let e=et.unwrapFieldPath(i),n=Fc(t.factory);gn(i,n,a=>{let o=a.stateOf(i).validationState;if(!(o.shouldSkipValidation()||!o.syncValid()))return t.params(a)}),e.builder.addAsyncErrorRule(a=>{let r=a.state.metadata(n),o;switch(r.status()){case"idle":return;case"loading":case"reloading":return"pending";case"resolved":case"local":return r.hasValue()?(o=t.onSuccess(r.value(),a),ha(o,a.fieldTree)):void 0;case"error":return o=t.onError(r.error(),a),ha(o,a.fieldTree)}})}function _D(i,t){fn(i);let e=et.unwrapFieldPath(i),n=Vf(t);e.builder.addMetadataRule(Er,()=>n)}function Vf(i){return typeof i=="function"?i:i==="blur"?Nf():i>0?Rf(i):Lf}function Rf(i){return(t,e)=>new Promise(n=>{let a,r=()=>{clearTimeout(a),n()};a=setTimeout(()=>{e.removeEventListener("abort",r),n()},i),e.addEventListener("abort",r,{once:!0})})}function Nf(){return(i,t)=>new Promise(e=>{t.addEventListener("abort",()=>e(),{once:!0})})}function Lf(){}var qc=new E("");function Yc(i,t,e){let n=Pt({source:i,computation:()=>[]}),a=r=>{let o=e(r);n.set(Hc(o.error)),o.value!==void 0&&t(o.value),n.set(Hc(o.error))};return{errors:n.asReadonly(),setRawValue:a}}function Gc(i,t){let{parse:e,format:n}=t,a=Yc(i,i.set,e),r=d(qc,{self:!0,optional:!0});r&&r.set(a.errors);let o=Pt(()=>n(i())),s=o;s.parseErrors=a.errors;let l=s.set.bind(s);return s.set=u=>{a.setRawValue(u),l(u)},s.update=u=>{s.set(u(o()))},s}var Os=class{field;constructor(t){this.field=t}control=this;get value(){return this.field().value()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return zc(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return"DISABLED";if(this.field().valid())return"VALID";if(this.field().invalid())return"INVALID";if(this.field().pending())return"PENDING";throw new _e(1910,!1)}valueAccessor=null;hasValidator(t){return t===oe.required?this.field().required():!1}updateValueAndValidity(){}},Es={disabled:"disabled",disabledReasons:"disabledReasons",dirty:"dirty",errors:"errors",hidden:"hidden",invalid:"invalid",max:"max",maxLength:"maxLength",min:"min",minLength:"minLength",name:"name",pattern:"pattern",pending:"pending",readonly:"readonly",required:"required",touched:"touched"},Bf=(()=>{let i={};for(let t of Object.keys(Es))i[Es[t]]=t;return i})();function Ss(i,t){let e=Bf[t];return i[e]?.()}var As=Object.values(Es);function Fr(){return{}}function Vn(i,t,e){return i[t]!==e?(i[t]=e,!0):!1}function jf(i){return i.tagName==="INPUT"||i.tagName==="SELECT"||i.tagName==="TEXTAREA"}function zf(i){if(i.tagName!=="INPUT")return!1;let t=i.type;return t==="date"||t==="datetime-local"||t==="month"||t==="number"||t==="range"||t==="time"||t==="week"}function Hf(i){return i.tagName==="INPUT"||i.tagName==="TEXTAREA"}function Wf(i,t){let e;if(i.validity.badInput)return{error:new ks};switch(i.type){case"checkbox":return{value:i.checked};case"number":case"range":case"datetime-local":if(e=W(t),typeof e=="number"||e===null)return{value:i.value===""?null:i.valueAsNumber};break;case"date":case"month":case"time":case"week":if(e=W(t),e===null||e instanceof Date)return{value:i.valueAsDate};if(typeof e=="number")return{value:i.valueAsNumber};break}return{value:i.value}}function Uf(i,t){switch(i.type){case"checkbox":i.checked=t;return;case"radio":i.checked=t===i.value;return;case"number":case"range":case"datetime-local":if(typeof t=="number"){Wc(i,t);return}else if(t===null){i.value="";return}break;case"date":case"month":case"time":case"week":if(t===null||t instanceof Date){i.valueAsDate=t;return}else if(typeof t=="number"){Wc(i,t);return}}i.value=t}function Wc(i,t){isNaN(t)?i.value="":i.valueAsNumber=t}function Is(i,t,e,n){switch(e){case"name":i.setAttribute(t,e,n);break;case"disabled":case"readonly":case"required":n?i.setAttribute(t,e,""):i.removeAttribute(t,e);break;case"max":case"min":case"minLength":case"maxLength":n!==void 0?i.setAttribute(t,e,n.toString()):i.removeAttribute(t,e);break}}function qf(i,t){i.listenToCustomControlModel(n=>t.state().controlValue.set(n)),i.listenToCustomControlOutput("touchedChange",()=>t.state().markAsTouched()),t.registerAsBinding(i.customControl);let e=Fr();return()=>{let n=t.state(),a=n.controlValue();Vn(e,"controlValue",a)&&i.setCustomControlModelInput(a);for(let r of As){let o;r==="errors"?o=t.errors():o=Ss(n,r),Vn(e,r,o)&&(i.setInputOnDirectives(r,o),t.elementAcceptsNativeProperty(r)&&!i.customControlHasInput(r)&&Is(t.renderer,t.nativeFormElement,r,o))}}}function Yf(i,t){t.controlValueAccessor.registerOnChange(n=>t.state().controlValue.set(n)),t.controlValueAccessor.registerOnTouched(()=>t.state().markAsTouched()),t.registerAsBinding();let e=Fr();return()=>{let n=t.state(),a=n.value();Vn(e,"controlValue",a)&&W(()=>t.controlValueAccessor.writeValue(a));for(let r of As){let o=Ss(n,r);if(Vn(e,r,o)){let s=i.setInputOnDirectives(r,o);r==="disabled"&&t.controlValueAccessor.setDisabledState?W(()=>t.controlValueAccessor.setDisabledState(o)):!s&&t.elementAcceptsNativeProperty(r)&&Is(t.renderer,t.nativeFormElement,r,o)}}}}function Gf(i,t,e){if(typeof MutationObserver!="function")return;let n=new MutationObserver(a=>{a.some(r=>$f(r))&&t()});n.observe(i,{attributes:!0,attributeFilter:["value"],characterData:!0,childList:!0,subtree:!0}),e.onDestroy(()=>n.disconnect())}function $f(i){if(i.type==="childList"||i.type==="characterData"){if(i.target instanceof Comment)return!1;for(let t of i.addedNodes)if(!(t instanceof Comment))return!0;for(let t of i.removedNodes)if(!(t instanceof Comment))return!0;return!1}return i.type==="attributes"&&i.target instanceof HTMLOptionElement}function Zf(i,t,e){let n=!1,a=t.nativeFormElement,r=Yc(()=>t.state().value(),s=>t.state().controlValue.set(s),()=>Wf(a,t.state().value));e.set(r.errors),i.listenToDom("input",()=>r.setRawValue(void 0)),i.listenToDom("blur",()=>t.state().markAsTouched()),t.registerAsBinding(),a.tagName==="SELECT"&&Gf(a,()=>{n&&(a.value=t.state().controlValue())},t.destroyRef);let o=Fr();return()=>{let s=t.state(),l=s.controlValue();Vn(o,"controlValue",l)&&Uf(a,l);for(let u of As){let y=Ss(s,u);Vn(o,u,y)&&(i.setInputOnDirectives(u,y),t.elementAcceptsNativeProperty(u)&&Is(t.renderer,a,u,y))}n=!0}}var Kf=Symbol(),Ts=new E(""),bD=(()=>{class i{field=C.required({alias:"formField"});renderer=d(we);destroyRef=d(Co);state=w(()=>this.field()());injector=d(q);element=d(z).nativeElement;elementIsNativeFormElement=jf(this.element);elementAcceptsNumericValues=zf(this.element);elementAcceptsTextualValues=Hf(this.element);nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=e=>this.element.focus(e);controlValueAccessors=d(st,{optional:!0,self:!0});config=d(Uc,{optional:!0});parseErrorsSource=R(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new Os(this.state)}parseErrors=w(()=>this.parseErrorsSource()?.().map(e=>U(g({},e),{fieldTree:W(this.state).fieldTree,formField:this}))??[]);errors=w(()=>this.state().errors().filter(e=>!e.formField||e.formField===this));isFieldBinding=!1;get controlValueAccessor(){return this.controlValueAccessors?.[0]??this.interopNgControl?.valueAccessor??void 0}installClassBindingEffect(){let e=Object.entries(this.config?.classes??{}).map(([a,r])=>[a,w(()=>r(this))]);if(e.length===0)return;let n=Fr();Ua({write:()=>{for(let[a,r]of e){let o=r();Vn(n,a,o)&&(o?this.renderer.addClass(this.element,a):this.renderer.removeClass(this.element,a))}}},{injector:this.injector})}focus(e){this.focuser(e)}registerAsBinding(e){if(this.isFieldBinding)throw new _e(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),e?.focus&&(this.focuser=n=>e.focus(n)),en(n=>{let a=this.state();a.nodeState.formFieldBindings.update(r=>[...r,this]),n(()=>{a.nodeState.formFieldBindings.update(r=>r.filter(o=>o!==this))})},{injector:this.injector})}[Kf];\u0275ngControlCreate(e){if(!e.hasPassThrough)if(this.controlValueAccessor)this.\u0275ngControlUpdate=Yf(e,this);else if(e.customControl)this.\u0275ngControlUpdate=qf(e,this);else if(this.elementIsNativeFormElement)this.\u0275ngControlUpdate=Zf(e,this,this.parseErrorsSource);else throw new _e(1914,!1)}\u0275ngControlUpdate;elementAcceptsNativeProperty(e){if(!this.elementIsNativeFormElement)return!1;switch(e){case"min":case"max":return this.elementAcceptsNumericValues;case"minLength":case"maxLength":return this.elementAcceptsTextualValues;case"disabled":case"required":case"readonly":case"name":return!0;default:return!1}}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","formField",""]],inputs:{field:[1,"formField","field"]},exportAs:["formField"],features:[ne([{provide:Ts,useExisting:i},{provide:Ue,useFactory:()=>d(i).interopNgControl},{provide:qc,useFactory:()=>d(i).parseErrorsSource}]),Yl("formField")]})}return i})(),vD=(()=>{class i{fieldTree=C.required({alias:"formRoot"});onSubmit(e){e.preventDefault(),Bc(this.fieldTree())}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["form","formRoot",""]],hostAttrs:["novalidate",""],hostBindings:function(n,a){n&1&&F("submit",function(o){return a.onSubmit(o)})},inputs:{fieldTree:[1,"formRoot","fieldTree"]}})}return i})();var $c={requiredNotBlank:i=>i.value==null||i.value.trim().length===0?{requiredNotBlank:!0}:null,allowedIdentifier:i=>!i.value||i.value.match("^[a-zA-Z0-9+=@_-]*$")?null:{incorrectIdentifier:!0}};var MD={"ng-touched":({state:i})=>i().touched(),"ng-untouched":({state:i})=>!i().touched(),"ng-dirty":({state:i})=>i().dirty(),"ng-pristine":({state:i})=>!i().dirty(),"ng-valid":({state:i})=>i().valid(),"ng-invalid":({state:i})=>i().invalid(),"ng-pending":({state:i})=>i().pending()};function Pr(i){return i?.length?i.reduce((t,e)=>{if(e instanceof hi)return t[e.kind]=e.context,t;let l=e,{kind:n,fieldTree:a,message:r,formField:o}=l,s=Ui(l,["kind","fieldTree","message","formField"]);switch(n){case"maxLength":t.maxlength={requiredLength:s.maxLength};break;case"minLength":t.minlength={requiredLength:s.minLength};break;case"pattern":t.pattern={requiredPattern:String(s.pattern)};break;default:{let u=Object.fromEntries(Object.entries(s).filter(([y,A])=>!y.startsWith("__")&&A!==void 0));t[n]=Object.keys(u).length?u:!0}}return t},{}):null}function Zc(i){return Object.entries(i??{}).map(([t,e])=>e instanceof Object&&!Array.isArray(e)?U(g({},e),{kind:t}):{kind:t})}function Kc(i,t){return Array.isArray(i)&&Array.isArray(t)?i.length===t.length&&i.every((e,n)=>e===t[n]):i===t}var fi=class i{constructor(t=d(q)){this.#n=d(ie);this.#e=null;this.#i=null;this.#a=R(!1);this.errorMessageMap=C(void 0);this.required=C(void 0,{transform:Wt});this.disabled=C(void 0,{transform:Wt});this.disabledState=Pt(()=>this.disabled());this.change=Jl();this.onChange=t=>this.change.emit(t);this.onTouched=()=>{};this.injector=t}#n;#e;#i;#a;#t;ngOnChanges(t){t.required&&this.control&&this.updateValidators(),t.disabled&&this.control&&this.updateDisabled()}setControl(t){return this.control.patchValue(t.value),this.control.addValidators(t._rawValidators),this.control.addAsyncValidators(t._rawAsyncValidators),t.registerOnDisabledChange(e=>e?this.control.disable():this.control.enable()),t.valueChanges.subscribe(e=>this.control.setValue(e)),this.afterControlSet(),this.control}canConfirmInWrapper(){return!!this.control.value}afterControlSet(){}ngOnInit(){let t=this.injector.get(Ue,null,{self:!0,optional:!0});if(t instanceof Fn)this.control=t.control,this.#t=t.control.valueChanges.subscribe(e=>{(t.model!==e||t.viewModel!==e)&&t.viewToModelUpdate(e)});else if(t instanceof $e)this.control=t.control;else if(t instanceof as){let e=this.injector.get(vt).control;this.control=e.controls[t.name]}else this.control=new ze,this.#e=this.injector.get(Ts,null,{self:!0,optional:!0}),this.#e&&this.bindFormField(this.#e);this.updateValidators(),this.updateDisabled()}ngOnDestroy(){this.#t?.unsubscribe()}registerOnChange(t){this.onChange=e=>{t(e),this.change.emit(e)}}registerOnTouched(t){this.onTouched=t}writeValue(t){}isRequired(){return this.#a()||this.control.hasValidator(oe.required)||this.control.hasValidator($c.requiredNotBlank)}reportErrors(t){this.#i?.set(t)}bindFormField(t){this.#i=qi(this.injector,()=>Gc(R(null),{parse:r=>({error:Zc(r)}),format:()=>null}));let e=null,n=this.control.value,a=null;this.control.addValidators(()=>e),this.#t=this.control.valueChanges.subscribe(r=>{a&&!Kc(r,n)&&!Kc(r,W(a))&&a.set(r)}),en(()=>{let r=t.state(),o=r.value(),s=r.disabled(),l=r.touched(),u=r.required(),y=Pr(t.errors());W(()=>{e=y,a=r.controlValue,this.#a.set(u),s!==this.control.disabled&&(s?this.control.disable({emitEvent:!1}):this.control.enable({emitEvent:!1})),n=o,this.control.setValue(o,{emitEvent:!1}),l?this.control.markAsTouched():this.control.markAsUntouched(),this.#n.markForCheck()})},{injector:this.injector})}updateValidators(){let t=this.required();t?this.control.addValidators(oe.required):t===!1&&this.control.removeValidators(oe.required)}updateDisabled(){setTimeout(()=>{let t=this.disabledState();t?this.control.disable():t===!1&&this.control.enable(),this.#n.markForCheck()})}static{this.\u0275fac=function(e){return new(e||i)(te(q))}}static{this.\u0275dir=P({type:i,inputs:{errorMessageMap:[1,"errorMessageMap"],required:[1,"required"],disabled:[1,"disabled"]},outputs:{change:"change"},features:[me]})}};var Fs=class{_box;_destroyed=new G;_resizeSubject=new G;_resizeObserver;_elementObservables=new Map;constructor(t){this._box=t,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new Pl(e=>{let n=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),n.unsubscribe(),this._elementObservables.delete(t)}}).pipe(Pe(e=>e.some(n=>n.target===t)),zl({bufferSize:1,refCount:!0}),ht(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},Qc=(()=>{class i{_cleanupErrorListener;_observers=new Map;_ngZone=d(be);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,n){let a=n?.box||"content-box";return this._observers.has(a)||this._observers.set(a,new Fs(a)),this._observers.get(a).observe(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var Qf=["notch"],Xf=["matFormFieldNotchedOutline",""],Jf=["*"],Xc=["iconPrefixContainer"],Jc=["textPrefixContainer"],eu=["iconSuffixContainer"],tu=["textSuffixContainer"],eg=["textField"],tg=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],ng=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function ig(i,t){i&1&&v(0,"span",21)}function ag(i,t){if(i&1&&(p(0,"label",20),H(1,1),_(2,ig,1,0,"span",21),h()),i&2){let e=m(2);f("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),V("for",e._control.disableAutomaticLabeling?null:e._control.id),c(2),b(!e.hideRequiredMarker&&e._control.required?2:-1)}}function rg(i,t){if(i&1&&_(0,ag,3,5,"label",20),i&2){let e=m();b(e._hasFloatingLabel()?0:-1)}}function og(i,t){i&1&&v(0,"div",7)}function sg(i,t){}function lg(i,t){if(i&1&&xe(0,sg,0,0,"ng-template",13),i&2){m(2);let e=We(1);f("ngTemplateOutlet",e)}}function dg(i,t){if(i&1&&(p(0,"div",9),_(1,lg,1,1,null,13),h()),i&2){let e=m();f("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),c(),b(e._forceDisplayInfixLabel()?-1:1)}}function cg(i,t){i&1&&(p(0,"div",10,2),H(2,2),h())}function ug(i,t){i&1&&(p(0,"div",11,3),H(2,3),h())}function mg(i,t){}function pg(i,t){if(i&1&&xe(0,mg,0,0,"ng-template",13),i&2){m();let e=We(1);f("ngTemplateOutlet",e)}}function hg(i,t){i&1&&(p(0,"div",14,4),H(2,4),h())}function fg(i,t){i&1&&(p(0,"div",15,5),H(2,5),h())}function gg(i,t){i&1&&v(0,"div",16)}function _g(i,t){i&1&&(p(0,"div",18),H(1,6),h())}function bg(i,t){if(i&1&&(p(0,"mat-hint",22),k(1),h()),i&2){let e=m(2);f("id",e._hintLabelId),c(),ee(e.hintLabel)}}function vg(i,t){if(i&1&&(p(0,"div",19),_(1,bg,2,2,"mat-hint",22),H(2,7),v(3,"div",23),H(4,8),h()),i&2){let e=m();c(),b(e.hintLabel?1:-1)}}var gi=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["mat-label"]]})}return i})(),lu=new E("MatError"),Rr=(()=>{class i{id=d(Te).getId("mat-mdc-error-");constructor(){}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(n,a){n&2&&Ve("id",a.id)},inputs:{id:"id"},features:[ne([{provide:lu,useExisting:i}])]})}return i})(),_i=(()=>{class i{align="start";id=d(Te).getId("mat-mdc-hint-");static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(n,a){n&2&&(Ve("id",a.id),V("align",null),M("mat-mdc-form-field-hint-end",a.align==="end"))},inputs:{align:"align",id:"id"}})}return i})(),yg=new E("MatPrefix");var du=new E("MatSuffix"),Nr=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[ne([{provide:du,useExisting:i}])]})}return i})(),cu=new E("FloatingLabelParent"),nu=(()=>{class i{_elementRef=d(z);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=d(Qc);_ngZone=d(be);_parent=d(cu);_resizeSubscription=new de;constructor(){}ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Cg(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(n,a){n&2&&M("mdc-floating-label--float-above",a.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return i})();function Cg(i){let t=i;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let n=e.scrollWidth;return e.remove(),n}var iu="mdc-line-ripple--active",Vr="mdc-line-ripple--deactivating",au=(()=>{class i{_elementRef=d(z);_cleanupTransitionEnd;constructor(){let e=d(be),n=d(we);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=n.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Vr),e.add(iu)}deactivate(){this._elementRef.nativeElement.classList.add(Vr)}_handleTransitionEnd=e=>{let n=this._elementRef.nativeElement.classList,a=n.contains(Vr);e.propertyName==="opacity"&&a&&n.remove(iu,Vr)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return i})(),ru=(()=>{class i{_elementRef=d(z);_ngZone=d(be);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,n=e.querySelector(".mdc-floating-label");n?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(n.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>n.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let n=this._notch.nativeElement;!this.open||!e?n.style.width="":n.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(n,a){if(n&1&&Oe(Qf,5),n&2){let r;B(r=j())&&(a._notch=r.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(n,a){n&2&&M("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},attrs:Xf,ngContentSelectors:Jf,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(n,a){n&1&&(he(),ke(0,"div",1),ce(1,"div",2,0),H(3),pe(),ke(4,"div",3))},encapsulation:2,changeDetection:0})}return i})(),Lr=(()=>{class i{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i})}return i})();var fa=new E("MatFormField"),xg=new E("MAT_FORM_FIELD_DEFAULT_OPTIONS"),ou="fill",Dg="auto",su="fixed",Mg="translateY(-50%)",ga=(()=>{class i{_elementRef=d(z);_changeDetectorRef=d(ie);_platform=d(Vt);_idGenerator=d(Te);_ngZone=d(be);_defaults=d(xg,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=kt("iconPrefixContainer");_textPrefixContainerSignal=kt("textPrefixContainer");_iconSuffixContainerSignal=kt("iconSuffixContainer");_textSuffixContainerSignal=kt("textSuffixContainer");_prefixSuffixContainers=w(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=ed(gi);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Wt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||Dg}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let n=e||this._defaults?.appearance||ou;this._appearanceSignal.set(n)}_appearanceSignal=R(ou);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||su}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||su}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new G;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Me();constructor(){let e=this._defaults,n=d(Ke);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),en(()=>this._currentDirection=n.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=w(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let n=this._control,a="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(a+e.controlType),n.controlType&&this._elementRef.nativeElement.classList.add(a+n.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=n.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=n.stateChanges.pipe(Le([void 0,void 0]),tt(()=>[n.errorState,n.userAriaDescribedBy]),Bl(),Pe(([[r,o],[s,l]])=>r!==s||o!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),n.ngControl&&n.ngControl.valueChanges&&(this._valueChanges=n.ngControl.valueChanges.pipe(ht(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),He(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){Ua({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=w(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let n=this._control?this._control.ngControl:null;return n&&n[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let r=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,o=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;r?e.push(r.id):this._hintLabel&&e.push(this._hintLabelId),o&&e.push(o.id)}else this._errorChildren&&e.push(...this._errorChildren.map(r=>r.id));let n=this._control.describedByIds,a;if(n){let r=this._describedByIds||e;a=e.concat(n.filter(o=>o&&!r.includes(o)))}else a=e;this._control.setDescribedByIds(a),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,n=this._textPrefixContainer?.nativeElement,a=this._iconSuffixContainer?.nativeElement,r=this._textSuffixContainer?.nativeElement,o=e?.getBoundingClientRect().width??0,s=n?.getBoundingClientRect().width??0,l=a?.getBoundingClientRect().width??0,u=r?.getBoundingClientRect().width??0,y=this._currentDirection==="rtl"?"-1":"1",A=`${o+s}px`,S=`calc(${y} * (${A} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,le=`var(--mat-mdc-form-field-label-transform, ${Mg} translateX(${S}))`,ye=o+s+l+u;return[le,ye]}_writeOutlinedLabelStyles(e){if(e!==null){let[n,a]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=n),a!==null&&this._notchedOutline?._setMaxWidth(a)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let n=e.getRootNode();return n&&n!==e}return document.documentElement.contains(e)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-form-field"]],contentQueries:function(n,a,r){if(n&1&&(Zl(r,a._labelChild,gi,5),nn(r,Lr,5)(r,yg,5)(r,du,5)(r,lu,5)(r,_i,5)),n&2){wn();let o;B(o=j())&&(a._formFieldControl=o.first),B(o=j())&&(a._prefixChildren=o),B(o=j())&&(a._suffixChildren=o),B(o=j())&&(a._errorChildren=o),B(o=j())&&(a._hintChildren=o)}},viewQuery:function(n,a){if(n&1&&(Un(a._iconPrefixContainerSignal,Xc,5)(a._textPrefixContainerSignal,Jc,5)(a._iconSuffixContainerSignal,eu,5)(a._textSuffixContainerSignal,tu,5),Oe(eg,5)(Xc,5)(Jc,5)(eu,5)(tu,5)(nu,5)(ru,5)(au,5)),n&2){wn(4);let r;B(r=j())&&(a._textField=r.first),B(r=j())&&(a._iconPrefixContainer=r.first),B(r=j())&&(a._textPrefixContainer=r.first),B(r=j())&&(a._iconSuffixContainer=r.first),B(r=j())&&(a._textSuffixContainer=r.first),B(r=j())&&(a._floatingLabel=r.first),B(r=j())&&(a._notchedOutline=r.first),B(r=j())&&(a._lineRipple=r.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(n,a){n&2&&M("mat-mdc-form-field-label-always-float",a._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",a._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",a._hasIconSuffix)("mat-form-field-invalid",a._control.errorState)("mat-form-field-disabled",a._control.disabled)("mat-form-field-autofilled",a._control.autofilled)("mat-form-field-appearance-fill",a.appearance=="fill")("mat-form-field-appearance-outline",a.appearance=="outline")("mat-form-field-hide-placeholder",a._hasFloatingLabel()&&!a._shouldLabelFloat())("mat-primary",a.color!=="accent"&&a.color!=="warn")("mat-accent",a.color==="accent")("mat-warn",a.color==="warn")("ng-untouched",a._shouldForward("untouched"))("ng-touched",a._shouldForward("touched"))("ng-pristine",a._shouldForward("pristine"))("ng-dirty",a._shouldForward("dirty"))("ng-valid",a._shouldForward("valid"))("ng-invalid",a._shouldForward("invalid"))("ng-pending",a._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[ne([{provide:fa,useExisting:i},{provide:cu,useExisting:i}])],ngContentSelectors:ng,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(n,a){if(n&1&&(he(tg),xe(0,rg,1,1,"ng-template",null,0,Ht),p(2,"div",6,1),F("click",function(o){return a._control.onContainerClick(o)}),_(4,og,1,0,"div",7),p(5,"div",8),_(6,dg,2,2,"div",9),_(7,cg,3,0,"div",10),_(8,ug,3,0,"div",11),p(9,"div",12),_(10,pg,1,1,null,13),H(11),h(),_(12,hg,3,0,"div",14),_(13,fg,3,0,"div",15),h(),_(14,gg,1,0,"div",16),h(),p(15,"div",17),_(16,_g,2,0,"div",18)(17,vg,5,1,"div",19),h()),n&2){let r;c(2),M("mdc-text-field--filled",!a._hasOutline())("mdc-text-field--outlined",a._hasOutline())("mdc-text-field--no-label",!a._hasFloatingLabel())("mdc-text-field--disabled",a._control.disabled)("mdc-text-field--invalid",a._control.errorState),c(2),b(!a._hasOutline()&&!a._control.disabled?4:-1),c(2),b(a._hasOutline()?6:-1),c(),b(a._hasIconPrefix?7:-1),c(),b(a._hasTextPrefix?8:-1),c(2),b(!a._hasOutline()||a._forceDisplayInfixLabel()?10:-1),c(2),b(a._hasTextSuffix?12:-1),c(),b(a._hasIconSuffix?13:-1),c(),b(a._hasOutline()?-1:14),c(),M("mat-mdc-form-field-subscript-dynamic-size",a.subscriptSizing==="dynamic");let o=a._getSubscriptMessageType();c(),b((r=o)==="error"?16:r==="hint"?17:-1)}},dependencies:[nu,ru,an,au,_i],styles:[`.mdc-text-field {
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
`],encapsulation:2,changeDetection:0})}return i})();var St=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[pd,ga,ue]})}return i})();var mu=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({})}return i})();var pu=new E("MAT_INPUT_VALUE_ACCESSOR");var hu=(()=>{class i{isErrorState(e,n){return!!(e&&e.invalid&&(e.touched||n&&n.submitted))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var Br=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;constructor(t,e,n,a,r){this._defaultMatcher=t,this.ngControl=e,this._parentFormGroup=n,this._parentForm=a,this._stateChanges=r}updateErrorState(){let t=this.errorState,e=this._parentFormGroup||this._parentForm,n=this.matcher||this._defaultMatcher,a=this.ngControl?this.ngControl.control:null,r=n?.isErrorState(a,e)??!1;r!==t&&(this.errorState=r,this._stateChanges.next())}};var fu=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[St,St,mu,ue]})}return i})();var jr=class i{constructor(){this.errorKey=C(void 0);this.translateParams=C(void 0);this.errorMessageMap=C({})}getErrorMessageKey(t){return this.errorMessageMap()?.[t]||"ERRORS."+t}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-form-error"]],inputs:{errorKey:[1,"errorKey"],translateParams:[1,"translateParams"],errorMessageMap:[1,"errorMessageMap"]},decls:3,vars:4,consts:[["color","danger","icon","anomalie","decoration","small",1,"mt-1"],[3,"innerHTML"]],template:function(e,n){e&1&&(p(0,"vitamui-information-bloc",0),v(1,"mat-error",1),O(2,"translate"),h()),e&2&&(c(),f("innerHTML",Ft(2,1,n.getErrorMessageKey(n.errorKey()),n.translateParams()),Fa))},dependencies:[Rr,Je,ve],styles:["mat-error[_ngcontent-%COMP%]{color:inherit}mat-error[_ngcontent-%COMP%]:before{display:none}"]})}};function kg(i,t){if(i&1&&v(0,"vitamui-form-error",0),i&2){let e=t.$implicit,n=m(2);f("errorMessageMap",n.errorMessageMap())("errorKey",e)("translateParams",n.errors[e])}}function Og(i,t){if(i&1&&Se(0,kg,1,3,"vitamui-form-error",0,it),i&2){let e=m();Ae(e.Object.keys(e.errors))}}var bn=class i{constructor(){this.control=C(void 0);this.field=C(void 0);this.errorMessageMap=C({});this.Object=Object}get touched(){let t=this.field();return t?t().touched():!!this.control()?.touched}get errors(){let t=this.field();return t?Pr(t().errors())??{}:g(g({},this.control().warnings),this.control().errors)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-form-errors"]],inputs:{control:[1,"control"],field:[1,"field"],errorMessageMap:[1,"errorMessageMap"]},decls:1,vars:1,consts:[[3,"errorMessageMap","errorKey","translateParams"]],template:function(e,n){e&1&&_(0,Og,2,0),e&2&&b(n.touched?0:-1)},dependencies:[St,jr],encapsulation:2})}};var Eg=["determinateSpinner"];function Sg(i,t){if(i&1&&(ft(),p(0,"svg",11),v(1,"circle",12),h()),i&2){let e=m();V("viewBox",e._viewBox()),c(),wt("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),V("r",e._circleRadius())}}var Ag=new E("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:gu})}),gu=100,Ig=10,_u=(()=>{class i{_elementRef=d(z);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=d(Ag),n=Qa(),a=this._elementRef.nativeElement;this._noopAnimations=n==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=a.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&n==="reduced-motion"&&a.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=gu;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-Ig)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(n,a){if(n&1&&Oe(Eg,5),n&2){let r;B(r=j())&&(a._determinateCircle=r.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(n,a){n&2&&(V("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",a.mode==="determinate"?a.value:null)("mode",a.mode),fe("mat-"+a.color),wt("width",a.diameter,"px")("height",a.diameter,"px")("--mat-progress-spinner-size",a.diameter+"px")("--mat-progress-spinner-active-indicator-width",a.diameter+"px"),M("_mat-animation-noopable",a._noopAnimations)("mdc-circular-progress--indeterminate",a.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",_t],diameter:[2,"diameter","diameter",_t],strokeWidth:[2,"strokeWidth","strokeWidth",_t]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(n,a){if(n&1&&(xe(0,Sg,2,8,"ng-template",null,0,Ht),p(2,"div",2,1),ft(),p(4,"svg",3),v(5,"circle",4),h()(),Yi(),p(6,"div",5)(7,"div",6)(8,"div",7),Ra(9,8),h(),p(10,"div",9),Ra(11,8),h(),p(12,"div",10),Ra(13,8),h()()()),n&2){let r=We(1);c(4),V("viewBox",a._viewBox()),c(),wt("stroke-dasharray",a._strokeCircumference(),"px")("stroke-dashoffset",a._strokeDashOffset(),"px")("stroke-width",a._circleStrokeWidth(),"%"),V("r",a._circleRadius()),c(4),f("ngTemplateOutlet",r),c(2),f("ngTemplateOutlet",r),c(2),f("ngTemplateOutlet",r)}},dependencies:[an],styles:[`.mat-mdc-progress-spinner {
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
`],encapsulation:2,changeDetection:0})}return i})();var rw=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ue]})}return i})();function Tg(i,t){i&1&&(p(0,"span",9),k(1,"*"),h())}function Fg(i,t){if(i&1&&(p(0,"label"),k(1),_(2,Tg,2,0,"span",9),h()),i&2){let e=m(2);c(),De(" ",e.placeholder()," "),c(),b(e.isRequired()?2:-1)}}function Pg(i,t){if(i&1){let e=Ie();p(0,"input",10),F("blur",function(){Z(e);let a=m().$index,r=m();return K(r.onBlur(a))})("focus",function(){Z(e);let a=m().$index,r=m();return K(r.onFocus(a))})("ngModelChange",function(a){Z(e);let r=m().$index,o=m();return K(o.onValueChange(a,r))}),h()}if(i&2){let e=m().$implicit,n=m();f("type",n.type())("ngModel",e.value)("disabled",n.control.disabled)}}function Vg(i,t){if(i&1){let e=Ie();p(0,"div",7)(1,"textarea",11),F("blur",function(){Z(e);let a=m().$index,r=m();return K(r.onBlur(a))})("focus",function(){Z(e);let a=m().$index,r=m();return K(r.onFocus(a))})("ngModelChange",function(a){Z(e);let r=m().$index,o=m();return K(o.onValueChange(a,r))}),h()()}if(i&2){let e=m().$implicit,n=m();V("data-replicated-value",e.value),c(),f("ngModel",e.value)("disabled",n.control.disabled)}}function Rg(i,t){if(i&1){let e=Ie();p(0,"button",14),O(1,"translate"),F("click",function(){Z(e);let a=m(2).$index,r=m();return K(r.removeInput(a))}),v(2,"i",15),h()}if(i&2){let e=m(3);f("vitamuiTooltip",T(1,2,e.removeTooltipKey()))("outline",!0)}}function Ng(i,t){if(i&1){let e=Ie();p(0,"button",16),O(1,"translate"),F("click",function(){Z(e);let a=m(3);return K(a.addInput())}),v(2,"i",17),h()}if(i&2){let e=m(2).$implicit,n=m();f("disabled",n.isEmpty(e.value))("vitamuiTooltip",T(1,3,n.addTooltipKey()))("outline",!0)}}function Lg(i,t){if(i&1&&(p(0,"div"),_(1,Rg,3,4,"button",12),_(2,Ng,3,5,"button",13),h()),i&2){let e=m(),n=e.$implicit,a=e.$index,r=e.$count,o=m();M("hgap-1",!o.textarea())("gap-1",o.textarea()),c(),b(o.items.length>1?1:-1),c(),b(a===r-1&&(a===o.focused||!o.isEmpty(n.value))?2:-1)}}function Bg(i,t){if(i&1&&(p(0,"div",4)(1,"div",5),_(2,Fg,3,2,"label"),_(3,Pg,1,3,"input",6),_(4,Vg,2,3,"div",7),_(5,Lg,3,6,"div",8),h()()),i&2){let e=t.$index,n=m();M("first",e===0)("vitamui-focused",e===n.focused),c(),M("first",e===0),c(),b(e===0?2:-1),c(),b(n.textarea()?-1:3),c(),b(n.textarea()?4:-1),c(),b(!n.control.disabled&&n.multiple()?5:-1)}}var jg={provide:st,useExisting:Be(()=>Zt),multi:!0},Zt=class i extends fi{constructor(){let e=d(q);super(e);this.elRef=d(z);this.placeholder=C(void 0);this.autofocus=C(void 0);this.multiple=C(!1);this.textarea=C(!1);this.addTooltipKey=C("INPUT.ADD_TOOLTIP");this.removeTooltipKey=C("INPUT.REMOVE_TOOLTIP");this.type=C("text");this.items=[{id:0,value:""}];this.Validators=oe}get isDisabled(){return this.control.disabled}get labelFloat(){return!!this.items&&!this.isEmpty(this.items[0]?.value)}onClick(e){let n=e;if(!["INPUT","TEXTAREA","BUTTON","I"].includes(n.tagName)){let a=n.querySelector("input, textarea");a?a.focus():this.elRef.nativeElement.querySelector("input:first-of-type, textarea:first-of-type").focus()}}writeValue(e){this.items=(Array.isArray(e)?e&&e.length?e:[""]:[e||""]).map((n,a)=>({id:a,value:n.toString()}))}addInput(){let e=this.items.length-1;this.items.push({id:this.items[e].id+1,value:""}),setTimeout(()=>this.elRef.nativeElement.querySelectorAll("input, textarea")[e+1].focus())}removeInput(e){this.items.splice(e,1),this.onChange(this.items.map(n=>n.value).filter(n=>!this.isEmpty(n)))}onValueChange(e,n){this.items[n].value=e,this.onChange(this.multiple()?this.items.map(a=>a.value).filter(a=>!!a):this.items[0].value)}onFocus(e){this.focused=e}onBlur(e){this.focused=null;let n=this.items.length>1;this.isEmpty(this.items[e].value)&&n&&this.removeInput(e),this.onTouched()}isEmpty(e){return!e?.toString().replace(/\s/g,"")}trackBy(e,n){return n.id}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-input"]],hostVars:6,hostBindings:function(n,a){n&1&&F("click",function(o){return a.onClick(o.target)}),n&2&&M("textarea",a.textarea())("disabled",a.isDisabled)("vitamui-float",a.labelFloat)},inputs:{placeholder:[1,"placeholder"],autofocus:[1,"autofocus"],multiple:[1,"multiple"],textarea:[1,"textarea"],addTooltipKey:[1,"addTooltipKey"],removeTooltipKey:[1,"removeTooltipKey"],type:[1,"type"]},features:[ne([jg]),X],decls:5,vars:2,consts:[[1,"form-field"],[1,"item",3,"first","vitamui-focused"],["diameter","25"],[3,"control","errorMessageMap"],[1,"item"],[1,"vitamui-input"],[3,"type","ngModel","disabled"],[1,"grow-wrap"],[3,"hgap-1","gap-1"],[1,"required-marker"],[3,"blur","focus","ngModelChange","type","ngModel","disabled"],["rows","3","onInput","parentNode.dataset.replicatedValue = value",3,"blur","focus","ngModelChange","ngModel","disabled"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall","remove",3,"vitamuiTooltip","outline"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall",3,"disabled","vitamuiTooltip","outline"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall","remove",3,"click","vitamuiTooltip","outline"],[1,"vitamui-icon","vitamui-icon-remove"],["type","button","vitamuiTooltipPosition","LEFT",1,"btn","btn-circle","link","primary","xsmall",3,"click","disabled","vitamuiTooltip","outline"],[1,"material-icons","vitamui-icon","vitamui-icon-add"]],template:function(n,a){n&1&&(p(0,"div",0),Se(1,Bg,6,10,"div",1,a.trackBy,!0),v(3,"mat-spinner",2),h(),v(4,"vitamui-form-errors",3)),n&2&&(c(),Ae(a.items),c(3),f("control",a.control)("errorMessageMap",a.errorMessageMap()))},dependencies:[un,li,qe,Fn,Ed,bn,_u,ve],styles:['mat-spinner[_ngcontent-%COMP%]{display:none;position:absolute;right:15px;top:18px}.ng-pending[_nghost-%COMP%]   mat-spinner[_ngcontent-%COMP%]{display:block}.ng-pending[_nghost-%COMP%]   .vitamui-input[_ngcontent-%COMP%]{padding-right:50px}.form-field[_ngcontent-%COMP%]{position:relative;box-shadow:0 0 1px rgba(var(--vitamui-grey-600-rgb),1),0 1px 2px rgba(var(--vitamui-grey-900-rgb),.4);cursor:text;border-radius:5px;border:solid 1px transparent;background-color:#fff;display:flex;flex-direction:column}.disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]{background-color:var(--vitamui-grey-200)}.disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .disabled[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{color:var(--vitamui-grey-700)!important}.textarea[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   .vitamui-input[_ngcontent-%COMP%]{height:100%!important;min-height:92px!important;align-items:flex-end}.textarea[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   .vitamui-input.first[_ngcontent-%COMP%]{min-height:108px!important}.textarea[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{top:29px}.focused[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%], .form-field[_ngcontent-%COMP%]:focus-within{border:solid 1px var(--vitamui-primary);box-shadow:none!important}.ng-invalid.ng-touched[_nghost-%COMP%]   .form-field[_ngcontent-%COMP%]{border:1px solid var(--vitamui-red);box-shadow:none!important}input[_ngcontent-%COMP%]{margin-top:0!important}.vitamui-input[_ngcontent-%COMP%]:not(.first)   input[_ngcontent-%COMP%]{padding-top:0!important}.vitamui-input[_ngcontent-%COMP%]{height:44px!important;border-radius:0!important;background-color:transparent!important;box-shadow:none!important;border:none}.vitamui-input.first[_ngcontent-%COMP%]{height:58px!important}button.remove[_ngcontent-%COMP%]{display:none}.textarea[_nghost-%COMP%]   button.remove[_ngcontent-%COMP%]{display:block;visibility:hidden}.vitamui-input[_ngcontent-%COMP%]:hover   button.remove[_ngcontent-%COMP%]{display:block;visibility:visible}.vitamui-input[_ngcontent-%COMP%]{border:none!important}label[_ngcontent-%COMP%]{-webkit-user-select:none;user-select:none;cursor:text;position:absolute;line-height:0;font-size:14px;top:50%}.item[_ngcontent-%COMP%]{border-top:1px solid var(--vitamui-grey-300)}.item.first[_ngcontent-%COMP%]{border-top:none}textarea[_ngcontent-%COMP%]{padding:0}.grow-wrap[_ngcontent-%COMP%]{display:grid;width:100%}.first[_ngcontent-%COMP%]   .grow-wrap[_ngcontent-%COMP%]{margin-top:16px}.grow-wrap[_ngcontent-%COMP%]:after{content:attr(data-replicated-value) " ";white-space:pre-wrap;visibility:hidden}.grow-wrap[_ngcontent-%COMP%] > textarea[_ngcontent-%COMP%]{resize:none;overflow:hidden}.grow-wrap[_ngcontent-%COMP%] > textarea[_ngcontent-%COMP%], .grow-wrap[_ngcontent-%COMP%]:after{line-height:24px;height:100%;max-height:240px;overflow-y:auto;margin-top:0;grid-area:1/1/2/2}']})}};function zg(i,t){if(i&1&&(p(0,"vitamui-information-bloc",1),k(1),O(2,"translate"),h()),i&2){let e=m();c(),ee(T(2,1,e.hint()))}}var bi=class i{constructor(){this.control=C.required();this.label=C(void 0);this.hint=C(void 0);this.required=C(!1)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-input"]],inputs:{control:[1,"control"],label:[1,"label"],hint:[1,"hint"],required:[1,"required"]},decls:4,vars:8,consts:[[1,"w-100",3,"formControl","placeholder","required"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){e&1&&(v(0,"vitamui-input",0),O(1,"translate"),O(2,"empty"),_(3,zg,3,3,"vitamui-information-bloc",1)),e&2&&(f("formControl",n.control())("placeholder",T(2,6,T(1,4,n.label())))("required",n.required()),c(3),b(n.hint()&&n.control().valid?3:-1))},dependencies:[Je,on,Zt,Xe,qe,lt,$e,Qe,ve],encapsulation:2})}};function Hg(i,t){if(i&1&&(p(0,"vitamui-information-bloc",1),k(1),O(2,"translate"),h()),i&2){let e=m();c(),ee(T(2,1,e.hint()))}}var vi=class i{constructor(){this.control=C.required();this.label=C(void 0);this.hint=C(void 0);this.required=C(!1)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-textarea"]],inputs:{control:[1,"control"],label:[1,"label"],hint:[1,"hint"],required:[1,"required"]},decls:4,vars:9,consts:[[1,"w-100",3,"textarea","formControl","placeholder","required"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){e&1&&(v(0,"vitamui-input",0),O(1,"translate"),O(2,"empty"),_(3,Hg,3,3,"vitamui-information-bloc",1)),e&2&&(f("textarea",!0)("formControl",n.control())("placeholder",T(2,7,T(1,5,n.label())))("required",n.required()),c(3),b(n.hint()&&n.control().valid?3:-1))},dependencies:[Je,on,Xe,qe,lt,$e,Zt,Qe,ve],encapsulation:2})}};var _a=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new G;constructor(t=!1,e,n=!0,a){this._multiple=t,this._emitChanges=n,this.compareWith=a,e&&e.length&&(t?e.forEach(r=>this._markSelected(r)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){this._verifyValueAssignment(t),t.forEach(n=>this._markSelected(n));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}deselect(...t){this._verifyValueAssignment(t),t.forEach(n=>this._unmarkSelected(n));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}setSelection(...t){this._verifyValueAssignment(t);let e=this.selected,n=new Set(t.map(r=>this._getConcreteValue(r)));t.forEach(r=>this._markSelected(r)),e.filter(r=>!n.has(this._getConcreteValue(r,n))).forEach(r=>this._unmarkSelected(r));let a=this._hasQueuedChanges();return this._emitChangeEvent(),a}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let n of e)if(this.compareWith(t,n))return n;return t}else return t}};var Wg=(()=>{class i{_listeners=[];notify(e,n){for(let a of this._listeners)a(e,n)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(n=>e!==n)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var bu=class{applyChanges(t,e,n,a,r){t.forEachOperation((o,s,l)=>{let u,y;if(o.previousIndex==null){let A=n(o,s,l);u=e.createEmbeddedView(A.templateRef,A.context,A.index),y=Ya.INSERTED}else l==null?(e.remove(s),y=Ya.REMOVED):(u=e.get(s),e.move(u,l),y=Ya.MOVED);r&&r({context:u?.context,operation:y,record:o})})}detach(){}};var vu=(()=>{class i{_animationsDisabled=Me();state="unchecked";disabled=!1;appearance="full";constructor(){}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(n,a){n&2&&M("mat-pseudo-checkbox-indeterminate",a.state==="indeterminate")("mat-pseudo-checkbox-checked",a.state==="checked")("mat-pseudo-checkbox-disabled",a.disabled)("mat-pseudo-checkbox-minimal",a.appearance==="minimal")("mat-pseudo-checkbox-full",a.appearance==="full")("_mat-animation-noopable",a._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(n,a){},styles:[`.mat-pseudo-checkbox {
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
`],encapsulation:2,changeDetection:0})}return i})();var Ug=["text"],qg=[[["mat-icon"]],"*"],Yg=["mat-icon","*"];function Gg(i,t){if(i&1&&v(0,"mat-pseudo-checkbox",1),i&2){let e=m();f("disabled",e.disabled)("state",e.selected?"checked":"unchecked")}}function $g(i,t){if(i&1&&v(0,"mat-pseudo-checkbox",3),i&2){let e=m();f("disabled",e.disabled)}}function Zg(i,t){if(i&1&&(p(0,"span",4),k(1),h()),i&2){let e=m();c(),De("(",e.group.label,")")}}var Rs=new E("MAT_OPTION_PARENT_COMPONENT"),Ns=new E("MatOptgroup");var Vs=class{source;isUserInput;constructor(t,e=!1){this.source=t,this.isUserInput=e}},yi=(()=>{class i{_element=d(z);_changeDetectorRef=d(ie);_parent=d(Rs,{optional:!0});group=d(Ns,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=d(Te).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=R(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new I;_text;_stateChanges=new G;constructor(){let e=d(at);e.load(ln),e.load(ti),this._signalDisableRipple=!!this._parent&&$l(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,n){let a=this._getHostElement();typeof a.focus=="function"&&a.focus(n)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!Fe(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Vs(this,e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-option"]],viewQuery:function(n,a){if(n&1&&Oe(Ug,7),n&2){let r;B(r=j())&&(a._text=r.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(n,a){n&1&&F("click",function(){return a._selectViaInteraction()})("keydown",function(o){return a._handleKeydown(o)}),n&2&&(Ve("id",a.id),V("aria-selected",a.selected)("aria-disabled",a.disabled.toString()),M("mdc-list-item--selected",a.selected)("mat-mdc-option-multiple",a.multiple)("mat-mdc-option-active",a.active)("mdc-list-item--disabled",a.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",J]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:Yg,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(n,a){n&1&&(he(qg),_(0,Gg,1,2,"mat-pseudo-checkbox",1),H(1),p(2,"span",2,0),H(4,1),h(),_(5,$g,1,1,"mat-pseudo-checkbox",3),_(6,Zg,2,1,"span",4),v(7,"div",5)),n&2&&(b(a.multiple?0:-1),c(5),b(!a.multiple&&a.selected&&!a.hideSingleSelectionIndicator?5:-1),c(),b(a.group&&a.group._inert?6:-1),c(),f("matRippleTrigger",a._getHostElement())("matRippleDisabled",a.disabled||a.disableRipple))},dependencies:[vu,nr],styles:[`.mat-mdc-option {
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
`],encapsulation:2,changeDetection:0})}return i})();function yu(i,t,e){if(e.length){let n=t.toArray(),a=e.toArray(),r=0;for(let o=0;o<i+1;o++)n[o].group&&n[o].group===a[r]&&r++;return r}return 0}function Cu(i,t,e,n){return i<e?i:i+t>e+n?Math.max(0,i-n+t):e}var xu=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ue]})}return i})();var Ls=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ii,xu,yi,ue]})}return i})();var Qg=["trigger"],Xg=["panel"],Jg=[[["mat-select-trigger"]],"*"],e_=["mat-select-trigger","*"];function t_(i,t){if(i&1&&(p(0,"span",4),k(1),h()),i&2){let e=m();c(),ee(e.placeholder)}}function n_(i,t){i&1&&H(0)}function i_(i,t){if(i&1&&(p(0,"span",11),k(1),h()),i&2){let e=m(2);c(),ee(e.triggerValue)}}function a_(i,t){if(i&1&&(p(0,"span",5),_(1,n_,1,0)(2,i_,2,1,"span",11),h()),i&2){let e=m();c(),b(e.customTrigger?1:2)}}function r_(i,t){if(i&1){let e=Ie();p(0,"div",12,1),F("keydown",function(a){Z(e);let r=m();return K(r._handleKeydown(a))}),H(2,1),h()}if(i&2){let e=m();fe(e.panelClass),M("mat-select-panel-animations-enabled",!e._animationsDisabled)("mat-primary",(e._parentFormField==null?null:e._parentFormField.color)==="primary")("mat-accent",(e._parentFormField==null?null:e._parentFormField.color)==="accent")("mat-warn",(e._parentFormField==null?null:e._parentFormField.color)==="warn")("mat-undefined",!(e._parentFormField!=null&&e._parentFormField.color)),V("id",e.id+"-panel")("aria-multiselectable",e.multiple)("aria-label",e.ariaLabel||null)("aria-labelledby",e._getPanelAriaLabelledby())}}var o_=new E("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let i=d(q);return()=>Qn(i)}}),s_=new E("MAT_SELECT_CONFIG"),Du=new E("MatSelectTrigger"),Bs=class{source;value;constructor(t,e){this.source=t,this.value=e}},Mu=(()=>{class i{_viewportRuler=d(Eo);_changeDetectorRef=d(ie);_elementRef=d(z);_dir=d(Ke,{optional:!0});_idGenerator=d(Te);_renderer=d(we);_parentFormField=d(fa,{optional:!0});ngControl=d(Ue,{self:!0,optional:!0});_liveAnnouncer=d(_d);_defaultOptions=d(s_,{optional:!0});_animationsDisabled=Me();_popoverLocation;_initialized=new G;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let n=this.options.toArray()[e];if(n){let a=this.panel.nativeElement,r=yu(e,this.options,this.optionGroups),o=n._getHostElement();e===0&&r===1?a.scrollTop=0:a.scrollTop=Cu(o.offsetTop,o.offsetHeight,a.scrollTop,a.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Bs(this,e)}_scrollStrategyFactory=d(o_);_panelOpen=!1;_compareWith=(e,n)=>e===n;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new G;_errorStateTracker;stateChanges=new G;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=R(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(oe.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=zn(()=>{let e=this.options;return e?e.changes.pipe(Le(e),Jt(()=>He(...e.map(n=>n.onSelectionChange)))):this._initialized.pipe(Jt(()=>this.optionSelectionChanges))});openedChange=new I;_openedStream=this.openedChange.pipe(Pe(e=>e),tt(()=>{}));_closedStream=this.openedChange.pipe(Pe(e=>!e),tt(()=>{}));selectionChange=new I;valueChange=new I;constructor(){let e=d(hu),n=d(xr,{optional:!0}),a=d(Dr,{optional:!0}),r=d(new qn("tabindex"),{optional:!0}),o=d(ud,{optional:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Br(e,this.ngControl,a,n,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=r==null?0:parseInt(r)||0,this._popoverLocation=o?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new _a(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(ht(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(ht(this._destroy)).subscribe(e=>{e.added.forEach(n=>n.select()),e.removed.forEach(n=>n.deselect())}),this.options.changes.pipe(Le(null),ht(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),n=this.ngControl;if(e!==this._triggerAriaLabelledBy){let a=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?a.setAttribute("aria-labelledby",e):a.removeAttribute("aria-labelledby")}n&&(this._previousControl!==n.control&&(this._previousControl!==void 0&&n.disabled!==null&&n.disabled!==this.disabled&&(this.disabled=n.disabled),this._previousControl=n.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete(),this._clearFromModal()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._applyModalPanelOwnership(),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Ze(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}_trackedModal=null;_applyModalPanelOwnership(){let e=this._elementRef.nativeElement.closest('body > .cdk-overlay-container [aria-modal="true"]');if(!e)return;let n=`${this.id}-panel`;this._trackedModal&&To(this._trackedModal,"aria-owns",n),Cd(e,"aria-owns",n),this._trackedModal=e}_clearFromModal(){if(!this._trackedModal)return;let e=`${this.id}-panel`;To(this._trackedModal,"aria-owns",e),this._trackedModal=null}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{n(),clearTimeout(a),this._cleanupDetach=void 0};let e=this.panel.nativeElement,n=this._renderer.listen(e,"animationend",r=>{r.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),a=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(n=>n.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let n=e.keyCode,a=n===40||n===38||n===37||n===39,r=n===13||n===32,o=this._keyManager;if(!o.isTyping()&&r&&!Fe(e)||(this.multiple||e.altKey)&&a)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;o.onKeydown(e);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let n=this._keyManager,a=e.keyCode,r=a===40||a===38,o=n.isTyping();if(r&&e.altKey)e.preventDefault(),this.close();else if(!o&&(a===13||a===32)&&n.activeItem&&!Fe(e))e.preventDefault(),n.activeItem._selectViaInteraction();else if(!o&&this._multiple&&a===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=n.activeItemIndex;n.onKeydown(e),this._multiple&&r&&e.shiftKey&&n.activeItem&&n.activeItemIndex!==s&&n.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!Fe(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(n=>n.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(n=>this._selectOptionByValue(n)),this._sortValues();else{let n=this._selectOptionByValue(e);n?this._keyManager.updateActiveItem(n):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let n=this.options.find(a=>{if(this._selectionModel.isSelected(a))return!1;try{return(a.value!=null||this.canSelectNullableOptions)&&this._compareWith(a.value,e)}catch{return!1}});return n&&this._selectionModel.select(n),n}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof So?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new vd(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=He(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(ht(e)).subscribe(n=>{this._onSelect(n.source,n.isUserInput),n.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),He(...this.options.map(n=>n._stateChanges)).pipe(ht(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,n){let a=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(a!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),n&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),n&&this.focus())),a!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((n,a)=>this.sortComparator?this.sortComparator(n,a,e):e.indexOf(n)-e.indexOf(a)),this.stateChanges.next()}}_propagateChanges(e){let n;this.multiple?n=this.selected.map(a=>a.value):n=this.selected?this.selected.value:e,this._value=n,this.valueChange.emit(n),this._onChange(n),this.selectionChange.emit(this._getChangeEvent(n)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let n=0;n<this.options.length;n++)if(!this.options.get(n).disabled){e=n;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,n=e?e+" ":"";return this.ariaLabelledby?n+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute("aria-describedby",e.join(" ")):n.removeAttribute("aria-describedby")}onContainerClick(e){let n=Gn(e);n&&(n.tagName==="MAT-OPTION"||n.classList.contains("cdk-overlay-backdrop")||n.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-select"]],contentQueries:function(n,a,r){if(n&1&&nn(r,Du,5)(r,yi,5)(r,Ns,5),n&2){let o;B(o=j())&&(a.customTrigger=o.first),B(o=j())&&(a.options=o),B(o=j())&&(a.optionGroups=o)}},viewQuery:function(n,a){if(n&1&&Oe(Qg,5)(Xg,5)(Ao,5),n&2){let r;B(r=j())&&(a.trigger=r.first),B(r=j())&&(a.panel=r.first),B(r=j())&&(a._overlayDir=r.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(n,a){n&1&&F("keydown",function(o){return a._handleKeydown(o)})("focus",function(){return a._onFocus()})("blur",function(){return a._onBlur()}),n&2&&(V("id",a.id)("tabindex",a.disabled?-1:a.tabIndex)("aria-controls",a.panelOpen?a.id+"-panel":null)("aria-expanded",a.panelOpen)("aria-label",a.ariaLabel||null)("aria-required",a.required.toString())("aria-disabled",a.disabled.toString())("aria-invalid",a.errorState)("aria-activedescendant",a._getAriaActiveDescendant()),M("mat-mdc-select-disabled",a.disabled)("mat-mdc-select-invalid",a.errorState)("mat-mdc-select-required",a.required)("mat-mdc-select-empty",a.empty)("mat-mdc-select-multiple",a.multiple)("mat-select-open",a.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",J],disableRipple:[2,"disableRipple","disableRipple",J],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:_t(e)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",J],placeholder:"placeholder",required:[2,"required","required",J],multiple:[2,"multiple","multiple",J],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",J],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",_t],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",J]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[ne([{provide:Lr,useExisting:i},{provide:Rs,useExisting:i}]),me],ngContentSelectors:e_,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(n,a){if(n&1&&(he(Jg),p(0,"div",2,0),F("click",function(){return a.open()}),p(3,"div",3),_(4,t_,2,1,"span",4)(5,a_,3,1,"span",5),h(),p(6,"div",6)(7,"div",7),ft(),p(8,"svg",8),v(9,"path",9),h()()()(),xe(10,r_,3,16,"ng-template",10),F("detach",function(){return a.close()})("backdropClick",function(){return a.close()})("overlayKeydown",function(o){return a._handleOverlayKeydown(o)})),n&2){let r=We(1);c(3),V("id",a._valueId),c(),b(a.empty?4:5),c(6),f("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",a._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",a._scrollStrategy)("cdkConnectedOverlayOrigin",a._preferredOverlayOrigin||r)("cdkConnectedOverlayPositions",a._positions)("cdkConnectedOverlayWidth",a._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",a._popoverLocation)}},dependencies:[So,Ao],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2,changeDetection:0})}return i})(),G1=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["mat-select-trigger"]],features:[ne([{provide:Du,useExisting:i}])]})}return i})(),wu=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[Rt,Ls,ue,$n,St,Ls]})}return i})();function d_(i,t){if(i&1&&(p(0,"mat-option",2),k(1),h()),i&2){let e=t.$implicit;f("value",e),c(),De(" ",e," ")}}function c_(i,t){if(i&1&&(p(0,"vitamui-information-bloc",5),k(1),O(2,"translate"),h()),i&2){let e=m();c(),ee(T(2,1,e.hint()))}}var Ci=class i{constructor(){this.control=C.required();this.options=C([]);this.multiple=C(!1);this.required=C(!1);this.label=C(void 0);this.hint=C(void 0)}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-select"]],inputs:{control:[1,"control"],options:[1,"options"],multiple:[1,"multiple"],required:[1,"required"],label:[1,"label"],hint:[1,"hint"]},decls:15,vars:9,consts:[[1,"mb-4","w-100","vitamui-mat-select"],["panelClass","vitamui-mat-select",3,"formControl","multiple"],[3,"value"],[1,"select-arrow"],[1,"material-icons"],["color","neutral","icon","info","decoration","small",1,"mt-1"],[3,"control"]],template:function(e,n){e&1&&(p(0,"mat-form-field",0)(1,"mat-label"),k(2),O(3,"translate"),O(4,"empty"),h(),p(5,"mat-select",1),Se(6,d_,2,2,"mat-option",2,it),h(),p(8,"div",3)(9,"i",4),k(10,"keyboard_arrow_up"),h(),p(11,"i",4),k(12,"keyboard_arrow_down"),h()()(),_(13,c_,3,3,"vitamui-information-bloc",5),v(14,"vitamui-form-errors",6)),e&2&&(c(2),ee(T(4,7,T(3,5,n.label()))),c(3),f("formControl",n.control())("multiple",n.multiple()),c(),Ae(n.options()),c(7),b(n.hint()&&n.control().valid?13:-1),c(),f("control",n.control()))},dependencies:[Xe,qe,$e,Je,on,St,ga,gi,wu,Mu,yi,bn,ve,Qe],encapsulation:2})}};var sk=new E("MAT_DATE_LOCALE",{providedIn:"root",factory:()=>d(Xl)}),xi="Method not implemented",dt=class{locale;_localeChanges=new G;localeChanges=this._localeChanges;setTime(t,e,n,a){throw new Error(xi)}getHours(t){throw new Error(xi)}getMinutes(t){throw new Error(xi)}getSeconds(t){throw new Error(xi)}parseTime(t,e){throw new Error(xi)}addSeconds(t,e){throw new Error(xi)}getValidDateOrNull(t){return this.isDateInstance(t)&&this.isValid(t)?t:null}deserialize(t){return t==null||this.isDateInstance(t)&&this.isValid(t)?t:this.invalid()}setLocale(t){this.locale=t,this._localeChanges.next()}compareDate(t,e){return this.getYear(t)-this.getYear(e)||this.getMonth(t)-this.getMonth(e)||this.getDate(t)-this.getDate(e)}compareTime(t,e){return this.getHours(t)-this.getHours(e)||this.getMinutes(t)-this.getMinutes(e)||this.getSeconds(t)-this.getSeconds(e)}sameDate(t,e){if(t&&e){let n=this.isValid(t),a=this.isValid(e);return n&&a?!this.compareDate(t,e):n==a}return t==e}sameTime(t,e){if(t&&e){let n=this.isValid(t),a=this.isValid(e);return n&&a?!this.compareTime(t,e):n==a}return t==e}clampDate(t,e,n){return e&&this.compareDate(t,e)<0?e:n&&this.compareDate(t,n)>0?n:t}},Di=new E("mat-date-formats");var u_=["mat-calendar-body",""];function m_(i,t){return this._trackRow(t)}var Tu=(i,t)=>t.id;function p_(i,t){if(i&1&&(ce(0,"tr",0)(1,"td",3),k(2),pe()()),i&2){let e=m();c(),wt("padding-top",e._cellPadding)("padding-bottom",e._cellPadding),V("colspan",e.numCols),c(),De(" ",e.label," ")}}function h_(i,t){if(i&1&&(ce(0,"td",3),k(1),pe()),i&2){let e=m(2);wt("padding-top",e._cellPadding)("padding-bottom",e._cellPadding),V("colspan",e._firstRowOffset),c(),De(" ",e._firstRowOffset>=e.labelMinRequiredCells?e.label:""," ")}}function f_(i,t){if(i&1){let e=Ie();ce(0,"td",6)(1,"button",7),Na("click",function(a){let r=Z(e).$implicit,o=m(2);return K(o._cellClicked(r,a))})("focus",function(a){let r=Z(e).$implicit,o=m(2);return K(o._emitActiveDateChange(r,a))}),ce(2,"span",8),k(3),pe(),ke(4,"span",9),pe()()}if(i&2){let e=t.$implicit,n=t.$index,a=m().$index,r=m();wt("width",r._cellWidth)("padding-top",r._cellPadding)("padding-bottom",r._cellPadding),V("data-mat-row",a)("data-mat-col",n),c(),fe(e.cssClasses),M("mat-calendar-body-disabled",!e.enabled)("mat-calendar-body-active",r._isActiveCell(a,n))("mat-calendar-body-range-start",r._isRangeStart(e.compareValue))("mat-calendar-body-range-end",r._isRangeEnd(e.compareValue))("mat-calendar-body-in-range",r._isInRange(e.compareValue))("mat-calendar-body-comparison-bridge-start",r._isComparisonBridgeStart(e.compareValue,a,n))("mat-calendar-body-comparison-bridge-end",r._isComparisonBridgeEnd(e.compareValue,a,n))("mat-calendar-body-comparison-start",r._isComparisonStart(e.compareValue))("mat-calendar-body-comparison-end",r._isComparisonEnd(e.compareValue))("mat-calendar-body-in-comparison-range",r._isInComparisonRange(e.compareValue))("mat-calendar-body-preview-start",r._isPreviewStart(e.compareValue))("mat-calendar-body-preview-end",r._isPreviewEnd(e.compareValue))("mat-calendar-body-in-preview",r._isInPreview(e.compareValue)),Ve("tabIndex",r._isActiveCell(a,n)?0:-1),V("aria-label",e.ariaLabel)("aria-disabled",!e.enabled||null)("aria-pressed",r._isSelected(e.compareValue))("aria-current",r.todayValue===e.compareValue?"date":null)("aria-describedby",r._getDescribedby(e.compareValue)),c(),M("mat-calendar-body-selected",r._isSelected(e.compareValue))("mat-calendar-body-comparison-identical",r._isComparisonIdentical(e.compareValue))("mat-calendar-body-today",r.todayValue===e.compareValue),c(),De(" ",e.displayValue," ")}}function g_(i,t){if(i&1&&(ce(0,"tr",1),_(1,h_,2,6,"td",4),Se(2,f_,5,49,"td",5,Tu),pe()),i&2){let e=t.$implicit,n=t.$index,a=m();c(),b(n===0&&a._firstRowOffset?1:-1),c(),Ae(e)}}function __(i,t){if(i&1&&(p(0,"th",2)(1,"span",6),k(2),h(),p(3,"span",3),k(4),h()()),i&2){let e=t.$implicit;c(2),ee(e.long),c(2),ee(e.narrow)}}var b_=["*"];function v_(i,t){}function y_(i,t){if(i&1){let e=Ie();p(0,"mat-month-view",4),ja("activeDateChange",function(a){Z(e);let r=m();return Ba(r.activeDate,a)||(r.activeDate=a),K(a)}),F("_userSelection",function(a){Z(e);let r=m();return K(r._dateSelected(a))})("dragStarted",function(a){Z(e);let r=m();return K(r._dragStarted(a))})("dragEnded",function(a){Z(e);let r=m();return K(r._dragEnded(a))}),h()}if(i&2){let e=m();La("activeDate",e.activeDate),f("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)("comparisonStart",e.comparisonStart)("comparisonEnd",e.comparisonEnd)("startDateAccessibleName",e.startDateAccessibleName)("endDateAccessibleName",e.endDateAccessibleName)("activeDrag",e._activeDrag)}}function C_(i,t){if(i&1){let e=Ie();p(0,"mat-year-view",5),ja("activeDateChange",function(a){Z(e);let r=m();return Ba(r.activeDate,a)||(r.activeDate=a),K(a)}),F("monthSelected",function(a){Z(e);let r=m();return K(r._monthSelectedInYearView(a))})("selectedChange",function(a){Z(e);let r=m();return K(r._goToDateInView(a,"month"))}),h()}if(i&2){let e=m();La("activeDate",e.activeDate),f("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)}}function x_(i,t){if(i&1){let e=Ie();p(0,"mat-multi-year-view",6),ja("activeDateChange",function(a){Z(e);let r=m();return Ba(r.activeDate,a)||(r.activeDate=a),K(a)}),F("yearSelected",function(a){Z(e);let r=m();return K(r._yearSelectedInMultiYearView(a))})("selectedChange",function(a){Z(e);let r=m();return K(r._goToDateInView(a,"year"))}),h()}if(i&2){let e=m();La("activeDate",e.activeDate),f("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)}}function D_(i,t){}var M_=["button"],w_=[[["","matDatepickerToggleIcon",""]]],k_=["[matDatepickerToggleIcon]"];function O_(i,t){i&1&&(ft(),p(0,"svg",2),v(1,"path",3),h())}var ki=(()=>{class i{changes=new G;calendarLabel="Calendar";openCalendarLabel="Open calendar";closeCalendarLabel="Close calendar";prevMonthLabel="Previous month";nextMonthLabel="Next month";prevYearLabel="Previous year";nextYearLabel="Next year";prevMultiYearLabel="Previous 24 years";nextMultiYearLabel="Next 24 years";switchToMonthViewLabel="Choose date";switchToMultiYearViewLabel="Choose month and year";startDateLabel="Start date";endDateLabel="End date";comparisonDateLabel="Comparison range";formatYearRange(e,n){return`${e} \u2013 ${n}`}formatYearRangeLabel(e,n){return`${e} to ${n}`}static \u0275fac=function(n){return new(n||i)};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),E_=0,va=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=E_++;cssClasses;constructor(t,e,n,a,r,o=t,s){this.value=t,this.displayValue=e,this.ariaLabel=n,this.enabled=a,this.compareValue=o,this.rawValue=s,this.cssClasses=r instanceof Set?Array.from(r):r}},S_={passive:!1,capture:!0},zr={passive:!0,capture:!0},ku={passive:!0},wi=(()=>{class i{_elementRef=d(z);_ngZone=d(be);_platform=d(Vt);_intl=d(ki);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new I;previewChange=new I;activeDateChange=new I;dragStarted=new I;dragEnded=new I;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=d(q);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=d(we),n=d(Te);this._startDateLabelId=n.getId("mat-calendar-body-start-"),this._endDateLabelId=n.getId("mat-calendar-body-end-"),this._comparisonStartDateLabelId=n.getId("mat-calendar-body-comparison-start-"),this._comparisonEndDateLabelId=n.getId("mat-calendar-body-comparison-end-"),d(at).load(ln),this._ngZone.runOutsideAngular(()=>{let a=this._elementRef.nativeElement,r=[e.listen(a,"touchmove",this._touchmoveHandler,S_),e.listen(a,"mouseenter",this._enterHandler,zr),e.listen(a,"focus",this._enterHandler,zr),e.listen(a,"mouseleave",this._leaveHandler,zr),e.listen(a,"blur",this._leaveHandler,zr),e.listen(a,"mousedown",this._mousedownHandler,ku),e.listen(a,"touchstart",this._mousedownHandler,ku)];this._platform.isBrowser&&r.push(e.listen("window","mouseup",this._mouseupHandler),e.listen("window","touchend",this._touchendHandler)),this._eventCleanups=r})}_cellClicked(e,n){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:n})}_emitActiveDateChange(e,n){e.enabled&&this.activeDateChange.emit({value:e.value,event:n})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let n=e.numCols,{rows:a,numCols:r}=this;(e.rows||n)&&(this._firstRowOffset=a&&a.length&&a[0].length?r-a[0].length:0),(e.cellAspectRatio||n||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/r}%`),(n||!this._cellWidth)&&(this._cellWidth=`${100/r}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,n){let a=e*this.numCols+n;return e&&(a-=this._firstRowOffset),a==this.activeCell}_focusActiveCell(e=!0){tn(()=>{setTimeout(()=>{let n=this._elementRef.nativeElement.querySelector(".mat-calendar-body-active");n&&(e||(this._skipNextFocus=!0),n.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return Hs(e,this.startValue,this.endValue)}_isRangeEnd(e){return Ws(e,this.startValue,this.endValue)}_isInRange(e){return Us(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return Hs(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,n,a){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let r=this.rows[n][a-1];if(!r){let o=this.rows[n-1];r=o&&o[o.length-1]}return r&&!this._isRangeEnd(r.compareValue)}_isComparisonBridgeEnd(e,n,a){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let r=this.rows[n][a+1];if(!r){let o=this.rows[n+1];r=o&&o[0]}return r&&!this._isRangeStart(r.compareValue)}_isComparisonEnd(e){return Ws(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Us(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return Hs(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return Ws(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Us(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type==="focus"){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let n=this._getCellFromElement(e.target);n&&this._ngZone.run(()=>this.previewChange.emit({value:n.enabled?n:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let n=Ou(e),a=n?this._getCellFromElement(n):null;n!==e.target&&(this._didDragSinceMouseDown=!0),zs(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:a?.enabled?a:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!=="blur"&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let n=e.target&&this._getCellFromElement(e.target);!n||!this._isInRange(n.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:n.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let n=zs(e.target);if(!n){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}n.closest(".mat-calendar-body")===this._elementRef.nativeElement&&this._ngZone.run(()=>{let a=this._getCellFromElement(n);this.dragEnded.emit({value:a?.rawValue??null,event:e})})};_touchendHandler=e=>{let n=Ou(e);n&&this._mouseupHandler({target:n})};_getCellFromElement(e){let n=zs(e);if(n){let a=n.getAttribute("data-mat-row"),r=n.getAttribute("data-mat-col");if(a&&r)return this.rows[parseInt(a)]?.[parseInt(r)]||null}return null}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["","mat-calendar-body",""]],hostAttrs:[1,"mat-calendar-body"],inputs:{label:"label",rows:"rows",todayValue:"todayValue",startValue:"startValue",endValue:"endValue",labelMinRequiredCells:"labelMinRequiredCells",numCols:"numCols",activeCell:"activeCell",isRange:"isRange",cellAspectRatio:"cellAspectRatio",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",previewStart:"previewStart",previewEnd:"previewEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedValueChange:"selectedValueChange",previewChange:"previewChange",activeDateChange:"activeDateChange",dragStarted:"dragStarted",dragEnded:"dragEnded"},exportAs:["matCalendarBody"],features:[me],attrs:u_,decls:11,vars:11,consts:[["aria-hidden","true"],["role","row"],[1,"mat-calendar-body-hidden-label",3,"id"],[1,"mat-calendar-body-label"],[1,"mat-calendar-body-label",3,"paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container",3,"width","paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container"],["type","button",1,"mat-calendar-body-cell",3,"click","focus","tabindex"],[1,"mat-calendar-body-cell-content","mat-focus-indicator"],["aria-hidden","true",1,"mat-calendar-body-cell-preview"]],template:function(n,a){n&1&&(_(0,p_,3,6,"tr",0),Se(1,g_,4,1,"tr",1,m_,!0),ce(3,"span",2),k(4),pe(),ce(5,"span",2),k(6),pe(),ce(7,"span",2),k(8),pe(),ce(9,"span",2),k(10),pe()),n&2&&(b(a._firstRowOffset<a.labelMinRequiredCells?0:-1),c(),Ae(a.rows),c(2),Ve("id",a._startDateLabelId),c(),De(" ",a.startDateAccessibleName,`
`),c(),Ve("id",a._endDateLabelId),c(),De(" ",a.endDateAccessibleName,`
`),c(),Ve("id",a._comparisonStartDateLabelId),c(),kn(" ",a.comparisonDateAccessibleName," ",a.startDateAccessibleName,`
`),c(),Ve("id",a._comparisonEndDateLabelId),c(),kn(" ",a.comparisonDateAccessibleName," ",a.endDateAccessibleName,`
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
`],encapsulation:2,changeDetection:0})}return i})();function js(i){return i?.nodeName==="TD"}function zs(i){let t;return js(i)?t=i:js(i.parentNode)?t=i.parentNode:js(i.parentNode?.parentNode)&&(t=i.parentNode.parentNode),t?.getAttribute("data-mat-row")!=null?t:null}function Hs(i,t,e){return e!==null&&t!==e&&i<e&&i===t}function Ws(i,t,e){return t!==null&&t!==e&&i>=t&&i===e}function Us(i,t,e,n){return n&&t!==null&&e!==null&&t!==e&&i>=t&&i<=e}function Ou(i){let t=i.changedTouches[0];return document.elementFromPoint(t.clientX,t.clientY)}var yt=class{start;end;_disableStructuralEquivalency;constructor(t,e){this.start=t,this.end=e}},ya=(()=>{class i{selection;_adapter;_selectionChanged=new G;selectionChanged=this._selectionChanged;constructor(e,n){this.selection=e,this._adapter=n,this.selection=e}updateSelection(e,n){let a=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:n,oldValue:a})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static \u0275fac=function(n){Pa()};static \u0275prov=Ce({token:i,factory:i.\u0275fac})}return i})(),A_=(()=>{class i extends ya{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new i(this._adapter);return e.updateSelection(this.selection,this),e}static \u0275fac=function(n){return new(n||i)(Mn(dt))};static \u0275prov=Ce({token:i,factory:i.\u0275fac})}return i})();var Fu={provide:ya,useFactory:()=>d(ya,{optional:!0,skipSelf:!0})||new A_(d(dt))};var Pu=new E("MAT_DATE_RANGE_SELECTION_STRATEGY");var qs=7,I_=0,Eu=(()=>{class i{_changeDetectorRef=d(ie);_dateFormats=d(Di,{optional:!0});_dateAdapter=d(dt,{optional:!0});_dir=d(Ke,{optional:!0});_rangeStrategy=d(Pu,{optional:!0});_rerenderSubscription=de.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let n=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._hasSameMonthAndYear(n,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof yt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new I;_userSelection=new I;dragStarted=new I;dragEnded=new I;activeDateChange=new I;_matCalendarBody;_monthLabel=R("");_weeks=R([]);_firstWeekOffset=R(0);_rangeStart=R(null);_rangeEnd=R(null);_comparisonRangeStart=R(null);_comparisonRangeEnd=R(null);_previewStart=R(null);_previewEnd=R(null);_isRange=R(!1);_todayDate=R(null);_weekdays=R([]);constructor(){d(at).load(ti),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnChanges(e){let n=e.comparisonStart||e.comparisonEnd;n&&!n.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let n=e.value,a=this._getDateFromDayOfMonth(n),r,o;this._selected instanceof yt?(r=this._getDateInCurrentMonth(this._selected.start),o=this._getDateInCurrentMonth(this._selected.end)):r=o=this._getDateInCurrentMonth(this._selected),(r!==n||o!==n)&&this.selectedChange.emit(a),this._userSelection.emit({value:a,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let n=e.value,a=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(n),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let n=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!Fe(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(n,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames("short")[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((qs+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%qs),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:n}){if(this._rangeStrategy){let a=n?n.rawValue:null,r=this._rangeStrategy.createPreview(a,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(r.start)),this._previewEnd.set(this._getCellCompareValue(r.end)),this.activeDrag&&a){let o=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,a,e);o&&(this._previewStart.set(this._getCellCompareValue(o.start)),this._previewEnd.set(this._getCellCompareValue(o.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let n=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:n??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),n=this._dateAdapter.getDayOfWeekNames("narrow"),r=this._dateAdapter.getDayOfWeekNames("long").map((o,s)=>({long:o,narrow:n[s],id:I_++}));this._weekdays.set(r.slice(e).concat(r.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),n=this._dateAdapter.getDateNames(),a=[[]];for(let r=0,o=this._firstWeekOffset();r<e;r++,o++){o==qs&&(a.push([]),o=0);let s=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),r+1),l=this._shouldEnableDate(s),u=this._dateAdapter.format(s,this._dateFormats.display.dateA11yLabel),y=this.dateClass?this.dateClass(s,"month"):void 0;a[a.length-1].push(new va(r+1,n[r],u,l,y,this._getCellCompareValue(s),s))}this._weeks.set(a)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,n){return!!(e&&n&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(n)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(n))}_getCellCompareValue(e){if(e){let n=this._dateAdapter.getYear(e),a=this._dateAdapter.getMonth(e),r=this._dateAdapter.getDate(e);return new Date(n,a,r).getTime()}return null}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setRanges(e){e instanceof yt?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-month-view"]],viewQuery:function(n,a){if(n&1&&Oe(wi,5),n&2){let r;B(r=j())&&(a._matCalendarBody=r.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName",activeDrag:"activeDrag"},outputs:{selectedChange:"selectedChange",_userSelection:"_userSelection",dragStarted:"dragStarted",dragEnded:"dragEnded",activeDateChange:"activeDateChange"},exportAs:["matMonthView"],features:[me],decls:8,vars:14,consts:[["role","grid",1,"mat-calendar-table"],[1,"mat-calendar-table-header"],["scope","col"],["aria-hidden","true"],["colspan","7",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","previewChange","dragStarted","dragEnded","keyup","keydown","label","rows","todayValue","startValue","endValue","comparisonStart","comparisonEnd","previewStart","previewEnd","isRange","labelMinRequiredCells","activeCell","startDateAccessibleName","endDateAccessibleName"],[1,"cdk-visually-hidden"]],template:function(n,a){n&1&&(p(0,"table",0)(1,"thead",1)(2,"tr"),Se(3,__,5,2,"th",2,Tu),h(),p(5,"tr",3),v(6,"th",4),h()(),p(7,"tbody",5),F("selectedValueChange",function(o){return a._dateSelected(o)})("activeDateChange",function(o){return a._updateActiveDate(o)})("previewChange",function(o){return a._previewChanged(o)})("dragStarted",function(o){return a.dragStarted.emit(o)})("dragEnded",function(o){return a._dragEnded(o)})("keyup",function(o){return a._handleCalendarBodyKeyup(o)})("keydown",function(o){return a._handleCalendarBodyKeydown(o)}),h()()),n&2&&(c(3),Ae(a._weekdays()),c(4),f("label",a._monthLabel())("rows",a._weeks())("todayValue",a._todayDate())("startValue",a._rangeStart())("endValue",a._rangeEnd())("comparisonStart",a._comparisonRangeStart())("comparisonEnd",a._comparisonRangeEnd())("previewStart",a._previewStart())("previewEnd",a._previewEnd())("isRange",a._isRange())("labelMinRequiredCells",3)("activeCell",a._dateAdapter.getDate(a.activeDate)-1)("startDateAccessibleName",a.startDateAccessibleName)("endDateAccessibleName",a.endDateAccessibleName))},dependencies:[wi],encapsulation:2,changeDetection:0})}return i})(),ct=24,Ys=4,Su=(()=>{class i{_changeDetectorRef=d(ie);_dateAdapter=d(dt,{optional:!0});_dir=d(Ke,{optional:!0});_rerenderSubscription=de.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let n=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),Vu(this._dateAdapter,n,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof yt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new I;yearSelected=new I;activeDateChange=new I;_matCalendarBody;_years=R([]);_todayYear=R(0);_selectedYear=R(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let n=this._dateAdapter.getYear(this._activeDate)-ba(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),a=[];for(let r=0,o=[];r<ct;r++)o.push(n+r),o.length==Ys&&(a.push(o.map(s=>this._createCellForYear(s))),o=[]);this._years.set(a),this._changeDetectorRef.markForCheck()}_yearSelected(e){let n=e.value,a=this._dateAdapter.createDate(n,0,1),r=this._getDateFromYear(n);this.yearSelected.emit(a),this.selectedChange.emit(r)}_updateActiveDate(e){let n=e.value,a=this._activeDate;this.activeDate=this._getDateFromYear(n),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let n=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Ys);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Ys);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-ba(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,ct-ba(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-ct*10:-ct);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?ct*10:ct);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(n,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return ba(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let n=this._dateAdapter.getMonth(this.activeDate),a=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,n,1));return this._dateAdapter.createDate(e,n,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForYear(e){let n=this._dateAdapter.createDate(e,0,1),a=this._dateAdapter.getYearName(n),r=this.dateClass?this.dateClass(n,"multi-year"):void 0;return new va(e,a,a,this._shouldEnableYear(e),r)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let n=this._dateAdapter.createDate(e,0,1);for(let a=n;this._dateAdapter.getYear(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof yt){let n=e.start||e.end;n&&this._selectedYear.set(this._dateAdapter.getYear(n))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-multi-year-view"]],viewQuery:function(n,a){if(n&1&&Oe(wi,5),n&2){let r;B(r=j())&&(a._matCalendarBody=r.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",activeDateChange:"activeDateChange"},exportAs:["matMultiYearView"],decls:5,vars:7,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","rows","todayValue","startValue","endValue","numCols","cellAspectRatio","activeCell"]],template:function(n,a){n&1&&(p(0,"table",0)(1,"thead",1)(2,"tr"),v(3,"th",2),h()(),p(4,"tbody",3),F("selectedValueChange",function(o){return a._yearSelected(o)})("activeDateChange",function(o){return a._updateActiveDate(o)})("keyup",function(o){return a._handleCalendarBodyKeyup(o)})("keydown",function(o){return a._handleCalendarBodyKeydown(o)}),h()()),n&2&&(c(4),f("rows",a._years())("todayValue",a._todayYear())("startValue",a._selectedYear())("endValue",a._selectedYear())("numCols",4)("cellAspectRatio",4/7)("activeCell",a._getActiveCell()))},dependencies:[wi],encapsulation:2,changeDetection:0})}return i})();function Vu(i,t,e,n,a){let r=i.getYear(t),o=i.getYear(e),s=Ru(i,n,a);return Math.floor((r-s)/ct)===Math.floor((o-s)/ct)}function ba(i,t,e,n){let a=i.getYear(t);return T_(a-Ru(i,e,n),ct)}function Ru(i,t,e){let n=0;return e?n=i.getYear(e)-ct+1:t&&(n=i.getYear(t)),n}function T_(i,t){return(i%t+t)%t}var Au=(()=>{class i{_changeDetectorRef=d(ie);_dateFormats=d(Di,{optional:!0});_dateAdapter=d(dt,{optional:!0});_dir=d(Ke,{optional:!0});_rerenderSubscription=de.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let n=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._dateAdapter.getYear(n)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof yt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new I;monthSelected=new I;activeDateChange=new I;_matCalendarBody;_months=R([]);_yearLabel=R("");_todayMonth=R(null);_selectedMonth=R(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let n=e.value,a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),n,1);this.monthSelected.emit(a);let r=this._getDateFromMonth(n);this.selectedChange.emit(r)}_updateActiveDate(e){let n=e.value,a=this._activeDate;this.activeDate=this._getDateFromMonth(n),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let n=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(n,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames("short");this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(n=>n.map(a=>this._createCellForMonth(a,e[a])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let n=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.getNumDaysInMonth(n);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForMonth(e,n){let a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),r=this._dateAdapter.format(a,this._dateFormats.display.monthYearA11yLabel),o=this.dateClass?this.dateClass(a,"year"):void 0;return new va(e,n.toLocaleUpperCase(),r,this._shouldEnableMonth(e),o)}_shouldEnableMonth(e){let n=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(n,e)||this._isYearAndMonthBeforeMinDate(n,e))return!1;if(!this.dateFilter)return!0;let a=this._dateAdapter.createDate(n,e,1);for(let r=a;this._dateAdapter.getMonth(r)==e;r=this._dateAdapter.addCalendarDays(r,1))if(this.dateFilter(r))return!0;return!1}_isYearAndMonthAfterMaxDate(e,n){if(this.maxDate){let a=this._dateAdapter.getYear(this.maxDate),r=this._dateAdapter.getMonth(this.maxDate);return e>a||e===a&&n>r}return!1}_isYearAndMonthBeforeMinDate(e,n){if(this.minDate){let a=this._dateAdapter.getYear(this.minDate),r=this._dateAdapter.getMonth(this.minDate);return e<a||e===a&&n<r}return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedMonth(e){e instanceof yt?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-year-view"]],viewQuery:function(n,a){if(n&1&&Oe(wi,5),n&2){let r;B(r=j())&&(a._matCalendarBody=r.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",monthSelected:"monthSelected",activeDateChange:"activeDateChange"},exportAs:["matYearView"],decls:5,vars:9,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","label","rows","todayValue","startValue","endValue","labelMinRequiredCells","numCols","cellAspectRatio","activeCell"]],template:function(n,a){n&1&&(p(0,"table",0)(1,"thead",1)(2,"tr"),v(3,"th",2),h()(),p(4,"tbody",3),F("selectedValueChange",function(o){return a._monthSelected(o)})("activeDateChange",function(o){return a._updateActiveDate(o)})("keyup",function(o){return a._handleCalendarBodyKeyup(o)})("keydown",function(o){return a._handleCalendarBodyKeydown(o)}),h()()),n&2&&(c(4),f("label",a._yearLabel())("rows",a._months())("todayValue",a._todayMonth())("startValue",a._selectedMonth())("endValue",a._selectedMonth())("labelMinRequiredCells",2)("numCols",4)("cellAspectRatio",4/7)("activeCell",a._dateAdapter.getMonth(a.activeDate)))},dependencies:[wi],encapsulation:2,changeDetection:0})}return i})(),Nu=(()=>{class i{_intl=d(ki);calendar=d(Gs);_dateAdapter=d(dt,{optional:!0});_dateFormats=d(Di,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){d(at).load(ti);let e=d(ie);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView=="month"?"multi-year":"month"}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?-1:-ct))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?1:ct))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,n=this._intl,a=this._dateAdapter;e.currentView==="month"?(this._periodButtonText=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=n.switchToMultiYearViewLabel,this._prevButtonLabel=n.prevMonthLabel,this._nextButtonLabel=n.nextMonthLabel):e.currentView==="year"?(this._periodButtonText=a.getYearName(e.activeDate),this._periodButtonDescription=a.getYearName(e.activeDate),this._periodButtonLabel=n.switchToMonthViewLabel,this._prevButtonLabel=n.prevYearLabel,this._nextButtonLabel=n.nextYearLabel):(this._periodButtonText=n.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=n.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=n.switchToMonthViewLabel,this._prevButtonLabel=n.prevMultiYearLabel,this._nextButtonLabel=n.nextMultiYearLabel)}_isSameView(e,n){return this.calendar.currentView=="month"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(n)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(n):this.calendar.currentView=="year"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(n):Vu(this._dateAdapter,e,n,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let n=this._dateAdapter.getYear(this.calendar.activeDate)-ba(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),a=n+ct-1,r=this._dateAdapter.getYearName(this._dateAdapter.createDate(n,0,1)),o=this._dateAdapter.getYearName(this._dateAdapter.createDate(a,0,1));return[r,o]}_periodButtonLabelId=d(Te).getId("mat-calendar-period-label-");static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-calendar-header"]],exportAs:["matCalendarHeader"],ngContentSelectors:b_,decls:17,vars:13,consts:[[1,"mat-calendar-header"],[1,"mat-calendar-controls"],["aria-live","polite",1,"cdk-visually-hidden",3,"id"],["matButton","","type","button",1,"mat-calendar-period-button",3,"click"],["aria-hidden","true"],["viewBox","0 0 10 5","focusable","false","aria-hidden","true",1,"mat-calendar-arrow"],["points","0,0 5,5 10,0"],[1,"mat-calendar-spacer"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-previous-button",3,"click","disabled","matTooltip"],["viewBox","0 0 24 24","focusable","false","aria-hidden","true"],["d","M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-next-button",3,"click","disabled","matTooltip"],["d","M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"]],template:function(n,a){n&1&&(he(),p(0,"div",0)(1,"div",1)(2,"span",2),k(3),h(),p(4,"button",3),F("click",function(){return a.currentPeriodClicked()}),p(5,"span",4),k(6),h(),ft(),p(7,"svg",5),v(8,"polygon",6),h()(),Yi(),v(9,"div",7),H(10),p(11,"button",8),F("click",function(){return a.previousClicked()}),ft(),p(12,"svg",9),v(13,"path",10),h()(),Yi(),p(14,"button",11),F("click",function(){return a.nextClicked()}),ft(),p(15,"svg",9),v(16,"path",12),h()()()()),n&2&&(c(2),f("id",a._periodButtonLabelId),c(),ee(a.periodButtonDescription),c(),V("aria-label",a.periodButtonLabel)("aria-describedby",a._periodButtonLabelId),c(2),ee(a.periodButtonText),c(),M("mat-calendar-invert",a.calendar.currentView!=="month"),c(4),f("disabled",!a.previousEnabled())("matTooltip",a.prevButtonLabel),V("aria-label",a.prevButtonLabel),c(3),f("disabled",!a.nextEnabled())("matTooltip",a.nextButtonLabel),V("aria-label",a.nextButtonLabel))},dependencies:[Wo,rr,Dd],encapsulation:2,changeDetection:0})}return i})(),Gs=(()=>{class i{_dateAdapter=d(dt,{optional:!0});_dateFormats=d(Di,{optional:!0});_changeDetectorRef=d(ie);_elementRef=d(z);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get selected(){return this._selected}set selected(e){e instanceof yt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new I;yearSelected=new I;monthSelected=new I;viewChanged=new I(!0);_userSelection=new I;_userDragDrop=new I;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let n=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),n&&(this.stateChanges.next(),this.viewChanged.emit(n))}_currentView;_activeDrag=null;stateChanges=new G;constructor(){this._intlChanges=d(ki).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new Zn(this.headerComponent||Nu),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let n=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,a=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,r=n||a||e.dateFilter;if(r&&!r.firstChange){let o=this._getCurrentViewComponent();o&&(this._elementRef.nativeElement.contains(En())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),o._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let n=e.value;(this.selected instanceof yt||n&&!this._dateAdapter.sameDate(n,this.selected))&&this.selectedChange.emit(n),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,n){this.activeDate=e,this.currentView=n}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-calendar"]],viewQuery:function(n,a){if(n&1&&Oe(Eu,5)(Au,5)(Su,5),n&2){let r;B(r=j())&&(a.monthView=r.first),B(r=j())&&(a.yearView=r.first),B(r=j())&&(a.multiYearView=r.first)}},hostAttrs:[1,"mat-calendar"],inputs:{headerComponent:"headerComponent",startAt:"startAt",startView:"startView",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",_userSelection:"_userSelection",_userDragDrop:"_userDragDrop"},exportAs:["matCalendar"],features:[ne([Fu]),me],decls:5,vars:2,consts:[[3,"cdkPortalOutlet"],["cdkMonitorSubtreeFocus","","tabindex","-1",1,"mat-calendar-content"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","_userSelection","dragStarted","dragEnded","activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDateChange","monthSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","yearSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"]],template:function(n,a){if(n&1&&(xe(0,v_,0,0,"ng-template",0),p(1,"div",1),_(2,y_,1,11,"mat-month-view",2)(3,C_,1,6,"mat-year-view",3)(4,x_,1,6,"mat-multi-year-view",3),h()),n&2){let r;f("cdkPortalOutlet",a._calendarHeaderPortal),c(2),b((r=a.currentView)==="month"?2:r==="year"?3:r==="multi-year"?4:-1)}},dependencies:[rn,md,Eu,Au,Su],styles:[`.mat-calendar {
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
`],encapsulation:2,changeDetection:0})}return i})(),F_=new E("mat-datepicker-scroll-strategy",{providedIn:"root",factory:()=>{let i=d(q);return()=>Qn(i)}}),Lu=(()=>{class i{_elementRef=d(z);_animationsDisabled=Me();_changeDetectorRef=d(ie);_globalModel=d(ya);_dateAdapter=d(dt);_ngZone=d(be);_rangeSelectionStrategy=d(Pu,{optional:!0});_stateChanges;_model;_eventCleanups;_animationFallback;_calendar;color;datepicker;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;_isAbove=!1;_animationDone=new G;_isAnimating=!1;_closeButtonText;_closeButtonFocused=!1;_actionsPortal=null;_dialogLabelId=null;constructor(){if(d(at).load(ti),this._closeButtonText=d(ki).closeCalendarLabel,!this._animationsDisabled){let e=this._elementRef.nativeElement,n=d(we);this._eventCleanups=this._ngZone.runOutsideAngular(()=>[n.listen(e,"animationstart",this._handleAnimationEvent),n.listen(e,"animationend",this._handleAnimationEvent),n.listen(e,"animationcancel",this._handleAnimationEvent)])}}ngAfterViewInit(){this._stateChanges=this.datepicker.stateChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()}),this._calendar.focusActiveCell()}ngOnDestroy(){clearTimeout(this._animationFallback),this._eventCleanups?.forEach(e=>e()),this._stateChanges?.unsubscribe(),this._animationDone.complete()}_handleUserSelection(e){let n=this._model.selection,a=e.value,r=n instanceof yt;if(r&&this._rangeSelectionStrategy){let o=this._rangeSelectionStrategy.selectionFinished(a,n,e.event);this._model.updateSelection(o,this)}else a&&(r||!this._dateAdapter.sameDate(a,n))&&this._model.add(a);(!this._model||this._model.isComplete())&&!this._actionsPortal&&this.datepicker.close()}_handleUserDragDrop(e){this._model.updateSelection(e.value,this)}_startExitAnimation(){this._elementRef.nativeElement.classList.add("mat-datepicker-content-exit"),this._animationsDisabled?this._animationDone.next():(clearTimeout(this._animationFallback),this._animationFallback=setTimeout(()=>{this._isAnimating||this._animationDone.next()},200))}_handleAnimationEvent=e=>{let n=this._elementRef.nativeElement;e.target!==n||!e.animationName.startsWith("_mat-datepicker-content")||(clearTimeout(this._animationFallback),this._isAnimating=e.type==="animationstart",n.classList.toggle("mat-datepicker-content-animating",this._isAnimating),this._isAnimating||this._animationDone.next())};_getSelected(){return this._model.selection}_applyPendingSelection(){this._model!==this._globalModel&&this._globalModel.updateSelection(this._model.selection,this)}_assignActions(e,n){this._model=e?this._globalModel.clone():this._globalModel,this._actionsPortal=e,n&&this._changeDetectorRef.detectChanges()}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-datepicker-content"]],viewQuery:function(n,a){if(n&1&&Oe(Gs,5),n&2){let r;B(r=j())&&(a._calendar=r.first)}},hostAttrs:[1,"mat-datepicker-content"],hostVars:6,hostBindings:function(n,a){n&2&&(fe(a.color?"mat-"+a.color:""),M("mat-datepicker-content-touch",a.datepicker.touchUi)("mat-datepicker-content-animations-enabled",!a._animationsDisabled))},inputs:{color:"color"},exportAs:["matDatepickerContent"],decls:5,vars:26,consts:[["cdkTrapFocus","","role","dialog",1,"mat-datepicker-content-container"],[3,"yearSelected","monthSelected","viewChanged","_userSelection","_userDragDrop","id","startAt","startView","minDate","maxDate","dateFilter","headerComponent","selected","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName"],[3,"cdkPortalOutlet"],["type","button","matButton","elevated",1,"mat-datepicker-close-button",3,"focus","blur","click","color"]],template:function(n,a){n&1&&(p(0,"div",0)(1,"mat-calendar",1),F("yearSelected",function(o){return a.datepicker._selectYear(o)})("monthSelected",function(o){return a.datepicker._selectMonth(o)})("viewChanged",function(o){return a.datepicker._viewChanged(o)})("_userSelection",function(o){return a._handleUserSelection(o)})("_userDragDrop",function(o){return a._handleUserDragDrop(o)}),h(),xe(2,D_,0,0,"ng-template",2),p(3,"button",3),F("focus",function(){return a._closeButtonFocused=!0})("blur",function(){return a._closeButtonFocused=!1})("click",function(){return a.datepicker.close()}),k(4),h()()),n&2&&(M("mat-datepicker-content-container-with-custom-header",a.datepicker.calendarHeaderComponent)("mat-datepicker-content-container-with-actions",a._actionsPortal),V("aria-modal",!0)("aria-labelledby",a._dialogLabelId??void 0),c(),fe(a.datepicker.panelClass),f("id",a.datepicker.id)("startAt",a.datepicker.startAt)("startView",a.datepicker.startView)("minDate",a.datepicker._getMinDate())("maxDate",a.datepicker._getMaxDate())("dateFilter",a.datepicker._getDateFilter())("headerComponent",a.datepicker.calendarHeaderComponent)("selected",a._getSelected())("dateClass",a.datepicker.dateClass)("comparisonStart",a.comparisonStart)("comparisonEnd",a.comparisonEnd)("startDateAccessibleName",a.startDateAccessibleName)("endDateAccessibleName",a.endDateAccessibleName),c(),f("cdkPortalOutlet",a._actionsPortal),c(),M("cdk-visually-hidden",!a._closeButtonFocused),f("color",a.color||"primary"),c(),ee(a._closeButtonText))},dependencies:[gd,Gs,rn,Wo],styles:[`@keyframes _mat-datepicker-content-dropdown-enter {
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
`],encapsulation:2,changeDetection:0})}return i})(),Iu=(()=>{class i{_injector=d(q);_viewContainerRef=d(Va);_dateAdapter=d(dt,{optional:!0});_dir=d(Ke,{optional:!0});_model=d(ya);_animationsDisabled=Me();_scrollStrategy=d(F_);_inputStateChanges=de.EMPTY;_document=d(nt);calendarHeaderComponent;get startAt(){return this._startAt||(this.datepickerInput?this.datepickerInput.getStartValue():null)}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get color(){return this._color||(this.datepickerInput?this.datepickerInput.getThemePalette():void 0)}set color(e){this._color=e}_color;touchUi=!1;get disabled(){return this._disabled===void 0&&this.datepickerInput?this.datepickerInput.disabled:!!this._disabled}set disabled(e){e!==this._disabled&&(this._disabled=e,this.stateChanges.next(void 0))}_disabled;xPosition="start";yPosition="below";restoreFocus=!0;yearSelected=new I;monthSelected=new I;viewChanged=new I(!0);dateClass;openedStream=new I;closedStream=new I;get panelClass(){return this._panelClass}set panelClass(e){this._panelClass=bd(e)}_panelClass;get opened(){return this._opened}set opened(e){e?this.open():this.close()}_opened=!1;id=d(Te).getId("mat-datepicker-");_getMinDate(){return this.datepickerInput&&this.datepickerInput.min}_getMaxDate(){return this.datepickerInput&&this.datepickerInput.max}_getDateFilter(){return this.datepickerInput&&this.datepickerInput.dateFilter}_overlayRef=null;_componentRef=null;_focusedElementBeforeOpen=null;_backdropHarnessClass=`${this.id}-backdrop`;_actionsPortal=null;datepickerInput;stateChanges=new G;_changeDetectorRef=d(ie);constructor(){this._dateAdapter,this._model.selectionChanged.subscribe(()=>{this._changeDetectorRef.markForCheck()})}ngOnChanges(e){let n=e.xPosition||e.yPosition;if(n&&!n.firstChange&&this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;a instanceof cd&&(this._setConnectedPositions(a),this.opened&&this._overlayRef.updatePosition())}this.stateChanges.next(void 0)}ngOnDestroy(){this._destroyOverlay(),this.close(),this._inputStateChanges.unsubscribe(),this.stateChanges.complete()}select(e){this._model.add(e)}_selectYear(e){this.yearSelected.emit(e)}_selectMonth(e){this.monthSelected.emit(e)}_viewChanged(e){this.viewChanged.emit(e)}registerInput(e){return this.datepickerInput,this._inputStateChanges.unsubscribe(),this.datepickerInput=e,this._inputStateChanges=e.stateChanges.subscribe(()=>this.stateChanges.next(void 0)),this._model}registerActions(e){this._actionsPortal,this._actionsPortal=e,this._componentRef?.instance._assignActions(e,!0)}removeActions(e){e===this._actionsPortal&&(this._actionsPortal=null,this._componentRef?.instance._assignActions(null,!0))}open(){this._opened||this.disabled||this._componentRef?.instance._isAnimating||(this.datepickerInput,this._focusedElementBeforeOpen=En(),this._openOverlay(),this._opened=!0,this.openedStream.emit())}close(){if(!this._opened||this._componentRef?.instance._isAnimating)return;let e=this.restoreFocus&&this._focusedElementBeforeOpen&&typeof this._focusedElementBeforeOpen.focus=="function",n=()=>{this._opened&&(this._opened=!1,this.closedStream.emit())};if(this._componentRef){let{instance:a,location:r}=this._componentRef;a._animationDone.pipe(Ze(1)).subscribe(()=>{let o=this._document.activeElement;e&&(!o||o===this._document.activeElement||r.nativeElement.contains(o))&&this._focusedElementBeforeOpen.focus(),this._focusedElementBeforeOpen=null,this._destroyOverlay()}),a._startExitAnimation()}e?setTimeout(n):n()}_applyPendingSelection(){this._componentRef?.instance?._applyPendingSelection()}_forwardContentValues(e){e.datepicker=this,e.color=this.color,e._dialogLabelId=this.datepickerInput.getOverlayLabelId(),e._assignActions(this._actionsPortal,!1)}_openOverlay(){this._destroyOverlay();let e=this.touchUi,n=new Zn(Lu,this._viewContainerRef),a=this._overlayRef=ei(this._injector,new Xn({positionStrategy:e?this._getDialogStrategy():this._getDropdownStrategy(),hasBackdrop:!0,backdropClass:[e?"cdk-overlay-dark-backdrop":"mat-overlay-transparent-backdrop",this._backdropHarnessClass],direction:this._dir||"ltr",scrollStrategy:e?Kn(this._injector):this._scrollStrategy(),panelClass:`mat-datepicker-${e?"dialog":"popup"}`,disableAnimations:this._animationsDisabled}));this._getCloseStream(a).subscribe(r=>{r&&r.preventDefault(),this.close()}),a.keydownEvents().subscribe(r=>{let o=r.keyCode;(o===38||o===40||o===37||o===39||o===33||o===34)&&r.preventDefault()}),this._componentRef=a.attach(n),this._forwardContentValues(this._componentRef.instance),e||tn(()=>{a.updatePosition()},{injector:this._injector})}_destroyOverlay(){this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=this._componentRef=null)}_getDialogStrategy(){return Jn(this._injector).centerHorizontally().centerVertically()}_getDropdownStrategy(){let e=Ga(this._injector,this.datepickerInput.getConnectedOverlayOrigin()).withTransformOriginOn(".mat-datepicker-content").withFlexibleDimensions(!1).withViewportMargin(8).withLockedPosition();return this._setConnectedPositions(e)}_setConnectedPositions(e){let n=this.xPosition==="end"?"end":"start",a=n==="start"?"end":"start",r=this.yPosition==="above"?"bottom":"top",o=r==="top"?"bottom":"top";return e.withPositions([{originX:n,originY:o,overlayX:n,overlayY:r},{originX:n,originY:r,overlayX:n,overlayY:o},{originX:a,originY:o,overlayX:a,overlayY:r},{originX:a,originY:r,overlayX:a,overlayY:o}])}_getCloseStream(e){let n=["ctrlKey","shiftKey","metaKey"];return He(e.backdropClick(),e.detachments(),e.keydownEvents().pipe(Pe(a=>a.keyCode===27&&!Fe(a)||this.datepickerInput&&Fe(a,"altKey")&&a.keyCode===38&&n.every(r=>!Fe(a,r)))))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,inputs:{calendarHeaderComponent:"calendarHeaderComponent",startAt:"startAt",startView:"startView",color:"color",touchUi:[2,"touchUi","touchUi",J],disabled:[2,"disabled","disabled",J],xPosition:"xPosition",yPosition:"yPosition",restoreFocus:[2,"restoreFocus","restoreFocus",J],dateClass:"dateClass",panelClass:"panelClass",opened:[2,"opened","opened",J]},outputs:{yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",openedStream:"opened",closedStream:"closed"},features:[me]})}return i})(),Bu=(()=>{class i extends Iu{static \u0275fac=(()=>{let e;return function(a){return(e||(e=gt(i)))(a||i)}})();static \u0275cmp=x({type:i,selectors:[["mat-datepicker"]],exportAs:["matDatepicker"],features:[ne([Fu,{provide:Iu,useExisting:i}]),X],decls:0,vars:0,template:function(n,a){},encapsulation:2,changeDetection:0})}return i})(),Mi=class{target;targetElement;value=null;constructor(t,e){this.target=t,this.targetElement=e,this.value=this.target.value}},P_=(()=>{class i{_elementRef=d(z);_dateAdapter=d(dt,{optional:!0});_dateFormats=d(Di,{optional:!0});_isInitialized=!1;get value(){return this._model?this._getValueFromModel(this._model.selection):this._pendingValue}set value(e){this._assignValueProgrammatically(e,!0)}_model;get disabled(){return!!this._disabled||this._parentDisabled()}set disabled(e){let n=e,a=this._elementRef.nativeElement;this._disabled!==n&&(this._disabled=n,this.stateChanges.next(void 0)),n&&this._isInitialized&&a.blur&&a.blur()}_disabled;dateChange=new I;dateInput=new I;stateChanges=new G;_onTouched=()=>{};_validatorOnChange=()=>{};_cvaOnChange=()=>{};_valueChangesSubscription=de.EMPTY;_localeSubscription=de.EMPTY;_pendingValue=null;_parseValidator=()=>this._lastValueValid?null:{matDatepickerParse:{text:this._elementRef.nativeElement.value}};_filterValidator=e=>{let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value));return!n||this._matchesFilter(n)?null:{matDatepickerFilter:!0}};_minValidator=e=>{let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),a=this._getMinDate();return!a||!n||this._dateAdapter.compareDate(a,n)<=0?null:{matDatepickerMin:{min:a,actual:n}}};_maxValidator=e=>{let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),a=this._getMaxDate();return!a||!n||this._dateAdapter.compareDate(a,n)>=0?null:{matDatepickerMax:{max:a,actual:n}}};_getValidators(){return[this._parseValidator,this._minValidator,this._maxValidator,this._filterValidator]}_registerModel(e){this._model=e,this._valueChangesSubscription.unsubscribe(),this._pendingValue&&this._assignValue(this._pendingValue),this._valueChangesSubscription=this._model.selectionChanged.subscribe(n=>{if(this._shouldHandleChangeEvent(n)){let a=this._getValueFromModel(n.selection);this._lastValueValid=this._isValidValue(a),this._cvaOnChange(a),this._onTouched(),this._formatValue(a),this.dateInput.emit(new Mi(this,this._elementRef.nativeElement)),this.dateChange.emit(new Mi(this,this._elementRef.nativeElement))}})}_lastValueValid=!1;constructor(){this._localeSubscription=this._dateAdapter.localeChanges.subscribe(()=>{this._assignValueProgrammatically(this.value,!0)})}ngAfterViewInit(){this._isInitialized=!0}ngOnChanges(e){V_(e,this._dateAdapter)&&this.stateChanges.next(void 0)}ngOnDestroy(){this._valueChangesSubscription.unsubscribe(),this._localeSubscription.unsubscribe(),this.stateChanges.complete()}registerOnValidatorChange(e){this._validatorOnChange=e}validate(e){return this._validator?this._validator(e):null}writeValue(e){this._assignValueProgrammatically(e,e!==this.value)}registerOnChange(e){this._cvaOnChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_onKeydown(e){let n=["ctrlKey","shiftKey","metaKey"];Fe(e,"altKey")&&e.keyCode===40&&n.every(r=>!Fe(e,r))&&!this._elementRef.nativeElement.readOnly&&(this._openPopup(),e.preventDefault())}_onInput(e){let n=e.target.value,a=this._lastValueValid,r=this._dateAdapter.parse(n,this._dateFormats.parse.dateInput);this._lastValueValid=this._isValidValue(r),r=this._dateAdapter.getValidDateOrNull(r);let o=!this._dateAdapter.sameDate(r,this.value);!r||o?this._cvaOnChange(r):(n&&!this.value&&this._cvaOnChange(r),a!==this._lastValueValid&&this._validatorOnChange()),o&&(this._assignValue(r),this.dateInput.emit(new Mi(this,this._elementRef.nativeElement)))}_onChange(){this.dateChange.emit(new Mi(this,this._elementRef.nativeElement))}_onBlur(){this.value&&this._formatValue(this.value),this._onTouched()}_formatValue(e){this._elementRef.nativeElement.value=e!=null?this._dateAdapter.format(e,this._dateFormats.display.dateInput):""}_assignValue(e){this._model?(this._assignValueToModel(e),this._pendingValue=null):this._pendingValue=e}_isValidValue(e){return!e||this._dateAdapter.isValid(e)}_parentDisabled(){return!1}_assignValueProgrammatically(e,n){e=this._dateAdapter.deserialize(e),this._lastValueValid=this._isValidValue(e),e=this._dateAdapter.getValidDateOrNull(e),this._assignValue(e),n&&this._formatValue(e)}_matchesFilter(e){let n=this._getDateFilter();return!n||n(e)}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,inputs:{value:"value",disabled:[2,"disabled","disabled",J]},outputs:{dateChange:"dateChange",dateInput:"dateInput"},features:[me]})}return i})();function V_(i,t){let e=Object.keys(i);for(let n of e){let{previousValue:a,currentValue:r}=i[n];if(t.isDateInstance(a)&&t.isDateInstance(r)){if(!t.sameDate(a,r))return!0}else return!0}return!1}var R_={provide:st,useExisting:Be(()=>Ur),multi:!0},N_={provide:Gt,useExisting:Be(()=>Ur),multi:!0},Ur=(()=>{class i extends P_{_formField=d(fa,{optional:!0});_closedSubscription=de.EMPTY;_openedSubscription=de.EMPTY;set matDatepicker(e){e&&(this._datepicker=e,this._ariaOwns.set(e.opened?e.id:null),this._closedSubscription=e.closedStream.subscribe(()=>{this._onTouched(),this._ariaOwns.set(null)}),this._openedSubscription=e.openedStream.subscribe(()=>{this._ariaOwns.set(e.id)}),this._registerModel(e.registerInput(this)))}_datepicker;_ariaOwns=R(null);get min(){return this._min}set min(e){let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(n,this._min)||(this._min=n,this._validatorOnChange())}_min=null;get max(){return this._max}set max(e){let n=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(n,this._max)||(this._max=n,this._validatorOnChange())}_max=null;get dateFilter(){return this._dateFilter}set dateFilter(e){let n=this._matchesFilter(this.value);this._dateFilter=e,this._matchesFilter(this.value)!==n&&this._validatorOnChange()}_dateFilter;_validator=null;constructor(){super(),this._validator=oe.compose(super._getValidators())}getConnectedOverlayOrigin(){return this._formField?this._formField.getConnectedOverlayOrigin():this._elementRef}getOverlayLabelId(){return this._formField?this._formField.getLabelId():this._elementRef.nativeElement.getAttribute("aria-labelledby")}getThemePalette(){return this._formField?this._formField.color:void 0}getStartValue(){return this.value}ngOnDestroy(){super.ngOnDestroy(),this._closedSubscription.unsubscribe(),this._openedSubscription.unsubscribe()}_openPopup(){this._datepicker&&this._datepicker.open()}_getValueFromModel(e){return e}_assignValueToModel(e){this._model&&this._model.updateSelection(e,this)}_getMinDate(){return this._min}_getMaxDate(){return this._max}_getDateFilter(){return this._dateFilter}_shouldHandleChangeEvent(e){return e.source!==this}static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["input","matDatepicker",""]],hostAttrs:[1,"mat-datepicker-input"],hostVars:6,hostBindings:function(n,a){n&1&&F("input",function(o){return a._onInput(o)})("change",function(){return a._onChange()})("blur",function(){return a._onBlur()})("keydown",function(o){return a._onKeydown(o)}),n&2&&(Ve("disabled",a.disabled),V("aria-haspopup",a._datepicker?"dialog":null)("aria-owns",a._ariaOwns())("min",a.min?a._dateAdapter.toIso8601(a.min):null)("max",a.max?a._dateAdapter.toIso8601(a.max):null)("data-mat-calendar",a._datepicker?a._datepicker.id:null))},inputs:{matDatepicker:"matDatepicker",min:"min",max:"max",dateFilter:[0,"matDatepickerFilter","dateFilter"]},exportAs:["matDatepickerInput"],features:[ne([R_,N_,{provide:pu,useExisting:i}]),X]})}return i})(),Ks=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=P({type:i,selectors:[["","matDatepickerToggleIcon",""]]})}return i})(),Qs=(()=>{class i{_intl=d(ki);_changeDetectorRef=d(ie);_stateChanges=de.EMPTY;datepicker;tabIndex=null;ariaLabel;get disabled(){return this._disabled===void 0&&this.datepicker?this.datepicker.disabled:!!this._disabled}set disabled(e){this._disabled=e}_disabled;disableRipple=!1;_customIcon;_button;constructor(){let e=d(new qn("tabindex"),{optional:!0}),n=Number(e);this.tabIndex=n||n===0?n:null}ngOnChanges(e){e.datepicker&&this._watchStateChanges()}ngOnDestroy(){this._stateChanges.unsubscribe()}ngAfterContentInit(){this._watchStateChanges()}_open(e){this.datepicker&&!this.disabled&&(this.datepicker.open(),e.stopPropagation())}_watchStateChanges(){let e=this.datepicker?this.datepicker.stateChanges:Ge(),n=this.datepicker&&this.datepicker.datepickerInput?this.datepicker.datepickerInput.stateChanges:Ge(),a=this.datepicker?He(this.datepicker.openedStream,this.datepicker.closedStream):Ge();this._stateChanges.unsubscribe(),this._stateChanges=He(this._intl.changes,e,n,a).subscribe(()=>this._changeDetectorRef.markForCheck())}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-datepicker-toggle"]],contentQueries:function(n,a,r){if(n&1&&nn(r,Ks,5),n&2){let o;B(o=j())&&(a._customIcon=o.first)}},viewQuery:function(n,a){if(n&1&&Oe(M_,5),n&2){let r;B(r=j())&&(a._button=r.first)}},hostAttrs:[1,"mat-datepicker-toggle"],hostVars:8,hostBindings:function(n,a){n&1&&F("click",function(o){return a._open(o)}),n&2&&(V("tabindex",null)("data-mat-calendar",a.datepicker?a.datepicker.id:null),M("mat-datepicker-toggle-active",a.datepicker&&a.datepicker.opened)("mat-accent",a.datepicker&&a.datepicker.color==="accent")("mat-warn",a.datepicker&&a.datepicker.color==="warn"))},inputs:{datepicker:[0,"for","datepicker"],tabIndex:"tabIndex",ariaLabel:[0,"aria-label","ariaLabel"],disabled:[2,"disabled","disabled",J],disableRipple:"disableRipple"},exportAs:["matDatepickerToggle"],features:[me],ngContentSelectors:k_,decls:4,vars:7,consts:[["button",""],["matIconButton","","type","button",3,"tabIndex","disabled","disableRipple"],["viewBox","0 0 24 24","width","24px","height","24px","fill","currentColor","focusable","false","aria-hidden","true",1,"mat-datepicker-toggle-default-icon"],["d","M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"]],template:function(n,a){n&1&&(he(w_),p(0,"button",1,0),_(2,O_,2,0,":svg:svg",2),H(3),h()),n&2&&(f("tabIndex",a.disabled?-1:a.tabIndex)("disabled",a.disabled)("disableRipple",a.disableRipple),V("aria-haspopup",a.datepicker?"dialog":null)("aria-label",a.ariaLabel||a._intl.openCalendarLabel)("aria-expanded",a.datepicker?a.datepicker.opened:null),c(2),b(a._customIcon?-1:2))},dependencies:[rr],styles:[`.mat-datepicker-toggle {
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
`],encapsulation:2,changeDetection:0})}return i})();var ju=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({providers:[ki],imports:[or,Rt,Ka,Sn,Lu,Qs,Nu,ue,$n]})}return i})();var Qt=class extends Error{},sl=class extends Qt{constructor(t){super(`Invalid DateTime: ${t.toMessage()}`)}},ll=class extends Qt{constructor(t){super(`Invalid Interval: ${t.toMessage()}`)}},dl=class extends Qt{constructor(t){super(`Invalid Duration: ${t.toMessage()}`)}},Cn=class extends Qt{},Xr=class extends Qt{constructor(t){super(`Invalid unit ${t}`)}},Re=class extends Qt{},Bt=class extends Qt{constructor(){super("Zone is an abstract class")}},D="numeric",Tt="short",pt="long",Jr={year:D,month:D,day:D},_m={year:D,month:Tt,day:D},B_={year:D,month:Tt,day:D,weekday:Tt},bm={year:D,month:pt,day:D},vm={year:D,month:pt,day:D,weekday:pt},ym={hour:D,minute:D},Cm={hour:D,minute:D,second:D},xm={hour:D,minute:D,second:D,timeZoneName:Tt},Dm={hour:D,minute:D,second:D,timeZoneName:pt},Mm={hour:D,minute:D,hourCycle:"h23"},wm={hour:D,minute:D,second:D,hourCycle:"h23"},km={hour:D,minute:D,second:D,hourCycle:"h23",timeZoneName:Tt},Om={hour:D,minute:D,second:D,hourCycle:"h23",timeZoneName:pt},Em={year:D,month:D,day:D,hour:D,minute:D},Sm={year:D,month:D,day:D,hour:D,minute:D,second:D},Am={year:D,month:Tt,day:D,hour:D,minute:D},Im={year:D,month:Tt,day:D,hour:D,minute:D,second:D},j_={year:D,month:Tt,day:D,weekday:Tt,hour:D,minute:D},Tm={year:D,month:pt,day:D,hour:D,minute:D,timeZoneName:Tt},Fm={year:D,month:pt,day:D,hour:D,minute:D,second:D,timeZoneName:Tt},Pm={year:D,month:pt,day:D,weekday:pt,hour:D,minute:D,timeZoneName:pt},Vm={year:D,month:pt,day:D,weekday:pt,hour:D,minute:D,second:D,timeZoneName:pt},Bn=class{get type(){throw new Bt}get name(){throw new Bt}get ianaName(){return this.name}get isUniversal(){throw new Bt}offsetName(t,e){throw new Bt}formatOffset(t,e){throw new Bt}offset(t){throw new Bt}equals(t){throw new Bt}get isValid(){throw new Bt}},Xs=null,eo=class i extends Bn{static get instance(){return Xs===null&&(Xs=new i),Xs}get type(){return"system"}get name(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}get isUniversal(){return!1}offsetName(t,{format:e,locale:n}){return Ym(t,e,n)}formatOffset(t,e){return wa(this.offset(t),e)}offset(t){return-new Date(t).getTimezoneOffset()}equals(t){return t.type==="system"}get isValid(){return!0}},cl=new Map;function z_(i){let t=cl.get(i);return t===void 0&&(t=new Intl.DateTimeFormat("en-US",{hour12:!1,timeZone:i,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",era:"short"}),cl.set(i,t)),t}var H_={year:0,month:1,day:2,era:3,hour:4,minute:5,second:6};function W_(i,t){let e=i.format(t).replace(/\u200E/g,""),n=/(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(e),[,a,r,o,s,l,u,y]=n;return[o,a,r,s,l,u,y]}function U_(i,t){let e=i.formatToParts(t),n=[];for(let a=0;a<e.length;a++){let{type:r,value:o}=e[a],s=H_[r];r==="era"?n[s]=o:L(s)||(n[s]=parseInt(o,10))}return n}var Js=new Map,Dn=class i extends Bn{static create(t){let e=Js.get(t);return e===void 0&&Js.set(t,e=new i(t)),e}static resetCache(){Js.clear(),cl.clear()}static isValidSpecifier(t){return this.isValidZone(t)}static isValidZone(t){if(!t)return!1;try{return new Intl.DateTimeFormat("en-US",{timeZone:t}).format(),!0}catch{return!1}}constructor(t){super(),this.zoneName=t,this.valid=i.isValidZone(t)}get type(){return"iana"}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(t,{format:e,locale:n}){return Ym(t,e,n,this.name)}formatOffset(t,e){return wa(this.offset(t),e)}offset(t){if(!this.valid)return NaN;let e=new Date(t);if(isNaN(e))return NaN;let n=z_(this.name),[a,r,o,s,l,u,y]=n.formatToParts?U_(n,e):W_(n,e);s==="BC"&&(a=-Math.abs(a)+1);let Y=oo({year:a,month:r,day:o,hour:l===24?0:l,minute:u,second:y,millisecond:0}),S=+e,le=S%1e3;return S-=le>=0?le:1e3+le,(Y-S)/(60*1e3)}equals(t){return t.type==="iana"&&t.name===this.name}get isValid(){return this.valid}},zu={};function q_(i,t={}){let e=JSON.stringify([i,t]),n=zu[e];return n||(n=new Intl.ListFormat(i,t),zu[e]=n),n}var ul=new Map;function ml(i,t={}){let e=JSON.stringify([i,t]),n=ul.get(e);return n===void 0&&(n=new Intl.DateTimeFormat(i,t),ul.set(e,n)),n}var pl=new Map;function Y_(i,t={}){let e=JSON.stringify([i,t]),n=pl.get(e);return n===void 0&&(n=new Intl.NumberFormat(i,t),pl.set(e,n)),n}var hl=new Map;function G_(i,t={}){let o=t,{base:e}=o,n=Ui(o,["base"]),a=JSON.stringify([i,n]),r=hl.get(a);return r===void 0&&(r=new Intl.RelativeTimeFormat(i,t),hl.set(a,r)),r}var xa=null;function $_(){return xa||(xa=new Intl.DateTimeFormat().resolvedOptions().locale,xa)}var fl=new Map;function Rm(i){let t=fl.get(i);return t===void 0&&(t=new Intl.DateTimeFormat(i).resolvedOptions(),fl.set(i,t)),t}var gl=new Map;function Z_(i){let t=gl.get(i);if(!t){let e=new Intl.Locale(i);t="getWeekInfo"in e?e.getWeekInfo():e.weekInfo,"minimalDays"in t||(t=g(g({},Nm),t)),gl.set(i,t)}return t}function K_(i){let t=i.indexOf("-x-");t!==-1&&(i=i.substring(0,t));let e=i.indexOf("-u-");if(e===-1)return[i];{let n,a;try{n=ml(i).resolvedOptions(),a=i}catch{let l=i.substring(0,e);n=ml(l).resolvedOptions(),a=l}let{numberingSystem:r,calendar:o}=n;return[a,r,o]}}function Q_(i,t,e){return(e||t)&&(i.includes("-u-")||(i+="-u"),e&&(i+=`-ca-${e}`),t&&(i+=`-nu-${t}`)),i}function X_(i){let t=[];for(let e=1;e<=12;e++){let n=re.utc(2009,e,1);t.push(i(n))}return t}function J_(i){let t=[];for(let e=1;e<=7;e++){let n=re.utc(2016,11,13+e);t.push(i(n))}return t}function qr(i,t,e,n){let a=i.listingMode();return a==="error"?null:a==="en"?e(t):n(t)}function eb(i){return i.numberingSystem&&i.numberingSystem!=="latn"?!1:i.numberingSystem==="latn"||!i.locale||i.locale.startsWith("en")||Rm(i.locale).numberingSystem==="latn"}var _l=class{constructor(t,e,n){this.padTo=n.padTo||0,this.floor=n.floor||!1;let s=n,{padTo:a,floor:r}=s,o=Ui(s,["padTo","floor"]);if(!e||Object.keys(o).length>0){let l=g({useGrouping:!1},n);n.padTo>0&&(l.minimumIntegerDigits=n.padTo),this.inf=Y_(t,l)}}format(t){if(this.inf){let e=this.floor?Math.floor(t):t;return this.inf.format(e)}else{let e=this.floor?Math.floor(t):Sl(t,3);return Ee(e,this.padTo)}}},bl=class{constructor(t,e,n){this.opts=n,this.originalZone=void 0;let a;if(this.opts.timeZone)this.dt=t;else if(t.zone.type==="fixed"){let o=-1*(t.offset/60),s=o>=0?`Etc/GMT+${o}`:`Etc/GMT${o}`;t.offset!==0&&Dn.create(s).valid?(a=s,this.dt=t):(a="UTC",this.dt=t.offset===0?t:t.setZone("UTC").plus({minutes:t.offset}),this.originalZone=t.zone)}else t.zone.type==="system"?this.dt=t:t.zone.type==="iana"?(this.dt=t,a=t.zone.name):(a="UTC",this.dt=t.setZone("UTC").plus({minutes:t.offset}),this.originalZone=t.zone);let r=g({},this.opts);r.timeZone=r.timeZone||a,this.dtf=ml(e,r)}format(){return this.originalZone?this.formatToParts().map(({value:t})=>t).join(""):this.dtf.format(this.dt.toJSDate())}formatToParts(){let t=this.dtf.formatToParts(this.dt.toJSDate());return this.originalZone?t.map(e=>{if(e.type==="timeZoneName"){let n=this.originalZone.offsetName(this.dt.ts,{locale:this.dt.locale,format:this.opts.timeZoneName});return U(g({},e),{value:n})}else return e}):t}resolvedOptions(){return this.dtf.resolvedOptions()}},vl=class{constructor(t,e,n){this.opts=g({style:"long"},n),!e&&Um()&&(this.rtf=G_(t,n))}format(t,e){return this.rtf?this.rtf.format(t,e):Cb(e,t,this.opts.numeric,this.opts.style!=="long")}formatToParts(t,e){return this.rtf?this.rtf.formatToParts(t,e):[]}},Nm={firstDay:1,minimalDays:4,weekend:[6,7]},se=class i{static fromOpts(t){return i.create(t.locale,t.numberingSystem,t.outputCalendar,t.weekSettings,t.defaultToEN)}static create(t,e,n,a,r=!1){let o=t||ge.defaultLocale,s=o||(r?"en-US":$_()),l=e||ge.defaultNumberingSystem,u=n||ge.defaultOutputCalendar,y=xl(a)||ge.defaultWeekSettings;return new i(s,l,u,y,o)}static resetCache(){xa=null,ul.clear(),pl.clear(),hl.clear(),fl.clear(),gl.clear()}static fromObject({locale:t,numberingSystem:e,outputCalendar:n,weekSettings:a}={}){return i.create(t,e,n,a)}constructor(t,e,n,a,r){let[o,s,l]=K_(t);this.locale=o,this.numberingSystem=e||s||null,this.outputCalendar=n||l||null,this.weekSettings=a,this.intl=Q_(this.locale,this.numberingSystem,this.outputCalendar),this.weekdaysCache={format:{},standalone:{}},this.monthsCache={format:{},standalone:{}},this.meridiemCache=null,this.eraCache={},this.specifiedLocale=r,this.fastNumbersCached=null}get fastNumbers(){return this.fastNumbersCached==null&&(this.fastNumbersCached=eb(this)),this.fastNumbersCached}listingMode(){let t=this.isEnglish(),e=(this.numberingSystem===null||this.numberingSystem==="latn")&&(this.outputCalendar===null||this.outputCalendar==="gregory");return t&&e?"en":"intl"}clone(t){return!t||Object.getOwnPropertyNames(t).length===0?this:i.create(t.locale||this.specifiedLocale,t.numberingSystem||this.numberingSystem,t.outputCalendar||this.outputCalendar,xl(t.weekSettings)||this.weekSettings,t.defaultToEN||!1)}redefaultToEN(t={}){return this.clone(U(g({},t),{defaultToEN:!0}))}redefaultToSystem(t={}){return this.clone(U(g({},t),{defaultToEN:!1}))}months(t,e=!1){return qr(this,t,Zm,()=>{let n=this.intl==="ja"||this.intl.startsWith("ja-");e&=!n;let a=e?{month:t,day:"numeric"}:{month:t},r=e?"format":"standalone";if(!this.monthsCache[r][t]){let o=n?s=>this.dtFormatter(s,a).format():s=>this.extract(s,a,"month");this.monthsCache[r][t]=X_(o)}return this.monthsCache[r][t]})}weekdays(t,e=!1){return qr(this,t,Xm,()=>{let n=e?{weekday:t,year:"numeric",month:"long",day:"numeric"}:{weekday:t},a=e?"format":"standalone";return this.weekdaysCache[a][t]||(this.weekdaysCache[a][t]=J_(r=>this.extract(r,n,"weekday"))),this.weekdaysCache[a][t]})}meridiems(){return qr(this,void 0,()=>Jm,()=>{if(!this.meridiemCache){let t={hour:"numeric",hourCycle:"h12"};this.meridiemCache=[re.utc(2016,11,13,9),re.utc(2016,11,13,19)].map(e=>this.extract(e,t,"dayperiod"))}return this.meridiemCache})}eras(t){return qr(this,t,ep,()=>{let e={era:t};return this.eraCache[t]||(this.eraCache[t]=[re.utc(-40,1,1),re.utc(2017,1,1)].map(n=>this.extract(n,e,"era"))),this.eraCache[t]})}extract(t,e,n){let a=this.dtFormatter(t,e),r=a.formatToParts(),o=r.find(s=>s.type.toLowerCase()===n);return o?o.value:null}numberFormatter(t={}){return new _l(this.intl,t.forceSimple||this.fastNumbers,t)}dtFormatter(t,e={}){return new bl(t,this.intl,e)}relFormatter(t={}){return new vl(this.intl,this.isEnglish(),t)}listFormatter(t={}){return q_(this.intl,t)}isEnglish(){return this.locale==="en"||this.locale.toLowerCase()==="en-us"||Rm(this.intl).locale.startsWith("en-us")}getWeekSettings(){return this.weekSettings?this.weekSettings:qm()?Z_(this.locale):Nm}getStartOfWeek(){return this.getWeekSettings().firstDay}getMinDaysInFirstWeek(){return this.getWeekSettings().minimalDays}getWeekendDays(){return this.getWeekSettings().weekend}equals(t){return this.locale===t.locale&&this.numberingSystem===t.numberingSystem&&this.outputCalendar===t.outputCalendar}toString(){return`Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`}},el=null,Mt=class i extends Bn{static get utcInstance(){return el===null&&(el=new i(0)),el}static instance(t){return t===0?i.utcInstance:new i(t)}static parseSpecifier(t){if(t){let e=t.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);if(e)return new i(so(e[1],e[2]))}return null}constructor(t){super(),this.fixed=t}get type(){return"fixed"}get name(){return this.fixed===0?"UTC":`UTC${wa(this.fixed,"narrow")}`}get ianaName(){return this.fixed===0?"Etc/UTC":`Etc/GMT${wa(-this.fixed,"narrow")}`}offsetName(){return this.name}formatOffset(t,e){return wa(this.fixed,e)}get isUniversal(){return!0}offset(){return this.fixed}equals(t){return t.type==="fixed"&&t.fixed===this.fixed}get isValid(){return!0}},yl=class extends Bn{constructor(t){super(),this.zoneName=t}get type(){return"invalid"}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(){return null}formatOffset(){return""}offset(){return NaN}equals(){return!1}get isValid(){return!1}};function yn(i,t){if(L(i)||i===null)return t;if(i instanceof Bn)return i;if(ob(i)){let e=i.toLowerCase();return e==="default"?t:e==="local"||e==="system"?eo.instance:e==="utc"||e==="gmt"?Mt.utcInstance:Mt.parseSpecifier(e)||Dn.create(i)}else return xn(i)?Mt.instance(i):typeof i=="object"&&"offset"in i&&typeof i.offset=="function"?i:new yl(i)}var wl={arab:"[\u0660-\u0669]",arabext:"[\u06F0-\u06F9]",bali:"[\u1B50-\u1B59]",beng:"[\u09E6-\u09EF]",deva:"[\u0966-\u096F]",fullwide:"[\uFF10-\uFF19]",gujr:"[\u0AE6-\u0AEF]",hanidec:"[\u3007|\u4E00|\u4E8C|\u4E09|\u56DB|\u4E94|\u516D|\u4E03|\u516B|\u4E5D]",khmr:"[\u17E0-\u17E9]",knda:"[\u0CE6-\u0CEF]",laoo:"[\u0ED0-\u0ED9]",limb:"[\u1946-\u194F]",mlym:"[\u0D66-\u0D6F]",mong:"[\u1810-\u1819]",mymr:"[\u1040-\u1049]",orya:"[\u0B66-\u0B6F]",tamldec:"[\u0BE6-\u0BEF]",telu:"[\u0C66-\u0C6F]",thai:"[\u0E50-\u0E59]",tibt:"[\u0F20-\u0F29]",latn:"\\d"},Hu={arab:[1632,1641],arabext:[1776,1785],bali:[6992,7001],beng:[2534,2543],deva:[2406,2415],fullwide:[65296,65303],gujr:[2790,2799],khmr:[6112,6121],knda:[3302,3311],laoo:[3792,3801],limb:[6470,6479],mlym:[3430,3439],mong:[6160,6169],mymr:[4160,4169],orya:[2918,2927],tamldec:[3046,3055],telu:[3174,3183],thai:[3664,3673],tibt:[3872,3881]},tb=wl.hanidec.replace(/[\[|\]]/g,"").split("");function nb(i){let t=parseInt(i,10);if(isNaN(t)){t="";for(let e=0;e<i.length;e++){let n=i.charCodeAt(e);if(i[e].search(wl.hanidec)!==-1)t+=tb.indexOf(i[e]);else for(let a in Hu){let[r,o]=Hu[a];n>=r&&n<=o&&(t+=n-r)}}return parseInt(t,10)}else return t}var Cl=new Map;function ib(){Cl.clear()}function At({numberingSystem:i},t=""){let e=i||"latn",n=Cl.get(e);n===void 0&&(n=new Map,Cl.set(e,n));let a=n.get(t);return a===void 0&&(a=new RegExp(`${wl[e]}${t}`),n.set(t,a)),a}var Wu=()=>Date.now(),Uu="system",qu=null,Yu=null,Gu=null,$u=60,Zu,Ku=null,ge=class{static get now(){return Wu}static set now(t){Wu=t}static set defaultZone(t){Uu=t}static get defaultZone(){return yn(Uu,eo.instance)}static get defaultLocale(){return qu}static set defaultLocale(t){qu=t}static get defaultNumberingSystem(){return Yu}static set defaultNumberingSystem(t){Yu=t}static get defaultOutputCalendar(){return Gu}static set defaultOutputCalendar(t){Gu=t}static get defaultWeekSettings(){return Ku}static set defaultWeekSettings(t){Ku=xl(t)}static get twoDigitCutoffYear(){return $u}static set twoDigitCutoffYear(t){$u=t%100}static get throwOnInvalid(){return Zu}static set throwOnInvalid(t){Zu=t}static resetCaches(){se.resetCache(),Dn.resetCache(),re.resetCache(),ib()}},mt=class{constructor(t,e){this.reason=t,this.explanation=e}toMessage(){return this.explanation?`${this.reason}: ${this.explanation}`:this.reason}},Lm=[0,31,59,90,120,151,181,212,243,273,304,334],Bm=[0,31,60,91,121,152,182,213,244,274,305,335];function xt(i,t){return new mt("unit out of range",`you specified ${t} (of type ${typeof t}) as a ${i}, which is invalid`)}function kl(i,t,e){let n=new Date(Date.UTC(i,t-1,e));i<100&&i>=0&&n.setUTCFullYear(n.getUTCFullYear()-1900);let a=n.getUTCDay();return a===0?7:a}function jm(i,t,e){return e+(Oa(i)?Bm:Lm)[t-1]}function zm(i,t){let e=Oa(i)?Bm:Lm,n=e.findIndex(r=>r<t),a=t-e[n];return{month:n+1,day:a}}function Ol(i,t){return(i-t+7)%7+1}function to(i,t=4,e=1){let{year:n,month:a,day:r}=i,o=jm(n,a,r),s=Ol(kl(n,a,r),e),l=Math.floor((o-s+14-t)/7),u;return l<1?(u=n-1,l=ka(u,t,e)):l>ka(n,t,e)?(u=n+1,l=1):u=n,g({weekYear:u,weekNumber:l,weekday:s},lo(i))}function Qu(i,t=4,e=1){let{weekYear:n,weekNumber:a,weekday:r}=i,o=Ol(kl(n,1,t),e),s=Ii(n),l=a*7+r-o-7+t,u;l<1?(u=n-1,l+=Ii(u)):l>s?(u=n+1,l-=Ii(n)):u=n;let{month:y,day:A}=zm(u,l);return g({year:u,month:y,day:A},lo(i))}function tl(i){let{year:t,month:e,day:n}=i,a=jm(t,e,n);return g({year:t,ordinal:a},lo(i))}function Xu(i){let{year:t,ordinal:e}=i,{month:n,day:a}=zm(t,e);return g({year:t,month:n,day:a},lo(i))}function Ju(i,t){if(!L(i.localWeekday)||!L(i.localWeekNumber)||!L(i.localWeekYear)){if(!L(i.weekday)||!L(i.weekNumber)||!L(i.weekYear))throw new Cn("Cannot mix locale-based week fields with ISO-based week fields");return L(i.localWeekday)||(i.weekday=i.localWeekday),L(i.localWeekNumber)||(i.weekNumber=i.localWeekNumber),L(i.localWeekYear)||(i.weekYear=i.localWeekYear),delete i.localWeekday,delete i.localWeekNumber,delete i.localWeekYear,{minDaysInFirstWeek:t.getMinDaysInFirstWeek(),startOfWeek:t.getStartOfWeek()}}else return{minDaysInFirstWeek:4,startOfWeek:1}}function ab(i,t=4,e=1){let n=ro(i.weekYear),a=Dt(i.weekNumber,1,ka(i.weekYear,t,e)),r=Dt(i.weekday,1,7);return n?a?r?!1:xt("weekday",i.weekday):xt("week",i.weekNumber):xt("weekYear",i.weekYear)}function rb(i){let t=ro(i.year),e=Dt(i.ordinal,1,Ii(i.year));return t?e?!1:xt("ordinal",i.ordinal):xt("year",i.year)}function Hm(i){let t=ro(i.year),e=Dt(i.month,1,12),n=Dt(i.day,1,no(i.year,i.month));return t?e?n?!1:xt("day",i.day):xt("month",i.month):xt("year",i.year)}function Wm(i){let{hour:t,minute:e,second:n,millisecond:a}=i,r=Dt(t,0,23)||t===24&&e===0&&n===0&&a===0,o=Dt(e,0,59),s=Dt(n,0,59),l=Dt(a,0,999);return r?o?s?l?!1:xt("millisecond",a):xt("second",n):xt("minute",e):xt("hour",t)}function L(i){return typeof i>"u"}function xn(i){return typeof i=="number"}function ro(i){return typeof i=="number"&&i%1===0}function ob(i){return typeof i=="string"}function sb(i){return Object.prototype.toString.call(i)==="[object Date]"}function Um(){try{return typeof Intl<"u"&&!!Intl.RelativeTimeFormat}catch{return!1}}function qm(){try{return typeof Intl<"u"&&!!Intl.Locale&&("weekInfo"in Intl.Locale.prototype||"getWeekInfo"in Intl.Locale.prototype)}catch{return!1}}function lb(i){return Array.isArray(i)?i:[i]}function em(i,t,e){if(i.length!==0)return i.reduce((n,a)=>{let r=[t(a),a];return n&&e(n[0],r[0])===n[0]?n:r},null)[1]}function db(i,t){return t.reduce((e,n)=>(e[n]=i[n],e),{})}function Pi(i,t){return Object.prototype.hasOwnProperty.call(i,t)}function xl(i){if(i==null)return null;if(typeof i!="object")throw new Re("Week settings must be an object");if(!Dt(i.firstDay,1,7)||!Dt(i.minimalDays,1,7)||!Array.isArray(i.weekend)||i.weekend.some(t=>!Dt(t,1,7)))throw new Re("Invalid week settings");return{firstDay:i.firstDay,minimalDays:i.minimalDays,weekend:Array.from(i.weekend)}}function Dt(i,t,e){return ro(i)&&i>=t&&i<=e}function cb(i,t){return i-t*Math.floor(i/t)}function Ee(i,t=2){let e=i<0,n;return e?n="-"+(""+-i).padStart(t,"0"):n=(""+i).padStart(t,"0"),n}function vn(i){if(!(L(i)||i===null||i===""))return parseInt(i,10)}function Rn(i){if(!(L(i)||i===null||i===""))return parseFloat(i)}function El(i){if(!(L(i)||i===null||i==="")){let t=parseFloat("0."+i)*1e3;return Math.floor(t)}}function Sl(i,t,e="round"){let n=10**t;switch(e){case"expand":return i>0?Math.ceil(i*n)/n:Math.floor(i*n)/n;case"trunc":return Math.trunc(i*n)/n;case"round":return Math.round(i*n)/n;case"floor":return Math.floor(i*n)/n;case"ceil":return Math.ceil(i*n)/n;default:throw new RangeError(`Value rounding ${e} is out of range`)}}function Oa(i){return i%4===0&&(i%100!==0||i%400===0)}function Ii(i){return Oa(i)?366:365}function no(i,t){let e=cb(t-1,12)+1,n=i+(t-e)/12;return e===2?Oa(n)?29:28:[31,null,31,30,31,30,31,31,30,31,30,31][e-1]}function oo(i){let t=Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second,i.millisecond);return i.year<100&&i.year>=0&&(t=new Date(t),t.setUTCFullYear(i.year,i.month-1,i.day)),+t}function tm(i,t,e){return-Ol(kl(i,1,t),e)+t-1}function ka(i,t=4,e=1){let n=tm(i,t,e),a=tm(i+1,t,e);return(Ii(i)-n+a)/7}function Dl(i){return i>99?i:i>ge.twoDigitCutoffYear?1900+i:2e3+i}function Ym(i,t,e,n=null){let a=new Date(i),r={hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"};n&&(r.timeZone=n);let o=g({timeZoneName:t},r),s=new Intl.DateTimeFormat(e,o).formatToParts(a).find(l=>l.type.toLowerCase()==="timezonename");return s?s.value:null}function so(i,t){let e=parseInt(i,10);Number.isNaN(e)&&(e=0);let n=parseInt(t,10)||0,a=e<0||Object.is(e,-0)?-n:n;return e*60+a}function Gm(i){let t=Number(i);if(typeof i=="boolean"||i===""||!Number.isFinite(t))throw new Re(`Invalid unit value ${i}`);return t}function io(i,t){let e={};for(let n in i)if(Pi(i,n)){let a=i[n];if(a==null)continue;e[t(n)]=Gm(a)}return e}function wa(i,t){let e=Math.trunc(Math.abs(i/60)),n=Math.trunc(Math.abs(i%60)),a=i>=0?"+":"-";switch(t){case"short":return`${a}${Ee(e,2)}:${Ee(n,2)}`;case"narrow":return`${a}${e}${n>0?`:${n}`:""}`;case"techie":return`${a}${Ee(e,2)}${Ee(n,2)}`;default:throw new RangeError(`Value format ${t} is out of range for property format`)}}function lo(i){return db(i,["hour","minute","second","millisecond"])}var ub=["January","February","March","April","May","June","July","August","September","October","November","December"],$m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],mb=["J","F","M","A","M","J","J","A","S","O","N","D"];function Zm(i){switch(i){case"narrow":return[...mb];case"short":return[...$m];case"long":return[...ub];case"numeric":return["1","2","3","4","5","6","7","8","9","10","11","12"];case"2-digit":return["01","02","03","04","05","06","07","08","09","10","11","12"];default:return null}}var Km=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],Qm=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],pb=["M","T","W","T","F","S","S"];function Xm(i){switch(i){case"narrow":return[...pb];case"short":return[...Qm];case"long":return[...Km];case"numeric":return["1","2","3","4","5","6","7"];default:return null}}var Jm=["AM","PM"],hb=["Before Christ","Anno Domini"],fb=["BC","AD"],gb=["B","A"];function ep(i){switch(i){case"narrow":return[...gb];case"short":return[...fb];case"long":return[...hb];default:return null}}function _b(i){return Jm[i.hour<12?0:1]}function bb(i,t){return Xm(t)[i.weekday-1]}function vb(i,t){return Zm(t)[i.month-1]}function yb(i,t){return ep(t)[i.year<0?0:1]}function Cb(i,t,e="always",n=!1){let a={years:["year","yr."],quarters:["quarter","qtr."],months:["month","mo."],weeks:["week","wk."],days:["day","day","days"],hours:["hour","hr."],minutes:["minute","min."],seconds:["second","sec."]},r=["hours","minutes","seconds"].indexOf(i)===-1;if(e==="auto"&&r){let A=i==="days";switch(t){case 1:return A?"tomorrow":`next ${a[i][0]}`;case-1:return A?"yesterday":`last ${a[i][0]}`;case 0:return A?"today":`this ${a[i][0]}`}}let o=Object.is(t,-0)||t<0,s=Math.abs(t),l=s===1,u=a[i],y=n?l?u[1]:u[2]||u[1]:l?a[i][0]:i;return o?`${s} ${y} ago`:`in ${s} ${y}`}function nm(i,t){let e="";for(let n of i)n.literal?e+=n.val:e+=t(n.val);return e}var xb={D:Jr,DD:_m,DDD:bm,DDDD:vm,t:ym,tt:Cm,ttt:xm,tttt:Dm,T:Mm,TT:wm,TTT:km,TTTT:Om,f:Em,ff:Am,fff:Tm,ffff:Pm,F:Sm,FF:Im,FFF:Fm,FFFF:Vm},ut=class i{static create(t,e={}){return new i(t,e)}static parseFormat(t){let e=null,n="",a=!1,r=[];for(let o=0;o<t.length;o++){let s=t.charAt(o);s==="'"?((n.length>0||a)&&r.push({literal:a||/^\s+$/.test(n),val:n===""?"'":n}),e=null,n="",a=!a):a||s===e?n+=s:(n.length>0&&r.push({literal:/^\s+$/.test(n),val:n}),n=s,e=s)}return n.length>0&&r.push({literal:a||/^\s+$/.test(n),val:n}),r}static macroTokenToFormatOpts(t){return xb[t]}constructor(t,e){this.opts=e,this.loc=t,this.systemLoc=null}formatWithSystemDefault(t,e){return this.systemLoc===null&&(this.systemLoc=this.loc.redefaultToSystem()),this.systemLoc.dtFormatter(t,g(g({},this.opts),e)).format()}dtFormatter(t,e={}){return this.loc.dtFormatter(t,g(g({},this.opts),e))}formatDateTime(t,e){return this.dtFormatter(t,e).format()}formatDateTimeParts(t,e){return this.dtFormatter(t,e).formatToParts()}formatInterval(t,e){return this.dtFormatter(t.start,e).dtf.formatRange(t.start.toJSDate(),t.end.toJSDate())}resolvedOptions(t,e){return this.dtFormatter(t,e).resolvedOptions()}num(t,e=0,n=void 0){if(this.opts.forceSimple)return Ee(t,e);let a=g({},this.opts);return e>0&&(a.padTo=e),n&&(a.signDisplay=n),this.loc.numberFormatter(a).format(t)}formatDateTimeFromString(t,e){let n=this.loc.listingMode()==="en",a=this.loc.outputCalendar&&this.loc.outputCalendar!=="gregory",r=(S,le)=>this.loc.extract(t,S,le),o=S=>t.isOffsetFixed&&t.offset===0&&S.allowZ?"Z":t.isValid?t.zone.formatOffset(t.ts,S.format):"",s=()=>n?_b(t):r({hour:"numeric",hourCycle:"h12"},"dayperiod"),l=(S,le)=>n?vb(t,S):r(le?{month:S}:{month:S,day:"numeric"},"month"),u=(S,le)=>n?bb(t,S):r(le?{weekday:S}:{weekday:S,month:"long",day:"numeric"},"weekday"),y=S=>{let le=i.macroTokenToFormatOpts(S);return le?this.formatWithSystemDefault(t,le):S},A=S=>n?yb(t,S):r({era:S},"era"),Y=S=>{switch(S){case"S":return this.num(t.millisecond);case"u":case"SSS":return this.num(t.millisecond,3);case"s":return this.num(t.second);case"ss":return this.num(t.second,2);case"uu":return this.num(Math.floor(t.millisecond/10),2);case"uuu":return this.num(Math.floor(t.millisecond/100));case"m":return this.num(t.minute);case"mm":return this.num(t.minute,2);case"h":return this.num(t.hour%12===0?12:t.hour%12);case"hh":return this.num(t.hour%12===0?12:t.hour%12,2);case"H":return this.num(t.hour);case"HH":return this.num(t.hour,2);case"Z":return o({format:"narrow",allowZ:this.opts.allowZ});case"ZZ":return o({format:"short",allowZ:this.opts.allowZ});case"ZZZ":return o({format:"techie",allowZ:this.opts.allowZ});case"ZZZZ":return t.zone.offsetName(t.ts,{format:"short",locale:this.loc.locale});case"ZZZZZ":return t.zone.offsetName(t.ts,{format:"long",locale:this.loc.locale});case"z":return t.zoneName;case"a":return s();case"d":return a?r({day:"numeric"},"day"):this.num(t.day);case"dd":return a?r({day:"2-digit"},"day"):this.num(t.day,2);case"c":return this.num(t.weekday);case"ccc":return u("short",!0);case"cccc":return u("long",!0);case"ccccc":return u("narrow",!0);case"E":return this.num(t.weekday);case"EEE":return u("short",!1);case"EEEE":return u("long",!1);case"EEEEE":return u("narrow",!1);case"L":return a?r({month:"numeric",day:"numeric"},"month"):this.num(t.month);case"LL":return a?r({month:"2-digit",day:"numeric"},"month"):this.num(t.month,2);case"LLL":return l("short",!0);case"LLLL":return l("long",!0);case"LLLLL":return l("narrow",!0);case"M":return a?r({month:"numeric"},"month"):this.num(t.month);case"MM":return a?r({month:"2-digit"},"month"):this.num(t.month,2);case"MMM":return l("short",!1);case"MMMM":return l("long",!1);case"MMMMM":return l("narrow",!1);case"y":return a?r({year:"numeric"},"year"):this.num(t.year);case"yy":return a?r({year:"2-digit"},"year"):this.num(t.year.toString().slice(-2),2);case"yyyy":return a?r({year:"numeric"},"year"):this.num(t.year,4);case"yyyyyy":return a?r({year:"numeric"},"year"):this.num(t.year,6);case"G":return A("short");case"GG":return A("long");case"GGGGG":return A("narrow");case"kk":return this.num(t.weekYear.toString().slice(-2),2);case"kkkk":return this.num(t.weekYear,4);case"W":return this.num(t.weekNumber);case"WW":return this.num(t.weekNumber,2);case"n":return this.num(t.localWeekNumber);case"nn":return this.num(t.localWeekNumber,2);case"ii":return this.num(t.localWeekYear.toString().slice(-2),2);case"iiii":return this.num(t.localWeekYear,4);case"o":return this.num(t.ordinal);case"ooo":return this.num(t.ordinal,3);case"q":return this.num(t.quarter);case"qq":return this.num(t.quarter,2);case"X":return this.num(Math.floor(t.ts/1e3));case"x":return this.num(t.ts);default:return y(S)}};return nm(i.parseFormat(e),Y)}formatDurationFromString(t,e){let n=this.opts.signMode==="negativeLargestOnly"?-1:1,a=y=>{switch(y[0]){case"S":return"milliseconds";case"s":return"seconds";case"m":return"minutes";case"h":return"hours";case"d":return"days";case"w":return"weeks";case"M":return"months";case"y":return"years";default:return null}},r=(y,A)=>Y=>{let S=a(Y);if(S){let le=A.isNegativeDuration&&S!==A.largestUnit?n:1,ye;return this.opts.signMode==="negativeLargestOnly"&&S!==A.largestUnit?ye="never":this.opts.signMode==="all"?ye="always":ye="auto",this.num(y.get(S)*le,Y.length,ye)}else return Y},o=i.parseFormat(e),s=o.reduce((y,{literal:A,val:Y})=>A?y:y.concat(Y),[]),l=t.shiftTo(...s.map(a).filter(y=>y)),u={isNegativeDuration:l<0,largestUnit:Object.keys(l.values)[0]};return nm(o,r(l,u))}},tp=/[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;function Vi(...i){let t=i.reduce((e,n)=>e+n.source,"");return RegExp(`^${t}$`)}function Ri(...i){return t=>i.reduce(([e,n,a],r)=>{let[o,s,l]=r(t,a);return[g(g({},e),o),s||n,l]},[{},null,1]).slice(0,2)}function Ni(i,...t){if(i==null)return[null,null];for(let[e,n]of t){let a=e.exec(i);if(a)return n(a)}return[null,null]}function np(...i){return(t,e)=>{let n={},a;for(a=0;a<i.length;a++)n[i[a]]=vn(t[e+a]);return[n,null,e+a]}}var ip=/(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/,Db=`(?:${ip.source}?(?:\\[(${tp.source})\\])?)?`,Al=/(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/,ap=RegExp(`${Al.source}${Db}`),Il=RegExp(`(?:[Tt]${ap.source})?`),Mb=/([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/,wb=/(\d{4})-?W(\d\d)(?:-?(\d))?/,kb=/(\d{4})-?(\d{3})/,Ob=np("weekYear","weekNumber","weekDay"),Eb=np("year","ordinal"),Sb=/(\d{4})-(\d\d)-(\d\d)/,rp=RegExp(`${Al.source} ?(?:${ip.source}|(${tp.source}))?`),Ab=RegExp(`(?: ${rp.source})?`);function Ti(i,t,e){let n=i[t];return L(n)?e:vn(n)}function Ib(i,t){return[{year:Ti(i,t),month:Ti(i,t+1,1),day:Ti(i,t+2,1)},null,t+3]}function Li(i,t){return[{hours:Ti(i,t,0),minutes:Ti(i,t+1,0),seconds:Ti(i,t+2,0),milliseconds:El(i[t+3])},null,t+4]}function Ea(i,t){let e=!i[t]&&!i[t+1],n=so(i[t+1],i[t+2]),a=e?null:Mt.instance(n);return[{},a,t+3]}function Sa(i,t){let e=i[t]?Dn.create(i[t]):null;return[{},e,t+1]}var Tb=RegExp(`^T?${Al.source}$`),Fb=/^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;function Pb(i){let[t,e,n,a,r,o,s,l,u]=i,y=t[0]==="-",A=l&&l[0]==="-",Y=(S,le=!1)=>S!==void 0&&(le||S&&y)?-S:S;return[{years:Y(Rn(e)),months:Y(Rn(n)),weeks:Y(Rn(a)),days:Y(Rn(r)),hours:Y(Rn(o)),minutes:Y(Rn(s)),seconds:Y(Rn(l),l==="-0"),milliseconds:Y(El(u),A)}]}var Vb={GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480};function Tl(i,t,e,n,a,r,o){let s={year:t.length===2?Dl(vn(t)):vn(t),month:$m.indexOf(e)+1,day:vn(n),hour:vn(a),minute:vn(r)};return o&&(s.second=vn(o)),i&&(s.weekday=i.length>3?Km.indexOf(i)+1:Qm.indexOf(i)+1),s}var Rb=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;function Nb(i){let[,t,e,n,a,r,o,s,l,u,y,A]=i,Y=Tl(t,a,n,e,r,o,s),S;return l?S=Vb[l]:u?S=0:S=so(y,A),[Y,new Mt(S)]}function Lb(i){return i.replace(/\([^()]*\)|[\n\t]/g," ").replace(/(\s\s+)/g," ").trim()}var Bb=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/,jb=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/,zb=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;function im(i){let[,t,e,n,a,r,o,s]=i;return[Tl(t,a,n,e,r,o,s),Mt.utcInstance]}function Hb(i){let[,t,e,n,a,r,o,s]=i;return[Tl(t,s,e,n,a,r,o),Mt.utcInstance]}var Wb=Vi(Mb,Il),Ub=Vi(wb,Il),qb=Vi(kb,Il),Yb=Vi(ap),op=Ri(Ib,Li,Ea,Sa),Gb=Ri(Ob,Li,Ea,Sa),$b=Ri(Eb,Li,Ea,Sa),Zb=Ri(Li,Ea,Sa);function Kb(i){return Ni(i,[Wb,op],[Ub,Gb],[qb,$b],[Yb,Zb])}function Qb(i){return Ni(Lb(i),[Rb,Nb])}function Xb(i){return Ni(i,[Bb,im],[jb,im],[zb,Hb])}function Jb(i){return Ni(i,[Fb,Pb])}var ev=Ri(Li);function tv(i){return Ni(i,[Tb,ev])}var nv=Vi(Sb,Ab),iv=Vi(rp),av=Ri(Li,Ea,Sa);function rv(i){return Ni(i,[nv,op],[iv,av])}var am="Invalid Duration",sp={weeks:{days:7,hours:168,minutes:10080,seconds:10080*60,milliseconds:10080*60*1e3},days:{hours:24,minutes:1440,seconds:1440*60,milliseconds:1440*60*1e3},hours:{minutes:60,seconds:3600,milliseconds:3600*1e3},minutes:{seconds:60,milliseconds:60*1e3},seconds:{milliseconds:1e3}},ov=g({years:{quarters:4,months:12,weeks:52,days:365,hours:365*24,minutes:365*24*60,seconds:365*24*60*60,milliseconds:365*24*60*60*1e3},quarters:{months:3,weeks:13,days:91,hours:2184,minutes:2184*60,seconds:2184*60*60,milliseconds:2184*60*60*1e3},months:{weeks:4,days:30,hours:720,minutes:720*60,seconds:720*60*60,milliseconds:720*60*60*1e3}},sp),Ct=146097/400,Oi=146097/4800,sv=g({years:{quarters:4,months:12,weeks:Ct/7,days:Ct,hours:Ct*24,minutes:Ct*24*60,seconds:Ct*24*60*60,milliseconds:Ct*24*60*60*1e3},quarters:{months:3,weeks:Ct/28,days:Ct/4,hours:Ct*24/4,minutes:Ct*24*60/4,seconds:Ct*24*60*60/4,milliseconds:Ct*24*60*60*1e3/4},months:{weeks:Oi/7,days:Oi,hours:Oi*24,minutes:Oi*24*60,seconds:Oi*24*60*60,milliseconds:Oi*24*60*60*1e3}},sp),Ln=["years","quarters","months","weeks","days","hours","minutes","seconds","milliseconds"],lv=Ln.slice(0).reverse();function Kt(i,t,e=!1){let n={values:e?t.values:g(g({},i.values),t.values||{}),loc:i.loc.clone(t.loc),conversionAccuracy:t.conversionAccuracy||i.conversionAccuracy,matrix:t.matrix||i.matrix};return new Ne(n)}function lp(i,t){let e=t.milliseconds??0;for(let n of lv.slice(1))t[n]&&(e+=t[n]*i[n].milliseconds);return e}function rm(i,t){let e=lp(i,t)<0?-1:1;Ln.reduceRight((n,a)=>{if(L(t[a]))return n;if(n){let r=t[n]*e,o=i[a][n],s=Math.floor(r/o);t[a]+=s*e,t[n]-=s*o*e}return a},null),Ln.reduce((n,a)=>{if(L(t[a]))return n;if(n){let r=t[n]%1;t[n]-=r,t[a]+=r*i[n][a]}return a},null)}function om(i){let t={};for(let[e,n]of Object.entries(i))n!==0&&(t[e]=n);return t}var Ne=class i{constructor(t){let e=t.conversionAccuracy==="longterm"||!1,n=e?sv:ov;t.matrix&&(n=t.matrix),this.values=t.values,this.loc=t.loc||se.create(),this.conversionAccuracy=e?"longterm":"casual",this.invalid=t.invalid||null,this.matrix=n,this.isLuxonDuration=!0}static fromMillis(t,e){return i.fromObject({milliseconds:t},e)}static fromObject(t,e={}){if(t==null||typeof t!="object")throw new Re(`Duration.fromObject: argument expected to be an object, got ${t===null?"null":typeof t}`);return new i({values:io(t,i.normalizeUnit),loc:se.fromObject(e),conversionAccuracy:e.conversionAccuracy,matrix:e.matrix})}static fromDurationLike(t){if(xn(t))return i.fromMillis(t);if(i.isDuration(t))return t;if(typeof t=="object")return i.fromObject(t);throw new Re(`Unknown duration argument ${t} of type ${typeof t}`)}static fromISO(t,e){let[n]=Jb(t);return n?i.fromObject(n,e):i.invalid("unparsable",`the input "${t}" can't be parsed as ISO 8601`)}static fromISOTime(t,e){let[n]=tv(t);return n?i.fromObject(n,e):i.invalid("unparsable",`the input "${t}" can't be parsed as ISO 8601`)}static invalid(t,e=null){if(!t)throw new Re("need to specify a reason the Duration is invalid");let n=t instanceof mt?t:new mt(t,e);if(ge.throwOnInvalid)throw new dl(n);return new i({invalid:n})}static normalizeUnit(t){let e={year:"years",years:"years",quarter:"quarters",quarters:"quarters",month:"months",months:"months",week:"weeks",weeks:"weeks",day:"days",days:"days",hour:"hours",hours:"hours",minute:"minutes",minutes:"minutes",second:"seconds",seconds:"seconds",millisecond:"milliseconds",milliseconds:"milliseconds"}[t&&t.toLowerCase()];if(!e)throw new Xr(t);return e}static isDuration(t){return t&&t.isLuxonDuration||!1}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}toFormat(t,e={}){let n=U(g({},e),{floor:e.round!==!1&&e.floor!==!1});return this.isValid?ut.create(this.loc,n).formatDurationFromString(this,t):am}toHuman(t={}){if(!this.isValid)return am;let e=t.showZeros!==!1,n=Ln.map(a=>{let r=this.values[a];return L(r)||r===0&&!e?null:this.loc.numberFormatter(U(g({style:"unit",unitDisplay:"long"},t),{unit:a.slice(0,-1)})).format(r)}).filter(a=>a);return this.loc.listFormatter(g({type:"conjunction",style:t.listStyle||"narrow"},t)).format(n)}toObject(){return this.isValid?g({},this.values):{}}toISO(){if(!this.isValid)return null;let t="P";return this.years!==0&&(t+=this.years+"Y"),(this.months!==0||this.quarters!==0)&&(t+=this.months+this.quarters*3+"M"),this.weeks!==0&&(t+=this.weeks+"W"),this.days!==0&&(t+=this.days+"D"),(this.hours!==0||this.minutes!==0||this.seconds!==0||this.milliseconds!==0)&&(t+="T"),this.hours!==0&&(t+=this.hours+"H"),this.minutes!==0&&(t+=this.minutes+"M"),(this.seconds!==0||this.milliseconds!==0)&&(t+=Sl(this.seconds+this.milliseconds/1e3,3)+"S"),t==="P"&&(t+="T0S"),t}toISOTime(t={}){if(!this.isValid)return null;let e=this.toMillis();return e<0||e>=864e5?null:(t=U(g({suppressMilliseconds:!1,suppressSeconds:!1,includePrefix:!1,format:"extended"},t),{includeOffset:!1}),re.fromMillis(e,{zone:"UTC"}).toISOTime(t))}toJSON(){return this.toISO()}toString(){return this.toISO()}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`Duration { values: ${JSON.stringify(this.values)} }`:`Duration { Invalid, reason: ${this.invalidReason} }`}toMillis(){return this.isValid?lp(this.matrix,this.values):NaN}valueOf(){return this.toMillis()}plus(t){if(!this.isValid)return this;let e=i.fromDurationLike(t),n={};for(let a of Ln)(Pi(e.values,a)||Pi(this.values,a))&&(n[a]=e.get(a)+this.get(a));return Kt(this,{values:n},!0)}minus(t){if(!this.isValid)return this;let e=i.fromDurationLike(t);return this.plus(e.negate())}mapUnits(t){if(!this.isValid)return this;let e={};for(let n of Object.keys(this.values))e[n]=Gm(t(this.values[n],n));return Kt(this,{values:e},!0)}get(t){return this[i.normalizeUnit(t)]}set(t){if(!this.isValid)return this;let e=g(g({},this.values),io(t,i.normalizeUnit));return Kt(this,{values:e})}reconfigure({locale:t,numberingSystem:e,conversionAccuracy:n,matrix:a}={}){let o={loc:this.loc.clone({locale:t,numberingSystem:e}),matrix:a,conversionAccuracy:n};return Kt(this,o)}as(t){return this.isValid?this.shiftTo(t).get(t):NaN}normalize(){if(!this.isValid)return this;let t=this.toObject();return rm(this.matrix,t),Kt(this,{values:t},!0)}rescale(){if(!this.isValid)return this;let t=om(this.normalize().shiftToAll().toObject());return Kt(this,{values:t},!0)}shiftTo(...t){if(!this.isValid)return this;if(t.length===0)return this;t=t.map(o=>i.normalizeUnit(o));let e={},n={},a=this.toObject(),r;for(let o of Ln)if(t.indexOf(o)>=0){r=o;let s=0;for(let u in n)s+=this.matrix[u][o]*n[u],n[u]=0;xn(a[o])&&(s+=a[o]);let l=Math.trunc(s);e[o]=l,n[o]=(s*1e3-l*1e3)/1e3}else xn(a[o])&&(n[o]=a[o]);for(let o in n)n[o]!==0&&(e[r]+=o===r?n[o]:n[o]/this.matrix[r][o]);return rm(this.matrix,e),Kt(this,{values:e},!0)}shiftToAll(){return this.isValid?this.shiftTo("years","months","weeks","days","hours","minutes","seconds","milliseconds"):this}negate(){if(!this.isValid)return this;let t={};for(let e of Object.keys(this.values))t[e]=this.values[e]===0?0:-this.values[e];return Kt(this,{values:t},!0)}removeZeros(){if(!this.isValid)return this;let t=om(this.values);return Kt(this,{values:t},!0)}get years(){return this.isValid?this.values.years||0:NaN}get quarters(){return this.isValid?this.values.quarters||0:NaN}get months(){return this.isValid?this.values.months||0:NaN}get weeks(){return this.isValid?this.values.weeks||0:NaN}get days(){return this.isValid?this.values.days||0:NaN}get hours(){return this.isValid?this.values.hours||0:NaN}get minutes(){return this.isValid?this.values.minutes||0:NaN}get seconds(){return this.isValid?this.values.seconds||0:NaN}get milliseconds(){return this.isValid?this.values.milliseconds||0:NaN}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}equals(t){if(!this.isValid||!t.isValid||!this.loc.equals(t.loc))return!1;function e(n,a){return n===void 0||n===0?a===void 0||a===0:n===a}for(let n of Ln)if(!e(this.values[n],t.values[n]))return!1;return!0}},Ei="Invalid Interval";function dv(i,t){return!i||!i.isValid?Fi.invalid("missing or invalid start"):!t||!t.isValid?Fi.invalid("missing or invalid end"):t<i?Fi.invalid("end before start",`The end of an interval must be after its start, but you had start=${i.toISO()} and end=${t.toISO()}`):null}var Fi=class i{constructor(t){this.s=t.start,this.e=t.end,this.invalid=t.invalid||null,this.isLuxonInterval=!0}static invalid(t,e=null){if(!t)throw new Re("need to specify a reason the Interval is invalid");let n=t instanceof mt?t:new mt(t,e);if(ge.throwOnInvalid)throw new ll(n);return new i({invalid:n})}static fromDateTimes(t,e){let n=Ca(t),a=Ca(e),r=dv(n,a);return r??new i({start:n,end:a})}static after(t,e){let n=Ne.fromDurationLike(e),a=Ca(t);return i.fromDateTimes(a,a.plus(n))}static before(t,e){let n=Ne.fromDurationLike(e),a=Ca(t);return i.fromDateTimes(a.minus(n),a)}static fromISO(t,e){let[n,a]=(t||"").split("/",2);if(n&&a){let r,o;try{r=re.fromISO(n,e),o=r.isValid}catch{o=!1}let s,l;try{s=re.fromISO(a,e),l=s.isValid}catch{l=!1}if(o&&l)return i.fromDateTimes(r,s);if(o){let u=Ne.fromISO(a,e);if(u.isValid)return i.after(r,u)}else if(l){let u=Ne.fromISO(n,e);if(u.isValid)return i.before(s,u)}}return i.invalid("unparsable",`the input "${t}" can't be parsed as ISO 8601`)}static isInterval(t){return t&&t.isLuxonInterval||!1}get start(){return this.isValid?this.s:null}get end(){return this.isValid?this.e:null}get lastDateTime(){return this.isValid&&this.e?this.e.minus(1):null}get isValid(){return this.invalidReason===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}length(t="milliseconds"){return this.isValid?this.toDuration(t).get(t):NaN}count(t="milliseconds",e){if(!this.isValid)return NaN;let n=this.start.startOf(t,e),a;return e?.useLocaleWeeks?a=this.end.reconfigure({locale:n.locale}):a=this.end,a=a.startOf(t,e),Math.floor(a.diff(n,t).get(t))+(a.valueOf()!==this.end.valueOf())}hasSame(t){return this.isValid?this.isEmpty()||this.e.minus(1).hasSame(this.s,t):!1}isEmpty(){return this.s.valueOf()===this.e.valueOf()}isAfter(t){return this.isValid?this.s>t:!1}isBefore(t){return this.isValid?this.e<=t:!1}contains(t){return this.isValid?this.s<=t&&this.e>t:!1}set({start:t,end:e}={}){return this.isValid?i.fromDateTimes(t||this.s,e||this.e):this}splitAt(...t){if(!this.isValid)return[];let e=t.map(Ca).filter(o=>this.contains(o)).sort((o,s)=>o.toMillis()-s.toMillis()),n=[],{s:a}=this,r=0;for(;a<this.e;){let o=e[r]||this.e,s=+o>+this.e?this.e:o;n.push(i.fromDateTimes(a,s)),a=s,r+=1}return n}splitBy(t){let e=Ne.fromDurationLike(t);if(!this.isValid||!e.isValid||e.as("milliseconds")===0)return[];let{s:n}=this,a=1,r,o=[];for(;n<this.e;){let s=this.start.plus(e.mapUnits(l=>l*a));r=+s>+this.e?this.e:s,o.push(i.fromDateTimes(n,r)),n=r,a+=1}return o}divideEqually(t){return this.isValid?this.splitBy(this.length()/t).slice(0,t):[]}overlaps(t){return this.e>t.s&&this.s<t.e}abutsStart(t){return this.isValid?+this.e==+t.s:!1}abutsEnd(t){return this.isValid?+t.e==+this.s:!1}engulfs(t){return this.isValid?this.s<=t.s&&this.e>=t.e:!1}equals(t){return!this.isValid||!t.isValid?!1:this.s.equals(t.s)&&this.e.equals(t.e)}intersection(t){if(!this.isValid)return this;let e=this.s>t.s?this.s:t.s,n=this.e<t.e?this.e:t.e;return e>=n?null:i.fromDateTimes(e,n)}union(t){if(!this.isValid)return this;let e=this.s<t.s?this.s:t.s,n=this.e>t.e?this.e:t.e;return i.fromDateTimes(e,n)}static merge(t){let[e,n]=t.sort((a,r)=>a.s-r.s).reduce(([a,r],o)=>r?r.overlaps(o)||r.abutsStart(o)?[a,r.union(o)]:[a.concat([r]),o]:[a,o],[[],null]);return n&&e.push(n),e}static xor(t){let e=null,n=0,a=[],r=t.map(l=>[{time:l.s,type:"s"},{time:l.e,type:"e"}]),o=Array.prototype.concat(...r),s=o.sort((l,u)=>l.time-u.time);for(let l of s)n+=l.type==="s"?1:-1,n===1?e=l.time:(e&&+e!=+l.time&&a.push(i.fromDateTimes(e,l.time)),e=null);return i.merge(a)}difference(...t){return i.xor([this].concat(t)).map(e=>this.intersection(e)).filter(e=>e&&!e.isEmpty())}toString(){return this.isValid?`[${this.s.toISO()} \u2013 ${this.e.toISO()})`:Ei}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`:`Interval { Invalid, reason: ${this.invalidReason} }`}toLocaleString(t=Jr,e={}){return this.isValid?ut.create(this.s.loc.clone(e),t).formatInterval(this):Ei}toISO(t){return this.isValid?`${this.s.toISO(t)}/${this.e.toISO(t)}`:Ei}toISODate(){return this.isValid?`${this.s.toISODate()}/${this.e.toISODate()}`:Ei}toISOTime(t){return this.isValid?`${this.s.toISOTime(t)}/${this.e.toISOTime(t)}`:Ei}toFormat(t,{separator:e=" \u2013 "}={}){return this.isValid?`${this.s.toFormat(t)}${e}${this.e.toFormat(t)}`:Ei}toDuration(t,e){return this.isValid?this.e.diff(this.s,t,e):Ne.invalid(this.invalidReason)}mapEndpoints(t){return i.fromDateTimes(t(this.s),t(this.e))}},Ai=class{static hasDST(t=ge.defaultZone){let e=re.now().setZone(t).set({month:12});return!t.isUniversal&&e.offset!==e.set({month:6}).offset}static isValidIANAZone(t){return Dn.isValidZone(t)}static normalizeZone(t){return yn(t,ge.defaultZone)}static getStartOfWeek({locale:t=null,locObj:e=null}={}){return(e||se.create(t)).getStartOfWeek()}static getMinimumDaysInFirstWeek({locale:t=null,locObj:e=null}={}){return(e||se.create(t)).getMinDaysInFirstWeek()}static getWeekendWeekdays({locale:t=null,locObj:e=null}={}){return(e||se.create(t)).getWeekendDays().slice()}static months(t="long",{locale:e=null,numberingSystem:n=null,locObj:a=null,outputCalendar:r="gregory"}={}){return(a||se.create(e,n,r)).months(t)}static monthsFormat(t="long",{locale:e=null,numberingSystem:n=null,locObj:a=null,outputCalendar:r="gregory"}={}){return(a||se.create(e,n,r)).months(t,!0)}static weekdays(t="long",{locale:e=null,numberingSystem:n=null,locObj:a=null}={}){return(a||se.create(e,n,null)).weekdays(t)}static weekdaysFormat(t="long",{locale:e=null,numberingSystem:n=null,locObj:a=null}={}){return(a||se.create(e,n,null)).weekdays(t,!0)}static meridiems({locale:t=null}={}){return se.create(t).meridiems()}static eras(t="short",{locale:e=null}={}){return se.create(e,null,"gregory").eras(t)}static features(){return{relative:Um(),localeWeek:qm()}}};function sm(i,t){let e=a=>a.toUTC(0,{keepLocalTime:!0}).startOf("day").valueOf(),n=e(t)-e(i);return Math.floor(Ne.fromMillis(n).as("days"))}function cv(i,t,e){let n=[["years",(l,u)=>u.year-l.year],["quarters",(l,u)=>u.quarter-l.quarter+(u.year-l.year)*4],["months",(l,u)=>u.month-l.month+(u.year-l.year)*12],["weeks",(l,u)=>{let y=sm(l,u);return(y-y%7)/7}],["days",sm]],a={},r=i,o,s;for(let[l,u]of n)e.indexOf(l)>=0&&(o=l,a[l]=u(i,t),s=r.plus(a),s>t?(a[l]--,i=r.plus(a),i>t&&(s=i,a[l]--,i=r.plus(a))):i=s);return[i,a,s,o]}function uv(i,t,e,n){let[a,r,o,s]=cv(i,t,e),l=t-a,u=e.filter(A=>["hours","minutes","seconds","milliseconds"].indexOf(A)>=0);u.length===0&&(o<t&&(o=a.plus({[s]:1})),o!==a&&(r[s]=(r[s]||0)+l/(o-a)));let y=Ne.fromObject(r,n);return u.length>0?Ne.fromMillis(l,n).shiftTo(...u).plus(y):y}var mv="missing Intl.DateTimeFormat.formatToParts support";function ae(i,t=e=>e){return{regex:i,deser:([e])=>t(nb(e))}}var pv="\xA0",dp=`[ ${pv}]`,cp=new RegExp(dp,"g");function hv(i){return i.replace(/\./g,"\\.?").replace(cp,dp)}function lm(i){return i.replace(/\./g,"").replace(cp," ").toLowerCase()}function It(i,t){return i===null?null:{regex:RegExp(i.map(hv).join("|")),deser:([e])=>i.findIndex(n=>lm(e)===lm(n))+t}}function dm(i,t){return{regex:i,deser:([,e,n])=>so(e,n),groups:t}}function Yr(i){return{regex:i,deser:([t])=>t}}function fv(i){return i.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g,"\\$&")}function gv(i,t){let e=At(t),n=At(t,"{2}"),a=At(t,"{3}"),r=At(t,"{4}"),o=At(t,"{6}"),s=At(t,"{1,2}"),l=At(t,"{1,3}"),u=At(t,"{1,6}"),y=At(t,"{1,9}"),A=At(t,"{2,4}"),Y=At(t,"{4,6}"),S=Ye=>({regex:RegExp(fv(Ye.val)),deser:([jt])=>jt,literal:!0}),ye=(Ye=>{if(i.literal)return S(Ye);switch(Ye.val){case"G":return It(t.eras("short"),0);case"GG":return It(t.eras("long"),0);case"y":return ae(u);case"yy":return ae(A,Dl);case"yyyy":return ae(r);case"yyyyy":return ae(Y);case"yyyyyy":return ae(o);case"M":return ae(s);case"MM":return ae(n);case"MMM":return It(t.months("short",!0),1);case"MMMM":return It(t.months("long",!0),1);case"L":return ae(s);case"LL":return ae(n);case"LLL":return It(t.months("short",!1),1);case"LLLL":return It(t.months("long",!1),1);case"d":return ae(s);case"dd":return ae(n);case"o":return ae(l);case"ooo":return ae(a);case"HH":return ae(n);case"H":return ae(s);case"hh":return ae(n);case"h":return ae(s);case"mm":return ae(n);case"m":return ae(s);case"q":return ae(s);case"qq":return ae(n);case"s":return ae(s);case"ss":return ae(n);case"S":return ae(l);case"SSS":return ae(a);case"u":return Yr(y);case"uu":return Yr(s);case"uuu":return ae(e);case"a":return It(t.meridiems(),0);case"kkkk":return ae(r);case"kk":return ae(A,Dl);case"W":return ae(s);case"WW":return ae(n);case"E":case"c":return ae(e);case"EEE":return It(t.weekdays("short",!1),1);case"EEEE":return It(t.weekdays("long",!1),1);case"ccc":return It(t.weekdays("short",!0),1);case"cccc":return It(t.weekdays("long",!0),1);case"Z":case"ZZ":return dm(new RegExp(`([+-]${s.source})(?::(${n.source}))?`),2);case"ZZZ":return dm(new RegExp(`([+-]${s.source})(${n.source})?`),2);case"z":return Yr(/[a-z_+-/]{1,256}?/i);case" ":return Yr(/[^\S\n\r]/);default:return S(Ye)}})(i)||{invalidReason:mv};return ye.token=i,ye}var _v={year:{"2-digit":"yy",numeric:"yyyyy"},month:{numeric:"M","2-digit":"MM",short:"MMM",long:"MMMM"},day:{numeric:"d","2-digit":"dd"},weekday:{short:"EEE",long:"EEEE"},dayperiod:"a",dayPeriod:"a",hour12:{numeric:"h","2-digit":"hh"},hour24:{numeric:"H","2-digit":"HH"},minute:{numeric:"m","2-digit":"mm"},second:{numeric:"s","2-digit":"ss"},timeZoneName:{long:"ZZZZZ",short:"ZZZ"}};function bv(i,t,e){let{type:n,value:a}=i;if(n==="literal"){let l=/^\s+$/.test(a);return{literal:!l,val:l?" ":a}}let r=t[n],o=n;n==="hour"&&(t.hour12!=null?o=t.hour12?"hour12":"hour24":t.hourCycle!=null?t.hourCycle==="h11"||t.hourCycle==="h12"?o="hour12":o="hour24":o=e.hour12?"hour12":"hour24");let s=_v[o];if(typeof s=="object"&&(s=s[r]),s)return{literal:!1,val:s}}function vv(i){return[`^${i.map(e=>e.regex).reduce((e,n)=>`${e}(${n.source})`,"")}$`,i]}function yv(i,t,e){let n=i.match(t);if(n){let a={},r=1;for(let o in e)if(Pi(e,o)){let s=e[o],l=s.groups?s.groups+1:1;!s.literal&&s.token&&(a[s.token.val[0]]=s.deser(n.slice(r,r+l))),r+=l}return[n,a]}else return[n,{}]}function Cv(i){let t=r=>{switch(r){case"S":return"millisecond";case"s":return"second";case"m":return"minute";case"h":case"H":return"hour";case"d":return"day";case"o":return"ordinal";case"L":case"M":return"month";case"y":return"year";case"E":case"c":return"weekday";case"W":return"weekNumber";case"k":return"weekYear";case"q":return"quarter";default:return null}},e=null,n;return L(i.z)||(e=Dn.create(i.z)),L(i.Z)||(e||(e=new Mt(i.Z)),n=i.Z),L(i.q)||(i.M=(i.q-1)*3+1),L(i.h)||(i.h<12&&i.a===1?i.h+=12:i.h===12&&i.a===0&&(i.h=0)),i.G===0&&i.y&&(i.y=-i.y),L(i.u)||(i.S=El(i.u)),[Object.keys(i).reduce((r,o)=>{let s=t(o);return s&&(r[s]=i[o]),r},{}),e,n]}var nl=null;function xv(){return nl||(nl=re.fromMillis(1555555555555)),nl}function Dv(i,t){if(i.literal)return i;let e=ut.macroTokenToFormatOpts(i.val),n=pp(e,t);return n==null||n.includes(void 0)?i:n}function up(i,t){return Array.prototype.concat(...i.map(e=>Dv(e,t)))}var ao=class{constructor(t,e){if(this.locale=t,this.format=e,this.tokens=up(ut.parseFormat(e),t),this.units=this.tokens.map(n=>gv(n,t)),this.disqualifyingUnit=this.units.find(n=>n.invalidReason),!this.disqualifyingUnit){let[n,a]=vv(this.units);this.regex=RegExp(n,"i"),this.handlers=a}}explainFromTokens(t){if(this.isValid){let[e,n]=yv(t,this.regex,this.handlers),[a,r,o]=n?Cv(n):[null,null,void 0];if(Pi(n,"a")&&Pi(n,"H"))throw new Cn("Can't include meridiem when specifying 24-hour format");return{input:t,tokens:this.tokens,regex:this.regex,rawMatches:e,matches:n,result:a,zone:r,specificOffset:o}}else return{input:t,tokens:this.tokens,invalidReason:this.invalidReason}}get isValid(){return!this.disqualifyingUnit}get invalidReason(){return this.disqualifyingUnit?this.disqualifyingUnit.invalidReason:null}};function mp(i,t,e){return new ao(i,e).explainFromTokens(t)}function Mv(i,t,e){let{result:n,zone:a,specificOffset:r,invalidReason:o}=mp(i,t,e);return[n,a,r,o]}function pp(i,t){if(!i)return null;let n=ut.create(t,i).dtFormatter(xv()),a=n.formatToParts(),r=n.resolvedOptions();return a.map(o=>bv(o,i,r))}var il="Invalid DateTime",cm=864e13;function Da(i){return new mt("unsupported zone",`the zone "${i.name}" is not supported`)}function al(i){return i.weekData===null&&(i.weekData=to(i.c)),i.weekData}function rl(i){return i.localWeekData===null&&(i.localWeekData=to(i.c,i.loc.getMinDaysInFirstWeek(),i.loc.getStartOfWeek())),i.localWeekData}function Nn(i,t){let e={ts:i.ts,zone:i.zone,c:i.c,o:i.o,loc:i.loc,invalid:i.invalid};return new re(U(g(g({},e),t),{old:e}))}function hp(i,t,e){let n=i-t*60*1e3,a=e.offset(n);if(t===a)return[n,t];n-=(a-t)*60*1e3;let r=e.offset(n);return a===r?[n,a]:[i-Math.min(a,r)*60*1e3,Math.max(a,r)]}function Gr(i,t){i+=t*60*1e3;let e=new Date(i);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours(),minute:e.getUTCMinutes(),second:e.getUTCSeconds(),millisecond:e.getUTCMilliseconds()}}function Zr(i,t,e){return hp(oo(i),t,e)}function um(i,t){let e=i.o,n=i.c.year+Math.trunc(t.years),a=i.c.month+Math.trunc(t.months)+Math.trunc(t.quarters)*3,r=U(g({},i.c),{year:n,month:a,day:Math.min(i.c.day,no(n,a))+Math.trunc(t.days)+Math.trunc(t.weeks)*7}),o=Ne.fromObject({years:t.years-Math.trunc(t.years),quarters:t.quarters-Math.trunc(t.quarters),months:t.months-Math.trunc(t.months),weeks:t.weeks-Math.trunc(t.weeks),days:t.days-Math.trunc(t.days),hours:t.hours,minutes:t.minutes,seconds:t.seconds,milliseconds:t.milliseconds}).as("milliseconds"),s=oo(r),[l,u]=hp(s,e,i.zone);return o!==0&&(l+=o,u=i.zone.offset(l)),{ts:l,o:u}}function Si(i,t,e,n,a,r){let{setZone:o,zone:s}=e;if(i&&Object.keys(i).length!==0||t){let l=t||s,u=re.fromObject(i,U(g({},e),{zone:l,specificOffset:r}));return o?u:u.setZone(s)}else return re.invalid(new mt("unparsable",`the input "${a}" can't be parsed as ${n}`))}function $r(i,t,e=!0){return i.isValid?ut.create(se.create("en-US"),{allowZ:e,forceSimple:!0}).formatDateTimeFromString(i,t):null}function ol(i,t,e){let n=i.c.year>9999||i.c.year<0,a="";if(n&&i.c.year>=0&&(a+="+"),a+=Ee(i.c.year,n?6:4),e==="year")return a;if(t){if(a+="-",a+=Ee(i.c.month),e==="month")return a;a+="-"}else if(a+=Ee(i.c.month),e==="month")return a;return a+=Ee(i.c.day),a}function mm(i,t,e,n,a,r,o){let s=!e||i.c.millisecond!==0||i.c.second!==0,l="";switch(o){case"day":case"month":case"year":break;default:if(l+=Ee(i.c.hour),o==="hour")break;if(t){if(l+=":",l+=Ee(i.c.minute),o==="minute")break;s&&(l+=":",l+=Ee(i.c.second))}else{if(l+=Ee(i.c.minute),o==="minute")break;s&&(l+=Ee(i.c.second))}if(o==="second")break;s&&(!n||i.c.millisecond!==0)&&(l+=".",l+=Ee(i.c.millisecond,3))}return a&&(i.isOffsetFixed&&i.offset===0&&!r?l+="Z":i.o<0?(l+="-",l+=Ee(Math.trunc(-i.o/60)),l+=":",l+=Ee(Math.trunc(-i.o%60))):(l+="+",l+=Ee(Math.trunc(i.o/60)),l+=":",l+=Ee(Math.trunc(i.o%60)))),r&&(l+="["+i.zone.ianaName+"]"),l}var fp={month:1,day:1,hour:0,minute:0,second:0,millisecond:0},wv={weekNumber:1,weekday:1,hour:0,minute:0,second:0,millisecond:0},kv={ordinal:1,hour:0,minute:0,second:0,millisecond:0},Kr=["year","month","day","hour","minute","second","millisecond"],Ov=["weekYear","weekNumber","weekday","hour","minute","second","millisecond"],Ev=["year","ordinal","hour","minute","second","millisecond"];function Qr(i){let t={year:"year",years:"year",month:"month",months:"month",day:"day",days:"day",hour:"hour",hours:"hour",minute:"minute",minutes:"minute",quarter:"quarter",quarters:"quarter",second:"second",seconds:"second",millisecond:"millisecond",milliseconds:"millisecond",weekday:"weekday",weekdays:"weekday",weeknumber:"weekNumber",weeksnumber:"weekNumber",weeknumbers:"weekNumber",weekyear:"weekYear",weekyears:"weekYear",ordinal:"ordinal"}[i.toLowerCase()];if(!t)throw new Xr(i);return t}function pm(i){switch(i.toLowerCase()){case"localweekday":case"localweekdays":return"localWeekday";case"localweeknumber":case"localweeknumbers":return"localWeekNumber";case"localweekyear":case"localweekyears":return"localWeekYear";default:return Qr(i)}}function Sv(i){if(Ma===void 0&&(Ma=ge.now()),i.type!=="iana")return i.offset(Ma);let t=i.name,e=Ml.get(t);return e===void 0&&(e=i.offset(Ma),Ml.set(t,e)),e}function hm(i,t){let e=yn(t.zone,ge.defaultZone);if(!e.isValid)return re.invalid(Da(e));let n=se.fromObject(t),a,r;if(L(i.year))a=ge.now();else{for(let l of Kr)L(i[l])&&(i[l]=fp[l]);let o=Hm(i)||Wm(i);if(o)return re.invalid(o);let s=Sv(e);[a,r]=Zr(i,s,e)}return new re({ts:a,zone:e,loc:n,o:r})}function fm(i,t,e){let n=L(e.round)?!0:e.round,a=L(e.rounding)?"trunc":e.rounding,r=(s,l)=>(s=Sl(s,n||e.calendary?0:2,e.calendary?"round":a),t.loc.clone(e).relFormatter(e).format(s,l)),o=s=>e.calendary?t.hasSame(i,s)?0:t.startOf(s).diff(i.startOf(s),s).get(s):t.diff(i,s).get(s);if(e.unit)return r(o(e.unit),e.unit);for(let s of e.units){let l=o(s);if(Math.abs(l)>=1)return r(l,s)}return r(i>t?-0:0,e.units[e.units.length-1])}function gm(i){let t={},e;return i.length>0&&typeof i[i.length-1]=="object"?(t=i[i.length-1],e=Array.from(i).slice(0,i.length-1)):e=Array.from(i),[t,e]}var Ma,Ml=new Map,re=class i{constructor(t){let e=t.zone||ge.defaultZone,n=t.invalid||(Number.isNaN(t.ts)?new mt("invalid input"):null)||(e.isValid?null:Da(e));this.ts=L(t.ts)?ge.now():t.ts;let a=null,r=null;if(!n)if(t.old&&t.old.ts===this.ts&&t.old.zone.equals(e))[a,r]=[t.old.c,t.old.o];else{let s=xn(t.o)&&!t.old?t.o:e.offset(this.ts);a=Gr(this.ts,s),n=Number.isNaN(a.year)?new mt("invalid input"):null,a=n?null:a,r=n?null:s}this._zone=e,this.loc=t.loc||se.create(),this.invalid=n,this.weekData=null,this.localWeekData=null,this.c=a,this.o=r,this.isLuxonDateTime=!0}static now(){return new i({})}static local(){let[t,e]=gm(arguments),[n,a,r,o,s,l,u]=e;return hm({year:n,month:a,day:r,hour:o,minute:s,second:l,millisecond:u},t)}static utc(){let[t,e]=gm(arguments),[n,a,r,o,s,l,u]=e;return t.zone=Mt.utcInstance,hm({year:n,month:a,day:r,hour:o,minute:s,second:l,millisecond:u},t)}static fromJSDate(t,e={}){let n=sb(t)?t.valueOf():NaN;if(Number.isNaN(n))return i.invalid("invalid input");let a=yn(e.zone,ge.defaultZone);return a.isValid?new i({ts:n,zone:a,loc:se.fromObject(e)}):i.invalid(Da(a))}static fromMillis(t,e={}){if(xn(t))return t<-cm||t>cm?i.invalid("Timestamp out of range"):new i({ts:t,zone:yn(e.zone,ge.defaultZone),loc:se.fromObject(e)});throw new Re(`fromMillis requires a numerical input, but received a ${typeof t} with value ${t}`)}static fromSeconds(t,e={}){if(xn(t))return new i({ts:t*1e3,zone:yn(e.zone,ge.defaultZone),loc:se.fromObject(e)});throw new Re("fromSeconds requires a numerical input")}static fromObject(t,e={}){t=t||{};let n=yn(e.zone,ge.defaultZone);if(!n.isValid)return i.invalid(Da(n));let a=se.fromObject(e),r=io(t,pm),{minDaysInFirstWeek:o,startOfWeek:s}=Ju(r,a),l=ge.now(),u=L(e.specificOffset)?n.offset(l):e.specificOffset,y=!L(r.ordinal),A=!L(r.year),Y=!L(r.month)||!L(r.day),S=A||Y,le=r.weekYear||r.weekNumber;if((S||y)&&le)throw new Cn("Can't mix weekYear/weekNumber units with year/month/day or ordinals");if(Y&&y)throw new Cn("Can't mix ordinal dates with month/day");let ye=le||r.weekday&&!S,Ye,jt,zt=Gr(l,u);ye?(Ye=Ov,jt=wv,zt=to(zt,o,s)):y?(Ye=Ev,jt=kv,zt=tl(zt)):(Ye=Kr,jt=fp);let zi=!1;for(let Wi of Ye){let Np=r[Wi];L(Np)?zi?r[Wi]=jt[Wi]:r[Wi]=zt[Wi]:zi=!0}let Fp=ye?ab(r,o,s):y?rb(r):Hm(r),Fl=Fp||Wm(r);if(Fl)return i.invalid(Fl);let Pp=ye?Qu(r,o,s):y?Xu(r):r,[Vp,Rp]=Zr(Pp,u,n),Hi=new i({ts:Vp,zone:n,o:Rp,loc:a});return r.weekday&&S&&t.weekday!==Hi.weekday?i.invalid("mismatched weekday",`you can't specify both a weekday of ${r.weekday} and a date of ${Hi.toISO()}`):Hi.isValid?Hi:i.invalid(Hi.invalid)}static fromISO(t,e={}){let[n,a]=Kb(t);return Si(n,a,e,"ISO 8601",t)}static fromRFC2822(t,e={}){let[n,a]=Qb(t);return Si(n,a,e,"RFC 2822",t)}static fromHTTP(t,e={}){let[n,a]=Xb(t);return Si(n,a,e,"HTTP",e)}static fromFormat(t,e,n={}){if(L(t)||L(e))throw new Re("fromFormat requires an input string and a format");let{locale:a=null,numberingSystem:r=null}=n,o=se.fromOpts({locale:a,numberingSystem:r,defaultToEN:!0}),[s,l,u,y]=Mv(o,t,e);return y?i.invalid(y):Si(s,l,n,`format ${e}`,t,u)}static fromString(t,e,n={}){return i.fromFormat(t,e,n)}static fromSQL(t,e={}){let[n,a]=rv(t);return Si(n,a,e,"SQL",t)}static invalid(t,e=null){if(!t)throw new Re("need to specify a reason the DateTime is invalid");let n=t instanceof mt?t:new mt(t,e);if(ge.throwOnInvalid)throw new sl(n);return new i({invalid:n})}static isDateTime(t){return t&&t.isLuxonDateTime||!1}static parseFormatForOpts(t,e={}){let n=pp(t,se.fromObject(e));return n?n.map(a=>a?a.val:null).join(""):null}static expandFormat(t,e={}){return up(ut.parseFormat(t),se.fromObject(e)).map(a=>a.val).join("")}static resetCache(){Ma=void 0,Ml.clear()}get(t){return this[t]}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}get outputCalendar(){return this.isValid?this.loc.outputCalendar:null}get zone(){return this._zone}get zoneName(){return this.isValid?this.zone.name:null}get year(){return this.isValid?this.c.year:NaN}get quarter(){return this.isValid?Math.ceil(this.c.month/3):NaN}get month(){return this.isValid?this.c.month:NaN}get day(){return this.isValid?this.c.day:NaN}get hour(){return this.isValid?this.c.hour:NaN}get minute(){return this.isValid?this.c.minute:NaN}get second(){return this.isValid?this.c.second:NaN}get millisecond(){return this.isValid?this.c.millisecond:NaN}get weekYear(){return this.isValid?al(this).weekYear:NaN}get weekNumber(){return this.isValid?al(this).weekNumber:NaN}get weekday(){return this.isValid?al(this).weekday:NaN}get isWeekend(){return this.isValid&&this.loc.getWeekendDays().includes(this.weekday)}get localWeekday(){return this.isValid?rl(this).weekday:NaN}get localWeekNumber(){return this.isValid?rl(this).weekNumber:NaN}get localWeekYear(){return this.isValid?rl(this).weekYear:NaN}get ordinal(){return this.isValid?tl(this.c).ordinal:NaN}get monthShort(){return this.isValid?Ai.months("short",{locObj:this.loc})[this.month-1]:null}get monthLong(){return this.isValid?Ai.months("long",{locObj:this.loc})[this.month-1]:null}get weekdayShort(){return this.isValid?Ai.weekdays("short",{locObj:this.loc})[this.weekday-1]:null}get weekdayLong(){return this.isValid?Ai.weekdays("long",{locObj:this.loc})[this.weekday-1]:null}get offset(){return this.isValid?+this.o:NaN}get offsetNameShort(){return this.isValid?this.zone.offsetName(this.ts,{format:"short",locale:this.locale}):null}get offsetNameLong(){return this.isValid?this.zone.offsetName(this.ts,{format:"long",locale:this.locale}):null}get isOffsetFixed(){return this.isValid?this.zone.isUniversal:null}get isInDST(){return this.isOffsetFixed?!1:this.offset>this.set({month:1,day:1}).offset||this.offset>this.set({month:5}).offset}getPossibleOffsets(){if(!this.isValid||this.isOffsetFixed)return[this];let t=864e5,e=6e4,n=oo(this.c),a=this.zone.offset(n-t),r=this.zone.offset(n+t),o=this.zone.offset(n-a*e),s=this.zone.offset(n-r*e);if(o===s)return[this];let l=n-o*e,u=n-s*e,y=Gr(l,o),A=Gr(u,s);return y.hour===A.hour&&y.minute===A.minute&&y.second===A.second&&y.millisecond===A.millisecond?[Nn(this,{ts:l}),Nn(this,{ts:u})]:[this]}get isInLeapYear(){return Oa(this.year)}get daysInMonth(){return no(this.year,this.month)}get daysInYear(){return this.isValid?Ii(this.year):NaN}get weeksInWeekYear(){return this.isValid?ka(this.weekYear):NaN}get weeksInLocalWeekYear(){return this.isValid?ka(this.localWeekYear,this.loc.getMinDaysInFirstWeek(),this.loc.getStartOfWeek()):NaN}resolvedLocaleOptions(t={}){let{locale:e,numberingSystem:n,calendar:a}=ut.create(this.loc.clone(t),t).resolvedOptions(this);return{locale:e,numberingSystem:n,outputCalendar:a}}toUTC(t=0,e={}){return this.setZone(Mt.instance(t),e)}toLocal(){return this.setZone(ge.defaultZone)}setZone(t,{keepLocalTime:e=!1,keepCalendarTime:n=!1}={}){if(t=yn(t,ge.defaultZone),t.equals(this.zone))return this;if(t.isValid){let a=this.ts;if(e||n){let r=t.offset(this.ts),o=this.toObject();[a]=Zr(o,r,t)}return Nn(this,{ts:a,zone:t})}else return i.invalid(Da(t))}reconfigure({locale:t,numberingSystem:e,outputCalendar:n}={}){let a=this.loc.clone({locale:t,numberingSystem:e,outputCalendar:n});return Nn(this,{loc:a})}setLocale(t){return this.reconfigure({locale:t})}set(t){if(!this.isValid)return this;let e=io(t,pm),{minDaysInFirstWeek:n,startOfWeek:a}=Ju(e,this.loc),r=!L(e.weekYear)||!L(e.weekNumber)||!L(e.weekday),o=!L(e.ordinal),s=!L(e.year),l=!L(e.month)||!L(e.day),u=s||l,y=e.weekYear||e.weekNumber;if((u||o)&&y)throw new Cn("Can't mix weekYear/weekNumber units with year/month/day or ordinals");if(l&&o)throw new Cn("Can't mix ordinal dates with month/day");let A;r?A=Qu(g(g({},to(this.c,n,a)),e),n,a):L(e.ordinal)?(A=g(g({},this.toObject()),e),L(e.day)&&(A.day=Math.min(no(A.year,A.month),A.day))):A=Xu(g(g({},tl(this.c)),e));let[Y,S]=Zr(A,this.o,this.zone);return Nn(this,{ts:Y,o:S})}plus(t){if(!this.isValid)return this;let e=Ne.fromDurationLike(t);return Nn(this,um(this,e))}minus(t){if(!this.isValid)return this;let e=Ne.fromDurationLike(t).negate();return Nn(this,um(this,e))}startOf(t,{useLocaleWeeks:e=!1}={}){if(!this.isValid)return this;let n={},a=Ne.normalizeUnit(t);switch(a){case"years":n.month=1;case"quarters":case"months":n.day=1;case"weeks":case"days":n.hour=0;case"hours":n.minute=0;case"minutes":n.second=0;case"seconds":n.millisecond=0;break}if(a==="weeks")if(e){let r=this.loc.getStartOfWeek(),{weekday:o}=this;o<r&&(n.weekNumber=this.weekNumber-1),n.weekday=r}else n.weekday=1;if(a==="quarters"){let r=Math.ceil(this.month/3);n.month=(r-1)*3+1}return this.set(n)}endOf(t,e){return this.isValid?this.plus({[t]:1}).startOf(t,e).minus(1):this}toFormat(t,e={}){return this.isValid?ut.create(this.loc.redefaultToEN(e)).formatDateTimeFromString(this,t):il}toLocaleString(t=Jr,e={}){return this.isValid?ut.create(this.loc.clone(e),t).formatDateTime(this):il}toLocaleParts(t={}){return this.isValid?ut.create(this.loc.clone(t),t).formatDateTimeParts(this):[]}toISO({format:t="extended",suppressSeconds:e=!1,suppressMilliseconds:n=!1,includeOffset:a=!0,extendedZone:r=!1,precision:o="milliseconds"}={}){if(!this.isValid)return null;o=Qr(o);let s=t==="extended",l=ol(this,s,o);return Kr.indexOf(o)>=3&&(l+="T"),l+=mm(this,s,e,n,a,r,o),l}toISODate({format:t="extended",precision:e="day"}={}){return this.isValid?ol(this,t==="extended",Qr(e)):null}toISOWeekDate(){return $r(this,"kkkk-'W'WW-c")}toISOTime({suppressMilliseconds:t=!1,suppressSeconds:e=!1,includeOffset:n=!0,includePrefix:a=!1,extendedZone:r=!1,format:o="extended",precision:s="milliseconds"}={}){return this.isValid?(s=Qr(s),(a&&Kr.indexOf(s)>=3?"T":"")+mm(this,o==="extended",e,t,n,r,s)):null}toRFC2822(){return $r(this,"EEE, dd LLL yyyy HH:mm:ss ZZZ",!1)}toHTTP(){return $r(this.toUTC(),"EEE, dd LLL yyyy HH:mm:ss 'GMT'")}toSQLDate(){return this.isValid?ol(this,!0):null}toSQLTime({includeOffset:t=!0,includeZone:e=!1,includeOffsetSpace:n=!0}={}){let a="HH:mm:ss.SSS";return(e||t)&&(n&&(a+=" "),e?a+="z":t&&(a+="ZZ")),$r(this,a,!0)}toSQL(t={}){return this.isValid?`${this.toSQLDate()} ${this.toSQLTime(t)}`:null}toString(){return this.isValid?this.toISO():il}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`:`DateTime { Invalid, reason: ${this.invalidReason} }`}valueOf(){return this.toMillis()}toMillis(){return this.isValid?this.ts:NaN}toSeconds(){return this.isValid?this.ts/1e3:NaN}toUnixInteger(){return this.isValid?Math.floor(this.ts/1e3):NaN}toJSON(){return this.toISO()}toBSON(){return this.toJSDate()}toObject(t={}){if(!this.isValid)return{};let e=g({},this.c);return t.includeConfig&&(e.outputCalendar=this.outputCalendar,e.numberingSystem=this.loc.numberingSystem,e.locale=this.loc.locale),e}toJSDate(){return new Date(this.isValid?this.ts:NaN)}diff(t,e="milliseconds",n={}){if(!this.isValid||!t.isValid)return Ne.invalid("created by diffing an invalid DateTime");let a=g({locale:this.locale,numberingSystem:this.numberingSystem},n),r=lb(e).map(Ne.normalizeUnit),o=t.valueOf()>this.valueOf(),s=o?this:t,l=o?t:this,u=uv(s,l,r,a);return o?u.negate():u}diffNow(t="milliseconds",e={}){return this.diff(i.now(),t,e)}until(t){return this.isValid?Fi.fromDateTimes(this,t):this}hasSame(t,e,n){if(!this.isValid)return!1;let a=t.valueOf(),r=this.setZone(t.zone,{keepLocalTime:!0});return r.startOf(e,n)<=a&&a<=r.endOf(e,n)}equals(t){return this.isValid&&t.isValid&&this.valueOf()===t.valueOf()&&this.zone.equals(t.zone)&&this.loc.equals(t.loc)}toRelative(t={}){if(!this.isValid)return null;let e=t.base||i.fromObject({},{zone:this.zone}),n=t.padding?this<e?-t.padding:t.padding:0,a=["years","months","days","hours","minutes","seconds"],r=t.unit;return Array.isArray(t.unit)&&(a=t.unit,r=void 0),fm(e,this.plus(n),U(g({},t),{numeric:"always",units:a,unit:r}))}toRelativeCalendar(t={}){return this.isValid?fm(t.base||i.fromObject({},{zone:this.zone}),this,U(g({},t),{numeric:"auto",units:["years","months","days"],calendary:!0})):null}static min(...t){if(!t.every(i.isDateTime))throw new Re("min requires all arguments be DateTimes");return em(t,e=>e.valueOf(),Math.min)}static max(...t){if(!t.every(i.isDateTime))throw new Re("max requires all arguments be DateTimes");return em(t,e=>e.valueOf(),Math.max)}static fromFormatExplain(t,e,n={}){let{locale:a=null,numberingSystem:r=null}=n,o=se.fromOpts({locale:a,numberingSystem:r,defaultToEN:!0});return mp(o,t,e)}static fromStringExplain(t,e,n={}){return i.fromFormatExplain(t,e,n)}static buildFormatParser(t,e={}){let{locale:n=null,numberingSystem:a=null}=e,r=se.fromOpts({locale:n,numberingSystem:a,defaultToEN:!0});return new ao(r,t)}static fromFormatParser(t,e,n={}){if(L(t)||L(e))throw new Re("fromFormatParser requires an input string and a format parser");let{locale:a=null,numberingSystem:r=null}=n,o=se.fromOpts({locale:a,numberingSystem:r,defaultToEN:!0});if(!o.equals(e.locale))throw new Re(`fromFormatParser called with a locale of ${o}, but the format parser was created for ${e.locale}`);let{result:s,zone:l,specificOffset:u,invalidReason:y}=e.explainFromTokens(t);return y?i.invalid(y):Si(s,l,n,`format ${e.format}`,t,u)}static get DATE_SHORT(){return Jr}static get DATE_MED(){return _m}static get DATE_MED_WITH_WEEKDAY(){return B_}static get DATE_FULL(){return bm}static get DATE_HUGE(){return vm}static get TIME_SIMPLE(){return ym}static get TIME_WITH_SECONDS(){return Cm}static get TIME_WITH_SHORT_OFFSET(){return xm}static get TIME_WITH_LONG_OFFSET(){return Dm}static get TIME_24_SIMPLE(){return Mm}static get TIME_24_WITH_SECONDS(){return wm}static get TIME_24_WITH_SHORT_OFFSET(){return km}static get TIME_24_WITH_LONG_OFFSET(){return Om}static get DATETIME_SHORT(){return Em}static get DATETIME_SHORT_WITH_SECONDS(){return Sm}static get DATETIME_MED(){return Am}static get DATETIME_MED_WITH_SECONDS(){return Im}static get DATETIME_MED_WITH_WEEKDAY(){return j_}static get DATETIME_FULL(){return Tm}static get DATETIME_FULL_WITH_SECONDS(){return Fm}static get DATETIME_HUGE(){return Pm}static get DATETIME_HUGE_WITH_SECONDS(){return Vm}};function Ca(i){if(re.isDateTime(i))return i;if(i&&i.valueOf&&xn(i.valueOf()))return re.fromJSDate(i);if(i&&typeof i=="object")return re.fromObject(i);throw new Re(`Unknown datetime argument: ${i}, of type ${typeof i}`)}var co=class{static pattern(t,e){return n=>{if(!n.value)return null;let a=oe.pattern(t)(n);return a?{pattern:U(g({},a.pattern),{message:e||a.pattern.requiredPattern})}:null}}static date(t){let e=t.replace("yyyy","([1-9]\\d{3})").replace("MM","(0[1-9]|1[0-2])").replace("dd","(0[1-9]|[1-2]\\d|3[0-1])");return n=>{if(!n.value)return null;let a=/^.*[\\/-].*[\\/-].*$/.test(e),r=oe.pattern(e)(n);return a?r||(re.fromFormat(n.value,t).isValid?null:{invalidDate:!0}):r}}};function gp(i){return Error(`Unable to find icon with the name "${i}"`)}function Av(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function _p(i){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${i}".`)}function bp(i){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${i}".`)}var Xt=class{url;svgText;options;svgElement=null;constructor(t,e,n){this.url=t,this.svgText=e,this.options=n}},yp=(()=>{class i{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,n,a,r){this._httpClient=e,this._sanitizer=n,this._errorHandler=r,this._document=a}addSvgIcon(e,n,a){return this.addSvgIconInNamespace("",e,n,a)}addSvgIconLiteral(e,n,a){return this.addSvgIconLiteralInNamespace("",e,n,a)}addSvgIconInNamespace(e,n,a,r){return this._addSvgIconConfig(e,n,new Xt(a,null,r))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,n,a,r){let o=this._sanitizer.sanitize(Hn.HTML,a);if(!o)throw bp(a);let s=ni(o);return this._addSvgIconConfig(e,n,new Xt("",s,r))}addSvgIconSet(e,n){return this.addSvgIconSetInNamespace("",e,n)}addSvgIconSetLiteral(e,n){return this.addSvgIconSetLiteralInNamespace("",e,n)}addSvgIconSetInNamespace(e,n,a){return this._addSvgIconSetConfig(e,new Xt(n,null,a))}addSvgIconSetLiteralInNamespace(e,n,a){let r=this._sanitizer.sanitize(Hn.HTML,n);if(!r)throw bp(n);let o=ni(r);return this._addSvgIconSetConfig(e,new Xt("",o,a))}registerFontClassAlias(e,n=e){return this._fontCssClassesByAlias.set(e,n),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let n=this._sanitizer.sanitize(Hn.RESOURCE_URL,e);if(!n)throw _p(e);let a=this._cachedIconsByUrl.get(n);return a?Ge(uo(a)):this._loadSvgIconFromConfig(new Xt(e,null)).pipe(Ia(r=>this._cachedIconsByUrl.set(n,r)),tt(r=>uo(r)))}getNamedSvgIcon(e,n=""){let a=vp(n,e),r=this._svgIconConfigs.get(a);if(r)return this._getSvgFromConfig(r);if(r=this._getIconConfigFromResolvers(n,e),r)return this._svgIconConfigs.set(a,r),this._getSvgFromConfig(r);let o=this._iconSetConfigs.get(n);return o?this._getSvgFromIconSetConfigs(e,o):Rl(gp(a))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Ge(uo(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(tt(n=>uo(n)))}_getSvgFromIconSetConfigs(e,n){let a=this._extractIconWithNameFromAnySet(e,n);if(a)return Ge(a);let r=n.filter(o=>!o.svgText).map(o=>this._loadSvgIconSetFromConfig(o).pipe(Nl(s=>{let u=`Loading icon set URL: ${this._sanitizer.sanitize(Hn.RESOURCE_URL,o.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(u)),Ge(null)})));return Aa(r).pipe(tt(()=>{let o=this._extractIconWithNameFromAnySet(e,n);if(!o)throw gp(e);return o}))}_extractIconWithNameFromAnySet(e,n){for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.svgText&&r.svgText.toString().indexOf(e)>-1){let o=this._svgElementFromConfig(r),s=this._extractSvgIconFromSet(o,e,r.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Ia(n=>e.svgText=n),tt(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Ge(null):this._fetchIcon(e).pipe(Ia(n=>e.svgText=n))}_extractSvgIconFromSet(e,n,a){let r=e.querySelector(`[id="${n}"]`);if(!r)return null;let o=r.cloneNode(!0);if(o.removeAttribute("id"),o.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(o,a);if(o.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(o),a);let s=this._svgElementFromString(ni("<svg></svg>"));return s.appendChild(o),this._setSvgAttributes(s,a)}_svgElementFromString(e){let n=this._document.createElement("DIV");n.innerHTML=e;let a=n.querySelector("svg");if(!a)throw Error("<svg> tag not found");return a}_toSvgElement(e){let n=this._svgElementFromString(ni("<svg></svg>")),a=e.attributes;for(let r=0;r<a.length;r++){let{name:o,value:s}=a[r];o!=="id"&&n.setAttribute(o,s)}for(let r=0;r<e.childNodes.length;r++)e.childNodes[r].nodeType===this._document.ELEMENT_NODE&&n.appendChild(e.childNodes[r].cloneNode(!0));return n}_setSvgAttributes(e,n){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),n&&n.viewBox&&e.setAttribute("viewBox",n.viewBox),e}_fetchIcon(e){let{url:n,options:a}=e,r=a?.withCredentials??!1;if(!this._httpClient)throw Av();if(n==null)throw Error(`Cannot fetch icon from URL "${n}".`);let o=this._sanitizer.sanitize(Hn.RESOURCE_URL,n);if(!o)throw _p(n);let s=this._inProgressUrlFetches.get(o);if(s)return s;let l=this._httpClient.get(o,{responseType:"text",withCredentials:r}).pipe(tt(u=>ni(u)),Ll(()=>this._inProgressUrlFetches.delete(o)),jl());return this._inProgressUrlFetches.set(o,l),l}_addSvgIconConfig(e,n,a){return this._svgIconConfigs.set(vp(e,n),a),this}_addSvgIconSetConfig(e,n){let a=this._iconSetConfigs.get(e);return a?a.push(n):this._iconSetConfigs.set(e,[n]),this}_svgElementFromConfig(e){if(!e.svgElement){let n=this._svgElementFromString(e.svgText);this._setSvgAttributes(n,e.options),e.svgElement=n}return e.svgElement}_getIconConfigFromResolvers(e,n){for(let a=0;a<this._resolvers.length;a++){let r=this._resolvers[a](n,e);if(r)return Iv(r)?new Xt(r.url,null,r.options):new Xt(r,null)}}static \u0275fac=function(n){return new(n||i)(Mn(ad,8),Mn(rd),Mn(nt,8),Mn(Ta))};static \u0275prov=Ce({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function uo(i){return i.cloneNode(!0)}function vp(i,t){return i+":"+t}function Iv(i){return!!(i.url&&i.options)}var Tv=["*"],Fv=new E("MAT_ICON_DEFAULT_OPTIONS"),Pv=new E("mat-icon-location",{providedIn:"root",factory:()=>{let i=d(nt),t=i?i.location:null;return{getPathname:()=>t?t.pathname+t.search:""}}}),Cp=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],Vv=Cp.map(i=>`[${i}]`).join(", "),Rv=/^url\(['"]?#(.*?)['"]?\)$/,xp=(()=>{class i{_elementRef=d(z);_iconRegistry=d(yp);_location=d(Pv);_errorHandler=d(Ta);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let n=this._cleanupFontValue(e);n!==this._fontSet&&(this._fontSet=n,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let n=this._cleanupFontValue(e);n!==this._fontIcon&&(this._fontIcon=n,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=de.EMPTY;constructor(){let e=d(new qn("aria-hidden"),{optional:!0}),n=d(Fv,{optional:!0});n&&(n.color&&(this.color=this._defaultColor=n.color),n.fontSet&&(this.fontSet=n.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let n=e.split(":");switch(n.length){case 1:return["",n[0]];case 2:return n;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let n=this._location.getPathname();n!==this._previousPath&&(this._previousPath=n,this._prependPathToReferences(n))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let n=this._location.getPathname();this._previousPath=n,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(n),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,n=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();n--;){let a=e.childNodes[n];(a.nodeType!==1||a.nodeName.toLowerCase()==="svg")&&a.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,n=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(a=>a.length>0);this._previousFontSetClass.forEach(a=>e.classList.remove(a)),n.forEach(a=>e.classList.add(a)),this._previousFontSetClass=n,this.fontIcon!==this._previousFontIconClass&&!n.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let n=this._elementsWithExternalReferences;n&&n.forEach((a,r)=>{a.forEach(o=>{r.setAttribute(o.name,`url('${e}#${o.value}')`)})})}_cacheChildrenWithExternalReferences(e){let n=e.querySelectorAll(Vv),a=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let r=0;r<n.length;r++)Cp.forEach(o=>{let s=n[r],l=s.getAttribute(o),u=l?l.match(Rv):null;if(u){let y=a.get(s);y||(y=[],a.set(s,y)),y.push({name:o,value:u[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[n,a]=this._splitIconName(e);n&&(this._svgNamespace=n),a&&(this._svgName=a),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(a,n).pipe(Ze(1)).subscribe(r=>this._setSvgElement(r),r=>{let o=`Error retrieving icon ${n}:${a}! ${r.message}`;this._errorHandler.handleError(new Error(o))})}}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(n,a){n&2&&(V("data-mat-icon-type",a._usingFontIcon()?"font":"svg")("data-mat-icon-name",a._svgName||a.fontIcon)("data-mat-icon-namespace",a._svgNamespace||a.fontSet)("fontIcon",a._usingFontIcon()?a.fontIcon:null),fe(a.color?"mat-"+a.color:""),M("mat-icon-inline",a.inline)("mat-icon-no-color",a.color!=="primary"&&a.color!=="accent"&&a.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",J],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:Tv,decls:1,vars:0,template:function(n,a){n&1&&(he(),H(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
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
`],encapsulation:2,changeDetection:0})}return i})(),Dp=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ue]})}return i})();var Lv=["vitamUIInput"],Bv=["datepicker"],jv=["hintArea"],zv=i=>({format:i}),Hv=(i,t)=>({pattern:i,invalidDate:t});function Wv(i,t){i&1&&(p(0,"span",4),k(1,"*"),h())}function Uv(i,t){if(i&1&&(p(0,"mat-hint"),k(1),O(2,"translate"),h()),i&2){let e=m(2);c(),De(" ",T(2,1,e.hint())," ")}}function qv(i,t){if(i&1&&(p(0,"div",12),v(1,"i",14),_(2,Uv,3,3,"mat-hint"),h()),i&2){let e=m();c(2),b(e.hint()?2:-1)}}function Mp(i){return typeof i=="number"?new Date(i):i??null}var Yv={provide:st,useExisting:Be(()=>jn),multi:!0},jn=class i extends fi{constructor(){let e=d(q);super(e);this.datePipe=d(nd);this.cdr=d(ie);this.pickerType=C("day");this.format=C();this.startView=td(void 0);this.label=C("DATE.DATE");this.hint=C(void 0);this.min=C(void 0);this.max=C(void 0);this.minDate=w(()=>Mp(this.min()));this.maxDate=w(()=>Mp(this.max()));this.outputType=C("String");this.displayedValue="";this.vitamUIInput=kt("vitamUIInput");this.datepicker=kt("datepicker");this.hintArea=kt("hintArea");this.startViewMapping=new Map([["year","multi-year"],["month","year"],["day","month"]]);this.defaultFormatMapping=new Map([["day","yyyy-MM-dd"],["month","yyyy-MM"],["year","yyyy"]]);this.selectedFormat=w(()=>this.format()||this.defaultFormatMapping.get(this.pickerType()))}get labelFloat(){return!!this.displayedValue}onClick(e){this.hintArea().nativeElement.contains(e)||this.vitamUIInput().nativeElement.focus()}ngOnInit(){super.ngOnInit(),this.startView()||this.startView.set(this.startViewMapping.get(this.pickerType())),this.control.addValidators(e=>{let n=this.outputType()==="Date"?{value:this.formatDateToString(e.value)}:e;return co.date(this.selectedFormat())(n)})}writeValue(e){this.displayedValue=this.formatDateToString(e),this.datePickerValue=e?e instanceof Date?e:re.fromFormat(e,this.selectedFormat()).toJSDate():null,this.cdr.markForCheck()}onFocus(){this.control.disabled||this.onTouched()}onBlur(){if(this.onTouched(),this.displayedValue!==(this.outputType()==="Date"?this.formatDateToString(this.control.value):this.control.value)){let e=re.fromFormat(this.displayedValue,this.selectedFormat());e.isValid?this.changeValue(e.toJSDate()):this.changeValue(null)}}onTextChange(e){if(this.displayedValue=e,re.fromFormat(e,this.selectedFormat()).isValid){let n=e.replaceAll("-","/"),r=/\d{4,}$/.test(e)?n.split("/").reverse().join("/"):n;this.changeValue(new Date(r))}else this.changeValue(null)}onDateChange(e,n){if(this.pickerType()===e){this.changeValue(n);let a=this.datepicker();a.opened&&a.close()}}formatDateToString(e){return e instanceof Date?this.datePipe.transform(e,this.selectedFormat()):e}changeValue(e){this.datePickerValue=e,e&&(this.displayedValue=this.formatDateToString(e));let n=this.outputType()==="Date"?e:this.displayedValue;this.control.setValue(n),this.onChange(n)}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-datepicker"]],viewQuery:function(n,a){n&1&&Un(a.vitamUIInput,Lv,5)(a.datepicker,Bv,5)(a.hintArea,jv,5),n&2&&wn(3)},hostVars:2,hostBindings:function(n,a){n&1&&F("click",function(o){return a.onClick(o.target)}),n&2&&M("vitamui-float",a.labelFloat)},inputs:{pickerType:[1,"pickerType"],format:[1,"format"],startView:[1,"startView"],label:[1,"label"],hint:[1,"hint"],min:[1,"min"],max:[1,"max"],outputType:[1,"outputType"]},outputs:{startView:"startViewChange"},features:[ne([Yv]),X],decls:20,vars:31,consts:[["vitamUIInput",""],["datepicker",""],["hintArea",""],[1,"vitamui-input"],[1,"required-marker"],[1,"hidden-input",3,"dateChange","matDatepicker","value","min","max"],[3,"focus","blur","ngModelChange","disabled","required","ngModel"],["matSuffix","",3,"for"],["matDatepickerToggleIcon",""],[1,"vitamui-icon","vitamui-icon-calendar"],["panelClass","picker",3,"yearSelected","monthSelected","startView","disabled"],[1,"hint-area"],[1,"info"],[3,"control","errorMessageMap"],[1,"vitamui-icon","vitamui-icon-info"]],template:function(n,a){if(n&1&&(p(0,"div",3)(1,"label"),k(2),O(3,"translate"),_(4,Wv,2,0,"span",4),h(),p(5,"input",5),F("dateChange",function(o){return a.onDateChange("day",o.value)}),h(),p(6,"input",6,0),F("focus",function(){return a.onFocus()})("blur",function(){return a.onBlur()})("ngModelChange",function(o){return a.onTextChange(o)}),h(),p(8,"mat-datepicker-toggle",7)(9,"mat-icon",8),v(10,"i",9),h()(),p(11,"mat-datepicker",10,1),F("yearSelected",function(o){return a.onDateChange("year",o)})("monthSelected",function(o){return a.onDateChange("month",o)}),h()(),p(13,"div",11,2),_(15,qv,3,1,"div",12),h(),v(16,"vitamui-form-errors",13),O(17,"translate"),O(18,"translate"),O(19,"translate")),n&2){let r=We(12);M("disabled",a.control.disabled),c(2),De(" ",T(3,17,a.label())," "),c(2),b(a.isRequired()?4:-1),c(),f("matDatepicker",r)("value",a.datePickerValue)("min",a.minDate())("max",a.maxDate()),c(),f("disabled",a.control.disabled)("required",a.isRequired())("ngModel",a.displayedValue),c(2),f("for",r),c(3),f("startView",a.startView())("disabled",a.control.disabled),c(4),b(a.hint()&&(a.control.valid||a.control.disabled||a.control.pristine)?15:-1),c(),f("control",a.control)("errorMessageMap",Wa(28,Hv,Ft(18,21,"DATE.EXPECTED_FORMAT",Ha(26,zv,T(17,19,"DATE.FORMAT."+a.selectedFormat()))),T(19,24,"DATE.INVALID")))}},dependencies:[bn,un,li,qe,lt,Fn,ju,Bu,Ur,Qs,Ks,St,_i,Nr,Dp,xp,fu,Xe,ve],styles:[".vitamui-input[_ngcontent-%COMP%], .vitamui-input[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{cursor:text}.hidden-input[_ngcontent-%COMP%]{visibility:hidden;position:absolute;pointer-events:none}mat-datepicker-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{vertical-align:unset;font-size:18px;color:var(--vitamui-primary)}  .mat-datepicker-content{box-shadow:0 2px 8px rgba(var(--vitamui-grey-900-rgb),.2),0 4px 16px rgba(var(--vitamui-grey-900-rgb),.05)!important;--mat-datepicker-calendar-navigation-button-icon-color: var(--vitamui-primary);--mat-datepicker-calendar-navigation-button-disabled-icon-color: red}  .mat-datepicker-content .mat-calendar{height:fit-content!important}  .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-period-button{font-weight:700}  .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-previous-button,   .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-next-button{color:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-previous-button[disabled],   .mat-datepicker-content .mat-calendar .mat-calendar-header .mat-calendar-next-button[disabled]{color:var(--vitamui-grey)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tbody>tr:not(.no-hover):hover{background-color:transparent}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr th:first-child:not(.no-first-cell-padding){padding-left:0}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr td:first-child:not(.no-first-cell-padding){padding-left:15px}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr td:not(.no-border):before,   .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-table tr th:not(.no-border):before{border:none}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-cell-content:hover,   .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-active .mat-calendar-body-cell-content{background:var(--vitamui-grey-300)!important}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-today{border-color:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-selected.mat-calendar-body-today{box-shadow:none!important}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-selected{background:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-selected:hover{color:var(--vitamui-primary)}  .mat-datepicker-content .mat-calendar .mat-calendar-content .mat-calendar-body-active .mat-calendar-body-selected{color:var(--vitamui-primary)}.hint-area[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:5px;color:var(--vitamui-grey-700);font-size:12px;padding-top:5px}.hint-area[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .hint-area[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%]{color:var(--vitamui-grey-700)}.hint-area[_ngcontent-%COMP%]   .error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .hint-area[_ngcontent-%COMP%]   .error[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%]{color:var(--vitamui-red)}"]})}};function Gv(i,t){if(i&1&&v(0,"vitamui-editor-input",0),i&2){let e,n=m(2);f("control",n.control)("label",(e=n.editObject().displayRule)==null||e.ui==null?null:e.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}}function $v(i,t){if(i&1&&v(0,"vitamui-editor-textarea",0),i&2){let e,n=m(2);f("control",n.control)("label",(e=n.editObject().displayRule)==null||e.ui==null?null:e.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}}function Zv(i,t){if(i&1&&v(0,"vitamui-editor-select",1),i&2){let e,n=m(2);f("control",n.control)("label",(e=n.editObject().displayRule)==null||e.ui==null?null:e.ui.label)("options",n.editObject().options)("hint",n.editObject().hint)("multiple",n.editObject().cardinality.includes("MANY"))("required",n.editObject().required)}}function Kv(i,t){if(i&1&&(p(0,"vitamui-information-bloc",3),k(1),O(2,"translate"),h()),i&2){let e=m(3);c(),ee(T(2,1,e.editObject().hint))}}function Qv(i,t){if(i&1&&(v(0,"vitamui-datepicker",2),O(1,"translate"),O(2,"empty"),_(3,Kv,3,3,"vitamui-information-bloc",3)),i&2){let e=m(2);f("formControl",e.control)("label",T(2,7,T(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("pickerType",e.getPickerType(e.editObject())),c(3),b(e.editObject().hint&&e.editObject().control.valid?3:-1)}}function Xv(i,t){if(i&1&&(p(0,"vitamui-information-bloc",3),k(1),O(2,"translate"),h()),i&2){let e=m(3);c(),ee(T(2,1,e.editObject().hint))}}function Jv(i,t){if(i&1&&(v(0,"vitamui-datepicker",2),O(1,"translate"),O(2,"empty"),_(3,Xv,3,3,"vitamui-information-bloc",3)),i&2){let e=m(2);f("formControl",e.control)("label",T(2,7,T(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("pickerType",e.getPickerType(e.editObject())),c(3),b(e.editObject().hint&&e.editObject().control.valid?3:-1)}}function ey(i,t){if(i&1&&_(0,Gv,1,4,"vitamui-editor-input",0)(1,$v,1,4,"vitamui-editor-textarea",0)(2,Zv,1,6,"vitamui-editor-select",1)(3,Qv,4,9)(4,Jv,4,9),i&2){let e,n=m();b((e=n.uiComponent)==="textfield"?0:e==="textarea"?1:e==="select"?2:e==="datepicker"?3:e==="datetime"?4:-1)}}var Bi=class i{constructor(){this.logger=d(xd);this.dateDisplayService=d(Od);this.editObject=C(void 0);this.FormControl=ze}ngOnInit(){let t=this.editObject();t&&(t.control||this.logger.warn(this,t.path,"No control assigned !"),this.uiComponent=t.displayRule?.ui?.component,this.dateFormat=this.dateDisplayService.getFormat(this.uiComponent))}get control(){return this.editObject().control}getPickerType(t){if(t.pattern){if(t.pattern==="^[0-9]{4}$")return"year";if(t.pattern==="^[0-9]{4}-[0-9]{2}-[0-9]{2}$")return"day";if(t.pattern==="^[0-9]{4}-[0-9]{2}$")return"month"}return"day"}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-primitive-editor"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:1,consts:[[3,"control","label","hint","required"],[3,"control","label","options","hint","multiple","required"],["outputType","String",3,"formControl","label","required","pickerType"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){if(e&1&&_(0,ey,5,1),e&2){let a;b((a=n.editObject())!=null&&a.control&&n.editObject().cardinality!=="ZERO"?0:-1)}},dependencies:[bi,vi,Ci,jn,un,qe,lt,Xe,$e,Je,Qe,ve],styles:["[_nghost-%COMP%]{width:100%}"]})}};var mo=class i{constructor(){this.editObject=C.required();this.subscriptions=new de}ngOnInit(){let e=[...this.editObject().control.value].shift(),n=Object.keys(this.editObject()).reduce((a,r)=>{let o=this.editObject();return r==="required"&&o[r]&&a.push(oe.required),r==="pattern"&&o[r]&&a.push(oe.pattern(o[r])),a},[]);this.control=new ze(e,n),this.subscriptions.add(this.control.valueChanges.subscribe(a=>{this.editObject().control.setValue(a?[a]:[]),this.editObject().control.markAsDirty()}))}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-input"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:4,consts:[[3,"control","label","hint","required"]],template:function(e,n){if(e&1&&v(0,"vitamui-editor-input",0),e&2){let a;f("control",n.control)("label",(a=n.editObject().displayRule)==null||a.ui==null?null:a.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}},dependencies:[bi],encapsulation:2})}};var po=class i{constructor(){this.editObject=C.required();this.subscriptions=new de}ngOnInit(){let e=[...this.editObject().control.value].shift(),n=Object.keys(this.editObject()).reduce((a,r)=>{let o=this.editObject();return r==="required"&&o[r]&&a.push(oe.required),r==="pattern"&&o[r]&&a.push(oe.pattern(o[r])),a},[]);this.control=new ze(e,n),this.subscriptions.add(this.control.valueChanges.subscribe(a=>{this.editObject().control.setValue(a?[a]:[]),this.editObject().control.markAsDirty()}))}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-textarea"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:4,consts:[[3,"control","label","hint","required"]],template:function(e,n){if(e&1&&v(0,"vitamui-editor-textarea",0),e&2){let a;f("control",n.control)("label",(a=n.editObject().displayRule)==null||a.ui==null?null:a.ui.label)("hint",n.editObject().hint)("required",n.editObject().required)}},dependencies:[vi],encapsulation:2})}};var ho=class i{constructor(){this.editObject=C.required();this.subscriptions=new de}get selectedControl(){return this.control||this.editObject().control}ngOnInit(){let t=this.editObject().cardinality.includes("MANY"),e=this.editObject().options.filter(a=>this.editObject().control.value.includes(a)),n=this.editObject();if(!e.length&&n.options.length&&(e=[n.options[0]]),t)n.control.setValue(e);else{let a=Object.keys(n).reduce((o,s)=>(s==="required"&&this.editObject()[s]&&o.push(oe.required),o),[]),r=e[0]||n.options[0]||null;this.control=new ze(null,a),this.subscriptions.add(this.control.valueChanges.subscribe(o=>{let s=this.editObject();s.control.value!==o&&(s.control.setValue([o]),s.control.markAsDirty())})),this.control.setValue(r)}}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-select"]],inputs:{editObject:[1,"editObject"]},decls:1,vars:6,consts:[[3,"control","label","hint","options","multiple","required"]],template:function(e,n){if(e&1&&v(0,"vitamui-editor-select",0),e&2){let a;f("control",n.selectedControl)("label",(a=n.editObject().displayRule)==null||a.ui==null?null:a.ui.label)("hint",n.editObject().hint)("options",n.editObject().options)("multiple",n.editObject().cardinality.includes("MANY"))("required",n.editObject().required)}},dependencies:[Ci],encapsulation:2})}};function ty(i,t){if(i&1&&(p(0,"vitamui-information-bloc",1),k(1),O(2,"translate"),h()),i&2){let e=m();c(),ee(T(2,1,e.editObject().hint))}}var fo=class i{constructor(){this.editObject=C.required();this.subscriptions=new de}ngOnInit(){let e=[...this.editObject().control.value].shift(),n=Object.keys(this.editObject()).reduce((a,r)=>{let o=this.editObject();return r==="required"&&o[r]&&a.push(oe.required),r==="pattern"&&o[r]&&a.push(oe.pattern(o[r])),a},[]);this.control=new ze(e,n),this.subscriptions.add(this.control.valueChanges.subscribe(a=>{this.editObject().control.setValue(a?[a]:[]),this.editObject().control.markAsDirty()}))}ngOnDestroy(){this.subscriptions.unsubscribe()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-editor-list-date"]],inputs:{editObject:[1,"editObject"]},decls:4,vars:8,consts:[["pickerType","day","outputType","String","format","yyyy-MM-dd",3,"formControl","label","required"],["color","neutral","icon","info","decoration","small",1,"mt-1"]],template:function(e,n){e&1&&(v(0,"vitamui-datepicker",0),O(1,"translate"),O(2,"empty"),_(3,ty,3,3,"vitamui-information-bloc",1)),e&2&&(f("formControl",n.control)("label",T(2,6,T(1,4,n.editObject().displayRule.ui.label)))("required",n.editObject().required),c(3),b(n.editObject().hint&&n.control.valid&&n.editObject().control.valid?3:-1))},dependencies:[Je,jn,on,Xe,qe,lt,$e,Qe,ve],encapsulation:2})}};var ji=class i{transform(t,e=!0){return`${t}${e?" *":""}`}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275pipe=ql({name:"appendStar",type:i,pure:!0})}};var wp=()=>[import("./chunk-3ICGHGQC.js").then(i=>i.GroupEditorComponent)],ny=(i,t)=>({"display-none":i,disabled:t}),kp=()=>["textfield","textarea"],Op=()=>["textfield"],Ep=()=>["textarea"];function iy(i,t){if(i&1&&(p(0,"div",7),k(1),O(2,"translate"),O(3,"empty"),h()),i&2){let e=m(2);c(),kn("",T(2,2,e.favoritePath),": ",T(3,4,e.favoriteEntry[1]))}}function ay(i,t){i&1&&v(0,"div")}function ry(i,t){if(i&1){let e=Ie();p(0,"div",1),F("click",function(){Z(e);let a=m();return K(a.addFirst())}),p(1,"div",2)(2,"div",3)(3,"div",2)(4,"div",4),v(5,"i",5),p(6,"span",6),k(7),O(8,"translate"),O(9,"empty"),O(10,"appendStar"),h()(),_(11,iy,4,6,"div",7),h()()()(),p(12,"div",8),xe(13,ay,1,0,"div",9),h()}if(i&2){let e=m(),n=We(3);f("ngClass",Wa(11,ny,e.editObject().children.length>0,e.editObject().children.length===0)),c(7),ee(Ft(10,8,T(9,6,T(8,4,e.editObject().displayRule.ui.label)),e.editObject().required)),c(4),b(e.favoriteEntry?11:-1),c(2),f("ngTemplateOutlet",n)}}function oy(i,t){if(i&1&&v(0,"vitamui-common-group-editor",11),i&2){let e=m(2).$implicit;f("editObject",e)}}function sy(i,t){i&1&&(Wn(0,oy,1,1),Do(1,0,wp),Mo())}function ly(i,t){if(i&1&&v(0,"vitamui-common-list-editor",11),i&2){let e=m().$implicit;f("editObject",e)}}function dy(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",11),i&2){let e=m().$implicit;f("editObject",e)}}function cy(i,t){if(i&1&&(p(0,"div",12)(1,"div",13),_(2,sy,3,0),_(3,ly,1,1,"vitamui-common-list-editor",11),_(4,dy,1,1,"vitamui-common-primitive-editor",11),h()()),i&2){let e=t.$implicit,n=m(3);c(2),b(e.type===n.DisplayObjectType.GROUP?2:-1),c(),b(e.type===n.DisplayObjectType.LIST?3:-1),c(),b(e.type===n.DisplayObjectType.PRIMITIVE?4:-1)}}function uy(i,t){if(i&1&&Se(0,cy,5,3,"div",12,it),i&2){let e=m(2);Ae(e.editObject().children)}}function my(i,t){if(i&1&&(v(0,"vitamui-input",10),O(1,"translate"),O(2,"empty")),i&2){let e=m(2);f("multiple",!0)("placeholder",T(2,7,T(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("textarea",e.editObject().displayRule.ui.layout.size==="large")("formControl",e.formControl)}}function py(i,t){if(i&1&&v(0,"vitamui-editor-list-input",11),i&2){let e=m(2);f("editObject",e.editObject())}}function hy(i,t){if(i&1&&v(0,"vitamui-editor-list-textarea",11),i&2){let e=m(2);f("editObject",e.editObject())}}function fy(i,t){if(i&1&&v(0,"vitamui-editor-list-select",11),i&2){let e=m(2);f("editObject",e.editObject())}}function gy(i,t){if(i&1&&v(0,"vitamui-editor-list-date",11),i&2){let e=m(2);f("editObject",e.editObject())}}function _y(i,t){if(i&1&&(_(0,uy,2,0),_(1,my,3,9,"vitamui-input",10),_(2,py,1,1,"vitamui-editor-list-input",11),_(3,hy,1,1,"vitamui-editor-list-textarea",11),_(4,fy,1,1,"vitamui-editor-list-select",11),_(5,gy,1,1,"vitamui-editor-list-date",11)),i&2){let e,n,a,r,o,s,l=m();b(((e=l.editObject())==null?null:e.kind)==="object-array"?0:-1),c(),b(((n=l.editObject())==null?null:n.kind)==="primitive-array"&&((n=l.editObject())!=null&&n.cardinality.includes("MANY"))&&On(6,kp).includes((n=l.editObject())==null||n.displayRule==null||n.displayRule.ui==null?null:n.displayRule.ui.component)?1:-1),c(),b(((a=l.editObject())==null?null:a.kind)==="primitive-array"&&((a=l.editObject())!=null&&a.cardinality.includes("ONE"))&&On(7,Op).includes((a=l.editObject())==null||a.displayRule==null||a.displayRule.ui==null?null:a.displayRule.ui.component)?2:-1),c(),b(((r=l.editObject())==null?null:r.kind)==="primitive-array"&&((r=l.editObject())!=null&&r.cardinality.includes("ONE"))&&On(8,Ep).includes((r=l.editObject())==null||r.displayRule==null||r.displayRule.ui==null?null:r.displayRule.ui.component)?3:-1),c(),b(((o=l.editObject())==null?null:o.kind)==="primitive-array"&&((o=l.editObject())==null||o.displayRule==null||o.displayRule.ui==null?null:o.displayRule.ui.component)==="select"?4:-1),c(),b(((s=l.editObject())==null?null:s.kind)==="primitive-array"&&((s=l.editObject())==null||s.displayRule==null||s.displayRule.ui==null?null:s.displayRule.ui.component)==="datetime"?5:-1)}}function by(i,t){if(i&1&&v(0,"vitamui-common-group-editor",11),i&2){let e=m(2).$implicit;f("editObject",e)}}function vy(i,t){i&1&&(Wn(0,by,1,1),Do(1,0,wp),Mo())}function yy(i,t){if(i&1&&v(0,"vitamui-common-list-editor",11),i&2){let e=m().$implicit;f("editObject",e)}}function Cy(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",11),i&2){let e=m().$implicit;f("editObject",e)}}function xy(i,t){if(i&1&&(p(0,"div",12)(1,"div",13),_(2,vy,3,0),_(3,yy,1,1,"vitamui-common-list-editor",11),_(4,Cy,1,1,"vitamui-common-primitive-editor",11),h()()),i&2){let e=t.$implicit,n=m(3);c(2),b(e.type===n.DisplayObjectType.GROUP?2:-1),c(),b(e.type===n.DisplayObjectType.LIST?3:-1),c(),b(e.type===n.DisplayObjectType.PRIMITIVE?4:-1)}}function Dy(i,t){if(i&1&&Se(0,xy,5,3,"div",12,it),i&2){let e=m(2);Ae(e.editObject().children)}}function My(i,t){if(i&1&&(v(0,"vitamui-input",10),O(1,"translate"),O(2,"empty")),i&2){let e=m(2);f("multiple",!0)("placeholder",T(2,7,T(1,5,e.editObject().displayRule.ui.label)))("required",e.editObject().required)("textarea",e.editObject().displayRule.ui.layout.size==="large")("formControl",e.formControl)}}function wy(i,t){if(i&1&&v(0,"vitamui-editor-list-input",11),i&2){let e=m(2);f("editObject",e.editObject())}}function ky(i,t){if(i&1&&v(0,"vitamui-editor-list-textarea",11),i&2){let e=m(2);f("editObject",e.editObject())}}function Oy(i,t){if(i&1&&v(0,"vitamui-editor-list-select",11),i&2){let e=m(2);f("editObject",e.editObject())}}function Ey(i,t){if(i&1&&v(0,"vitamui-editor-list-date",11),i&2){let e=m(2);f("editObject",e.editObject())}}function Sy(i,t){if(i&1&&(_(0,Dy,2,0),_(1,My,3,9,"vitamui-input",10),_(2,wy,1,1,"vitamui-editor-list-input",11),_(3,ky,1,1,"vitamui-editor-list-textarea",11),_(4,Oy,1,1,"vitamui-editor-list-select",11),_(5,Ey,1,1,"vitamui-editor-list-date",11)),i&2){let e,n,a,r,o,s,l=m();b(((e=l.editObject())==null?null:e.kind)==="object-array"?0:-1),c(),b(((n=l.editObject())==null?null:n.kind)==="primitive-array"&&((n=l.editObject())!=null&&n.cardinality.includes("MANY"))&&On(6,kp).includes((n=l.editObject())==null||n.displayRule==null||n.displayRule.ui==null?null:n.displayRule.ui.component)?1:-1),c(),b(((a=l.editObject())==null?null:a.kind)==="primitive-array"&&((a=l.editObject())!=null&&a.cardinality.includes("ONE"))&&On(7,Op).includes((a=l.editObject())==null||a.displayRule==null||a.displayRule.ui==null?null:a.displayRule.ui.component)?2:-1),c(),b(((r=l.editObject())==null?null:r.kind)==="primitive-array"&&((r=l.editObject())!=null&&r.cardinality.includes("ONE"))&&On(8,Ep).includes((r=l.editObject())==null||r.displayRule==null||r.displayRule.ui==null?null:r.displayRule.ui.component)?3:-1),c(),b(((o=l.editObject())==null?null:o.kind)==="primitive-array"&&((o=l.editObject())==null||o.displayRule==null||o.displayRule.ui==null?null:o.displayRule.ui.component)==="select"?4:-1),c(),b(((s=l.editObject())==null?null:s.kind)==="primitive-array"&&((s=l.editObject())==null||s.displayRule==null||s.displayRule.ui==null?null:s.displayRule.ui.component)==="datetime"?5:-1)}}var go=class i{constructor(){this.favoriteEntryService=d(Ja);this.editObject=C(void 0);this.DisplayObjectType=Xa}get formControl(){return this.editObject().control}ngOnChanges(t){let{editObject:e}=t;e&&this.favoriteEntryService.favoriteEntry(this.editObject())}addFirst(){let t=this.editObject();t.children.length===0&&t.actions.add.handler()}add(t){this.editObject().actions.add.handler(),t.stopPropagation()}removeAt(t,e){this.editObject().actions.removeAt.handler(e),t.stopPropagation()}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-list-editor"]],inputs:{editObject:[1,"editObject"]},features:[me],decls:4,vars:1,consts:[["content",""],[1,"header","mat-elevation-z1",3,"click","ngClass"],[1,"v-row"],[1,"v-col"],[1,"v-col","align-items-center"],[1,"vitamui-icon","icon","vitamui-icon-chevron-right"],[1,"object-name"],[1,"v-col","align-items-center","favorite-entry"],[1,"content"],[4,"ngTemplateOutlet"],[3,"multiple","placeholder","required","textarea","formControl"],[3,"editObject"],[1,"row"],[1,"col"]],template:function(e,n){if(e&1&&(_(0,ry,14,14)(1,_y,6,9),xe(2,Sy,6,9,"ng-template",null,0,Ht)),e&2){let a;b((a=n.editObject())!=null&&a.key&&((a=n.editObject())==null?null:a.kind)==="object-array"?0:1)}},dependencies:()=>[i,Yn,an,Bi,Zt,un,qe,lt,Xe,$e,mo,po,ho,fo,Qe,ji,ve],styles:["[_nghost-%COMP%]{width:100%;display:flex;flex-direction:column}.v-col[_ngcontent-%COMP%]{display:flex;flex:1}.v-col[_ngcontent-%COMP%]:not(:last-child){margin-right:10px}.v-row[_ngcontent-%COMP%]{display:flex;flex-direction:row;flex-wrap:wrap;width:100%}.align-items-center[_ngcontent-%COMP%]{align-items:center}.display-none[_ngcontent-%COMP%]{display:none}.content[_ngcontent-%COMP%]{background-color:transparent;display:flex;flex-direction:column;gap:10px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{min-height:40px;border-radius:unset;font-size:16px;line-height:24px;font-weight:700;padding-left:16px;padding-right:16px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header.opened[_ngcontent-%COMP%]{border-left:2px solid var(--vitamui-primary);color:var(--vitamui-primary)}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .favorite-entry[_ngcontent-%COMP%]{font-size:14px;line-height:22px;font-weight:700}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{min-height:30px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{min-height:20px}.content[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{background-color:#fff;padding:20px 30px}.header[_ngcontent-%COMP%]{min-height:50px;padding:0 16px;border-radius:5px;display:flex;background-color:#fff;flex-direction:row;font-size:20px;line-height:28px;font-weight:700;cursor:pointer;border-left:2px solid transparent}.header.opened[_ngcontent-%COMP%]{border-left:2px solid var(--vitamui-primary);color:var(--vitamui-primary);margin-bottom:5px}.header.disabled[_ngcontent-%COMP%]{border-left:2px solid transparent;color:var(--vitamui-grey)}.header.display-none[_ngcontent-%COMP%]{display:none}.icon[_ngcontent-%COMP%]{font-size:24px;margin-left:5px;margin-right:5px}"]})}};function Ay(i,t){i&1&&ke(0,"div",2)}var Iy=new E("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var Ap=(()=>{class i{_elementRef=d(z);_ngZone=d(be);_changeDetectorRef=d(ie);_renderer=d(we);_cleanupTransitionEnd;constructor(){let e=Qa(),n=d(Iy,{optional:!0});this._isNoopAnimation=e==="di-disabled",e==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),n&&(n.color&&(this.color=this._defaultColor=n.color),this.mode=n.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";get value(){return this._value}set value(e){this._value=Sp(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=Sp(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new I;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(n,a){n&2&&(V("aria-valuenow",a._isIndeterminate()?null:a.value)("mode",a.mode),fe("mat-"+a.color),M("_mat-animation-noopable",a._isNoopAnimation)("mdc-linear-progress--animation-ready",!a._isNoopAnimation)("mdc-linear-progress--indeterminate",a._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",_t],bufferValue:[2,"bufferValue","bufferValue",_t],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(n,a){n&1&&(ce(0,"div",0),ke(1,"div",1),_(2,Ay,1,0,"div",2),pe(),ce(3,"div",3),ke(4,"span",4),pe(),ce(5,"div",5),ke(6,"span",4),pe()),n&2&&(c(),wt("flex-basis",a._getBufferBarFlexBasis()),c(),b(a.mode==="buffer"?2:-1),c(),wt("transform",a._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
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
`],encapsulation:2,changeDetection:0})}return i})();function Sp(i,t=0,e=100){return Math.max(t,Math.min(e,i))}var Ip=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=Q({type:i});static \u0275inj=$({imports:[ue]})}return i})();function Fy(i,t){if(i&1&&(k(0),O(1,"translate")),i&2){let e=m(2);Kl(" ",T(1,3,"PROGRESS_BAR.STEP")," ",e.index()+1," / ",e.count()," ")}}function Py(i,t){if(i&1&&(k(0),O(1,"number")),i&2){let e=m(2);De(" ",Ft(1,1,e.progressValue(),"1.0-0")," % ")}}function Vy(i,t){if(i&1&&(p(0,"div",2),_(1,Fy,2,5)(2,Py,2,4),h()),i&2){let e=m();M("right",!e.count()),c(),b(e.count()?1:2)}}var Ry=100,_o=class i{constructor(){this.hideCounter=C(!1);this.index=C();this.count=C();this.percent=C(void 0);this.progressValue=w(()=>this.index()!==void 0||this.count()!==void 0?this.getProgressValue(this.index(),this.count()):this.percent())}getProgressValue(t,e){return(t+1)/e*Ry}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-progress-bar"]],inputs:{hideCounter:[1,"hideCounter"],index:[1,"index"],count:[1,"count"],percent:[1,"percent"]},decls:2,vars:2,consts:[[1,"text","caption","bold","primary","steps",3,"right"],["mode","determinate",3,"value"],[1,"text","caption","bold","primary","steps"]],template:function(e,n){e&1&&(_(0,Vy,3,3,"div",0),v(1,"mat-progress-bar",1)),e&2&&(b(n.hideCounter()?-1:0),c(),f("value",n.progressValue()))},dependencies:[qa,Ip,Ap,id,ve],styles:[".steps[_ngcontent-%COMP%]{margin:0 0 5px}.right[_ngcontent-%COMP%]{text-align:right}"]})}};function Ny(i,t){if(i&1&&v(0,"vitamui-common-progress-bar",1),i&2){let e=m();f("index",e.stepper().selectedIndex)("count",e.stepper().steps.length)}}function Ly(i,t){if(i&1&&(p(0,"div",2),k(1),h()),i&2){let e=m();c(),ee(e.subhead())}}function By(i,t){if(i&1&&v(0,"div",3),i&2){let e=m();f("innerHTML",e.getTitle(),Fa)}}var bo=class i{constructor(){this.stepper=C(void 0);this.title=C(void 0);this.subhead=C(void 0)}getTitle(){let t=this.stepper(),e=this.title();return Array.isArray(e)?t?e[t.selectedIndex]??`MISSING TITLE AT INDEX ${t.selectedIndex}`:"TITLE SHOULDN'T BE AN ARRAY":e}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-dialog-header"]],inputs:{stepper:[1,"stepper"],title:[1,"title"],subhead:[1,"subhead"]},decls:4,vars:5,consts:[["mat-dialog-title",""],[3,"index","count"],[1,"text","medium","light"],[1,"text","large","bold",3,"innerHTML"]],template:function(e,n){if(e&1&&(p(0,"div",0),_(1,Ny,1,2,"vitamui-common-progress-bar",1),_(2,Ly,2,1,"div",2),_(3,By,1,1,"div",3),h()),e&2){let a;M("with-progress-bar",n.stepper()&&n.stepper().steps.length),c(),b(!((a=n.stepper())==null||a.steps==null)&&a.steps.length?1:-1),c(),b(n.subhead()?2:-1),c(),b(n.title()?3:-1)}},dependencies:[jd,Nd,_o],styles:[".gap-0[_ngcontent-%COMP%]:not(.row){display:flex;gap:0;flex-direction:column;align-items:flex-start}.hgap-0[_ngcontent-%COMP%]:not(.row){display:flex;gap:0;flex-direction:row;align-items:center}.gap-0.row[_ngcontent-%COMP%]{row-gap:0}.gap-1[_ngcontent-%COMP%]:not(.row){display:flex;gap:5px;flex-direction:column;align-items:flex-start}.hgap-1[_ngcontent-%COMP%]:not(.row){display:flex;gap:5px;flex-direction:row;align-items:center}.gap-1.row[_ngcontent-%COMP%]{row-gap:5px}.gap-2[_ngcontent-%COMP%]:not(.row){display:flex;gap:10px;flex-direction:column;align-items:flex-start}.hgap-2[_ngcontent-%COMP%]:not(.row){display:flex;gap:10px;flex-direction:row;align-items:center}.gap-2.row[_ngcontent-%COMP%]{row-gap:10px}.gap-3[_ngcontent-%COMP%]:not(.row){display:flex;gap:15px;flex-direction:column;align-items:flex-start}.hgap-3[_ngcontent-%COMP%]:not(.row){display:flex;gap:15px;flex-direction:row;align-items:center}.gap-3.row[_ngcontent-%COMP%]{row-gap:15px}.gap-4[_ngcontent-%COMP%]:not(.row){display:flex;gap:20px;flex-direction:column;align-items:flex-start}.hgap-4[_ngcontent-%COMP%]:not(.row){display:flex;gap:20px;flex-direction:row;align-items:center}.gap-4.row[_ngcontent-%COMP%]{row-gap:20px}.gap-5[_ngcontent-%COMP%]:not(.row){display:flex;gap:30px;flex-direction:column;align-items:flex-start}.hgap-5[_ngcontent-%COMP%]:not(.row){display:flex;gap:30px;flex-direction:row;align-items:center}.gap-5.row[_ngcontent-%COMP%]{row-gap:30px}.gap-6[_ngcontent-%COMP%]:not(.row){display:flex;gap:40px;flex-direction:column;align-items:flex-start}.hgap-6[_ngcontent-%COMP%]:not(.row){display:flex;gap:40px;flex-direction:row;align-items:center}.gap-6.row[_ngcontent-%COMP%]{row-gap:40px}.gap-7[_ngcontent-%COMP%]:not(.row){display:flex;gap:50px;flex-direction:column;align-items:flex-start}.hgap-7[_ngcontent-%COMP%]:not(.row){display:flex;gap:50px;flex-direction:row;align-items:center}.gap-7.row[_ngcontent-%COMP%]{row-gap:50px}.gap-8[_ngcontent-%COMP%]:not(.row){display:flex;gap:60px;flex-direction:column;align-items:flex-start}.hgap-8[_ngcontent-%COMP%]:not(.row){display:flex;gap:60px;flex-direction:row;align-items:center}.gap-8.row[_ngcontent-%COMP%]{row-gap:60px}.m-0[_ngcontent-%COMP%]{margin:0!important}.mt-0[_ngcontent-%COMP%], .my-0[_ngcontent-%COMP%]{margin-top:0!important}.mr-0[_ngcontent-%COMP%], .mx-0[_ngcontent-%COMP%]{margin-right:0!important}.mb-0[_ngcontent-%COMP%], .my-0[_ngcontent-%COMP%]{margin-bottom:0!important}.ml-0[_ngcontent-%COMP%], .mx-0[_ngcontent-%COMP%]{margin-left:0!important}.m-1[_ngcontent-%COMP%]{margin:5px!important}.mt-1[_ngcontent-%COMP%], .my-1[_ngcontent-%COMP%]{margin-top:5px!important}.mr-1[_ngcontent-%COMP%], .mx-1[_ngcontent-%COMP%]{margin-right:5px!important}.mb-1[_ngcontent-%COMP%], .my-1[_ngcontent-%COMP%]{margin-bottom:5px!important}.ml-1[_ngcontent-%COMP%], .mx-1[_ngcontent-%COMP%]{margin-left:5px!important}.m-2[_ngcontent-%COMP%]{margin:10px!important}.mt-2[_ngcontent-%COMP%], .my-2[_ngcontent-%COMP%]{margin-top:10px!important}.mr-2[_ngcontent-%COMP%], .mx-2[_ngcontent-%COMP%]{margin-right:10px!important}.mb-2[_ngcontent-%COMP%], .my-2[_ngcontent-%COMP%]{margin-bottom:10px!important}.ml-2[_ngcontent-%COMP%], .mx-2[_ngcontent-%COMP%]{margin-left:10px!important}.m-3[_ngcontent-%COMP%]{margin:15px!important}.mt-3[_ngcontent-%COMP%], .my-3[_ngcontent-%COMP%]{margin-top:15px!important}.mr-3[_ngcontent-%COMP%], .mx-3[_ngcontent-%COMP%]{margin-right:15px!important}.mb-3[_ngcontent-%COMP%], .my-3[_ngcontent-%COMP%]{margin-bottom:15px!important}.ml-3[_ngcontent-%COMP%], .mx-3[_ngcontent-%COMP%]{margin-left:15px!important}.m-4[_ngcontent-%COMP%]{margin:20px!important}.mt-4[_ngcontent-%COMP%], .my-4[_ngcontent-%COMP%]{margin-top:20px!important}.mr-4[_ngcontent-%COMP%], .mx-4[_ngcontent-%COMP%]{margin-right:20px!important}.mb-4[_ngcontent-%COMP%], vitamui-common-progress-bar[_ngcontent-%COMP%], .my-4[_ngcontent-%COMP%]{margin-bottom:20px!important}.ml-4[_ngcontent-%COMP%], .mx-4[_ngcontent-%COMP%]{margin-left:20px!important}.m-5[_ngcontent-%COMP%]{margin:30px!important}.mt-5[_ngcontent-%COMP%], .my-5[_ngcontent-%COMP%]{margin-top:30px!important}.mr-5[_ngcontent-%COMP%], .mx-5[_ngcontent-%COMP%]{margin-right:30px!important}.mb-5[_ngcontent-%COMP%], .my-5[_ngcontent-%COMP%]{margin-bottom:30px!important}.ml-5[_ngcontent-%COMP%], .mx-5[_ngcontent-%COMP%]{margin-left:30px!important}.m-6[_ngcontent-%COMP%]{margin:40px!important}.mt-6[_ngcontent-%COMP%], .my-6[_ngcontent-%COMP%]{margin-top:40px!important}.mr-6[_ngcontent-%COMP%], .mx-6[_ngcontent-%COMP%]{margin-right:40px!important}.mb-6[_ngcontent-%COMP%], .my-6[_ngcontent-%COMP%]{margin-bottom:40px!important}.ml-6[_ngcontent-%COMP%], .mx-6[_ngcontent-%COMP%]{margin-left:40px!important}.m-7[_ngcontent-%COMP%]{margin:50px!important}.mt-7[_ngcontent-%COMP%], .my-7[_ngcontent-%COMP%]{margin-top:50px!important}.mr-7[_ngcontent-%COMP%], .mx-7[_ngcontent-%COMP%]{margin-right:50px!important}.mb-7[_ngcontent-%COMP%], .my-7[_ngcontent-%COMP%]{margin-bottom:50px!important}.ml-7[_ngcontent-%COMP%], .mx-7[_ngcontent-%COMP%]{margin-left:50px!important}.m-8[_ngcontent-%COMP%]{margin:60px!important}.mt-8[_ngcontent-%COMP%], .my-8[_ngcontent-%COMP%]{margin-top:60px!important}.mr-8[_ngcontent-%COMP%], .mx-8[_ngcontent-%COMP%]{margin-right:60px!important}.mb-8[_ngcontent-%COMP%], .my-8[_ngcontent-%COMP%]{margin-bottom:60px!important}.ml-8[_ngcontent-%COMP%], .mx-8[_ngcontent-%COMP%]{margin-left:60px!important}.p-0[_ngcontent-%COMP%]{padding:0!important}.pt-0[_ngcontent-%COMP%], .py-0[_ngcontent-%COMP%]{padding-top:0!important}.pr-0[_ngcontent-%COMP%], .px-0[_ngcontent-%COMP%]{padding-right:0!important}.pb-0[_ngcontent-%COMP%], .py-0[_ngcontent-%COMP%]{padding-bottom:0!important}.pl-0[_ngcontent-%COMP%], .px-0[_ngcontent-%COMP%]{padding-left:0!important}.p-1[_ngcontent-%COMP%]{padding:5px!important}.pt-1[_ngcontent-%COMP%], .py-1[_ngcontent-%COMP%]{padding-top:5px!important}.pr-1[_ngcontent-%COMP%], .px-1[_ngcontent-%COMP%]{padding-right:5px!important}.pb-1[_ngcontent-%COMP%], .py-1[_ngcontent-%COMP%]{padding-bottom:5px!important}.pl-1[_ngcontent-%COMP%], .px-1[_ngcontent-%COMP%]{padding-left:5px!important}.p-2[_ngcontent-%COMP%]{padding:10px!important}.pt-2[_ngcontent-%COMP%], .py-2[_ngcontent-%COMP%]{padding-top:10px!important}.pr-2[_ngcontent-%COMP%], .px-2[_ngcontent-%COMP%]{padding-right:10px!important}.pb-2[_ngcontent-%COMP%], .py-2[_ngcontent-%COMP%]{padding-bottom:10px!important}.pl-2[_ngcontent-%COMP%], .px-2[_ngcontent-%COMP%]{padding-left:10px!important}.p-3[_ngcontent-%COMP%]{padding:15px!important}.pt-3[_ngcontent-%COMP%], .py-3[_ngcontent-%COMP%]{padding-top:15px!important}.pr-3[_ngcontent-%COMP%], .px-3[_ngcontent-%COMP%]{padding-right:15px!important}.pb-3[_ngcontent-%COMP%], .py-3[_ngcontent-%COMP%]{padding-bottom:15px!important}.pl-3[_ngcontent-%COMP%], .px-3[_ngcontent-%COMP%]{padding-left:15px!important}.p-4[_ngcontent-%COMP%]{padding:20px!important}.pt-4[_ngcontent-%COMP%], .py-4[_ngcontent-%COMP%]{padding-top:20px!important}.pr-4[_ngcontent-%COMP%], .px-4[_ngcontent-%COMP%]{padding-right:20px!important}.pb-4[_ngcontent-%COMP%], .py-4[_ngcontent-%COMP%]{padding-bottom:20px!important}.pl-4[_ngcontent-%COMP%], .px-4[_ngcontent-%COMP%]{padding-left:20px!important}.p-5[_ngcontent-%COMP%]{padding:30px!important}.pt-5[_ngcontent-%COMP%], .py-5[_ngcontent-%COMP%]{padding-top:30px!important}.pr-5[_ngcontent-%COMP%], .px-5[_ngcontent-%COMP%]{padding-right:30px!important}.pb-5[_ngcontent-%COMP%], .py-5[_ngcontent-%COMP%]{padding-bottom:30px!important}.pl-5[_ngcontent-%COMP%], .px-5[_ngcontent-%COMP%]{padding-left:30px!important}.p-6[_ngcontent-%COMP%]{padding:40px!important}.pt-6[_ngcontent-%COMP%], .py-6[_ngcontent-%COMP%]{padding-top:40px!important}.pr-6[_ngcontent-%COMP%], .px-6[_ngcontent-%COMP%]{padding-right:40px!important}.pb-6[_ngcontent-%COMP%], .py-6[_ngcontent-%COMP%]{padding-bottom:40px!important}.pl-6[_ngcontent-%COMP%], .px-6[_ngcontent-%COMP%]{padding-left:40px!important}.p-7[_ngcontent-%COMP%]{padding:50px!important}.pt-7[_ngcontent-%COMP%], .py-7[_ngcontent-%COMP%]{padding-top:50px!important}.pr-7[_ngcontent-%COMP%], .px-7[_ngcontent-%COMP%]{padding-right:50px!important}.pb-7[_ngcontent-%COMP%], .py-7[_ngcontent-%COMP%]{padding-bottom:50px!important}.pl-7[_ngcontent-%COMP%], .px-7[_ngcontent-%COMP%]{padding-left:50px!important}.p-8[_ngcontent-%COMP%]{padding:60px!important}.pt-8[_ngcontent-%COMP%], .py-8[_ngcontent-%COMP%]{padding-top:60px!important}.pr-8[_ngcontent-%COMP%], .px-8[_ngcontent-%COMP%]{padding-right:60px!important}.pb-8[_ngcontent-%COMP%], .py-8[_ngcontent-%COMP%]{padding-bottom:60px!important}.pl-8[_ngcontent-%COMP%], .px-8[_ngcontent-%COMP%]{padding-left:60px!important}[_nghost-%COMP%]{display:block}.with-progress-bar[_ngcontent-%COMP%]{margin-top:-21px}vitamui-common-progress-bar[_ngcontent-%COMP%]{display:block}"]})}};var jy=["removeDialog"],zy=i=>({empty:i});function Hy(i,t){if(i&1&&(p(0,"span"),k(1),O(2,"translate"),O(3,"empty"),h()),i&2){let e=m(2);c(),kn("",T(2,2,e.favoritePath),": ",T(3,4,e.favoriteEntry[1]))}}function Wy(i,t){if(i&1){let e=Ie();p(0,"button",10),F("click",function(){let a=Z(e).$implicit;return K(a.handler())}),k(1),O(2,"translate"),h()}if(i&2){let e=t.$implicit;c(),ee(T(2,1,e.label))}}function Uy(i,t){if(i&1){let e=Ie();p(0,"vitamui-menu-button",8),F("click",function(a){Z(e);let r=m(2);return K(r.stopPropagation(a))}),Se(1,Wy,3,3,"button",9,it),h()}if(i&2){let e=m(2);c(),Ae(e.actionList)}}function qy(i,t){i&1&&v(0,"div")}function Yy(i,t){if(i&1&&(p(0,"vitamui-common-accordion",2)(1,"span",3),k(2),O(3,"translate"),O(4,"empty"),O(5,"appendStar"),h(),p(6,"div",4),_(7,Hy,4,6,"span"),_(8,Uy,3,0,"vitamui-menu-button",5),h(),p(9,"div",6),xe(10,qy,1,0,"div",7),h()()),i&2){let e,n=m(),a=We(3);f("opened",n.editObject().open),c(),f("ngClass",Ha(13,zy,n.isEmptyObject((e=n.editObject())==null?null:e.value))),c(),ee(Ft(5,10,T(4,8,T(3,6,n.editObject().displayRule.ui.label)),n.editObject().required)),c(5),b(n.favoriteEntry?7:-1),c(),b(n.actionList.length?8:-1),c(2),f("ngTemplateOutlet",a)}}function Gy(i,t){i&1&&v(0,"div")}function $y(i,t){if(i&1&&v(0,"vitamui-common-group-editor",13),i&2){let e=m(2).$implicit;f("editObject",e)}}function Zy(i,t){if(i&1&&v(0,"vitamui-common-list-editor",13),i&2){let e=m(2).$implicit;f("editObject",e)}}function Ky(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",13),i&2){let e=m(2).$implicit;f("editObject",e)}}function Qy(i,t){if(i&1&&_(0,$y,1,1,"vitamui-common-group-editor",13)(1,Zy,1,1,"vitamui-common-list-editor",13)(2,Ky,1,1,"vitamui-common-primitive-editor",13),i&2){let e,n=m().$implicit,a=m(3);b((e=n.type)===a.DisplayObjectType.GROUP?0:e===a.DisplayObjectType.LIST?1:e===a.DisplayObjectType.PRIMITIVE?2:-1)}}function Xy(i,t){if(i&1&&(p(0,"div",12),_(1,Gy,1,0,"div"),_(2,Qy,3,1),h()),i&2){let e=t.$implicit;c(),b(e?-1:1),c(),b(e?2:-1)}}function Jy(i,t){if(i&1&&(p(0,"div",11),Se(1,Xy,3,2,"div",12,it),h()),i&2){let e=t.$implicit;c(),Ae(e)}}function e0(i,t){if(i&1&&(p(0,"div"),k(1),O(2,"empty"),h()),i&2){let e=m(2);c(),ee(T(2,1,e.editObject().value))}}function t0(i,t){if(i&1&&(Se(0,Jy,3,0,"div",11,it),_(2,e0,3,3,"div")),i&2){let e=m();Ae(e.rows),c(2),b(e.editObject()&&(e.editObject().value===null||e.editObject().value===void 0)?2:-1)}}function n0(i,t){i&1&&v(0,"div")}function i0(i,t){if(i&1&&v(0,"vitamui-common-group-editor",13),i&2){let e=m(2).$implicit;f("editObject",e)}}function a0(i,t){if(i&1&&v(0,"vitamui-common-list-editor",13),i&2){let e=m(2).$implicit;f("editObject",e)}}function r0(i,t){if(i&1&&v(0,"vitamui-common-primitive-editor",13),i&2){let e=m(2).$implicit;f("editObject",e)}}function o0(i,t){if(i&1&&_(0,i0,1,1,"vitamui-common-group-editor",13)(1,a0,1,1,"vitamui-common-list-editor",13)(2,r0,1,1,"vitamui-common-primitive-editor",13),i&2){let e,n=m().$implicit,a=m(3);b((e=n.type)===a.DisplayObjectType.GROUP?0:e===a.DisplayObjectType.LIST?1:e===a.DisplayObjectType.PRIMITIVE?2:-1)}}function s0(i,t){if(i&1&&(p(0,"div",12),_(1,n0,1,0,"div"),_(2,o0,3,1),h()),i&2){let e=t.$implicit;c(),b(e?-1:1),c(),b(e?2:-1)}}function l0(i,t){if(i&1&&(p(0,"div",11),Se(1,s0,3,2,"div",12,it),h()),i&2){let e=t.$implicit;c(),Ae(e)}}function d0(i,t){if(i&1&&(p(0,"div"),k(1),O(2,"empty"),h()),i&2){let e=m(2);c(),ee(T(2,1,e.editObject().value))}}function c0(i,t){if(i&1&&(Se(0,l0,3,0,"div",11,it),_(2,d0,3,3,"div")),i&2){let e=m();Ae(e.rows),c(2),b(e.editObject()&&(e.editObject().value===null||e.editObject().value===void 0)?2:-1)}}function u0(i,t){i&1&&(v(0,"vitamui-dialog-header",14),O(1,"translate"),O(2,"translate"),p(3,"mat-dialog-actions")(4,"button",15),k(5),O(6,"translate"),h(),p(7,"button",16),k(8),O(9,"translate"),h()()),i&2&&(f("subhead",T(1,5,"ARCHIVE_UNIT.DIALOGS.REMOVE.TITLE"))("title",T(2,7,"ARCHIVE_UNIT.DIALOGS.REMOVE.CONTENT")),c(4),f("matDialogClose",!0),c(),De(" ",T(6,9,"ARCHIVE_UNIT.DIALOGS.REMOVE.BUTTONS.CONFIRM")," "),c(3),ee(T(9,11,"ARCHIVE_UNIT.DIALOGS.REMOVE.BUTTONS.CANCEL")))}var Tp=class i{constructor(){this.layoutService=d(wd);this.favoriteEntryService=d(Ja);this.typeService=d(Md);this.matDialog=d(Qi);this.cdr=d(ie);this.editObject=C(void 0);this.removeDialog=kt("removeDialog");this.entries=[];this.rows=[[]];this.actionList=[];this.DisplayObjectType=Xa;this.dialogConfig={autoFocus:!1}}ngOnChanges(t){let{editObject:e}=t;if(e){let n=this.editObject();n?.childrenChange&&(this.subscription&&this.subscription.unsubscribe(),this.subscription=n.childrenChange.subscribe(()=>{this.computeLayout(),this.computeActions(),this.isEmptyObject(e.currentValue),this.cdr.markForCheck()})),this.computeLayout()}}ngAfterViewInit(){this.computeActions(),this.cdr.markForCheck()}ngOnDestroy(){this.subscription&&this.subscription.unsubscribe()}computeLayout(){this.favoriteEntry=this.favoriteEntryService.favoriteEntry(this.editObject()),this.favoritePath=this.favoriteEntryService.favoritePath(this.editObject()),this.rows=this.layoutService.compute(this.editObject())}computeActions(){let t=this.editObject();if(!t?.actions)return;let e=t.actions.remove;if(e){let n=this.withValidation(e,()=>this.typeService.isConsistent(this.editObject().control.value));this.replaceAction(e,n)}this.actionList=Object.values(t.actions)}toggle(){this.editObject().open=!this.editObject().open}stopPropagation(t){t.stopPropagation()}isEmptyObject(t){return Object.values(t).every(e=>e===null||Array.isArray(e)&&e.length===0||typeof e=="object"&&Object.keys(e).length===0)}withValidation(t,e){let{label:n,handler:a}=t;return{name:`${t.name}WithValidation`,label:n,handler:()=>{if(!e())return a();let r=this.matDialog.open(this.removeDialog(),this.dialogConfig).afterClosed().pipe(Pe(o=>o),Jt(()=>Ge(a()))).subscribe(()=>{this.cdr.markForCheck(),r.unsubscribe()})}}}replaceAction(t,e){delete this.editObject().actions[t.name],this.editObject().actions[e.name]=e}static{this.\u0275fac=function(e){return new(e||i)}}static{this.\u0275cmp=x({type:i,selectors:[["vitamui-common-group-editor"]],viewQuery:function(e,n){e&1&&Un(n.removeDialog,jy,5),e&2&&wn()},inputs:{editObject:[1,"editObject"]},features:[me],decls:6,vars:1,consts:[["content",""],["removeDialog",""],[3,"opened"],[1,"title",3,"ngClass"],[1,"title-extra","v-col","align-items-center","justify-content-end","favorite-entry"],["overlayPos","end","icon","vitamui-icon-more-vert","menuButtonSize","small","menuColor","secondary"],[1,"content"],[4,"ngTemplateOutlet"],["overlayPos","end","icon","vitamui-icon-more-vert","menuButtonSize","small","menuColor","secondary",3,"click"],["type","button","mat-menu-item",""],["type","button","mat-menu-item","",3,"click"],[1,"v-row"],[1,"v-col"],[3,"editObject"],[3,"subhead","title"],[1,"btn","primary","btn-confirm-dialog",3,"matDialogClose"],["matDialogClose","",1,"btn","link","cancel","cancel-popup"]],template:function(e,n){if(e&1&&(_(0,Yy,11,15,"vitamui-common-accordion",2)(1,t0,3,1),xe(2,c0,3,1,"ng-template",null,0,Ht)(4,u0,10,13,"ng-template",null,1,Ht)),e&2){let a;b((a=n.editObject())!=null&&a.key?0:1)}},dependencies:()=>[i,kd,Yn,lr,In,an,go,Bi,bo,Ld,Vd,Qe,ji,ve],styles:["[_nghost-%COMP%]{width:100%;display:flex;gap:10px;flex-direction:column}.v-col[_ngcontent-%COMP%]{display:flex;flex:1}.v-row[_ngcontent-%COMP%]{display:flex;flex-direction:row;flex-wrap:wrap;width:100%;gap:10px}.empty[_ngcontent-%COMP%]{color:var(--vitamui-grey)}"]})}};export{Sd as a,Ki as b,Gp as c,$p as d,Qi as e,Vd as f,Q0 as g,Ld as h,jd as i,Ap as j,Ip as k,_o as l,bo as m,_a as n,st as o,li as p,Gt as q,oe as r,vt as s,qe as t,zx as u,ze as v,Fn as w,Wx as x,Kh as y,$e as z,Dr as A,lt as B,rf as C,Ux as D,un as E,Xe as F,Wg as G,bu as H,Ji as I,Bo as J,nr as K,ln as L,rr as M,ii as N,Wo as O,HC as P,or as Q,gn as R,vs as S,kf as T,Of as U,cD as V,uD as W,Tr as X,Af as Y,Tf as Z,mD as _,pD as $,hD as aa,fD as ba,gD as ca,_D as da,bD as ea,vD as fa,MD as ga,fi as ha,_u as ia,rw as ja,Qc as ka,gi as la,Nr as ma,ga as na,St as oa,fu as pa,Je as qa,jr as ra,bn as sa,sk as ta,dt as ua,Di as va,ju as wa,vu as xa,yi as ya,xu as za,Ls as Aa,Mu as Ba,G1 as Ca,wu as Da,In as Ea,ri as Fa,Qd as Ga,Xd as Ha,lr as Ia,Zt as Ja,bi as Ka,vi as La,Ci as Ma,co as Na,xp as Oa,Dp as Pa,jn as Qa,Bi as Ra,mo as Sa,po as Ta,ho as Ua,fo as Va,go as Wa,Tp as Xa};
