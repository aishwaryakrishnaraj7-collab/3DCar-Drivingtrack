(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Uf={exports:{}},Mo={};var yg;function VS(){if(yg)return Mo;yg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return Mo.Fragment=e,Mo.jsx=i,Mo.jsxs=i,Mo}var Mg;function XS(){return Mg||(Mg=1,Uf.exports=VS()),Uf.exports}var Fn=XS(),Nf={exports:{}},ne={};var xg;function WS(){if(xg)return ne;xg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),y=Symbol.iterator;function x(E){return E===null||typeof E!="object"?null:(E=y&&E[y]||E["@@iterator"],typeof E=="function"?E:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,M={};function v(E,N,J){this.props=E,this.context=N,this.refs=M,this.updater=J||T}v.prototype.isReactComponent={},v.prototype.setState=function(E,N){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,N,"setState")},v.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function z(){}z.prototype=v.prototype;function w(E,N,J){this.props=E,this.context=N,this.refs=M,this.updater=J||T}var D=w.prototype=new z;D.constructor=w,R(D,v.prototype),D.isPureReactComponent=!0;var P=Array.isArray;function H(){}var B={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function C(E,N,J){var lt=J.ref;return{$$typeof:o,type:E,key:N,ref:lt!==void 0?lt:null,props:J}}function O(E,N){return C(E.type,N,E.props)}function ft(E){return typeof E=="object"&&E!==null&&E.$$typeof===o}function ut(E){var N={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(J){return N[J]})}var gt=/\/+/g;function V(E,N){return typeof E=="object"&&E!==null&&E.key!=null?ut(""+E.key):N.toString(36)}function at(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then(H,H):(E.status="pending",E.then(function(N){E.status==="pending"&&(E.status="fulfilled",E.value=N)},function(N){E.status==="pending"&&(E.status="rejected",E.reason=N)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function I(E,N,J,lt,_t){var xt=typeof E;(xt==="undefined"||xt==="boolean")&&(E=null);var Ct=!1;if(E===null)Ct=!0;else switch(xt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(E.$$typeof){case o:case e:Ct=!0;break;case g:return Ct=E._init,I(Ct(E._payload),N,J,lt,_t)}}if(Ct)return _t=_t(E),Ct=lt===""?"."+V(E,0):lt,P(_t)?(J="",Ct!=null&&(J=Ct.replace(gt,"$&/")+"/"),I(_t,N,J,"",function(xe){return xe})):_t!=null&&(ft(_t)&&(_t=O(_t,J+(_t.key==null||E&&E.key===_t.key?"":(""+_t.key).replace(gt,"$&/")+"/")+Ct)),N.push(_t)),1;Ct=0;var Ut=lt===""?".":lt+":";if(P(E))for(var Ot=0;Ot<E.length;Ot++)lt=E[Ot],xt=Ut+V(lt,Ot),Ct+=I(lt,N,J,xt,_t);else if(Ot=x(E),typeof Ot=="function")for(E=Ot.call(E),Ot=0;!(lt=E.next()).done;)lt=lt.value,xt=Ut+V(lt,Ot++),Ct+=I(lt,N,J,xt,_t);else if(xt==="object"){if(typeof E.then=="function")return I(at(E),N,J,lt,_t);throw N=String(E),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function W(E,N,J){if(E==null)return E;var lt=[],_t=0;return I(E,lt,"","",function(xt){return N.call(J,xt,_t++)}),lt}function st(E){if(E._status===-1){var N=E._result;N=N(),N.then(function(J){(E._status===0||E._status===-1)&&(E._status=1,E._result=J)},function(J){(E._status===0||E._status===-1)&&(E._status=2,E._result=J)}),E._status===-1&&(E._status=0,E._result=N)}if(E._status===1)return E._result.default;throw E._result}var ht=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var N=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(N))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)},ot={map:W,forEach:function(E,N,J){W(E,function(){N.apply(this,arguments)},J)},count:function(E){var N=0;return W(E,function(){N++}),N},toArray:function(E){return W(E,function(N){return N})||[]},only:function(E){if(!ft(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return ne.Activity=S,ne.Children=ot,ne.Component=v,ne.Fragment=i,ne.Profiler=l,ne.PureComponent=w,ne.StrictMode=s,ne.Suspense=m,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ne.__COMPILER_RUNTIME={__proto__:null,c:function(E){return B.H.useMemoCache(E)}},ne.cache=function(E){return function(){return E.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(E,N,J){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var lt=R({},E.props),_t=E.key;if(N!=null)for(xt in N.key!==void 0&&(_t=""+N.key),N)!$.call(N,xt)||xt==="key"||xt==="__self"||xt==="__source"||xt==="ref"&&N.ref===void 0||(lt[xt]=N[xt]);var xt=arguments.length-2;if(xt===1)lt.children=J;else if(1<xt){for(var Ct=Array(xt),Ut=0;Ut<xt;Ut++)Ct[Ut]=arguments[Ut+2];lt.children=Ct}return C(E.type,_t,lt)},ne.createContext=function(E){return E={$$typeof:d,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:c,_context:E},E},ne.createElement=function(E,N,J){var lt,_t={},xt=null;if(N!=null)for(lt in N.key!==void 0&&(xt=""+N.key),N)$.call(N,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(_t[lt]=N[lt]);var Ct=arguments.length-2;if(Ct===1)_t.children=J;else if(1<Ct){for(var Ut=Array(Ct),Ot=0;Ot<Ct;Ot++)Ut[Ot]=arguments[Ot+2];_t.children=Ut}if(E&&E.defaultProps)for(lt in Ct=E.defaultProps,Ct)_t[lt]===void 0&&(_t[lt]=Ct[lt]);return C(E,xt,_t)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(E){return{$$typeof:h,render:E}},ne.isValidElement=ft,ne.lazy=function(E){return{$$typeof:g,_payload:{_status:-1,_result:E},_init:st}},ne.memo=function(E,N){return{$$typeof:p,type:E,compare:N===void 0?null:N}},ne.startTransition=function(E){var N=B.T,J={};B.T=J;try{var lt=E(),_t=B.S;_t!==null&&_t(J,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(H,ht)}catch(xt){ht(xt)}finally{N!==null&&J.types!==null&&(N.types=J.types),B.T=N}},ne.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ne.use=function(E){return B.H.use(E)},ne.useActionState=function(E,N,J){return B.H.useActionState(E,N,J)},ne.useCallback=function(E,N){return B.H.useCallback(E,N)},ne.useContext=function(E){return B.H.useContext(E)},ne.useDebugValue=function(){},ne.useDeferredValue=function(E,N){return B.H.useDeferredValue(E,N)},ne.useEffect=function(E,N){return B.H.useEffect(E,N)},ne.useEffectEvent=function(E){return B.H.useEffectEvent(E)},ne.useId=function(){return B.H.useId()},ne.useImperativeHandle=function(E,N,J){return B.H.useImperativeHandle(E,N,J)},ne.useInsertionEffect=function(E,N){return B.H.useInsertionEffect(E,N)},ne.useLayoutEffect=function(E,N){return B.H.useLayoutEffect(E,N)},ne.useMemo=function(E,N){return B.H.useMemo(E,N)},ne.useOptimistic=function(E,N){return B.H.useOptimistic(E,N)},ne.useReducer=function(E,N,J){return B.H.useReducer(E,N,J)},ne.useRef=function(E){return B.H.useRef(E)},ne.useState=function(E){return B.H.useState(E)},ne.useSyncExternalStore=function(E,N,J){return B.H.useSyncExternalStore(E,N,J)},ne.useTransition=function(){return B.H.useTransition()},ne.version="19.2.3",ne}var Eg;function Rh(){return Eg||(Eg=1,Nf.exports=WS()),Nf.exports}var _h=Rh(),Of={exports:{}},xo={},zf={exports:{}},Pf={};var Tg;function kS(){return Tg||(Tg=1,(function(o){function e(I,W){var st=I.length;I.push(W);t:for(;0<st;){var ht=st-1>>>1,ot=I[ht];if(0<l(ot,W))I[ht]=W,I[st]=ot,st=ht;else break t}}function i(I){return I.length===0?null:I[0]}function s(I){if(I.length===0)return null;var W=I[0],st=I.pop();if(st!==W){I[0]=st;t:for(var ht=0,ot=I.length,E=ot>>>1;ht<E;){var N=2*(ht+1)-1,J=I[N],lt=N+1,_t=I[lt];if(0>l(J,st))lt<ot&&0>l(_t,J)?(I[ht]=_t,I[lt]=st,ht=lt):(I[ht]=J,I[N]=st,ht=N);else if(lt<ot&&0>l(_t,st))I[ht]=_t,I[lt]=st,ht=lt;else break t}}return W}function l(I,W){var st=I.sortIndex-W.sortIndex;return st!==0?st:I.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],g=1,S=null,y=3,x=!1,T=!1,R=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function D(I){for(var W=i(p);W!==null;){if(W.callback===null)s(p);else if(W.startTime<=I)s(p),W.sortIndex=W.expirationTime,e(m,W);else break;W=i(p)}}function P(I){if(R=!1,D(I),!T)if(i(m)!==null)T=!0,H||(H=!0,ut());else{var W=i(p);W!==null&&at(P,W.startTime-I)}}var H=!1,B=-1,$=5,C=-1;function O(){return M?!0:!(o.unstable_now()-C<$)}function ft(){if(M=!1,H){var I=o.unstable_now();C=I;var W=!0;try{t:{T=!1,R&&(R=!1,z(B),B=-1),x=!0;var st=y;try{e:{for(D(I),S=i(m);S!==null&&!(S.expirationTime>I&&O());){var ht=S.callback;if(typeof ht=="function"){S.callback=null,y=S.priorityLevel;var ot=ht(S.expirationTime<=I);if(I=o.unstable_now(),typeof ot=="function"){S.callback=ot,D(I),W=!0;break e}S===i(m)&&s(m),D(I)}else s(m);S=i(m)}if(S!==null)W=!0;else{var E=i(p);E!==null&&at(P,E.startTime-I),W=!1}}break t}finally{S=null,y=st,x=!1}W=void 0}}finally{W?ut():H=!1}}}var ut;if(typeof w=="function")ut=function(){w(ft)};else if(typeof MessageChannel<"u"){var gt=new MessageChannel,V=gt.port2;gt.port1.onmessage=ft,ut=function(){V.postMessage(null)}}else ut=function(){v(ft,0)};function at(I,W){B=v(function(){I(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(I){I.callback=null},o.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<I?Math.floor(1e3/I):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(I){switch(y){case 1:case 2:case 3:var W=3;break;default:W=y}var st=y;y=W;try{return I()}finally{y=st}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(I,W){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var st=y;y=I;try{return W()}finally{y=st}},o.unstable_scheduleCallback=function(I,W,st){var ht=o.unstable_now();switch(typeof st=="object"&&st!==null?(st=st.delay,st=typeof st=="number"&&0<st?ht+st:ht):st=ht,I){case 1:var ot=-1;break;case 2:ot=250;break;case 5:ot=1073741823;break;case 4:ot=1e4;break;default:ot=5e3}return ot=st+ot,I={id:g++,callback:W,priorityLevel:I,startTime:st,expirationTime:ot,sortIndex:-1},st>ht?(I.sortIndex=st,e(p,I),i(m)===null&&I===i(p)&&(R?(z(B),B=-1):R=!0,at(P,st-ht))):(I.sortIndex=ot,e(m,I),T||x||(T=!0,H||(H=!0,ut()))),I},o.unstable_shouldYield=O,o.unstable_wrapCallback=function(I){var W=y;return function(){var st=y;y=W;try{return I.apply(this,arguments)}finally{y=st}}}})(Pf)),Pf}var bg;function qS(){return bg||(bg=1,zf.exports=kS()),zf.exports}var Bf={exports:{}},Tn={};var Ag;function YS(){if(Ag)return Tn;Ag=1;var o=Rh();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,g){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:""+S,children:m,containerInfo:p,implementation:g}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Tn.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,g)},Tn.flushSync=function(m){var p=d.T,g=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=p,s.p=g,s.d.f()}},Tn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},Tn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Tn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,S=h(g,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,x=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:y,fetchPriority:x}):g==="script"&&s.d.X(m,{crossOrigin:S,integrity:y,fetchPriority:x,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Tn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=h(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},Tn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,S=h(g,p.crossOrigin);s.d.L(m,g,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Tn.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=h(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},Tn.requestFormReset=function(m){s.d.r(m)},Tn.unstable_batchedUpdates=function(m,p){return m(p)},Tn.useFormState=function(m,p,g){return d.H.useFormState(m,p,g)},Tn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Tn.version="19.2.3",Tn}var Rg;function jS(){if(Rg)return Bf.exports;Rg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Bf.exports=YS(),Bf.exports}var Cg;function ZS(){if(Cg)return xo;Cg=1;var o=qS(),e=Rh(),i=jS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,r=f;break}if(b===r){_=!0,r=u,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,r=u;break}if(b===r){_=!0,r=f,a=u;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}var S=Object.assign,y=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),w=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),O=Symbol.for("react.memo_cache_sentinel"),ft=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=ft&&t[ft]||t["@@iterator"],typeof t=="function"?t:null)}var gt=Symbol.for("react.client.reference");function V(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===gt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case v:return"Profiler";case M:return"StrictMode";case P:return"Suspense";case H:return"SuspenseList";case C:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case w:return t.displayName||"Context";case z:return(t._context.displayName||"Context")+".Consumer";case D:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case B:return n=t.displayName||null,n!==null?n:V(t.type)||"Memo";case $:n=t._payload,t=t._init;try{return V(t(n))}catch{}}return null}var at=Array.isArray,I=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,st={pending:!1,data:null,method:null,action:null},ht=[],ot=-1;function E(t){return{current:t}}function N(t){0>ot||(t.current=ht[ot],ht[ot]=null,ot--)}function J(t,n){ot++,ht[ot]=t.current,t.current=n}var lt=E(null),_t=E(null),xt=E(null),Ct=E(null);function Ut(t,n){switch(J(xt,n),J(_t,t),J(lt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Xm(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Xm(n),t=Wm(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}N(lt),J(lt,t)}function Ot(){N(lt),N(_t),N(xt)}function xe(t){t.memoizedState!==null&&J(Ct,t);var n=lt.current,a=Wm(n,t.type);n!==a&&(J(_t,t),J(lt,a))}function $t(t){_t.current===t&&(N(lt),N(_t)),Ct.current===t&&(N(Ct),_o._currentValue=st)}var Q,un;function Bt(t){if(Q===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Q=n&&n[1]||"",un=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Q+t+un}var jt=!1;function At(t,n){if(!t||jt)return"";jt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(nt){var K=nt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(nt){K=nt}t.call(mt.prototype)}}else{try{throw Error()}catch(nt){K=nt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(nt){if(nt&&K&&typeof nt.stack=="string")return[nt.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var F=_.split(`
`),j=b.split(`
`);for(u=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;u<j.length&&!j[u].includes("DetermineComponentFrameRoot");)u++;if(r===F.length||u===j.length)for(r=F.length-1,u=j.length-1;1<=r&&0<=u&&F[r]!==j[u];)u--;for(;1<=r&&0<=u;r--,u--)if(F[r]!==j[u]){if(r!==1||u!==1)do if(r--,u--,0>u||F[r]!==j[u]){var ct=`
`+F[r].replace(" at new "," at ");return t.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",t.displayName)),ct}while(1<=r&&0<=u);break}}}finally{jt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function re(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Bt("Activity");default:return""}}function Kt(t){try{var n="",a=null;do n+=re(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var kt=Object.prototype.hasOwnProperty,_e=o.unstable_scheduleCallback,Ge=o.unstable_cancelCallback,cn=o.unstable_shouldYield,U=o.unstable_requestPaint,A=o.unstable_now,tt=o.unstable_getCurrentPriorityLevel,Et=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,Mt=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,bt=o.unstable_IdlePriority,Dt=o.log,Qt=o.unstable_setDisableYieldValue,ce=null,vt=null;function fe(t){if(typeof Dt=="function"&&Qt(t),vt&&typeof vt.setStrictMode=="function")try{vt.setStrictMode(ce,t)}catch{}}var Gt=Math.clz32?Math.clz32:Nt,Jt=Math.log,qt=Math.LN2;function Nt(t){return t>>>=0,t===0?32:31-(Jt(t)/qt|0)|0}var oe=256,X=262144,wt=4194304;function yt(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function dt(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?u=yt(r):(_&=b,_!==0?u=yt(_):a||(a=b&~t,a!==0&&(u=yt(a))))):(b=r&~f,b!==0?u=yt(b):_!==0?u=yt(_):a||(a=r&~t,a!==0&&(u=yt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Tt(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Zt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Se(){var t=wt;return wt<<=1,(wt&62914560)===0&&(wt=4194304),t}function Fe(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function fn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ce(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,F=t.expirationTimes,j=t.hiddenUpdates;for(a=_&~a;0<a;){var ct=31-Gt(a),mt=1<<ct;b[ct]=0,F[ct]=-1;var K=j[ct];if(K!==null)for(j[ct]=null,ct=0;ct<K.length;ct++){var nt=K[ct];nt!==null&&(nt.lane&=-536870913)}a&=~mt}r!==0&&hn(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function hn(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Gt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Vn(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Gt(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function As(t,n){var a=n&-n;return a=(a&42)!==0?1:Rs(a),(a&(t.suspendedLanes|n))!==0?0:a}function Rs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function aa(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Cs(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:dg(t.type))}function Xa(t,n){var a=W.p;try{return W.p=t,n()}finally{W.p=a}}var pi=Math.random().toString(36).slice(2),qe="__reactFiber$"+pi,xn="__reactProps$"+pi,ra="__reactContainer$"+pi,ws="__reactEvents$"+pi,L="__reactListeners$"+pi,q="__reactHandles$"+pi,et="__reactResources$"+pi,it="__reactMarker$"+pi;function rt(t){delete t[qe],delete t[xn],delete t[ws],delete t[L],delete t[q]}function Lt(t){var n=t[qe];if(n)return n;for(var a=t.parentNode;a;){if(n=a[ra]||a[qe]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Qm(t);t!==null;){if(a=t[qe])return a;t=Qm(t)}return n}t=a,a=t.parentNode}return null}function Pt(t){if(t=t[qe]||t[ra]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Xt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Wt(t){var n=t[et];return n||(n=t[et]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ft(t){t[it]=!0}var te=new Set,ee={};function be(t,n){Ye(t,n),Ye(t+"Capture",n)}function Ye(t,n){for(ee[t]=n,t=0;t<n.length;t++)te.add(n[t])}var je=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ei={},Oe={};function le(t){return kt.call(Oe,t)?!0:kt.call(ei,t)?!1:je.test(t)?Oe[t]=!0:(ei[t]=!0,!1)}function sa(t,n,a){if(le(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function ze(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function gn(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+r)}}function Rn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function oa(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ls(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rn(t){if(!t._valueTracker){var n=oa(t)?"checked":"value";t._valueTracker=Ls(t,n,""+t[n])}}function Ti(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=oa(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}function la(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Cn=/[\n"\\]/g;function En(t){return t.replace(Cn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ds(t,n,a,r,u,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Rn(n)):t.value!==""+Rn(n)&&(t.value=""+Rn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?Au(t,_,Rn(n)):a!=null?Au(t,_,Rn(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Rn(b):t.removeAttribute("name")}function Us(t,n,a,r,u,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){rn(t);return}a=a!=null?""+Rn(a):"",n=n!=null?""+Rn(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),rn(t)}function Au(t,n,a){n==="number"&&la(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function yr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Rn(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Ih(t,n,a){if(n!=null&&(n=""+Rn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Rn(a):""}function Fh(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(at(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Rn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),rn(t)}function Mr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var B0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hh(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||B0.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Gh(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&Hh(t,u,r)}else for(var f in n)n.hasOwnProperty(f)&&Hh(t,f,n[f])}function Ru(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var I0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),F0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Oo(t){return F0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ui(){}var Cu=null;function wu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xr=null,Er=null;function Vh(t){var n=Pt(t);if(n&&(t=n.stateNode)){var a=t[xn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Ds(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+En(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[xn]||null;if(!u)throw Error(s(90));Ds(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Ti(r)}break t;case"textarea":Ih(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&yr(t,!!a.multiple,n,!1)}}}var Lu=!1;function Xh(t,n,a){if(Lu)return t(n,a);Lu=!0;try{var r=t(n);return r}finally{if(Lu=!1,(xr!==null||Er!==null)&&(Ml(),xr&&(n=xr,t=Er,Er=xr=null,Vh(n),t)))for(n=0;n<t.length;n++)Vh(t[n])}}function Ns(t,n){var a=t.stateNode;if(a===null)return null;var r=a[xn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ni=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Du=!1;if(Ni)try{var Os={};Object.defineProperty(Os,"passive",{get:function(){Du=!0}}),window.addEventListener("test",Os,Os),window.removeEventListener("test",Os,Os)}catch{Du=!1}var ua=null,Uu=null,zo=null;function Wh(){if(zo)return zo;var t,n=Uu,a=n.length,r,u="value"in ua?ua.value:ua.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return zo=u.slice(t,1<r?1-r:void 0)}function Po(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bo(){return!0}function kh(){return!1}function Un(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Bo:kh,this.isPropagationStopped=kh,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Bo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Bo)},persist:function(){},isPersistent:Bo}),n}var Wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Io=Un(Wa),zs=S({},Wa,{view:0,detail:0}),H0=Un(zs),Nu,Ou,Ps,Fo=S({},zs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ps&&(Ps&&t.type==="mousemove"?(Nu=t.screenX-Ps.screenX,Ou=t.screenY-Ps.screenY):Ou=Nu=0,Ps=t),Nu)},movementY:function(t){return"movementY"in t?t.movementY:Ou}}),qh=Un(Fo),G0=S({},Fo,{dataTransfer:0}),V0=Un(G0),X0=S({},zs,{relatedTarget:0}),zu=Un(X0),W0=S({},Wa,{animationName:0,elapsedTime:0,pseudoElement:0}),k0=Un(W0),q0=S({},Wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Y0=Un(q0),j0=S({},Wa,{data:0}),Yh=Un(j0),Z0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},K0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Q0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function J0(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Q0[t])?!!n[t]:!1}function Pu(){return J0}var $0=S({},zs,{key:function(t){if(t.key){var n=Z0[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Po(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?K0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pu,charCode:function(t){return t.type==="keypress"?Po(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Po(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),tv=Un($0),ev=S({},Fo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jh=Un(ev),nv=S({},zs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pu}),iv=Un(nv),av=S({},Wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),rv=Un(av),sv=S({},Fo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ov=Un(sv),lv=S({},Wa,{newState:0,oldState:0}),uv=Un(lv),cv=[9,13,27,32],Bu=Ni&&"CompositionEvent"in window,Bs=null;Ni&&"documentMode"in document&&(Bs=document.documentMode);var fv=Ni&&"TextEvent"in window&&!Bs,Zh=Ni&&(!Bu||Bs&&8<Bs&&11>=Bs),Kh=" ",Qh=!1;function Jh(t,n){switch(t){case"keyup":return cv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $h(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Tr=!1;function hv(t,n){switch(t){case"compositionend":return $h(n);case"keypress":return n.which!==32?null:(Qh=!0,Kh);case"textInput":return t=n.data,t===Kh&&Qh?null:t;default:return null}}function dv(t,n){if(Tr)return t==="compositionend"||!Bu&&Jh(t,n)?(t=Wh(),zo=Uu=ua=null,Tr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Zh&&n.locale!=="ko"?null:n.data;default:return null}}var pv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function td(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!pv[t.type]:n==="textarea"}function ed(t,n,a,r){xr?Er?Er.push(r):Er=[r]:xr=r,n=Cl(n,"onChange"),0<n.length&&(a=new Io("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Is=null,Fs=null;function mv(t){Bm(t,0)}function Ho(t){var n=Xt(t);if(Ti(n))return t}function nd(t,n){if(t==="change")return n}var id=!1;if(Ni){var Iu;if(Ni){var Fu="oninput"in document;if(!Fu){var ad=document.createElement("div");ad.setAttribute("oninput","return;"),Fu=typeof ad.oninput=="function"}Iu=Fu}else Iu=!1;id=Iu&&(!document.documentMode||9<document.documentMode)}function rd(){Is&&(Is.detachEvent("onpropertychange",sd),Fs=Is=null)}function sd(t){if(t.propertyName==="value"&&Ho(Fs)){var n=[];ed(n,Fs,t,wu(t)),Xh(mv,n)}}function gv(t,n,a){t==="focusin"?(rd(),Is=n,Fs=a,Is.attachEvent("onpropertychange",sd)):t==="focusout"&&rd()}function _v(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ho(Fs)}function vv(t,n){if(t==="click")return Ho(n)}function Sv(t,n){if(t==="input"||t==="change")return Ho(n)}function yv(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Xn=typeof Object.is=="function"?Object.is:yv;function Hs(t,n){if(Xn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!kt.call(n,u)||!Xn(t[u],n[u]))return!1}return!0}function od(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ld(t,n){var a=od(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=od(a)}}function ud(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ud(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function cd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=la(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=la(t.document)}return n}function Hu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Mv=Ni&&"documentMode"in document&&11>=document.documentMode,br=null,Gu=null,Gs=null,Vu=!1;function fd(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Vu||br==null||br!==la(r)||(r=br,"selectionStart"in r&&Hu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Gs&&Hs(Gs,r)||(Gs=r,r=Cl(Gu,"onSelect"),0<r.length&&(n=new Io("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=br)))}function ka(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ar={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionrun:ka("Transition","TransitionRun"),transitionstart:ka("Transition","TransitionStart"),transitioncancel:ka("Transition","TransitionCancel"),transitionend:ka("Transition","TransitionEnd")},Xu={},hd={};Ni&&(hd=document.createElement("div").style,"AnimationEvent"in window||(delete Ar.animationend.animation,delete Ar.animationiteration.animation,delete Ar.animationstart.animation),"TransitionEvent"in window||delete Ar.transitionend.transition);function qa(t){if(Xu[t])return Xu[t];if(!Ar[t])return t;var n=Ar[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in hd)return Xu[t]=n[a];return t}var dd=qa("animationend"),pd=qa("animationiteration"),md=qa("animationstart"),xv=qa("transitionrun"),Ev=qa("transitionstart"),Tv=qa("transitioncancel"),gd=qa("transitionend"),_d=new Map,Wu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wu.push("scrollEnd");function mi(t,n){_d.set(t,n),be(n,[t])}var Go=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ni=[],Rr=0,ku=0;function Vo(){for(var t=Rr,n=ku=Rr=0;n<t;){var a=ni[n];ni[n++]=null;var r=ni[n];ni[n++]=null;var u=ni[n];ni[n++]=null;var f=ni[n];if(ni[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&vd(a,u,f)}}function Xo(t,n,a,r){ni[Rr++]=t,ni[Rr++]=n,ni[Rr++]=a,ni[Rr++]=r,ku|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function qu(t,n,a,r){return Xo(t,n,a,r),Wo(t)}function Ya(t,n){return Xo(t,null,null,n),Wo(t)}function vd(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Gt(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Wo(t){if(50<uo)throw uo=0,ef=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Cr={};function bv(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,r){return new bv(t,n,a,r)}function Yu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Oi(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Sd(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ko(t,n,a,r,u,f){var _=0;if(r=t,typeof t=="function")Yu(t)&&(_=1);else if(typeof t=="string")_=LS(t,a,lt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case C:return t=Wn(31,a,n,u),t.elementType=C,t.lanes=f,t;case R:return ja(a.children,u,f,n);case M:_=8,u|=24;break;case v:return t=Wn(12,a,n,u|2),t.elementType=v,t.lanes=f,t;case P:return t=Wn(13,a,n,u),t.elementType=P,t.lanes=f,t;case H:return t=Wn(19,a,n,u),t.elementType=H,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case w:_=10;break t;case z:_=9;break t;case D:_=11;break t;case B:_=14;break t;case $:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Wn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function ja(t,n,a,r){return t=Wn(7,t,r,n),t.lanes=a,t}function ju(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function yd(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function Zu(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Md=new WeakMap;function ii(t,n){if(typeof t=="object"&&t!==null){var a=Md.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Kt(n)},Md.set(t,n),n)}return{value:t,source:n,stack:Kt(n)}}var wr=[],Lr=0,qo=null,Vs=0,ai=[],ri=0,ca=null,bi=1,Ai="";function zi(t,n){wr[Lr++]=Vs,wr[Lr++]=qo,qo=t,Vs=n}function xd(t,n,a){ai[ri++]=bi,ai[ri++]=Ai,ai[ri++]=ca,ca=t;var r=bi;t=Ai;var u=32-Gt(r)-1;r&=~(1<<u),a+=1;var f=32-Gt(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,bi=1<<32-Gt(n)+u|a<<u|r,Ai=f+t}else bi=1<<f|a<<u|r,Ai=t}function Ku(t){t.return!==null&&(zi(t,1),xd(t,1,0))}function Qu(t){for(;t===qo;)qo=wr[--Lr],wr[Lr]=null,Vs=wr[--Lr],wr[Lr]=null;for(;t===ca;)ca=ai[--ri],ai[ri]=null,Ai=ai[--ri],ai[ri]=null,bi=ai[--ri],ai[ri]=null}function Ed(t,n){ai[ri++]=bi,ai[ri++]=Ai,ai[ri++]=ca,bi=n.id,Ai=n.overflow,ca=t}var _n=null,Pe=null,ve=!1,fa=null,si=!1,Ju=Error(s(519));function ha(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xs(ii(n,t)),Ju}function Td(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[qe]=t,n[xn]=r,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<fo.length;a++)de(fo[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),Us(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Fh(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Gm(n.textContent,a)?(r.popover!=null&&(de("beforetoggle",n),de("toggle",n)),r.onScroll!=null&&de("scroll",n),r.onScrollEnd!=null&&de("scrollend",n),r.onClick!=null&&(n.onclick=Ui),n=!0):n=!1,n||ha(t,!0)}function bd(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:si=!1;return;case 27:case 3:si=!0;return;default:_n=_n.return}}function Dr(t){if(t!==_n)return!1;if(!ve)return bd(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||_f(t.type,t.memoizedProps)),a=!a),a&&Pe&&ha(t),bd(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Pe=Km(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Pe=Km(t)}else n===27?(n=Pe,Aa(t.type)?(t=xf,xf=null,Pe=t):Pe=n):Pe=_n?li(t.stateNode.nextSibling):null;return!0}function Za(){Pe=_n=null,ve=!1}function $u(){var t=fa;return t!==null&&(Pn===null?Pn=t:Pn.push.apply(Pn,t),fa=null),t}function Xs(t){fa===null?fa=[t]:fa.push(t)}var tc=E(null),Ka=null,Pi=null;function da(t,n,a){J(tc,n._currentValue),n._currentValue=a}function Bi(t){t._currentValue=tc.current,N(tc)}function ec(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function nc(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var F=0;F<n.length;F++)if(b.context===n[F]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),ec(f.return,a,t),r||(_=null);break t}f=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),ec(_,a,t),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ur(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=u.type;Xn(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===Ct.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(_o):t=[_o])}u=u.return}t!==null&&nc(n,t,a,r),n.flags|=262144}function Yo(t){for(t=t.firstContext;t!==null;){if(!Xn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Qa(t){Ka=t,Pi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vn(t){return Ad(Ka,t)}function jo(t,n){return Ka===null&&Qa(t),Ad(t,n)}function Ad(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Pi===null){if(t===null)throw Error(s(308));Pi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Pi=Pi.next=n;return a}var Av=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Rv=o.unstable_scheduleCallback,Cv=o.unstable_NormalPriority,Ze={$$typeof:w,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ic(){return{controller:new Av,data:new Map,refCount:0}}function Ws(t){t.refCount--,t.refCount===0&&Rv(Cv,function(){t.controller.abort()})}var ks=null,ac=0,Nr=0,Or=null;function wv(t,n){if(ks===null){var a=ks=[];ac=0,Nr=lf(),Or={status:"pending",value:void 0,then:function(r){a.push(r)}}}return ac++,n.then(Rd,Rd),n}function Rd(){if(--ac===0&&ks!==null){Or!==null&&(Or.status="fulfilled");var t=ks;ks=null,Nr=0,Or=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Lv(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Cd=I.S;I.S=function(t,n){fm=A(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&wv(t,n),Cd!==null&&Cd(t,n)};var Ja=E(null);function rc(){var t=Ja.current;return t!==null?t:Ne.pooledCache}function Zo(t,n){n===null?J(Ja,Ja.current):J(Ja,n.pool)}function wd(){var t=rc();return t===null?null:{parent:Ze._currentValue,pool:t}}var zr=Error(s(460)),sc=Error(s(474)),Ko=Error(s(542)),Qo={then:function(){}};function Ld(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Dd(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ui,Ui),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Nd(t),t;default:if(typeof n.status=="string")n.then(Ui,Ui);else{if(t=Ne,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Nd(t),t}throw tr=n,zr}}function $a(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(tr=a,zr):a}}var tr=null;function Ud(){if(tr===null)throw Error(s(459));var t=tr;return tr=null,t}function Nd(t){if(t===zr||t===Ko)throw Error(s(483))}var Pr=null,qs=0;function Jo(t){var n=qs;return qs+=1,Pr===null&&(Pr=[]),Dd(Pr,t,n)}function Ys(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $o(t,n){throw n.$$typeof===y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Od(t){function n(k,G){if(t){var Y=k.deletions;Y===null?(k.deletions=[G],k.flags|=16):Y.push(G)}}function a(k,G){if(!t)return null;for(;G!==null;)n(k,G),G=G.sibling;return null}function r(k){for(var G=new Map;k!==null;)k.key!==null?G.set(k.key,k):G.set(k.index,k),k=k.sibling;return G}function u(k,G){return k=Oi(k,G),k.index=0,k.sibling=null,k}function f(k,G,Y){return k.index=Y,t?(Y=k.alternate,Y!==null?(Y=Y.index,Y<G?(k.flags|=67108866,G):Y):(k.flags|=67108866,G)):(k.flags|=1048576,G)}function _(k){return t&&k.alternate===null&&(k.flags|=67108866),k}function b(k,G,Y,pt){return G===null||G.tag!==6?(G=ju(Y,k.mode,pt),G.return=k,G):(G=u(G,Y),G.return=k,G)}function F(k,G,Y,pt){var Vt=Y.type;return Vt===R?ct(k,G,Y.props.children,pt,Y.key):G!==null&&(G.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===$&&$a(Vt)===G.type)?(G=u(G,Y.props),Ys(G,Y),G.return=k,G):(G=ko(Y.type,Y.key,Y.props,null,k.mode,pt),Ys(G,Y),G.return=k,G)}function j(k,G,Y,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==Y.containerInfo||G.stateNode.implementation!==Y.implementation?(G=Zu(Y,k.mode,pt),G.return=k,G):(G=u(G,Y.children||[]),G.return=k,G)}function ct(k,G,Y,pt,Vt){return G===null||G.tag!==7?(G=ja(Y,k.mode,pt,Vt),G.return=k,G):(G=u(G,Y),G.return=k,G)}function mt(k,G,Y){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=ju(""+G,k.mode,Y),G.return=k,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case x:return Y=ko(G.type,G.key,G.props,null,k.mode,Y),Ys(Y,G),Y.return=k,Y;case T:return G=Zu(G,k.mode,Y),G.return=k,G;case $:return G=$a(G),mt(k,G,Y)}if(at(G)||ut(G))return G=ja(G,k.mode,Y,null),G.return=k,G;if(typeof G.then=="function")return mt(k,Jo(G),Y);if(G.$$typeof===w)return mt(k,jo(k,G),Y);$o(k,G)}return null}function K(k,G,Y,pt){var Vt=G!==null?G.key:null;if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Vt!==null?null:b(k,G,""+Y,pt);if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case x:return Y.key===Vt?F(k,G,Y,pt):null;case T:return Y.key===Vt?j(k,G,Y,pt):null;case $:return Y=$a(Y),K(k,G,Y,pt)}if(at(Y)||ut(Y))return Vt!==null?null:ct(k,G,Y,pt,null);if(typeof Y.then=="function")return K(k,G,Jo(Y),pt);if(Y.$$typeof===w)return K(k,G,jo(k,Y),pt);$o(k,Y)}return null}function nt(k,G,Y,pt,Vt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return k=k.get(Y)||null,b(G,k,""+pt,Vt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case x:return k=k.get(pt.key===null?Y:pt.key)||null,F(G,k,pt,Vt);case T:return k=k.get(pt.key===null?Y:pt.key)||null,j(G,k,pt,Vt);case $:return pt=$a(pt),nt(k,G,Y,pt,Vt)}if(at(pt)||ut(pt))return k=k.get(Y)||null,ct(G,k,pt,Vt,null);if(typeof pt.then=="function")return nt(k,G,Y,Jo(pt),Vt);if(pt.$$typeof===w)return nt(k,G,Y,jo(G,pt),Vt);$o(G,pt)}return null}function zt(k,G,Y,pt){for(var Vt=null,ye=null,It=G,ae=G=0,me=null;It!==null&&ae<Y.length;ae++){It.index>ae?(me=It,It=null):me=It.sibling;var Me=K(k,It,Y[ae],pt);if(Me===null){It===null&&(It=me);break}t&&It&&Me.alternate===null&&n(k,It),G=f(Me,G,ae),ye===null?Vt=Me:ye.sibling=Me,ye=Me,It=me}if(ae===Y.length)return a(k,It),ve&&zi(k,ae),Vt;if(It===null){for(;ae<Y.length;ae++)It=mt(k,Y[ae],pt),It!==null&&(G=f(It,G,ae),ye===null?Vt=It:ye.sibling=It,ye=It);return ve&&zi(k,ae),Vt}for(It=r(It);ae<Y.length;ae++)me=nt(It,k,ae,Y[ae],pt),me!==null&&(t&&me.alternate!==null&&It.delete(me.key===null?ae:me.key),G=f(me,G,ae),ye===null?Vt=me:ye.sibling=me,ye=me);return t&&It.forEach(function(Da){return n(k,Da)}),ve&&zi(k,ae),Vt}function Yt(k,G,Y,pt){if(Y==null)throw Error(s(151));for(var Vt=null,ye=null,It=G,ae=G=0,me=null,Me=Y.next();It!==null&&!Me.done;ae++,Me=Y.next()){It.index>ae?(me=It,It=null):me=It.sibling;var Da=K(k,It,Me.value,pt);if(Da===null){It===null&&(It=me);break}t&&It&&Da.alternate===null&&n(k,It),G=f(Da,G,ae),ye===null?Vt=Da:ye.sibling=Da,ye=Da,It=me}if(Me.done)return a(k,It),ve&&zi(k,ae),Vt;if(It===null){for(;!Me.done;ae++,Me=Y.next())Me=mt(k,Me.value,pt),Me!==null&&(G=f(Me,G,ae),ye===null?Vt=Me:ye.sibling=Me,ye=Me);return ve&&zi(k,ae),Vt}for(It=r(It);!Me.done;ae++,Me=Y.next())Me=nt(It,k,ae,Me.value,pt),Me!==null&&(t&&Me.alternate!==null&&It.delete(Me.key===null?ae:Me.key),G=f(Me,G,ae),ye===null?Vt=Me:ye.sibling=Me,ye=Me);return t&&It.forEach(function(GS){return n(k,GS)}),ve&&zi(k,ae),Vt}function De(k,G,Y,pt){if(typeof Y=="object"&&Y!==null&&Y.type===R&&Y.key===null&&(Y=Y.props.children),typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case x:t:{for(var Vt=Y.key;G!==null;){if(G.key===Vt){if(Vt=Y.type,Vt===R){if(G.tag===7){a(k,G.sibling),pt=u(G,Y.props.children),pt.return=k,k=pt;break t}}else if(G.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===$&&$a(Vt)===G.type){a(k,G.sibling),pt=u(G,Y.props),Ys(pt,Y),pt.return=k,k=pt;break t}a(k,G);break}else n(k,G);G=G.sibling}Y.type===R?(pt=ja(Y.props.children,k.mode,pt,Y.key),pt.return=k,k=pt):(pt=ko(Y.type,Y.key,Y.props,null,k.mode,pt),Ys(pt,Y),pt.return=k,k=pt)}return _(k);case T:t:{for(Vt=Y.key;G!==null;){if(G.key===Vt)if(G.tag===4&&G.stateNode.containerInfo===Y.containerInfo&&G.stateNode.implementation===Y.implementation){a(k,G.sibling),pt=u(G,Y.children||[]),pt.return=k,k=pt;break t}else{a(k,G);break}else n(k,G);G=G.sibling}pt=Zu(Y,k.mode,pt),pt.return=k,k=pt}return _(k);case $:return Y=$a(Y),De(k,G,Y,pt)}if(at(Y))return zt(k,G,Y,pt);if(ut(Y)){if(Vt=ut(Y),typeof Vt!="function")throw Error(s(150));return Y=Vt.call(Y),Yt(k,G,Y,pt)}if(typeof Y.then=="function")return De(k,G,Jo(Y),pt);if(Y.$$typeof===w)return De(k,G,jo(k,Y),pt);$o(k,Y)}return typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint"?(Y=""+Y,G!==null&&G.tag===6?(a(k,G.sibling),pt=u(G,Y),pt.return=k,k=pt):(a(k,G),pt=ju(Y,k.mode,pt),pt.return=k,k=pt),_(k)):a(k,G)}return function(k,G,Y,pt){try{qs=0;var Vt=De(k,G,Y,pt);return Pr=null,Vt}catch(It){if(It===zr||It===Ko)throw It;var ye=Wn(29,It,null,k.mode);return ye.lanes=pt,ye.return=k,ye}}}var er=Od(!0),zd=Od(!1),pa=!1;function oc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lc(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ma(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ga(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ee&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Wo(t),vd(t,null,a),n}return Xo(t,r,n,a),Wo(t)}function js(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Vn(t,a)}}function uc(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var cc=!1;function Zs(){if(cc){var t=Or;if(t!==null)throw t}}function Ks(t,n,a,r){cc=!1;var u=t.updateQueue;pa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var F=b,j=F.next;F.next=null,_===null?f=j:_.next=j,_=F;var ct=t.alternate;ct!==null&&(ct=ct.updateQueue,b=ct.lastBaseUpdate,b!==_&&(b===null?ct.firstBaseUpdate=j:b.next=j,ct.lastBaseUpdate=F))}if(f!==null){var mt=u.baseState;_=0,ct=j=F=null,b=f;do{var K=b.lane&-536870913,nt=K!==b.lane;if(nt?(pe&K)===K:(r&K)===K){K!==0&&K===Nr&&(cc=!0),ct!==null&&(ct=ct.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var zt=t,Yt=b;K=n;var De=a;switch(Yt.tag){case 1:if(zt=Yt.payload,typeof zt=="function"){mt=zt.call(De,mt,K);break t}mt=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Yt.payload,K=typeof zt=="function"?zt.call(De,mt,K):zt,K==null)break t;mt=S({},mt,K);break t;case 2:pa=!0}}K=b.callback,K!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[K]:nt.push(K))}else nt={lane:K,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ct===null?(j=ct=nt,F=mt):ct=ct.next=nt,_|=K;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;nt=b,b=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);ct===null&&(F=mt),u.baseState=F,u.firstBaseUpdate=j,u.lastBaseUpdate=ct,f===null&&(u.shared.lanes=0),Ma|=_,t.lanes=_,t.memoizedState=mt}}function Pd(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Bd(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Pd(a[t],n)}var Br=E(null),tl=E(0);function Id(t,n){t=qi,J(tl,t),J(Br,n),qi=t|n.baseLanes}function fc(){J(tl,qi),J(Br,Br.current)}function hc(){qi=tl.current,N(Br),N(tl)}var kn=E(null),oi=null;function _a(t){var n=t.alternate;J(We,We.current&1),J(kn,t),oi===null&&(n===null||Br.current!==null||n.memoizedState!==null)&&(oi=t)}function dc(t){J(We,We.current),J(kn,t),oi===null&&(oi=t)}function Fd(t){t.tag===22?(J(We,We.current),J(kn,t),oi===null&&(oi=t)):va()}function va(){J(We,We.current),J(kn,kn.current)}function qn(t){N(kn),oi===t&&(oi=null),N(We)}var We=E(0);function el(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||yf(a)||Mf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ii=0,ie=null,we=null,Ke=null,nl=!1,Ir=!1,nr=!1,il=0,Qs=0,Fr=null,Dv=0;function Ve(){throw Error(s(321))}function pc(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Xn(t[a],n[a]))return!1;return!0}function mc(t,n,a,r,u,f){return Ii=f,ie=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=t===null||t.memoizedState===null?xp:Lc,nr=!1,f=a(r,u),nr=!1,Ir&&(f=Gd(n,a,r,u)),Hd(t),f}function Hd(t){I.H=to;var n=we!==null&&we.next!==null;if(Ii=0,Ke=we=ie=null,nl=!1,Qs=0,Fr=null,n)throw Error(s(300));t===null||Qe||(t=t.dependencies,t!==null&&Yo(t)&&(Qe=!0))}function Gd(t,n,a,r){ie=t;var u=0;do{if(Ir&&(Fr=null),Qs=0,Ir=!1,25<=u)throw Error(s(301));if(u+=1,Ke=we=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}I.H=Ep,f=n(a,r)}while(Ir);return f}function Uv(){var t=I.H,n=t.useState()[0];return n=typeof n.then=="function"?Js(n):n,t=t.useState()[0],(we!==null?we.memoizedState:null)!==t&&(ie.flags|=1024),n}function gc(){var t=il!==0;return il=0,t}function _c(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function vc(t){if(nl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nl=!1}Ii=0,Ke=we=ie=null,Ir=!1,Qs=il=0,Fr=null}function wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?ie.memoizedState=Ke=t:Ke=Ke.next=t,Ke}function ke(){if(we===null){var t=ie.alternate;t=t!==null?t.memoizedState:null}else t=we.next;var n=Ke===null?ie.memoizedState:Ke.next;if(n!==null)Ke=n,we=t;else{if(t===null)throw ie.alternate===null?Error(s(467)):Error(s(310));we=t,t={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},Ke===null?ie.memoizedState=Ke=t:Ke=Ke.next=t}return Ke}function al(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Js(t){var n=Qs;return Qs+=1,Fr===null&&(Fr=[]),t=Dd(Fr,t,n),n=ie,(Ke===null?n.memoizedState:Ke.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?xp:Lc),t}function rl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Js(t);if(t.$$typeof===w)return vn(t)}throw Error(s(438,String(t)))}function Sc(t){var n=null,a=ie.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ie.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=al(),ie.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=O;return n.index++,a}function Fi(t,n){return typeof n=="function"?n(t):n}function sl(t){var n=ke();return yc(n,we,t)}function yc(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=_=null,F=null,j=n,ct=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(pe&mt)===mt:(Ii&mt)===mt){var K=j.revertLane;if(K===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===Nr&&(ct=!0);else if((Ii&K)===K){j=j.next,K===Nr&&(ct=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},F===null?(b=F=mt,_=f):F=F.next=mt,ie.lanes|=K,Ma|=K;mt=j.action,nr&&a(f,mt),f=j.hasEagerState?j.eagerState:a(f,mt)}else K={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},F===null?(b=F=K,_=f):F=F.next=K,ie.lanes|=mt,Ma|=mt;j=j.next}while(j!==null&&j!==n);if(F===null?_=f:F.next=b,!Xn(f,t.memoizedState)&&(Qe=!0,ct&&(a=Or,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=F,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Mc(t){var n=ke(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);Xn(f,n.memoizedState)||(Qe=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Vd(t,n,a){var r=ie,u=ke(),f=ve;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!Xn((we||u).memoizedState,a);if(_&&(u.memoizedState=a,Qe=!0),u=u.queue,Tc(kd.bind(null,r,u,t),[t]),u.getSnapshot!==n||_||Ke!==null&&Ke.memoizedState.tag&1){if(r.flags|=2048,Hr(9,{destroy:void 0},Wd.bind(null,r,u,a,n),null),Ne===null)throw Error(s(349));f||(Ii&127)!==0||Xd(r,n,a)}return a}function Xd(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ie.updateQueue,n===null?(n=al(),ie.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Wd(t,n,a,r){n.value=a,n.getSnapshot=r,qd(n)&&Yd(t)}function kd(t,n,a){return a(function(){qd(n)&&Yd(t)})}function qd(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Xn(t,a)}catch{return!0}}function Yd(t){var n=Ya(t,2);n!==null&&Bn(n,t,2)}function xc(t){var n=wn();if(typeof t=="function"){var a=t;if(t=a(),nr){fe(!0);try{a()}finally{fe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fi,lastRenderedState:t},n}function jd(t,n,a,r){return t.baseState=a,yc(t,we,typeof r=="function"?r:Fi)}function Nv(t,n,a,r,u){if(ul(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};I.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Zd(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Zd(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=I.T,_={};I.T=_;try{var b=a(u,r),F=I.S;F!==null&&F(_,b),Kd(t,n,b)}catch(j){Ec(t,n,j)}finally{f!==null&&_.types!==null&&(f.types=_.types),I.T=f}}else try{f=a(u,r),Kd(t,n,f)}catch(j){Ec(t,n,j)}}function Kd(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Qd(t,n,r)},function(r){return Ec(t,n,r)}):Qd(t,n,a)}function Qd(t,n,a){n.status="fulfilled",n.value=a,Jd(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Zd(t,a)))}function Ec(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Jd(n),n=n.next;while(n!==r)}t.action=null}function Jd(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function $d(t,n){return n}function tp(t,n){if(ve){var a=Ne.formState;if(a!==null){t:{var r=ie;if(ve){if(Pe){e:{for(var u=Pe,f=si;u.nodeType!==8;){if(!f){u=null;break e}if(u=li(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Pe=li(u.nextSibling),r=u.data==="F!";break t}}ha(r)}r=!1}r&&(n=a[0])}}return a=wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$d,lastRenderedState:n},a.queue=r,a=Sp.bind(null,ie,r),r.dispatch=a,r=xc(!1),f=wc.bind(null,ie,!1,r.queue),r=wn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=Nv.bind(null,ie,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function ep(t){var n=ke();return np(n,we,t)}function np(t,n,a){if(n=yc(t,n,$d)[0],t=sl(Fi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Js(n)}catch(_){throw _===zr?Ko:_}else r=n;n=ke();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ie.flags|=2048,Hr(9,{destroy:void 0},Ov.bind(null,u,a),null)),[r,f,t]}function Ov(t,n){t.action=n}function ip(t){var n=ke(),a=we;if(a!==null)return np(n,a,t);ke(),n=n.memoizedState,a=ke();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Hr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ie.updateQueue,n===null&&(n=al(),ie.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function ap(){return ke().memoizedState}function ol(t,n,a,r){var u=wn();ie.flags|=t,u.memoizedState=Hr(1|n,{destroy:void 0},a,r===void 0?null:r)}function ll(t,n,a,r){var u=ke();r=r===void 0?null:r;var f=u.memoizedState.inst;we!==null&&r!==null&&pc(r,we.memoizedState.deps)?u.memoizedState=Hr(n,f,a,r):(ie.flags|=t,u.memoizedState=Hr(1|n,f,a,r))}function rp(t,n){ol(8390656,8,t,n)}function Tc(t,n){ll(2048,8,t,n)}function zv(t){ie.flags|=4;var n=ie.updateQueue;if(n===null)n=al(),ie.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function sp(t){var n=ke().memoizedState;return zv({ref:n,nextImpl:t}),function(){if((Ee&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function op(t,n){return ll(4,2,t,n)}function lp(t,n){return ll(4,4,t,n)}function up(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function cp(t,n,a){a=a!=null?a.concat([t]):null,ll(4,4,up.bind(null,n,t),a)}function bc(){}function fp(t,n){var a=ke();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&pc(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function hp(t,n){var a=ke();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&pc(n,r[1]))return r[0];if(r=t(),nr){fe(!0);try{t()}finally{fe(!1)}}return a.memoizedState=[r,n],r}function Ac(t,n,a){return a===void 0||(Ii&1073741824)!==0&&(pe&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=dm(),ie.lanes|=t,Ma|=t,a)}function dp(t,n,a,r){return Xn(a,n)?a:Br.current!==null?(t=Ac(t,a,r),Xn(t,n)||(Qe=!0),t):(Ii&42)===0||(Ii&1073741824)!==0&&(pe&261930)===0?(Qe=!0,t.memoizedState=a):(t=dm(),ie.lanes|=t,Ma|=t,n)}function pp(t,n,a,r,u){var f=W.p;W.p=f!==0&&8>f?f:8;var _=I.T,b={};I.T=b,wc(t,!1,n,a);try{var F=u(),j=I.S;if(j!==null&&j(b,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ct=Lv(F,r);$s(t,n,ct,Zn(t))}else $s(t,n,r,Zn(t))}catch(mt){$s(t,n,{then:function(){},status:"rejected",reason:mt},Zn())}finally{W.p=f,_!==null&&b.types!==null&&(_.types=b.types),I.T=_}}function Pv(){}function Rc(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=mp(t).queue;pp(t,u,n,st,a===null?Pv:function(){return gp(t),a(r)})}function mp(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:st,baseState:st,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fi,lastRenderedState:st},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function gp(t){var n=mp(t);n.next===null&&(n=t.alternate.memoizedState),$s(t,n.next.queue,{},Zn())}function Cc(){return vn(_o)}function _p(){return ke().memoizedState}function vp(){return ke().memoizedState}function Bv(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();t=ma(a);var r=ga(n,t,a);r!==null&&(Bn(r,n,a),js(r,n,a)),n={cache:ic()},t.payload=n;return}n=n.return}}function Iv(t,n,a){var r=Zn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ul(t)?yp(n,a):(a=qu(t,n,a,r),a!==null&&(Bn(a,t,r),Mp(a,n,r)))}function Sp(t,n,a){var r=Zn();$s(t,n,a,r)}function $s(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ul(t))yp(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(u.hasEagerState=!0,u.eagerState=b,Xn(b,_))return Xo(t,n,u,0),Ne===null&&Vo(),!1}catch{}if(a=qu(t,n,u,r),a!==null)return Bn(a,t,r),Mp(a,n,r),!0}return!1}function wc(t,n,a,r){if(r={lane:2,revertLane:lf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ul(t)){if(n)throw Error(s(479))}else n=qu(t,a,r,2),n!==null&&Bn(n,t,2)}function ul(t){var n=t.alternate;return t===ie||n!==null&&n===ie}function yp(t,n){Ir=nl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Mp(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Vn(t,a)}}var to={readContext:vn,use:rl,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useLayoutEffect:Ve,useInsertionEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useSyncExternalStore:Ve,useId:Ve,useHostTransitionStatus:Ve,useFormState:Ve,useActionState:Ve,useOptimistic:Ve,useMemoCache:Ve,useCacheRefresh:Ve};to.useEffectEvent=Ve;var xp={readContext:vn,use:rl,useCallback:function(t,n){return wn().memoizedState=[t,n===void 0?null:n],t},useContext:vn,useEffect:rp,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ol(4194308,4,up.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ol(4194308,4,t,n)},useInsertionEffect:function(t,n){ol(4,2,t,n)},useMemo:function(t,n){var a=wn();n=n===void 0?null:n;var r=t();if(nr){fe(!0);try{t()}finally{fe(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=wn();if(a!==void 0){var u=a(n);if(nr){fe(!0);try{a(n)}finally{fe(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Iv.bind(null,ie,t),[r.memoizedState,t]},useRef:function(t){var n=wn();return t={current:t},n.memoizedState=t},useState:function(t){t=xc(t);var n=t.queue,a=Sp.bind(null,ie,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:bc,useDeferredValue:function(t,n){var a=wn();return Ac(a,t,n)},useTransition:function(){var t=xc(!1);return t=pp.bind(null,ie,t.queue,!0,!1),wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ie,u=wn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ne===null)throw Error(s(349));(pe&127)!==0||Xd(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,rp(kd.bind(null,r,f,t),[t]),r.flags|=2048,Hr(9,{destroy:void 0},Wd.bind(null,r,f,a,n),null),a},useId:function(){var t=wn(),n=Ne.identifierPrefix;if(ve){var a=Ai,r=bi;a=(r&~(1<<32-Gt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=il++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Dv++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Cc,useFormState:tp,useActionState:tp,useOptimistic:function(t){var n=wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=wc.bind(null,ie,!0,a),a.dispatch=n,[t,n]},useMemoCache:Sc,useCacheRefresh:function(){return wn().memoizedState=Bv.bind(null,ie)},useEffectEvent:function(t){var n=wn(),a={impl:t};return n.memoizedState=a,function(){if((Ee&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Lc={readContext:vn,use:rl,useCallback:fp,useContext:vn,useEffect:Tc,useImperativeHandle:cp,useInsertionEffect:op,useLayoutEffect:lp,useMemo:hp,useReducer:sl,useRef:ap,useState:function(){return sl(Fi)},useDebugValue:bc,useDeferredValue:function(t,n){var a=ke();return dp(a,we.memoizedState,t,n)},useTransition:function(){var t=sl(Fi)[0],n=ke().memoizedState;return[typeof t=="boolean"?t:Js(t),n]},useSyncExternalStore:Vd,useId:_p,useHostTransitionStatus:Cc,useFormState:ep,useActionState:ep,useOptimistic:function(t,n){var a=ke();return jd(a,we,t,n)},useMemoCache:Sc,useCacheRefresh:vp};Lc.useEffectEvent=sp;var Ep={readContext:vn,use:rl,useCallback:fp,useContext:vn,useEffect:Tc,useImperativeHandle:cp,useInsertionEffect:op,useLayoutEffect:lp,useMemo:hp,useReducer:Mc,useRef:ap,useState:function(){return Mc(Fi)},useDebugValue:bc,useDeferredValue:function(t,n){var a=ke();return we===null?Ac(a,t,n):dp(a,we.memoizedState,t,n)},useTransition:function(){var t=Mc(Fi)[0],n=ke().memoizedState;return[typeof t=="boolean"?t:Js(t),n]},useSyncExternalStore:Vd,useId:_p,useHostTransitionStatus:Cc,useFormState:ip,useActionState:ip,useOptimistic:function(t,n){var a=ke();return we!==null?jd(a,we,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Sc,useCacheRefresh:vp};Ep.useEffectEvent=sp;function Dc(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:S({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Uc={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=Zn(),u=ma(r);u.payload=n,a!=null&&(u.callback=a),n=ga(t,u,r),n!==null&&(Bn(n,t,r),js(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=Zn(),u=ma(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ga(t,u,r),n!==null&&(Bn(n,t,r),js(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Zn(),r=ma(a);r.tag=2,n!=null&&(r.callback=n),n=ga(t,r,a),n!==null&&(Bn(n,t,a),js(n,t,a))}};function Tp(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Hs(a,r)||!Hs(u,f):!0}function bp(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Uc.enqueueReplaceState(n,n.state,null)}function ir(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=S({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Ap(t){Go(t)}function Rp(t){console.error(t)}function Cp(t){Go(t)}function cl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function wp(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Nc(t,n,a){return a=ma(a),a.tag=3,a.payload={element:null},a.callback=function(){cl(t,n)},a}function Lp(t){return t=ma(t),t.tag=3,t}function Dp(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){wp(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){wp(n,a,r),typeof u!="function"&&(xa===null?xa=new Set([this]):xa.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function Fv(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ur(n,a,u,!0),a=kn.current,a!==null){switch(a.tag){case 31:case 13:return oi===null?xl():a.alternate===null&&Xe===0&&(Xe=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Qo?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),rf(t,r,u)),!1;case 22:return a.flags|=65536,r===Qo?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),rf(t,r,u)),!1}throw Error(s(435,a.tag))}return rf(t,r,u),xl(),!1}if(ve)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Ju&&(t=Error(s(422),{cause:r}),Xs(ii(t,a)))):(r!==Ju&&(n=Error(s(423),{cause:r}),Xs(ii(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=ii(r,a),u=Nc(t.stateNode,r,u),uc(t,u),Xe!==4&&(Xe=2)),!1;var f=Error(s(520),{cause:r});if(f=ii(f,a),lo===null?lo=[f]:lo.push(f),Xe!==4&&(Xe=2),n===null)return!0;r=ii(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Nc(a.stateNode,r,t),uc(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(xa===null||!xa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Lp(u),Dp(u,t,a,r),uc(a,u),!1}a=a.return}while(a!==null);return!1}var Oc=Error(s(461)),Qe=!1;function Sn(t,n,a,r){n.child=t===null?zd(n,null,a,r):er(n,t.child,a,r)}function Up(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Qa(n),r=mc(t,n,a,_,f,u),b=gc(),t!==null&&!Qe?(_c(t,n,u),Hi(t,n,u)):(ve&&b&&Ku(n),n.flags|=1,Sn(t,n,r,u),n.child)}function Np(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!Yu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Op(t,n,f,r,u)):(t=ko(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Vc(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Hs,a(_,r)&&t.ref===n.ref)return Hi(t,n,u)}return n.flags|=1,t=Oi(f,r),t.ref=n.ref,t.return=n,n.child=t}function Op(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Hs(f,r)&&t.ref===n.ref)if(Qe=!1,n.pendingProps=r=f,Vc(t,u))(t.flags&131072)!==0&&(Qe=!0);else return n.lanes=t.lanes,Hi(t,n,u)}return zc(t,n,a,r,u)}function zp(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Pp(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zo(n,f!==null?f.cachePool:null),f!==null?Id(n,f):fc(),Fd(n);else return r=n.lanes=536870912,Pp(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Zo(n,f.cachePool),Id(n,f),va(),n.memoizedState=null):(t!==null&&Zo(n,null),fc(),va());return Sn(t,n,u,a),n.child}function eo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Pp(t,n,a,r,u){var f=rc();return f=f===null?null:{parent:Ze._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Zo(n,null),fc(),Fd(n),t!==null&&Ur(t,n,r,!0),n.childLanes=u,null}function fl(t,n){return n=dl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Bp(t,n,a){return er(n,t.child,null,a),t=fl(n,n.pendingProps),t.flags|=2,qn(n),n.memoizedState=null,t}function Hv(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=fl(n,r),n.lanes=536870912,eo(null,t);if(dc(n),(t=Pe)?(t=Zm(t,si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ca!==null?{id:bi,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=yd(t),a.return=n,n.child=a,_n=n,Pe=null)):t=null,t===null)throw ha(n);return n.lanes=536870912,null}return fl(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(dc(n),u)if(n.flags&256)n.flags&=-257,n=Bp(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Qe||Ur(t,n,a,!1),u=(a&t.childLanes)!==0,Qe||u){if(r=Ne,r!==null&&(_=As(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ya(t,_),Bn(r,t,_),Oc;xl(),n=Bp(t,n,a)}else t=f.treeContext,Pe=li(_.nextSibling),_n=n,ve=!0,fa=null,si=!1,t!==null&&Ed(n,t),n=fl(n,r),n.flags|=4096;return n}return t=Oi(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function hl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function zc(t,n,a,r,u){return Qa(n),a=mc(t,n,a,r,void 0,u),r=gc(),t!==null&&!Qe?(_c(t,n,u),Hi(t,n,u)):(ve&&r&&Ku(n),n.flags|=1,Sn(t,n,a,u),n.child)}function Ip(t,n,a,r,u,f){return Qa(n),n.updateQueue=null,a=Gd(n,r,a,u),Hd(t),r=gc(),t!==null&&!Qe?(_c(t,n,f),Hi(t,n,f)):(ve&&r&&Ku(n),n.flags|=1,Sn(t,n,a,f),n.child)}function Fp(t,n,a,r,u){if(Qa(n),n.stateNode===null){var f=Cr,_=a.contextType;typeof _=="object"&&_!==null&&(f=vn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Uc,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},oc(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?vn(_):Cr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Dc(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Uc.enqueueReplaceState(f,f.state,null),Ks(n,r,f,u),Zs(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,F=ir(a,b);f.props=F;var j=f.context,ct=a.contextType;_=Cr,typeof ct=="object"&&ct!==null&&(_=vn(ct));var mt=a.getDerivedStateFromProps;ct=typeof mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ct||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||j!==_)&&bp(n,f,r,_),pa=!1;var K=n.memoizedState;f.state=K,Ks(n,r,f,u),Zs(),j=n.memoizedState,b||K!==j||pa?(typeof mt=="function"&&(Dc(n,a,mt,r),j=n.memoizedState),(F=pa||Tp(n,a,F,r,K,j,_))?(ct||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),f.props=r,f.state=j,f.context=_,r=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,lc(t,n),_=n.memoizedProps,ct=ir(a,_),f.props=ct,mt=n.pendingProps,K=f.context,j=a.contextType,F=Cr,typeof j=="object"&&j!==null&&(F=vn(j)),b=a.getDerivedStateFromProps,(j=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==mt||K!==F)&&bp(n,f,r,F),pa=!1,K=n.memoizedState,f.state=K,Ks(n,r,f,u),Zs();var nt=n.memoizedState;_!==mt||K!==nt||pa||t!==null&&t.dependencies!==null&&Yo(t.dependencies)?(typeof b=="function"&&(Dc(n,a,b,r),nt=n.memoizedState),(ct=pa||Tp(n,a,ct,r,K,nt,F)||t!==null&&t.dependencies!==null&&Yo(t.dependencies))?(j||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,nt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,nt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=nt),f.props=r,f.state=nt,f.context=F,r=ct):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,hl(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=er(n,t.child,null,u),n.child=er(n,null,a,u)):Sn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Hi(t,n,u),t}function Hp(t,n,a,r){return Za(),n.flags|=256,Sn(t,n,a,r),n.child}var Pc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Bc(t){return{baseLanes:t,cachePool:wd()}}function Ic(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=jn),t}function Gp(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(We.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(u?_a(n):va(),(t=Pe)?(t=Zm(t,si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ca!==null?{id:bi,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=yd(t),a.return=n,n.child=a,_n=n,Pe=null)):t=null,t===null)throw ha(n);return Mf(t)?n.lanes=32:n.lanes=536870912,null}var b=r.children;return r=r.fallback,u?(va(),u=n.mode,b=dl({mode:"hidden",children:b},u),r=ja(r,u,a,null),b.return=n,r.return=n,b.sibling=r,n.child=b,r=n.child,r.memoizedState=Bc(a),r.childLanes=Ic(t,_,a),n.memoizedState=Pc,eo(null,r)):(_a(n),Fc(n,b))}var F=t.memoizedState;if(F!==null&&(b=F.dehydrated,b!==null)){if(f)n.flags&256?(_a(n),n.flags&=-257,n=Hc(t,n,a)):n.memoizedState!==null?(va(),n.child=t.child,n.flags|=128,n=null):(va(),b=r.fallback,u=n.mode,r=dl({mode:"visible",children:r.children},u),b=ja(b,u,a,null),b.flags|=2,r.return=n,b.return=n,r.sibling=b,n.child=r,er(n,t.child,null,a),r=n.child,r.memoizedState=Bc(a),r.childLanes=Ic(t,_,a),n.memoizedState=Pc,n=eo(null,r));else if(_a(n),Mf(b)){if(_=b.nextSibling&&b.nextSibling.dataset,_)var j=_.dgst;_=j,r=Error(s(419)),r.stack="",r.digest=_,Xs({value:r,source:null,stack:null}),n=Hc(t,n,a)}else if(Qe||Ur(t,n,a,!1),_=(a&t.childLanes)!==0,Qe||_){if(_=Ne,_!==null&&(r=As(_,a),r!==0&&r!==F.retryLane))throw F.retryLane=r,Ya(t,r),Bn(_,t,r),Oc;yf(b)||xl(),n=Hc(t,n,a)}else yf(b)?(n.flags|=192,n.child=t.child,n=null):(t=F.treeContext,Pe=li(b.nextSibling),_n=n,ve=!0,fa=null,si=!1,t!==null&&Ed(n,t),n=Fc(n,r.children),n.flags|=4096);return n}return u?(va(),b=r.fallback,u=n.mode,F=t.child,j=F.sibling,r=Oi(F,{mode:"hidden",children:r.children}),r.subtreeFlags=F.subtreeFlags&65011712,j!==null?b=Oi(j,b):(b=ja(b,u,a,null),b.flags|=2),b.return=n,r.return=n,r.sibling=b,n.child=r,eo(null,r),r=n.child,b=t.child.memoizedState,b===null?b=Bc(a):(u=b.cachePool,u!==null?(F=Ze._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=wd(),b={baseLanes:b.baseLanes|a,cachePool:u}),r.memoizedState=b,r.childLanes=Ic(t,_,a),n.memoizedState=Pc,eo(t.child,r)):(_a(n),a=t.child,t=a.sibling,a=Oi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Fc(t,n){return n=dl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function dl(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function Hc(t,n,a){return er(n,t.child,null,a),t=Fc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Vp(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),ec(t.return,n,a)}function Gc(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Xp(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=We.current,b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,J(We,_),Sn(t,n,r,a),r=ve?Vs:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vp(t,a,n);else if(t.tag===19)Vp(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&el(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Gc(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&el(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Gc(n,!0,a,null,f,r);break;case"together":Gc(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Hi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ma|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ur(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Oi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Oi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Vc(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yo(t)))}function Gv(t,n,a){switch(n.tag){case 3:Ut(n,n.stateNode.containerInfo),da(n,Ze,t.memoizedState.cache),Za();break;case 27:case 5:xe(n);break;case 4:Ut(n,n.stateNode.containerInfo);break;case 10:da(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,dc(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(_a(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Gp(t,n,a):(_a(n),t=Hi(t,n,a),t!==null?t.sibling:null);_a(n);break;case 19:var u=(t.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Ur(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Xp(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),J(We,We.current),r)break;return null;case 22:return n.lanes=0,zp(t,n,a,n.pendingProps);case 24:da(n,Ze,t.memoizedState.cache)}return Hi(t,n,a)}function Wp(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Qe=!0;else{if(!Vc(t,a)&&(n.flags&128)===0)return Qe=!1,Gv(t,n,a);Qe=(t.flags&131072)!==0}else Qe=!1,ve&&(n.flags&1048576)!==0&&xd(n,Vs,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=$a(n.elementType),n.type=t,typeof t=="function")Yu(t)?(r=ir(t,r),n.tag=1,n=Fp(null,n,t,r,a)):(n.tag=0,n=zc(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===D){n.tag=11,n=Up(null,n,t,r,a);break t}else if(u===B){n.tag=14,n=Np(null,n,t,r,a);break t}}throw n=V(t)||t,Error(s(306,n,""))}}return n;case 0:return zc(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=ir(r,n.pendingProps),Fp(t,n,r,u,a);case 3:t:{if(Ut(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,lc(t,n),Ks(n,r,null,a);var _=n.memoizedState;if(r=_.cache,da(n,Ze,r),r!==f.cache&&nc(n,[Ze],a,!0),Zs(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Hp(t,n,r,a);break t}else if(r!==u){u=ii(Error(s(424)),n),Xs(u),n=Hp(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Pe=li(t.firstChild),_n=n,ve=!0,fa=null,si=!0,a=zd(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Za(),r===u){n=Hi(t,n,a);break t}Sn(t,n,r,a)}n=n.child}return n;case 26:return hl(t,n),t===null?(a=eg(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(a=n.type,t=n.pendingProps,r=wl(xt.current).createElement(a),r[qe]=n,r[xn]=t,yn(r,a,t),Ft(r),n.stateNode=r):n.memoizedState=eg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xe(n),t===null&&ve&&(r=n.stateNode=Jm(n.type,n.pendingProps,xt.current),_n=n,si=!0,u=Pe,Aa(n.type)?(xf=u,Pe=li(r.firstChild)):Pe=u),Sn(t,n,n.pendingProps.children,a),hl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((u=r=Pe)&&(r=_S(r,n.type,n.pendingProps,si),r!==null?(n.stateNode=r,_n=n,Pe=li(r.firstChild),si=!1,u=!0):u=!1),u||ha(n)),xe(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,_f(u,f)?r=null:_!==null&&_f(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=mc(t,n,Uv,null,null,a),_o._currentValue=u),hl(t,n),Sn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=Pe)&&(a=vS(a,n.pendingProps,si),a!==null?(n.stateNode=a,_n=n,Pe=null,t=!0):t=!1),t||ha(n)),null;case 13:return Gp(t,n,a);case 4:return Ut(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=er(n,null,r,a):Sn(t,n,r,a),n.child;case 11:return Up(t,n,n.type,n.pendingProps,a);case 7:return Sn(t,n,n.pendingProps,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,da(n,n.type,r.value),Sn(t,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,Qa(n),u=vn(u),r=r(u),n.flags|=1,Sn(t,n,r,a),n.child;case 14:return Np(t,n,n.type,n.pendingProps,a);case 15:return Op(t,n,n.type,n.pendingProps,a);case 19:return Xp(t,n,a);case 31:return Hv(t,n,a);case 22:return zp(t,n,a,n.pendingProps);case 24:return Qa(n),r=vn(Ze),t===null?(u=rc(),u===null&&(u=Ne,f=ic(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},oc(n),da(n,Ze,u)):((t.lanes&a)!==0&&(lc(t,n),Ks(n,null,null,a),Zs()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),da(n,Ze,r)):(r=f.cache,da(n,Ze,r),r!==u.cache&&nc(n,[Ze],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Gi(t){t.flags|=4}function Xc(t,n,a,r,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(_m())t.flags|=8192;else throw tr=Qo,sc}else t.flags&=-16777217}function kp(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!sg(n))if(_m())t.flags|=8192;else throw tr=Qo,sc}function pl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Se():536870912,t.lanes|=n,Wr|=n)}function no(t,n){if(!ve)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Be(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Vv(t,n,a){var r=n.pendingProps;switch(Qu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(n),null;case 1:return Be(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Bi(Ze),Ot(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Dr(n)?Gi(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,$u())),Be(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Gi(n),f!==null?(Be(n),kp(n,f)):(Be(n),Xc(n,u,null,r,a))):f?f!==t.memoizedState?(Gi(n),Be(n),kp(n,f)):(Be(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Gi(n),Be(n),Xc(n,u,t,r,a)),null;case 27:if($t(n),a=xt.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Gi(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Be(n),null}t=lt.current,Dr(n)?Td(n):(t=Jm(u,r,a),n.stateNode=t,Gi(n))}return Be(n),null;case 5:if($t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Gi(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Be(n),null}if(f=lt.current,Dr(n))Td(n);else{var _=wl(xt.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[qe]=n,f[xn]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(yn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Gi(n)}}return Be(n),Xc(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Gi(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=xt.current,Dr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=_n,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[qe]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Gm(t.nodeValue,a)),t||ha(n,!0)}else t=wl(t).createTextNode(r),t[qe]=n,n.stateNode=t}return Be(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Dr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[qe]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Be(n),t=!1}else a=$u(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(qn(n),n):(qn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Be(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Dr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[qe]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Be(n),u=!1}else u=$u(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(qn(n),n):(qn(n),null)}return qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),pl(n,n.updateQueue),Be(n),null);case 4:return Ot(),t===null&&hf(n.stateNode.containerInfo),Be(n),null;case 10:return Bi(n.type),Be(n),null;case 19:if(N(We),r=n.memoizedState,r===null)return Be(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)no(r,!1);else{if(Xe!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=el(t),f!==null){for(n.flags|=128,no(r,!1),t=f.updateQueue,n.updateQueue=t,pl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Sd(a,t),a=a.sibling;return J(We,We.current&1|2),ve&&zi(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&A()>Sl&&(n.flags|=128,u=!0,no(r,!1),n.lanes=4194304)}else{if(!u)if(t=el(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,pl(n,t),no(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!ve)return Be(n),null}else 2*A()-r.renderingStartTime>Sl&&a!==536870912&&(n.flags|=128,u=!0,no(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(t=r.tail,r.rendering=t,r.tail=t.sibling,r.renderingStartTime=A(),t.sibling=null,a=We.current,J(We,u?a&1|2:a&1),ve&&zi(n,r.treeForkCount),t):(Be(n),null);case 22:case 23:return qn(n),hc(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Be(n),n.subtreeFlags&6&&(n.flags|=8192)):Be(n),a=n.updateQueue,a!==null&&pl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&N(Ja),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Bi(Ze),Be(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Xv(t,n){switch(Qu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Bi(Ze),Ot(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return $t(n),null;case 31:if(n.memoizedState!==null){if(qn(n),n.alternate===null)throw Error(s(340));Za()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(qn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Za()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return N(We),null;case 4:return Ot(),null;case 10:return Bi(n.type),null;case 22:case 23:return qn(n),hc(),t!==null&&N(Ja),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Bi(Ze),null;case 25:return null;default:return null}}function qp(t,n){switch(Qu(n),n.tag){case 3:Bi(Ze),Ot();break;case 26:case 27:case 5:$t(n);break;case 4:Ot();break;case 31:n.memoizedState!==null&&qn(n);break;case 13:qn(n);break;case 19:N(We);break;case 10:Bi(n.type);break;case 22:case 23:qn(n),hc(),t!==null&&N(Ja);break;case 24:Bi(Ze)}}function io(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(b){Re(n,n.return,b)}}function Sa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var F=a,j=b;try{j()}catch(ct){Re(u,F,ct)}}}r=r.next}while(r!==f)}}catch(ct){Re(n,n.return,ct)}}function Yp(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Bd(n,a)}catch(r){Re(t,t.return,r)}}}function jp(t,n,a){a.props=ir(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Re(t,n,r)}}function ao(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(u){Re(t,n,u)}}function Ri(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Re(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Re(t,n,u)}else a.current=null}function Zp(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Re(t,t.return,u)}}function Wc(t,n,a){try{var r=t.stateNode;fS(r,t.type,a,n),r[xn]=n}catch(u){Re(t,t.return,u)}}function Kp(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Aa(t.type)||t.tag===4}function kc(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Kp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Aa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qc(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ui));else if(r!==4&&(r===27&&Aa(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(qc(t,n,a),t=t.sibling;t!==null;)qc(t,n,a),t=t.sibling}function ml(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(r!==4&&(r===27&&Aa(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(ml(t,n,a),t=t.sibling;t!==null;)ml(t,n,a),t=t.sibling}function Qp(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,r,a),n[qe]=t,n[xn]=a}catch(f){Re(t,t.return,f)}}var Vi=!1,Je=!1,Yc=!1,Jp=typeof WeakSet=="function"?WeakSet:Set,dn=null;function Wv(t,n){if(t=t.containerInfo,mf=Pl,t=cd(t),Hu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,b=-1,F=-1,j=0,ct=0,mt=t,K=null;e:for(;;){for(var nt;mt!==a||u!==0&&mt.nodeType!==3||(b=_+u),mt!==f||r!==0&&mt.nodeType!==3||(F=_+r),mt.nodeType===3&&(_+=mt.nodeValue.length),(nt=mt.firstChild)!==null;)K=mt,mt=nt;for(;;){if(mt===t)break e;if(K===a&&++j===u&&(b=_),K===f&&++ct===r&&(F=_),(nt=mt.nextSibling)!==null)break;mt=K,K=mt.parentNode}mt=nt}a=b===-1||F===-1?null:{start:b,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(gf={focusedElem:t,selectionRange:a},Pl=!1,dn=n;dn!==null;)if(n=dn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,dn=t;else for(;dn!==null;){switch(n=dn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var zt=ir(a.type,u);t=r.getSnapshotBeforeUpdate(zt,f),r.__reactInternalSnapshotBeforeUpdate=t}catch(Yt){Re(a,a.return,Yt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Sf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Sf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,dn=t;break}dn=n.return}}function $p(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),r&4&&io(5,a);break;case 1:if(Wi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Re(a,a.return,_)}else{var u=ir(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Re(a,a.return,_)}}r&64&&Yp(a),r&512&&ao(a,a.return);break;case 3:if(Wi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Bd(t,n)}catch(_){Re(a,a.return,_)}}break;case 27:n===null&&r&4&&Qp(a);case 26:case 5:Wi(t,a),n===null&&r&4&&Zp(a),r&512&&ao(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),r&4&&nm(t,a);break;case 13:Wi(t,a),r&4&&im(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=$v.bind(null,a),SS(t,a))));break;case 22:if(r=a.memoizedState!==null||Vi,!r){n=n!==null&&n.memoizedState!==null||Je,u=Vi;var f=Je;Vi=r,(Je=n)&&!f?ki(t,a,(a.subtreeFlags&8772)!==0):Wi(t,a),Vi=u,Je=f}break;case 30:break;default:Wi(t,a)}}function tm(t){var n=t.alternate;n!==null&&(t.alternate=null,tm(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&rt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var He=null,Nn=!1;function Xi(t,n,a){for(a=a.child;a!==null;)em(t,n,a),a=a.sibling}function em(t,n,a){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(ce,a)}catch{}switch(a.tag){case 26:Je||Ri(a,n),Xi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Je||Ri(a,n);var r=He,u=Nn;Aa(a.type)&&(He=a.stateNode,Nn=!1),Xi(t,n,a),po(a.stateNode),He=r,Nn=u;break;case 5:Je||Ri(a,n);case 6:if(r=He,u=Nn,He=null,Xi(t,n,a),He=r,Nn=u,He!==null)if(Nn)try{(He.nodeType===9?He.body:He.nodeName==="HTML"?He.ownerDocument.body:He).removeChild(a.stateNode)}catch(f){Re(a,n,f)}else try{He.removeChild(a.stateNode)}catch(f){Re(a,n,f)}break;case 18:He!==null&&(Nn?(t=He,Ym(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Jr(t)):Ym(He,a.stateNode));break;case 4:r=He,u=Nn,He=a.stateNode.containerInfo,Nn=!0,Xi(t,n,a),He=r,Nn=u;break;case 0:case 11:case 14:case 15:Sa(2,a,n),Je||Sa(4,a,n),Xi(t,n,a);break;case 1:Je||(Ri(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&jp(a,n,r)),Xi(t,n,a);break;case 21:Xi(t,n,a);break;case 22:Je=(r=Je)||a.memoizedState!==null,Xi(t,n,a),Je=r;break;default:Xi(t,n,a)}}function nm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Jr(t)}catch(a){Re(n,n.return,a)}}}function im(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Jr(t)}catch(a){Re(n,n.return,a)}}function kv(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Jp),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Jp),n;default:throw Error(s(435,t.tag))}}function gl(t,n){var a=kv(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=tS.bind(null,t,r);r.then(u,u)}})}function On(t,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=t,_=n,b=_;t:for(;b!==null;){switch(b.tag){case 27:if(Aa(b.type)){He=b.stateNode,Nn=!1;break t}break;case 5:He=b.stateNode,Nn=!1;break t;case 3:case 4:He=b.stateNode.containerInfo,Nn=!0;break t}b=b.return}if(He===null)throw Error(s(160));em(f,_,u),He=null,Nn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)am(n,t),n=n.sibling}var gi=null;function am(t,n){var a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:On(n,t),zn(t),r&4&&(Sa(3,t,t.return),io(3,t),Sa(5,t,t.return));break;case 1:On(n,t),zn(t),r&512&&(Je||a===null||Ri(a,a.return)),r&64&&Vi&&(t=t.updateQueue,t!==null&&(r=t.callbacks,r!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=gi;if(On(n,t),zn(t),r&512&&(Je||a===null||Ri(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=t.memoizedState,a===null)if(r===null)if(t.stateNode===null){t:{r=t.type,a=t.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[it]||f[qe]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),yn(f,r,a),f[qe]=t,Ft(f),r=f;break t;case"link":var _=ag("link","href",u).get(r+(a.href||""));if(_){for(var b=0;b<_.length;b++)if(f=_[b],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(b,1);break e}}f=u.createElement(r),yn(f,r,a),u.head.appendChild(f);break;case"meta":if(_=ag("meta","content",u).get(r+(a.content||""))){for(b=0;b<_.length;b++)if(f=_[b],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(b,1);break e}}f=u.createElement(r),yn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[qe]=t,Ft(f),r=f}t.stateNode=r}else rg(u,t.type,t.stateNode);else t.stateNode=ig(u,r,t.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?rg(u,t.type,t.stateNode):ig(u,r,t.memoizedProps)):r===null&&t.stateNode!==null&&Wc(t,t.memoizedProps,a.memoizedProps)}break;case 27:On(n,t),zn(t),r&512&&(Je||a===null||Ri(a,a.return)),a!==null&&r&4&&Wc(t,t.memoizedProps,a.memoizedProps);break;case 5:if(On(n,t),zn(t),r&512&&(Je||a===null||Ri(a,a.return)),t.flags&32){u=t.stateNode;try{Mr(u,"")}catch(zt){Re(t,t.return,zt)}}r&4&&t.stateNode!=null&&(u=t.memoizedProps,Wc(t,u,a!==null?a.memoizedProps:u)),r&1024&&(Yc=!0);break;case 6:if(On(n,t),zn(t),r&4){if(t.stateNode===null)throw Error(s(162));r=t.memoizedProps,a=t.stateNode;try{a.nodeValue=r}catch(zt){Re(t,t.return,zt)}}break;case 3:if(Ul=null,u=gi,gi=Ll(n.containerInfo),On(n,t),gi=u,zn(t),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(zt){Re(t,t.return,zt)}Yc&&(Yc=!1,rm(t));break;case 4:r=gi,gi=Ll(t.stateNode.containerInfo),On(n,t),zn(t),gi=r;break;case 12:On(n,t),zn(t);break;case 31:On(n,t),zn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,gl(t,r)));break;case 13:On(n,t),zn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(vl=A()),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,gl(t,r)));break;case 22:u=t.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,j=Vi,ct=Je;if(Vi=j||u,Je=ct||F,On(n,t),Je=ct,Vi=j,zn(t),r&8192)t:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||Vi||Je||ar(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{b=F.stateNode;var mt=F.memoizedProps.style,K=mt!=null&&mt.hasOwnProperty("display")?mt.display:null;b.style.display=K==null||typeof K=="boolean"?"":(""+K).trim()}}catch(zt){Re(F,F.return,zt)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(zt){Re(F,F.return,zt)}}}else if(n.tag===18){if(a===null){F=n;try{var nt=F.stateNode;u?jm(nt,!0):jm(F.stateNode,!1)}catch(zt){Re(F,F.return,zt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=t.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,gl(t,a))));break;case 19:On(n,t),zn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,gl(t,r)));break;case 30:break;case 21:break;default:On(n,t),zn(t)}}function zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Kp(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=kc(t);ml(t,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(Mr(_,""),a.flags&=-33);var b=kc(t);ml(t,b,_);break;case 3:case 4:var F=a.stateNode.containerInfo,j=kc(t);qc(t,j,F);break;default:throw Error(s(161))}}catch(ct){Re(t,t.return,ct)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function rm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;rm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)$p(t,n.alternate,n),n=n.sibling}function ar(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Sa(4,n,n.return),ar(n);break;case 1:Ri(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&jp(n,n.return,a),ar(n);break;case 27:po(n.stateNode);case 26:case 5:Ri(n,n.return),ar(n);break;case 22:n.memoizedState===null&&ar(n);break;case 30:ar(n);break;default:ar(n)}t=t.sibling}}function ki(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:ki(u,f,a),io(4,f);break;case 1:if(ki(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(j){Re(r,r.return,j)}if(r=f,u=r.updateQueue,u!==null){var b=r.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)Pd(F[u],b)}catch(j){Re(r,r.return,j)}}a&&_&64&&Yp(f),ao(f,f.return);break;case 27:Qp(f);case 26:case 5:ki(u,f,a),a&&r===null&&_&4&&Zp(f),ao(f,f.return);break;case 12:ki(u,f,a);break;case 31:ki(u,f,a),a&&_&4&&nm(u,f);break;case 13:ki(u,f,a),a&&_&4&&im(u,f);break;case 22:f.memoizedState===null&&ki(u,f,a),ao(f,f.return);break;case 30:break;default:ki(u,f,a)}n=n.sibling}}function jc(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ws(a))}function Zc(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ws(t))}function _i(t,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)sm(t,n,a,r),n=n.sibling}function sm(t,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,r),u&2048&&io(9,n);break;case 1:_i(t,n,a,r);break;case 3:_i(t,n,a,r),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ws(t)));break;case 12:if(u&2048){_i(t,n,a,r),t=n.stateNode;try{var f=n.memoizedProps,_=f.id,b=f.onPostCommit;typeof b=="function"&&b(_,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(F){Re(n,n.return,F)}}else _i(t,n,a,r);break;case 31:_i(t,n,a,r);break;case 13:_i(t,n,a,r);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?_i(t,n,a,r):ro(t,n):f._visibility&2?_i(t,n,a,r):(f._visibility|=2,Gr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&jc(_,n);break;case 24:_i(t,n,a,r),u&2048&&Zc(n.alternate,n);break;default:_i(t,n,a,r)}}function Gr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,F=r,j=_.flags;switch(_.tag){case 0:case 11:case 15:Gr(f,_,b,F,u),io(8,_);break;case 23:break;case 22:var ct=_.stateNode;_.memoizedState!==null?ct._visibility&2?Gr(f,_,b,F,u):ro(f,_):(ct._visibility|=2,Gr(f,_,b,F,u)),u&&j&2048&&jc(_.alternate,_);break;case 24:Gr(f,_,b,F,u),u&&j&2048&&Zc(_.alternate,_);break;default:Gr(f,_,b,F,u)}n=n.sibling}}function ro(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:ro(a,r),u&2048&&jc(r.alternate,r);break;case 24:ro(a,r),u&2048&&Zc(r.alternate,r);break;default:ro(a,r)}n=n.sibling}}var so=8192;function Vr(t,n,a){if(t.subtreeFlags&so)for(t=t.child;t!==null;)om(t,n,a),t=t.sibling}function om(t,n,a){switch(t.tag){case 26:Vr(t,n,a),t.flags&so&&t.memoizedState!==null&&DS(a,gi,t.memoizedState,t.memoizedProps);break;case 5:Vr(t,n,a);break;case 3:case 4:var r=gi;gi=Ll(t.stateNode.containerInfo),Vr(t,n,a),gi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=so,so=16777216,Vr(t,n,a),so=r):Vr(t,n,a));break;default:Vr(t,n,a)}}function lm(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function oo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];dn=r,cm(r,t)}lm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)um(t),t=t.sibling}function um(t){switch(t.tag){case 0:case 11:case 15:oo(t),t.flags&2048&&Sa(9,t,t.return);break;case 3:oo(t);break;case 12:oo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,_l(t)):oo(t);break;default:oo(t)}}function _l(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];dn=r,cm(r,t)}lm(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Sa(8,n,n.return),_l(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,_l(n));break;default:_l(n)}t=t.sibling}}function cm(t,n){for(;dn!==null;){var a=dn;switch(a.tag){case 0:case 11:case 15:Sa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ws(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,dn=r;else t:for(a=t;dn!==null;){r=dn;var u=r.sibling,f=r.return;if(tm(r),r===a){dn=null;break t}if(u!==null){u.return=f,dn=u;break t}dn=f}}}var qv={getCacheForType:function(t){var n=vn(Ze),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return vn(Ze).controller.signal}},Yv=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Ne=null,he=null,pe=0,Ae=0,Yn=null,ya=!1,Xr=!1,Kc=!1,qi=0,Xe=0,Ma=0,rr=0,Qc=0,jn=0,Wr=0,lo=null,Pn=null,Jc=!1,vl=0,fm=0,Sl=1/0,yl=null,xa=null,sn=0,Ea=null,kr=null,Yi=0,$c=0,tf=null,hm=null,uo=0,ef=null;function Zn(){return(Ee&2)!==0&&pe!==0?pe&-pe:I.T!==null?lf():Cs()}function dm(){if(jn===0)if((pe&536870912)===0||ve){var t=X;X<<=1,(X&3932160)===0&&(X=262144),jn=t}else jn=536870912;return t=kn.current,t!==null&&(t.flags|=32),jn}function Bn(t,n,a){(t===Ne&&(Ae===2||Ae===9)||t.cancelPendingCommit!==null)&&(qr(t,0),Ta(t,pe,jn,!1)),fn(t,a),((Ee&2)===0||t!==Ne)&&(t===Ne&&((Ee&2)===0&&(rr|=a),Xe===4&&Ta(t,pe,jn,!1)),Ci(t))}function pm(t,n,a){if((Ee&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Tt(t,n),u=r?Kv(t,n):af(t,n,!0),f=r;do{if(u===0){Xr&&!r&&Ta(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!jv(a)){u=af(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=lo;var F=b.current.memoizedState.isDehydrated;if(F&&(qr(b,_).flags|=256),_=af(b,_,!1),_!==2){if(Kc&&!F){b.errorRecoveryDisabledLanes|=f,rr|=f,u=4;break t}f=Pn,Pn=u,f!==null&&(Pn===null?Pn=f:Pn.push.apply(Pn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){qr(t,0),Ta(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ta(r,n,jn,!ya);break t;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=vl+300-A(),10<u)){if(Ta(r,n,jn,!ya),dt(r,0,!0)!==0)break t;Yi=n,r.timeoutHandle=km(mm.bind(null,r,a,Pn,yl,Jc,n,jn,rr,Wr,ya,f,"Throttled",-0,0),u);break t}mm(r,a,Pn,yl,Jc,n,jn,rr,Wr,ya,f,null,-0,0)}}break}while(!0);Ci(t)}function mm(t,n,a,r,u,f,_,b,F,j,ct,mt,K,nt){if(t.timeoutHandle=-1,mt=n.subtreeFlags,mt&8192||(mt&16785408)===16785408){mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ui},om(n,f,mt);var zt=(f&62914560)===f?vl-A():(f&4194048)===f?fm-A():0;if(zt=US(mt,zt),zt!==null){Yi=f,t.cancelPendingCommit=zt(Em.bind(null,t,n,f,a,r,u,_,b,F,ct,mt,null,K,nt)),Ta(t,f,_,!j);return}}Em(t,n,f,a,r,u,_,b,F)}function jv(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Xn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ta(t,n,a,r){n&=~Qc,n&=~rr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Gt(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&hn(t,a,n)}function Ml(){return(Ee&6)===0?(co(0),!1):!0}function nf(){if(he!==null){if(Ae===0)var t=he.return;else t=he,Pi=Ka=null,vc(t),Pr=null,qs=0,t=he;for(;t!==null;)qp(t.alternate,t),t=t.return;he=null}}function qr(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,pS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,nf(),Ne=t,he=a=Oi(t.current,null),pe=n,Ae=0,Yn=null,ya=!1,Xr=Tt(t,n),Kc=!1,Wr=jn=Qc=rr=Ma=Xe=0,Pn=lo=null,Jc=!1,(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var u=31-Gt(r),f=1<<u;n|=t[u],r&=~f}return qi=n,Vo(),a}function gm(t,n){ie=null,I.H=to,n===zr||n===Ko?(n=Ud(),Ae=3):n===sc?(n=Ud(),Ae=4):Ae=n===Oc?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Yn=n,he===null&&(Xe=1,cl(t,ii(n,t.current)))}function _m(){var t=kn.current;return t===null?!0:(pe&4194048)===pe?oi===null:(pe&62914560)===pe||(pe&536870912)!==0?t===oi:!1}function vm(){var t=I.H;return I.H=to,t===null?to:t}function Sm(){var t=I.A;return I.A=qv,t}function xl(){Xe=4,ya||(pe&4194048)!==pe&&kn.current!==null||(Xr=!0),(Ma&134217727)===0&&(rr&134217727)===0||Ne===null||Ta(Ne,pe,jn,!1)}function af(t,n,a){var r=Ee;Ee|=2;var u=vm(),f=Sm();(Ne!==t||pe!==n)&&(yl=null,qr(t,n)),n=!1;var _=Xe;t:do try{if(Ae!==0&&he!==null){var b=he,F=Yn;switch(Ae){case 8:nf(),_=6;break t;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var j=Ae;if(Ae=0,Yn=null,Yr(t,b,F,j),a&&Xr){_=0;break t}break;default:j=Ae,Ae=0,Yn=null,Yr(t,b,F,j)}}Zv(),_=Xe;break}catch(ct){gm(t,ct)}while(!0);return n&&t.shellSuspendCounter++,Pi=Ka=null,Ee=r,I.H=u,I.A=f,he===null&&(Ne=null,pe=0,Vo()),_}function Zv(){for(;he!==null;)ym(he)}function Kv(t,n){var a=Ee;Ee|=2;var r=vm(),u=Sm();Ne!==t||pe!==n?(yl=null,Sl=A()+500,qr(t,n)):Xr=Tt(t,n);t:do try{if(Ae!==0&&he!==null){n=he;var f=Yn;e:switch(Ae){case 1:Ae=0,Yn=null,Yr(t,n,f,1);break;case 2:case 9:if(Ld(f)){Ae=0,Yn=null,Mm(n);break}n=function(){Ae!==2&&Ae!==9||Ne!==t||(Ae=7),Ci(t)},f.then(n,n);break t;case 3:Ae=7;break t;case 4:Ae=5;break t;case 7:Ld(f)?(Ae=0,Yn=null,Mm(n)):(Ae=0,Yn=null,Yr(t,n,f,7));break;case 5:var _=null;switch(he.tag){case 26:_=he.memoizedState;case 5:case 27:var b=he;if(_?sg(_):b.stateNode.complete){Ae=0,Yn=null;var F=b.sibling;if(F!==null)he=F;else{var j=b.return;j!==null?(he=j,El(j)):he=null}break e}}Ae=0,Yn=null,Yr(t,n,f,5);break;case 6:Ae=0,Yn=null,Yr(t,n,f,6);break;case 8:nf(),Xe=6;break t;default:throw Error(s(462))}}Qv();break}catch(ct){gm(t,ct)}while(!0);return Pi=Ka=null,I.H=r,I.A=u,Ee=a,he!==null?0:(Ne=null,pe=0,Vo(),Xe)}function Qv(){for(;he!==null&&!cn();)ym(he)}function ym(t){var n=Wp(t.alternate,t,qi);t.memoizedProps=t.pendingProps,n===null?El(t):he=n}function Mm(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Ip(a,n,n.pendingProps,n.type,void 0,pe);break;case 11:n=Ip(a,n,n.pendingProps,n.type.render,n.ref,pe);break;case 5:vc(n);default:qp(a,n),n=he=Sd(n,qi),n=Wp(a,n,qi)}t.memoizedProps=t.pendingProps,n===null?El(t):he=n}function Yr(t,n,a,r){Pi=Ka=null,vc(n),Pr=null,qs=0;var u=n.return;try{if(Fv(t,u,n,a,pe)){Xe=1,cl(t,ii(a,t.current)),he=null;return}}catch(f){if(u!==null)throw he=u,f;Xe=1,cl(t,ii(a,t.current)),he=null;return}n.flags&32768?(ve||r===1?t=!0:Xr||(pe&536870912)!==0?t=!1:(ya=t=!0,(r===2||r===9||r===3||r===6)&&(r=kn.current,r!==null&&r.tag===13&&(r.flags|=16384))),xm(n,t)):El(n)}function El(t){var n=t;do{if((n.flags&32768)!==0){xm(n,ya);return}t=n.return;var a=Vv(n.alternate,n,qi);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=t}while(n!==null);Xe===0&&(Xe=5)}function xm(t,n){do{var a=Xv(t.alternate,t);if(a!==null){a.flags&=32767,he=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){he=t;return}he=t=a}while(t!==null);Xe=6,he=null}function Em(t,n,a,r,u,f,_,b,F){t.cancelPendingCommit=null;do Tl();while(sn!==0);if((Ee&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=ku,Ce(t,a,f,_,b,F),t===Ne&&(he=Ne=null,pe=0),kr=n,Ea=t,Yi=a,$c=f,tf=u,hm=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,eS(Mt,function(){return Cm(),null})):(t.callbackNode=null,t.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=I.T,I.T=null,u=W.p,W.p=2,_=Ee,Ee|=4;try{Wv(t,n,a)}finally{Ee=_,W.p=u,I.T=r}}sn=1,Tm(),bm(),Am()}}function Tm(){if(sn===1){sn=0;var t=Ea,n=kr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var r=W.p;W.p=2;var u=Ee;Ee|=4;try{am(n,t);var f=gf,_=cd(t.containerInfo),b=f.focusedElem,F=f.selectionRange;if(_!==b&&b&&b.ownerDocument&&ud(b.ownerDocument.documentElement,b)){if(F!==null&&Hu(b)){var j=F.start,ct=F.end;if(ct===void 0&&(ct=j),"selectionStart"in b)b.selectionStart=j,b.selectionEnd=Math.min(ct,b.value.length);else{var mt=b.ownerDocument||document,K=mt&&mt.defaultView||window;if(K.getSelection){var nt=K.getSelection(),zt=b.textContent.length,Yt=Math.min(F.start,zt),De=F.end===void 0?Yt:Math.min(F.end,zt);!nt.extend&&Yt>De&&(_=De,De=Yt,Yt=_);var k=ld(b,Yt),G=ld(b,De);if(k&&G&&(nt.rangeCount!==1||nt.anchorNode!==k.node||nt.anchorOffset!==k.offset||nt.focusNode!==G.node||nt.focusOffset!==G.offset)){var Y=mt.createRange();Y.setStart(k.node,k.offset),nt.removeAllRanges(),Yt>De?(nt.addRange(Y),nt.extend(G.node,G.offset)):(Y.setEnd(G.node,G.offset),nt.addRange(Y))}}}}for(mt=[],nt=b;nt=nt.parentNode;)nt.nodeType===1&&mt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<mt.length;b++){var pt=mt[b];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Pl=!!mf,gf=mf=null}finally{Ee=u,W.p=r,I.T=a}}t.current=n,sn=2}}function bm(){if(sn===2){sn=0;var t=Ea,n=kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var r=W.p;W.p=2;var u=Ee;Ee|=4;try{$p(t,n.alternate,n)}finally{Ee=u,W.p=r,I.T=a}}sn=3}}function Am(){if(sn===4||sn===3){sn=0,U();var t=Ea,n=kr,a=Yi,r=hm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?sn=5:(sn=0,kr=Ea=null,Rm(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(xa=null),aa(a),n=n.stateNode,vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(ce,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=I.T,u=W.p,W.p=2,I.T=null;try{for(var f=t.onRecoverableError,_=0;_<r.length;_++){var b=r[_];f(b.value,{componentStack:b.stack})}}finally{I.T=n,W.p=u}}(Yi&3)!==0&&Tl(),Ci(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===ef?uo++:(uo=0,ef=t):uo=0,co(0)}}function Rm(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ws(n)))}function Tl(){return Tm(),bm(),Am(),Cm()}function Cm(){if(sn!==5)return!1;var t=Ea,n=$c;$c=0;var a=aa(Yi),r=I.T,u=W.p;try{W.p=32>a?32:a,I.T=null,a=tf,tf=null;var f=Ea,_=Yi;if(sn=0,kr=Ea=null,Yi=0,(Ee&6)!==0)throw Error(s(331));var b=Ee;if(Ee|=4,um(f.current),sm(f,f.current,_,a),Ee=b,co(0,!1),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(ce,f)}catch{}return!0}finally{W.p=u,I.T=r,Rm(t,n)}}function wm(t,n,a){n=ii(a,n),n=Nc(t.stateNode,n,2),t=ga(t,n,2),t!==null&&(fn(t,2),Ci(t))}function Re(t,n,a){if(t.tag===3)wm(t,t,a);else for(;n!==null;){if(n.tag===3){wm(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(xa===null||!xa.has(r))){t=ii(a,t),a=Lp(2),r=ga(n,a,2),r!==null&&(Dp(a,r,n,t),fn(r,2),Ci(r));break}}n=n.return}}function rf(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Yv;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Kc=!0,u.add(a),t=Jv.bind(null,t,n,a),n.then(t,t))}function Jv(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ne===t&&(pe&a)===a&&(Xe===4||Xe===3&&(pe&62914560)===pe&&300>A()-vl?(Ee&2)===0&&qr(t,0):Qc|=a,Wr===pe&&(Wr=0)),Ci(t)}function Lm(t,n){n===0&&(n=Se()),t=Ya(t,n),t!==null&&(fn(t,n),Ci(t))}function $v(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Lm(t,a)}function tS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Lm(t,a)}function eS(t,n){return _e(t,n)}var bl=null,jr=null,sf=!1,Al=!1,of=!1,ba=0;function Ci(t){t!==jr&&t.next===null&&(jr===null?bl=jr=t:jr=jr.next=t),Al=!0,sf||(sf=!0,iS())}function co(t,n){if(!of&&Al){of=!0;do for(var a=!1,r=bl;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-Gt(42|t)+1)-1,f&=u&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Om(r,f))}else f=pe,f=dt(r,r===Ne?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Tt(r,f)||(a=!0,Om(r,f));r=r.next}while(a);of=!1}}function nS(){Dm()}function Dm(){Al=sf=!1;var t=0;ba!==0&&dS()&&(t=ba);for(var n=A(),a=null,r=bl;r!==null;){var u=r.next,f=Um(r,n);f===0?(r.next=null,a===null?bl=u:a.next=u,u===null&&(jr=a)):(a=r,(t!==0||(f&3)!==0)&&(Al=!0)),r=u}sn!==0&&sn!==5||co(t),ba!==0&&(ba=0)}function Um(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Gt(f),b=1<<_,F=u[_];F===-1?((b&a)===0||(b&r)!==0)&&(u[_]=Zt(b,n)):F<=n&&(t.expiredLanes|=b),f&=~b}if(n=Ne,a=pe,a=dt(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ae===2||Ae===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Tt(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Ge(r),aa(a)){case 2:case 8:a=St;break;case 32:a=Mt;break;case 268435456:a=bt;break;default:a=Mt}return r=Nm.bind(null,t),a=_e(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Ge(r),t.callbackPriority=2,t.callbackNode=null,2}function Nm(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Tl()&&t.callbackNode!==a)return null;var r=pe;return r=dt(t,t===Ne?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(pm(t,r,n),Um(t,A()),t.callbackNode!=null&&t.callbackNode===a?Nm.bind(null,t):null)}function Om(t,n){if(Tl())return null;pm(t,n,!0)}function iS(){mS(function(){(Ee&6)!==0?_e(Et,nS):Dm()})}function lf(){if(ba===0){var t=Nr;t===0&&(t=oe,oe<<=1,(oe&261888)===0&&(oe=256)),ba=t}return ba}function zm(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Oo(""+t)}function Pm(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function aS(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=zm((u[xn]||null).action),_=r.submitter;_&&(n=(n=_[xn]||null)?zm(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Io("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ba!==0){var F=_?Pm(u,_):new FormData(u);Rc(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(b.preventDefault(),F=_?Pm(u,_):new FormData(u),Rc(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var uf=0;uf<Wu.length;uf++){var cf=Wu[uf],rS=cf.toLowerCase(),sS=cf[0].toUpperCase()+cf.slice(1);mi(rS,"on"+sS)}mi(dd,"onAnimationEnd"),mi(pd,"onAnimationIteration"),mi(md,"onAnimationStart"),mi("dblclick","onDoubleClick"),mi("focusin","onFocus"),mi("focusout","onBlur"),mi(xv,"onTransitionRun"),mi(Ev,"onTransitionStart"),mi(Tv,"onTransitionCancel"),mi(gd,"onTransitionEnd"),Ye("onMouseEnter",["mouseout","mouseover"]),Ye("onMouseLeave",["mouseout","mouseover"]),Ye("onPointerEnter",["pointerout","pointerover"]),Ye("onPointerLeave",["pointerout","pointerover"]),be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),be("onBeforeInput",["compositionend","keypress","textInput","paste"]),be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fo));function Bm(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],F=b.instance,j=b.currentTarget;if(b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=j;try{f(u)}catch(ct){Go(ct)}u.currentTarget=null,f=F}else for(_=0;_<r.length;_++){if(b=r[_],F=b.instance,j=b.currentTarget,b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=j;try{f(u)}catch(ct){Go(ct)}u.currentTarget=null,f=F}}}}function de(t,n){var a=n[ws];a===void 0&&(a=n[ws]=new Set);var r=t+"__bubble";a.has(r)||(Im(n,t,2,!1),a.add(r))}function ff(t,n,a){var r=0;n&&(r|=4),Im(a,t,r,n)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function hf(t){if(!t[Rl]){t[Rl]=!0,te.forEach(function(a){a!=="selectionchange"&&(oS.has(a)||ff(a,!1,t),ff(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Rl]||(n[Rl]=!0,ff("selectionchange",!1,n))}}function Im(t,n,a,r){switch(dg(n)){case 2:var u=zS;break;case 8:u=PS;break;default:u=Rf}a=u.bind(null,n,a,t),u=void 0,!Du||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function df(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=r.return;_!==null;){var F=_.tag;if((F===3||F===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=Lt(b),_===null)return;if(F=_.tag,F===5||F===6||F===26||F===27){r=f=_;continue t}b=b.parentNode}}r=r.return}Xh(function(){var j=f,ct=wu(a),mt=[];t:{var K=_d.get(t);if(K!==void 0){var nt=Io,zt=t;switch(t){case"keypress":if(Po(a)===0)break t;case"keydown":case"keyup":nt=tv;break;case"focusin":zt="focus",nt=zu;break;case"focusout":zt="blur",nt=zu;break;case"beforeblur":case"afterblur":nt=zu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=qh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=V0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=iv;break;case dd:case pd:case md:nt=k0;break;case gd:nt=rv;break;case"scroll":case"scrollend":nt=H0;break;case"wheel":nt=ov;break;case"copy":case"cut":case"paste":nt=Y0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=jh;break;case"toggle":case"beforetoggle":nt=uv}var Yt=(n&4)!==0,De=!Yt&&(t==="scroll"||t==="scrollend"),k=Yt?K!==null?K+"Capture":null:K;Yt=[];for(var G=j,Y;G!==null;){var pt=G;if(Y=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||Y===null||k===null||(pt=Ns(G,k),pt!=null&&Yt.push(ho(G,pt,Y))),De)break;G=G.return}0<Yt.length&&(K=new nt(K,zt,null,a,ct),mt.push({event:K,listeners:Yt}))}}if((n&7)===0){t:{if(K=t==="mouseover"||t==="pointerover",nt=t==="mouseout"||t==="pointerout",K&&a!==Cu&&(zt=a.relatedTarget||a.fromElement)&&(Lt(zt)||zt[ra]))break t;if((nt||K)&&(K=ct.window===ct?ct:(K=ct.ownerDocument)?K.defaultView||K.parentWindow:window,nt?(zt=a.relatedTarget||a.toElement,nt=j,zt=zt?Lt(zt):null,zt!==null&&(De=c(zt),Yt=zt.tag,zt!==De||Yt!==5&&Yt!==27&&Yt!==6)&&(zt=null)):(nt=null,zt=j),nt!==zt)){if(Yt=qh,pt="onMouseLeave",k="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=jh,pt="onPointerLeave",k="onPointerEnter",G="pointer"),De=nt==null?K:Xt(nt),Y=zt==null?K:Xt(zt),K=new Yt(pt,G+"leave",nt,a,ct),K.target=De,K.relatedTarget=Y,pt=null,Lt(ct)===j&&(Yt=new Yt(k,G+"enter",zt,a,ct),Yt.target=Y,Yt.relatedTarget=De,pt=Yt),De=pt,nt&&zt)e:{for(Yt=lS,k=nt,G=zt,Y=0,pt=k;pt;pt=Yt(pt))Y++;pt=0;for(var Vt=G;Vt;Vt=Yt(Vt))pt++;for(;0<Y-pt;)k=Yt(k),Y--;for(;0<pt-Y;)G=Yt(G),pt--;for(;Y--;){if(k===G||G!==null&&k===G.alternate){Yt=k;break e}k=Yt(k),G=Yt(G)}Yt=null}else Yt=null;nt!==null&&Fm(mt,K,nt,Yt,!1),zt!==null&&De!==null&&Fm(mt,De,zt,Yt,!0)}}t:{if(K=j?Xt(j):window,nt=K.nodeName&&K.nodeName.toLowerCase(),nt==="select"||nt==="input"&&K.type==="file")var ye=nd;else if(td(K))if(id)ye=Sv;else{ye=_v;var It=gv}else nt=K.nodeName,!nt||nt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?j&&Ru(j.elementType)&&(ye=nd):ye=vv;if(ye&&(ye=ye(t,j))){ed(mt,ye,a,ct);break t}It&&It(t,K,j),t==="focusout"&&j&&K.type==="number"&&j.memoizedProps.value!=null&&Au(K,"number",K.value)}switch(It=j?Xt(j):window,t){case"focusin":(td(It)||It.contentEditable==="true")&&(br=It,Gu=j,Gs=null);break;case"focusout":Gs=Gu=br=null;break;case"mousedown":Vu=!0;break;case"contextmenu":case"mouseup":case"dragend":Vu=!1,fd(mt,a,ct);break;case"selectionchange":if(Mv)break;case"keydown":case"keyup":fd(mt,a,ct)}var ae;if(Bu)t:{switch(t){case"compositionstart":var me="onCompositionStart";break t;case"compositionend":me="onCompositionEnd";break t;case"compositionupdate":me="onCompositionUpdate";break t}me=void 0}else Tr?Jh(t,a)&&(me="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(me="onCompositionStart");me&&(Zh&&a.locale!=="ko"&&(Tr||me!=="onCompositionStart"?me==="onCompositionEnd"&&Tr&&(ae=Wh()):(ua=ct,Uu="value"in ua?ua.value:ua.textContent,Tr=!0)),It=Cl(j,me),0<It.length&&(me=new Yh(me,t,null,a,ct),mt.push({event:me,listeners:It}),ae?me.data=ae:(ae=$h(a),ae!==null&&(me.data=ae)))),(ae=fv?hv(t,a):dv(t,a))&&(me=Cl(j,"onBeforeInput"),0<me.length&&(It=new Yh("onBeforeInput","beforeinput",null,a,ct),mt.push({event:It,listeners:me}),It.data=ae)),aS(mt,t,j,a,ct)}Bm(mt,n)})}function ho(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Cl(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ns(t,a),u!=null&&r.unshift(ho(t,u,f)),u=Ns(t,n),u!=null&&r.push(ho(t,u,f))),t.tag===3)return r;t=t.return}return[]}function lS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Fm(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var b=a,F=b.alternate,j=b.stateNode;if(b=b.tag,F!==null&&F===r)break;b!==5&&b!==26&&b!==27||j===null||(F=j,u?(j=Ns(a,f),j!=null&&_.unshift(ho(a,j,F))):u||(j=Ns(a,f),j!=null&&_.push(ho(a,j,F)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var uS=/\r\n?/g,cS=/\u0000|\uFFFD/g;function Hm(t){return(typeof t=="string"?t:""+t).replace(uS,`
`).replace(cS,"")}function Gm(t,n){return n=Hm(n),Hm(t)===n}function Le(t,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Mr(t,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Mr(t,""+r);break;case"className":ze(t,"class",r);break;case"tabIndex":ze(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ze(t,a,r);break;case"style":Gh(t,r,f);break;case"data":if(n!=="object"){ze(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Oo(""+r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Le(t,n,"name",u.name,u,null),Le(t,n,"formEncType",u.formEncType,u,null),Le(t,n,"formMethod",u.formMethod,u,null),Le(t,n,"formTarget",u.formTarget,u,null)):(Le(t,n,"encType",u.encType,u,null),Le(t,n,"method",u.method,u,null),Le(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Oo(""+r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ui);break;case"onScroll":r!=null&&de("scroll",t);break;case"onScrollEnd":r!=null&&de("scrollend",t);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Oo(""+r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""+r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":de("beforetoggle",t),de("toggle",t),sa(t,"popover",r);break;case"xlinkActuate":gn(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":gn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":gn(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":gn(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":gn(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":gn(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":gn(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":gn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":gn(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":sa(t,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=I0.get(a)||a,sa(t,a,r))}}function pf(t,n,a,r,u,f){switch(a){case"style":Gh(t,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof r=="string"?Mr(t,r):(typeof r=="number"||typeof r=="bigint")&&Mr(t,""+r);break;case"onScroll":r!=null&&de("scroll",t);break;case"onScrollEnd":r!=null&&de("scrollend",t);break;case"onClick":r!=null&&(t.onclick=Ui);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ee.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[xn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,r,u);break t}a in t?t[a]=r:r===!0?t.setAttribute(a,""):sa(t,a,r)}}}function yn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",t),de("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Le(t,n,f,_,a,null)}}u&&Le(t,n,"srcSet",a.srcSet,a,null),r&&Le(t,n,"src",a.src,a,null);return;case"input":de("invalid",t);var b=f=_=u=null,F=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var ct=a[r];if(ct!=null)switch(r){case"name":u=ct;break;case"type":_=ct;break;case"checked":F=ct;break;case"defaultChecked":j=ct;break;case"value":f=ct;break;case"defaultValue":b=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:Le(t,n,r,ct,a,null)}}Us(t,f,b,F,j,_,u,!1);return;case"select":de("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:Le(t,n,u,b,a,null)}n=f,a=_,t.multiple=!!r,n!=null?yr(t,!!r,n,!1):a!=null&&yr(t,!!r,a,!0);return;case"textarea":de("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Le(t,n,_,b,a,null)}Fh(t,r,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(r=a[F],r!=null))switch(F){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Le(t,n,F,r,a,null)}return;case"dialog":de("beforetoggle",t),de("toggle",t),de("cancel",t),de("close",t);break;case"iframe":case"object":de("load",t);break;case"video":case"audio":for(r=0;r<fo.length;r++)de(fo[r],t);break;case"image":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"embed":case"source":case"link":de("error",t),de("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Le(t,n,j,r,a,null)}return;default:if(Ru(n)){for(ct in a)a.hasOwnProperty(ct)&&(r=a[ct],r!==void 0&&pf(t,n,ct,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Le(t,n,b,r,a,null))}function fS(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,b=null,F=null,j=null,ct=null;for(nt in a){var mt=a[nt];if(a.hasOwnProperty(nt)&&mt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":F=mt;default:r.hasOwnProperty(nt)||Le(t,n,nt,null,r,mt)}}for(var K in r){var nt=r[K];if(mt=a[K],r.hasOwnProperty(K)&&(nt!=null||mt!=null))switch(K){case"type":f=nt;break;case"name":u=nt;break;case"checked":j=nt;break;case"defaultChecked":ct=nt;break;case"value":_=nt;break;case"defaultValue":b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:nt!==mt&&Le(t,n,K,nt,r,mt)}}Ds(t,_,b,F,j,ct,f,u);return;case"select":nt=_=b=K=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":nt=F;default:r.hasOwnProperty(f)||Le(t,n,f,null,r,F)}for(u in r)if(f=r[u],F=a[u],r.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":K=f;break;case"defaultValue":b=f;break;case"multiple":_=f;default:f!==F&&Le(t,n,u,f,r,F)}n=b,a=_,r=nt,K!=null?yr(t,!!a,K,!1):!!r!=!!a&&(n!=null?yr(t,!!a,n,!0):yr(t,!!a,a?[]:"",!1));return;case"textarea":nt=K=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Le(t,n,b,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":K=u;break;case"defaultValue":nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Le(t,n,_,u,r,f)}Ih(t,K,nt);return;case"option":for(var zt in a)if(K=a[zt],a.hasOwnProperty(zt)&&K!=null&&!r.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:Le(t,n,zt,null,r,K)}for(F in r)if(K=r[F],nt=a[F],r.hasOwnProperty(F)&&K!==nt&&(K!=null||nt!=null))switch(F){case"selected":t.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Le(t,n,F,K,r,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)K=a[Yt],a.hasOwnProperty(Yt)&&K!=null&&!r.hasOwnProperty(Yt)&&Le(t,n,Yt,null,r,K);for(j in r)if(K=r[j],nt=a[j],r.hasOwnProperty(j)&&K!==nt&&(K!=null||nt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:Le(t,n,j,K,r,nt)}return;default:if(Ru(n)){for(var De in a)K=a[De],a.hasOwnProperty(De)&&K!==void 0&&!r.hasOwnProperty(De)&&pf(t,n,De,void 0,r,K);for(ct in r)K=r[ct],nt=a[ct],!r.hasOwnProperty(ct)||K===nt||K===void 0&&nt===void 0||pf(t,n,ct,K,r,nt);return}}for(var k in a)K=a[k],a.hasOwnProperty(k)&&K!=null&&!r.hasOwnProperty(k)&&Le(t,n,k,null,r,K);for(mt in r)K=r[mt],nt=a[mt],!r.hasOwnProperty(mt)||K===nt||K==null&&nt==null||Le(t,n,mt,K,r,nt)}function Vm(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,b=u.duration;if(f&&b&&Vm(_)){for(_=0,b=u.responseEnd,r+=1;r<a.length;r++){var F=a[r],j=F.startTime;if(j>b)break;var ct=F.transferSize,mt=F.initiatorType;ct&&Vm(mt)&&(F=F.responseEnd,_+=ct*(F<b?1:(b-j)/(F-j)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var mf=null,gf=null;function wl(t){return t.nodeType===9?t:t.ownerDocument}function Xm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wm(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function _f(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var vf=null;function dS(){var t=window.event;return t&&t.type==="popstate"?t===vf?!1:(vf=t,!0):(vf=null,!1)}var km=typeof setTimeout=="function"?setTimeout:void 0,pS=typeof clearTimeout=="function"?clearTimeout:void 0,qm=typeof Promise=="function"?Promise:void 0,mS=typeof queueMicrotask=="function"?queueMicrotask:typeof qm<"u"?function(t){return qm.resolve(null).then(t).catch(gS)}:km;function gS(t){setTimeout(function(){throw t})}function Aa(t){return t==="head"}function Ym(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")po(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,po(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[it]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&po(t.ownerDocument.body);a=u}while(a);Jr(n)}function jm(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Sf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Sf(a),rt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function _S(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[it])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=li(t.nextSibling),t===null)break}return null}function vS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=li(t.nextSibling),t===null))return null;return t}function Zm(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=li(t.nextSibling),t===null))return null;return t}function yf(t){return t.data==="$?"||t.data==="$~"}function Mf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function li(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var xf=null;function Km(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return li(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Qm(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Jm(t,n,a){switch(n=wl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function po(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);rt(t)}var ui=new Map,$m=new Set;function Ll(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ji=W.d;W.d={f:yS,r:MS,D:xS,C:ES,L:TS,m:bS,X:RS,S:AS,M:CS};function yS(){var t=ji.f(),n=Ml();return t||n}function MS(t){var n=Pt(t);n!==null&&n.tag===5&&n.type==="form"?gp(n):ji.r(t)}var Zr=typeof document>"u"?null:document;function tg(t,n,a){var r=Zr;if(r&&typeof n=="string"&&n){var u=En(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),$m.has(u)||($m.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),yn(n,"link",t),Ft(n),r.head.appendChild(n)))}}function xS(t){ji.D(t),tg("dns-prefetch",t,null)}function ES(t,n){ji.C(t,n),tg("preconnect",t,n)}function TS(t,n,a){ji.L(t,n,a);var r=Zr;if(r&&t&&n){var u='link[rel="preload"][as="'+En(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+En(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+En(a.imageSizes)+'"]')):u+='[href="'+En(t)+'"]';var f=u;switch(n){case"style":f=Kr(t);break;case"script":f=Qr(t)}ui.has(f)||(t=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),ui.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(mo(f))||n==="script"&&r.querySelector(go(f))||(n=r.createElement("link"),yn(n,"link",t),Ft(n),r.head.appendChild(n)))}}function bS(t,n){ji.m(t,n);var a=Zr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+En(r)+'"][href="'+En(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Qr(t)}if(!ui.has(f)&&(t=S({rel:"modulepreload",href:t},n),ui.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(go(f)))return}r=a.createElement("link"),yn(r,"link",t),Ft(r),a.head.appendChild(r)}}}function AS(t,n,a){ji.S(t,n,a);var r=Zr;if(r&&t){var u=Wt(r).hoistableStyles,f=Kr(t);n=n||"default";var _=u.get(f);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(mo(f)))b.loading=5;else{t=S({rel:"stylesheet",href:t,"data-precedence":n},a),(a=ui.get(f))&&Ef(t,a);var F=_=r.createElement("link");Ft(F),yn(F,"link",t),F._p=new Promise(function(j,ct){F.onload=j,F.onerror=ct}),F.addEventListener("load",function(){b.loading|=1}),F.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Dl(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(f,_)}}}function RS(t,n){ji.X(t,n);var a=Zr;if(a&&t){var r=Wt(a).hoistableScripts,u=Qr(t),f=r.get(u);f||(f=a.querySelector(go(u)),f||(t=S({src:t,async:!0},n),(n=ui.get(u))&&Tf(t,n),f=a.createElement("script"),Ft(f),yn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function CS(t,n){ji.M(t,n);var a=Zr;if(a&&t){var r=Wt(a).hoistableScripts,u=Qr(t),f=r.get(u);f||(f=a.querySelector(go(u)),f||(t=S({src:t,async:!0,type:"module"},n),(n=ui.get(u))&&Tf(t,n),f=a.createElement("script"),Ft(f),yn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function eg(t,n,a,r){var u=(u=xt.current)?Ll(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Kr(a.href),a=Wt(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Kr(a.href);var f=Wt(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(mo(t)))&&!f._p&&(_.instance=f,_.state.loading=5),ui.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ui.set(t,a),f||wS(u,t,a,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Qr(a),a=Wt(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Kr(t){return'href="'+En(t)+'"'}function mo(t){return'link[rel="stylesheet"]['+t+"]"}function ng(t){return S({},t,{"data-precedence":t.precedence,precedence:null})}function wS(t,n,a,r){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=t.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),yn(n,"link",a),Ft(n),t.head.appendChild(n))}function Qr(t){return'[src="'+En(t)+'"]'}function go(t){return"script[async]"+t}function ig(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+En(a.href)+'"]');if(r)return n.instance=r,Ft(r),r;var u=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ft(r),yn(r,"style",u),Dl(r,a.precedence,t),n.instance=r;case"stylesheet":u=Kr(a.href);var f=t.querySelector(mo(u));if(f)return n.state.loading|=4,n.instance=f,Ft(f),f;r=ng(a),(u=ui.get(u))&&Ef(r,u),f=(t.ownerDocument||t).createElement("link"),Ft(f);var _=f;return _._p=new Promise(function(b,F){_.onload=b,_.onerror=F}),yn(f,"link",r),n.state.loading|=4,Dl(f,a.precedence,t),n.instance=f;case"script":return f=Qr(a.src),(u=t.querySelector(go(f)))?(n.instance=u,Ft(u),u):(r=a,(u=ui.get(f))&&(r=S({},a),Tf(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ft(u),yn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Dl(r,a.precedence,t));return n.instance}function Dl(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ef(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Tf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ul=null;function ag(t,n,a){if(Ul===null){var r=new Map,u=Ul=new Map;u.set(a,r)}else u=Ul,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[it]||f[qe]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(f):r.set(_,[f])}}return r}function rg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function LS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function sg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function DS(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Kr(r.href),f=n.querySelector(mo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Nl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ft(f);return}f=n.ownerDocument||n,r=ng(r),(u=ui.get(u))&&Ef(r,u),f=f.createElement("link"),Ft(f);var _=f;_._p=new Promise(function(b,F){_.onload=b,_.onerror=F}),yn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Nl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var bf=0;function US(t,n){return t.stylesheets&&t.count===0&&zl(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&zl(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&bf===0&&(bf=62500*hS());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&zl(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>bf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Nl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)zl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Ol=null;function zl(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ol=new Map,n.forEach(NS,t),Ol=null,Nl.call(t))}function NS(t,n){if(!(n.state.loading&4)){var a=Ol.get(t);if(a)var r=a.get(null);else{a=new Map,Ol.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=Nl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var _o={$$typeof:w,Provider:null,Consumer:null,_currentValue:st,_currentValue2:st,_threadCount:0};function OS(t,n,a,r,u,f,_,b,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fe(0),this.hiddenUpdates=Fe(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function og(t,n,a,r,u,f,_,b,F,j,ct,mt){return t=new OS(t,n,a,_,F,j,ct,mt,b),n=1,f===!0&&(n|=24),f=Wn(3,null,null,n),t.current=f,f.stateNode=t,n=ic(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},oc(f),t}function lg(t){return t?(t=Cr,t):Cr}function ug(t,n,a,r,u,f){u=lg(u),r.context===null?r.context=u:r.pendingContext=u,r=ma(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ga(t,r,n),a!==null&&(Bn(a,t,n),js(a,t,n))}function cg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Af(t,n){cg(t,n),(t=t.alternate)&&cg(t,n)}function fg(t){if(t.tag===13||t.tag===31){var n=Ya(t,67108864);n!==null&&Bn(n,t,67108864),Af(t,67108864)}}function hg(t){if(t.tag===13||t.tag===31){var n=Zn();n=Rs(n);var a=Ya(t,n);a!==null&&Bn(a,t,n),Af(t,n)}}var Pl=!0;function zS(t,n,a,r){var u=I.T;I.T=null;var f=W.p;try{W.p=2,Rf(t,n,a,r)}finally{W.p=f,I.T=u}}function PS(t,n,a,r){var u=I.T;I.T=null;var f=W.p;try{W.p=8,Rf(t,n,a,r)}finally{W.p=f,I.T=u}}function Rf(t,n,a,r){if(Pl){var u=Cf(r);if(u===null)df(t,n,r,Bl,a),pg(t,r);else if(IS(u,t,n,a,r))r.stopPropagation();else if(pg(t,r),n&4&&-1<BS.indexOf(t)){for(;u!==null;){var f=Pt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=yt(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var F=1<<31-Gt(_);b.entanglements[1]|=F,_&=~F}Ci(f),(Ee&6)===0&&(Sl=A()+500,co(0))}}break;case 31:case 13:b=Ya(f,2),b!==null&&Bn(b,f,2),Ml(),Af(f,2)}if(f=Cf(r),f===null&&df(t,n,r,Bl,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else df(t,n,r,null,a)}}function Cf(t){return t=wu(t),wf(t)}var Bl=null;function wf(t){if(Bl=null,t=Lt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Bl=t,null}function dg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(tt()){case Et:return 2;case St:return 8;case Mt:case Ht:return 32;case bt:return 268435456;default:return 32}default:return 32}}var Lf=!1,Ra=null,Ca=null,wa=null,vo=new Map,So=new Map,La=[],BS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function pg(t,n){switch(t){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":vo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(n.pointerId)}}function yo(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Pt(n),n!==null&&fg(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function IS(t,n,a,r,u){switch(n){case"focusin":return Ra=yo(Ra,t,n,a,r,u),!0;case"dragenter":return Ca=yo(Ca,t,n,a,r,u),!0;case"mouseover":return wa=yo(wa,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return vo.set(f,yo(vo.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,So.set(f,yo(So.get(f)||null,t,n,a,r,u)),!0}return!1}function mg(t){var n=Lt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Xa(t.priority,function(){hg(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Xa(t.priority,function(){hg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Il(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cf(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Cu=r,a.target.dispatchEvent(r),Cu=null}else return n=Pt(a),n!==null&&fg(n),t.blockedOn=a,!1;n.shift()}return!0}function gg(t,n,a){Il(t)&&a.delete(n)}function FS(){Lf=!1,Ra!==null&&Il(Ra)&&(Ra=null),Ca!==null&&Il(Ca)&&(Ca=null),wa!==null&&Il(wa)&&(wa=null),vo.forEach(gg),So.forEach(gg)}function Fl(t,n){t.blockedOn===n&&(t.blockedOn=null,Lf||(Lf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,FS)))}var Hl=null;function _g(t){Hl!==t&&(Hl=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Hl===t&&(Hl=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(wf(r||a)===null)continue;break}var f=Pt(a);f!==null&&(t.splice(n,3),n-=3,Rc(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Jr(t){function n(F){return Fl(F,t)}Ra!==null&&Fl(Ra,t),Ca!==null&&Fl(Ca,t),wa!==null&&Fl(wa,t),vo.forEach(n),So.forEach(n);for(var a=0;a<La.length;a++){var r=La[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<La.length&&(a=La[0],a.blockedOn===null);)mg(a),a.blockedOn===null&&La.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[xn]||null;if(typeof f=="function")_||_g(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[xn]||null)b=_.formAction;else if(wf(u)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),_g(a)}}}function vg(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Df(t){this._internalRoot=t}Gl.prototype.render=Df.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Zn();ug(a,r,t,n,null,null)},Gl.prototype.unmount=Df.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;ug(t.current,2,null,t,null,null),Ml(),n[ra]=null}};function Gl(t){this._internalRoot=t}Gl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Cs();t={blockedOn:null,target:t,priority:n};for(var a=0;a<La.length&&n!==0&&n<La[a].priority;a++);La.splice(a,0,t),a===0&&mg(t)}};var Sg=e.version;if(Sg!=="19.2.3")throw Error(s(527,Sg,"19.2.3"));W.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var HS={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vl.isDisabled&&Vl.supportsFiber)try{ce=Vl.inject(HS),vt=Vl}catch{}}return xo.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=Ap,f=Rp,_=Cp;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=og(t,1,!1,null,null,a,r,null,u,f,_,vg),t[ra]=n.current,hf(t),new Df(n)},xo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=Ap,_=Rp,b=Cp,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=og(t,1,!0,n,a??null,r,u,F,f,_,b,vg),n.context=lg(null),a=n.current,r=Zn(),r=Rs(r),u=ma(r),u.callback=null,ga(a,u,r),a=r,n.current.lanes=a,fn(n,a),Ci(n),t[ra]=n.current,hf(t),new Gl(n)},xo.version="19.2.3",xo}var wg;function KS(){if(wg)return Of.exports;wg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Of.exports=ZS(),Of.exports}var QS=KS();const Ch="158",JS=0,Lg=1,$S=2,r0=1,ty=2,ta=3,Va=0,Gn=1,ea=2,Fa=0,_s=1,Dg=2,Ug=3,Ng=4,ey=5,hr=100,ny=101,iy=102,Og=103,zg=104,ay=200,ry=201,sy=202,oy=203,vh=204,Sh=205,ly=206,uy=207,cy=208,fy=209,hy=210,dy=211,py=212,my=213,gy=214,_y=0,vy=1,Sy=2,du=3,yy=4,My=5,xy=6,Ey=7,s0=0,Ty=1,by=2,Ha=0,Ay=1,Ry=2,Cy=3,wy=4,Ly=5,o0=300,Ss=301,ys=302,yh=303,Mh=304,yu=306,xh=1e3,xi=1001,Eh=1002,Dn=1003,Pg=1004,If=1005,fi=1006,Dy=1007,Lo=1008,Ga=1009,Uy=1010,Ny=1011,wh=1012,l0=1013,Ba=1014,Ia=1015,Do=1016,u0=1017,c0=1018,pr=1020,Oy=1021,Ei=1023,zy=1024,Py=1025,mr=1026,Ms=1027,By=1028,f0=1029,Iy=1030,h0=1031,d0=1033,Ff=33776,Hf=33777,Gf=33778,Vf=33779,Bg=35840,Ig=35841,Fg=35842,Hg=35843,Fy=36196,Gg=37492,Vg=37496,Xg=37808,Wg=37809,kg=37810,qg=37811,Yg=37812,jg=37813,Zg=37814,Kg=37815,Qg=37816,Jg=37817,$g=37818,t_=37819,e_=37820,n_=37821,Xf=36492,i_=36494,a_=36495,Hy=36283,r_=36284,s_=36285,o_=36286,p0=3e3,gr=3001,Gy=3200,Vy=3201,m0=0,Xy=1,hi="",Mn="srgb",ia="srgb-linear",Lh="display-p3",Mu="display-p3-linear",pu="linear",Ie="srgb",mu="rec709",gu="p3",$r=7680,l_=519,Wy=512,ky=513,qy=514,Yy=515,jy=516,Zy=517,Ky=518,Qy=519,u_=35044,c_="300 es",Th=1035,na=2e3,_u=2001;class Es{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=Math.PI/180,vu=180/Math.PI;function Uo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(bn[o&255]+bn[o>>8&255]+bn[o>>16&255]+bn[o>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[i&63|128]+bn[i>>8&255]+"-"+bn[i>>16&255]+bn[i>>24&255]+bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]).toLowerCase()}function Hn(o,e,i){return Math.max(e,Math.min(i,o))}function Jy(o,e){return(o%e+e)%e}function kf(o,e,i){return(1-i)*o+i*e}function f_(o){return(o&o-1)===0&&o!==0}function bh(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Eo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function In(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Te{constructor(e=0,i=0){Te.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Hn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(e,i,s,l,c,d,h,m,p){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,m,p)}set(e,i,s,l,c,d,h,m,p){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=m,g[6]=s,g[7]=d,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],g=s[4],S=s[7],y=s[2],x=s[5],T=s[8],R=l[0],M=l[3],v=l[6],z=l[1],w=l[4],D=l[7],P=l[2],H=l[5],B=l[8];return c[0]=d*R+h*z+m*P,c[3]=d*M+h*w+m*H,c[6]=d*v+h*D+m*B,c[1]=p*R+g*z+S*P,c[4]=p*M+g*w+S*H,c[7]=p*v+g*D+S*B,c[2]=y*R+x*z+T*P,c[5]=y*M+x*w+T*H,c[8]=y*v+x*D+T*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],p=e[7],g=e[8];return i*d*g-i*h*p-s*c*g+s*h*m+l*c*p-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],p=e[7],g=e[8],S=g*d-h*p,y=h*m-g*c,x=p*c-d*m,T=i*S+s*y+l*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=S*R,e[1]=(l*p-g*s)*R,e[2]=(h*s-l*d)*R,e[3]=y*R,e[4]=(g*i-l*m)*R,e[5]=(l*c-h*i)*R,e[6]=x*R,e[7]=(s*m-p*i)*R,e[8]=(d*i-s*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,h){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(qf.makeScale(e,i)),this}rotate(e){return this.premultiply(qf.makeRotation(-e)),this}translate(e,i){return this.premultiply(qf.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qf=new ue;function g0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Su(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function $y(){const o=Su("canvas");return o.style.display="block",o}const h_={};function wo(o){o in h_||(h_[o]=!0,console.warn(o))}const d_=new ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),p_=new ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xl={[ia]:{transfer:pu,primaries:mu,toReference:o=>o,fromReference:o=>o},[Mn]:{transfer:Ie,primaries:mu,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Mu]:{transfer:pu,primaries:gu,toReference:o=>o.applyMatrix3(p_),fromReference:o=>o.applyMatrix3(d_)},[Lh]:{transfer:Ie,primaries:gu,toReference:o=>o.convertSRGBToLinear().applyMatrix3(p_),fromReference:o=>o.applyMatrix3(d_).convertLinearToSRGB()}},tM=new Set([ia,Mu]),Ue={enabled:!0,_workingColorSpace:ia,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(o){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!o},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!tM.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,e,i){if(this.enabled===!1||e===i||!e||!i)return o;const s=Xl[e].toReference,l=Xl[i].fromReference;return l(s(o))},fromWorkingColorSpace:function(o,e){return this.convert(o,this._workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this._workingColorSpace)},getPrimaries:function(o){return Xl[o].primaries},getTransfer:function(o){return o===hi?pu:Xl[o].transfer}};function vs(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Yf(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ts;class _0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ts===void 0&&(ts=Su("canvas")),ts.width=e.width,ts.height=e.height;const s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ts}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Su("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=vs(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(vs(i[s]/255)*255):i[s]=vs(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eM=0;class v0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=Uo(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(jf(l[d].image)):c.push(jf(l[d]))}else c=jf(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function jf(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?_0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nM=0;class ti extends Es{constructor(e=ti.DEFAULT_IMAGE,i=ti.DEFAULT_MAPPING,s=xi,l=xi,c=fi,d=Lo,h=Ei,m=Ga,p=ti.DEFAULT_ANISOTROPY,g=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Uo(),this.name="",this.source=new v0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof g=="string"?this.colorSpace=g:(wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=g===gr?Mn:hi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==o0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xh:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xh:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mn?gr:p0}set encoding(e){wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gr?Mn:hi}}ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=o0;ti.DEFAULT_ANISOTROPY=1;class mn{constructor(e=0,i=0,s=0,l=1){mn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],g=m[4],S=m[8],y=m[1],x=m[5],T=m[9],R=m[2],M=m[6],v=m[10];if(Math.abs(g-y)<.01&&Math.abs(S-R)<.01&&Math.abs(T-M)<.01){if(Math.abs(g+y)<.1&&Math.abs(S+R)<.1&&Math.abs(T+M)<.1&&Math.abs(p+x+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const w=(p+1)/2,D=(x+1)/2,P=(v+1)/2,H=(g+y)/4,B=(S+R)/4,$=(T+M)/4;return w>D&&w>P?w<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(w),l=H/s,c=B/s):D>P?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=H/l,c=$/l):P<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(P),s=B/c,l=$/c),this.set(s,l,c,i),this}let z=Math.sqrt((M-T)*(M-T)+(S-R)*(S-R)+(y-g)*(y-g));return Math.abs(z)<.001&&(z=1),this.x=(M-T)/z,this.y=(S-R)/z,this.z=(y-g)/z,this.w=Math.acos((p+x+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iM extends Es{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new mn(0,0,e,i),this.scissorTest=!1,this.viewport=new mn(0,0,e,i);const l={width:e,height:i,depth:1};s.encoding!==void 0&&(wo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),s.colorSpace=s.encoding===gr?Mn:hi),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},s),this.texture=new ti(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps,this.texture.internalFormat=s.internalFormat,this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}setSize(e,i,s=1){(this.width!==e||this.height!==i||this.depth!==s)&&(this.width=e,this.height=i,this.depth=s,this.texture.image.width=e,this.texture.image.height=i,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new v0(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends iM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class S0 extends ti{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class aM extends ti{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class No{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,h){let m=s[l+0],p=s[l+1],g=s[l+2],S=s[l+3];const y=c[d+0],x=c[d+1],T=c[d+2],R=c[d+3];if(h===0){e[i+0]=m,e[i+1]=p,e[i+2]=g,e[i+3]=S;return}if(h===1){e[i+0]=y,e[i+1]=x,e[i+2]=T,e[i+3]=R;return}if(S!==R||m!==y||p!==x||g!==T){let M=1-h;const v=m*y+p*x+g*T+S*R,z=v>=0?1:-1,w=1-v*v;if(w>Number.EPSILON){const P=Math.sqrt(w),H=Math.atan2(P,v*z);M=Math.sin(M*H)/P,h=Math.sin(h*H)/P}const D=h*z;if(m=m*M+y*D,p=p*M+x*D,g=g*M+T*D,S=S*M+R*D,M===1-h){const P=1/Math.sqrt(m*m+p*p+g*g+S*S);m*=P,p*=P,g*=P,S*=P}}e[i]=m,e[i+1]=p,e[i+2]=g,e[i+3]=S}static multiplyQuaternionsFlat(e,i,s,l,c,d){const h=s[l],m=s[l+1],p=s[l+2],g=s[l+3],S=c[d],y=c[d+1],x=c[d+2],T=c[d+3];return e[i]=h*T+g*S+m*x-p*y,e[i+1]=m*T+g*y+p*S-h*x,e[i+2]=p*T+g*x+h*y-m*S,e[i+3]=g*T-h*S-m*y-p*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(s/2),g=h(l/2),S=h(c/2),y=m(s/2),x=m(l/2),T=m(c/2);switch(d){case"XYZ":this._x=y*g*S+p*x*T,this._y=p*x*S-y*g*T,this._z=p*g*T+y*x*S,this._w=p*g*S-y*x*T;break;case"YXZ":this._x=y*g*S+p*x*T,this._y=p*x*S-y*g*T,this._z=p*g*T-y*x*S,this._w=p*g*S+y*x*T;break;case"ZXY":this._x=y*g*S-p*x*T,this._y=p*x*S+y*g*T,this._z=p*g*T+y*x*S,this._w=p*g*S-y*x*T;break;case"ZYX":this._x=y*g*S-p*x*T,this._y=p*x*S+y*g*T,this._z=p*g*T-y*x*S,this._w=p*g*S+y*x*T;break;case"YZX":this._x=y*g*S+p*x*T,this._y=p*x*S+y*g*T,this._z=p*g*T-y*x*S,this._w=p*g*S-y*x*T;break;case"XZY":this._x=y*g*S-p*x*T,this._y=p*x*S-y*g*T,this._z=p*g*T+y*x*S,this._w=p*g*S+y*x*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],m=i[9],p=i[2],g=i[6],S=i[10],y=s+h+S;if(y>0){const x=.5/Math.sqrt(y+1);this._w=.25/x,this._x=(g-m)*x,this._y=(c-p)*x,this._z=(d-l)*x}else if(s>h&&s>S){const x=2*Math.sqrt(1+s-h-S);this._w=(g-m)/x,this._x=.25*x,this._y=(l+d)/x,this._z=(c+p)/x}else if(h>S){const x=2*Math.sqrt(1+h-s-S);this._w=(c-p)/x,this._x=(l+d)/x,this._y=.25*x,this._z=(m+g)/x}else{const x=2*Math.sqrt(1+S-s-h);this._w=(d-l)/x,this._x=(c+p)/x,this._y=(m+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,h=i._x,m=i._y,p=i._z,g=i._w;return this._x=s*g+d*h+l*p-c*m,this._y=l*g+d*m+c*h-s*p,this._z=c*g+d*p+s*m-l*h,this._w=d*g-s*h-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const x=1-i;return this._w=x*d+i*this._w,this._x=x*s+i*this._x,this._y=x*l+i*this._y,this._z=x*c+i*this._z,this.normalize(),this._onChangeCallback(),this}const p=Math.sqrt(m),g=Math.atan2(p,h),S=Math.sin((1-i)*g)/p,y=Math.sin(i*g)/p;return this._w=d*S+this._w*y,this._x=s*S+this._x*y,this._y=l*S+this._y*y,this._z=c*S+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e),l=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(i*Math.cos(l),s*Math.sin(c),s*Math.cos(c),i*Math.sin(l))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,i=0,s=0){Z.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(m_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(m_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*s),g=2*(h*i-c*l),S=2*(c*s-d*i);return this.x=i+m*p+d*S-h*g,this.y=s+m*g+h*p-c*S,this.z=l+m*S+c*g-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Zf.copy(this).projectOnVector(e),this.sub(Zf)}reflect(e){return this.sub(Zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Hn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,s=Math.sqrt(1-e**2);return this.x=s*Math.cos(i),this.y=s*Math.sin(i),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zf=new Z,m_=new No;class vr{constructor(e=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(vi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(vi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=vi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,vi):vi.fromBufferAttribute(c,d),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Wl.copy(s.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),kl.subVectors(this.max,To),es.subVectors(e.a,To),ns.subVectors(e.b,To),is.subVectors(e.c,To),Ua.subVectors(ns,es),Na.subVectors(is,ns),sr.subVectors(es,is);let i=[0,-Ua.z,Ua.y,0,-Na.z,Na.y,0,-sr.z,sr.y,Ua.z,0,-Ua.x,Na.z,0,-Na.x,sr.z,0,-sr.x,-Ua.y,Ua.x,0,-Na.y,Na.x,0,-sr.y,sr.x,0];return!Kf(i,es,ns,is,kl)||(i=[1,0,0,0,1,0,0,0,1],!Kf(i,es,ns,is,kl))?!1:(ql.crossVectors(Ua,Na),i=[ql.x,ql.y,ql.z],Kf(i,es,ns,is,kl))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vi=new Z,Wl=new vr,es=new Z,ns=new Z,is=new Z,Ua=new Z,Na=new Z,sr=new Z,To=new Z,kl=new Z,ql=new Z,or=new Z;function Kf(o,e,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){or.fromArray(o,c);const h=l.x*Math.abs(or.x)+l.y*Math.abs(or.y)+l.z*Math.abs(or.z),m=e.dot(or),p=i.dot(or),g=s.dot(or);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const rM=new vr,bo=new Z,Qf=new Z;class xu{constructor(e=new Z,i=-1){this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):rM.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);const i=bo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(bo,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(Qf)),this.expandByPoint(bo.copy(e.center).sub(Qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new Z,Jf=new Z,Yl=new Z,Oa=new Z,$f=new Z,jl=new Z,th=new Z;class y0{constructor(e=new Z,i=new Z(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ki.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,i),Ki.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Jf.copy(e).add(i).multiplyScalar(.5),Yl.copy(i).sub(e).normalize(),Oa.copy(this.origin).sub(Jf);const c=e.distanceTo(i)*.5,d=-this.direction.dot(Yl),h=Oa.dot(this.direction),m=-Oa.dot(Yl),p=Oa.lengthSq(),g=Math.abs(1-d*d);let S,y,x,T;if(g>0)if(S=d*m-h,y=d*h-m,T=c*g,S>=0)if(y>=-T)if(y<=T){const R=1/g;S*=R,y*=R,x=S*(S+d*y+2*h)+y*(d*S+y+2*m)+p}else y=c,S=Math.max(0,-(d*y+h)),x=-S*S+y*(y+2*m)+p;else y=-c,S=Math.max(0,-(d*y+h)),x=-S*S+y*(y+2*m)+p;else y<=-T?(S=Math.max(0,-(-d*c+h)),y=S>0?-c:Math.min(Math.max(-c,-m),c),x=-S*S+y*(y+2*m)+p):y<=T?(S=0,y=Math.min(Math.max(-c,-m),c),x=y*(y+2*m)+p):(S=Math.max(0,-(d*c+h)),y=S>0?c:Math.min(Math.max(-c,-m),c),x=-S*S+y*(y+2*m)+p);else y=d>0?-c:c,S=Math.max(0,-(d*y+h)),x=-S*S+y*(y+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,S),l&&l.copy(Jf).addScaledVector(Yl,y),x}intersectSphere(e,i){Ki.subVectors(e.center,this.origin);const s=Ki.dot(this.direction),l=Ki.dot(Ki)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,h,m;const p=1/this.direction.x,g=1/this.direction.y,S=1/this.direction.z,y=this.origin;return p>=0?(s=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(s=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),g>=0?(c=(e.min.y-y.y)*g,d=(e.max.y-y.y)*g):(c=(e.max.y-y.y)*g,d=(e.min.y-y.y)*g),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),S>=0?(h=(e.min.z-y.z)*S,m=(e.max.z-y.z)*S):(h=(e.max.z-y.z)*S,m=(e.min.z-y.z)*S),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,i,s,l,c){$f.subVectors(i,e),jl.subVectors(s,e),th.crossVectors($f,jl);let d=this.direction.dot(th),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Oa.subVectors(this.origin,e);const m=h*this.direction.dot(jl.crossVectors(Oa,jl));if(m<0)return null;const p=h*this.direction.dot($f.cross(Oa));if(p<0||m+p>d)return null;const g=-h*Oa.dot(th);return g<0?null:this.at(g/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,s,l,c,d,h,m,p,g,S,y,x,T,R,M){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,m,p,g,S,y,x,T,R,M)}set(e,i,s,l,c,d,h,m,p,g,S,y,x,T,R,M){const v=this.elements;return v[0]=e,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=d,v[9]=h,v[13]=m,v[2]=p,v[6]=g,v[10]=S,v[14]=y,v[3]=x,v[7]=T,v[11]=R,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/as.setFromMatrixColumn(e,0).length(),c=1/as.setFromMatrixColumn(e,1).length(),d=1/as.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),g=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const y=d*g,x=d*S,T=h*g,R=h*S;i[0]=m*g,i[4]=-m*S,i[8]=p,i[1]=x+T*p,i[5]=y-R*p,i[9]=-h*m,i[2]=R-y*p,i[6]=T+x*p,i[10]=d*m}else if(e.order==="YXZ"){const y=m*g,x=m*S,T=p*g,R=p*S;i[0]=y+R*h,i[4]=T*h-x,i[8]=d*p,i[1]=d*S,i[5]=d*g,i[9]=-h,i[2]=x*h-T,i[6]=R+y*h,i[10]=d*m}else if(e.order==="ZXY"){const y=m*g,x=m*S,T=p*g,R=p*S;i[0]=y-R*h,i[4]=-d*S,i[8]=T+x*h,i[1]=x+T*h,i[5]=d*g,i[9]=R-y*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const y=d*g,x=d*S,T=h*g,R=h*S;i[0]=m*g,i[4]=T*p-x,i[8]=y*p+R,i[1]=m*S,i[5]=R*p+y,i[9]=x*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const y=d*m,x=d*p,T=h*m,R=h*p;i[0]=m*g,i[4]=R-y*S,i[8]=T*S+x,i[1]=S,i[5]=d*g,i[9]=-h*g,i[2]=-p*g,i[6]=x*S+T,i[10]=y-R*S}else if(e.order==="XZY"){const y=d*m,x=d*p,T=h*m,R=h*p;i[0]=m*g,i[4]=-S,i[8]=p*g,i[1]=y*S+R,i[5]=d*g,i[9]=x*S-T,i[2]=T*S-x,i[6]=h*g,i[10]=R*S+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sM,e,oM)}lookAt(e,i,s){const l=this.elements;return Kn.subVectors(e,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),za.crossVectors(s,Kn),za.lengthSq()===0&&(Math.abs(s.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),za.crossVectors(s,Kn)),za.normalize(),Zl.crossVectors(Kn,za),l[0]=za.x,l[4]=Zl.x,l[8]=Kn.x,l[1]=za.y,l[5]=Zl.y,l[9]=Kn.y,l[2]=za.z,l[6]=Zl.z,l[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],g=s[1],S=s[5],y=s[9],x=s[13],T=s[2],R=s[6],M=s[10],v=s[14],z=s[3],w=s[7],D=s[11],P=s[15],H=l[0],B=l[4],$=l[8],C=l[12],O=l[1],ft=l[5],ut=l[9],gt=l[13],V=l[2],at=l[6],I=l[10],W=l[14],st=l[3],ht=l[7],ot=l[11],E=l[15];return c[0]=d*H+h*O+m*V+p*st,c[4]=d*B+h*ft+m*at+p*ht,c[8]=d*$+h*ut+m*I+p*ot,c[12]=d*C+h*gt+m*W+p*E,c[1]=g*H+S*O+y*V+x*st,c[5]=g*B+S*ft+y*at+x*ht,c[9]=g*$+S*ut+y*I+x*ot,c[13]=g*C+S*gt+y*W+x*E,c[2]=T*H+R*O+M*V+v*st,c[6]=T*B+R*ft+M*at+v*ht,c[10]=T*$+R*ut+M*I+v*ot,c[14]=T*C+R*gt+M*W+v*E,c[3]=z*H+w*O+D*V+P*st,c[7]=z*B+w*ft+D*at+P*ht,c[11]=z*$+w*ut+D*I+P*ot,c[15]=z*C+w*gt+D*W+P*E,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],m=e[9],p=e[13],g=e[2],S=e[6],y=e[10],x=e[14],T=e[3],R=e[7],M=e[11],v=e[15];return T*(+c*m*S-l*p*S-c*h*y+s*p*y+l*h*x-s*m*x)+R*(+i*m*x-i*p*y+c*d*y-l*d*x+l*p*g-c*m*g)+M*(+i*p*S-i*h*x-c*d*S+s*d*x+c*h*g-s*p*g)+v*(-l*h*g-i*m*S+i*h*y+l*d*S-s*d*y+s*m*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],p=e[7],g=e[8],S=e[9],y=e[10],x=e[11],T=e[12],R=e[13],M=e[14],v=e[15],z=S*M*p-R*y*p+R*m*x-h*M*x-S*m*v+h*y*v,w=T*y*p-g*M*p-T*m*x+d*M*x+g*m*v-d*y*v,D=g*R*p-T*S*p+T*h*x-d*R*x-g*h*v+d*S*v,P=T*S*m-g*R*m-T*h*y+d*R*y+g*h*M-d*S*M,H=i*z+s*w+l*D+c*P;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/H;return e[0]=z*B,e[1]=(R*y*c-S*M*c-R*l*x+s*M*x+S*l*v-s*y*v)*B,e[2]=(h*M*c-R*m*c+R*l*p-s*M*p-h*l*v+s*m*v)*B,e[3]=(S*m*c-h*y*c-S*l*p+s*y*p+h*l*x-s*m*x)*B,e[4]=w*B,e[5]=(g*M*c-T*y*c+T*l*x-i*M*x-g*l*v+i*y*v)*B,e[6]=(T*m*c-d*M*c-T*l*p+i*M*p+d*l*v-i*m*v)*B,e[7]=(d*y*c-g*m*c+g*l*p-i*y*p-d*l*x+i*m*x)*B,e[8]=D*B,e[9]=(T*S*c-g*R*c-T*s*x+i*R*x+g*s*v-i*S*v)*B,e[10]=(d*R*c-T*h*c+T*s*p-i*R*p-d*s*v+i*h*v)*B,e[11]=(g*h*c-d*S*c-g*s*p+i*S*p+d*s*x-i*h*x)*B,e[12]=P*B,e[13]=(g*R*l-T*S*l+T*s*y-i*R*y-g*s*M+i*S*M)*B,e[14]=(T*h*l-d*R*l-T*s*m+i*R*m+d*s*M-i*h*M)*B,e[15]=(d*S*l-g*h*l+g*s*m-i*S*m-d*s*y+i*h*y)*B,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,h=e.y,m=e.z,p=c*d,g=c*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,g*h+s,g*m-l*d,0,p*m-l*h,g*m+l*d,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,m=i._w,p=c+c,g=d+d,S=h+h,y=c*p,x=c*g,T=c*S,R=d*g,M=d*S,v=h*S,z=m*p,w=m*g,D=m*S,P=s.x,H=s.y,B=s.z;return l[0]=(1-(R+v))*P,l[1]=(x+D)*P,l[2]=(T-w)*P,l[3]=0,l[4]=(x-D)*H,l[5]=(1-(y+v))*H,l[6]=(M+z)*H,l[7]=0,l[8]=(T+w)*B,l[9]=(M-z)*B,l[10]=(1-(y+R))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=as.set(l[0],l[1],l[2]).length();const d=as.set(l[4],l[5],l[6]).length(),h=as.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Si.copy(this);const p=1/c,g=1/d,S=1/h;return Si.elements[0]*=p,Si.elements[1]*=p,Si.elements[2]*=p,Si.elements[4]*=g,Si.elements[5]*=g,Si.elements[6]*=g,Si.elements[8]*=S,Si.elements[9]*=S,Si.elements[10]*=S,i.setFromRotationMatrix(Si),s.x=c,s.y=d,s.z=h,this}makePerspective(e,i,s,l,c,d,h=na){const m=this.elements,p=2*c/(i-e),g=2*c/(s-l),S=(i+e)/(i-e),y=(s+l)/(s-l);let x,T;if(h===na)x=-(d+c)/(d-c),T=-2*d*c/(d-c);else if(h===_u)x=-d/(d-c),T=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=p,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=x,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,c,d,h=na){const m=this.elements,p=1/(i-e),g=1/(s-l),S=1/(d-c),y=(i+e)*p,x=(s+l)*g;let T,R;if(h===na)T=(d+c)*S,R=-2*S;else if(h===_u)T=c*S,R=-1*S;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*g,m[9]=0,m[13]=-x,m[2]=0,m[6]=0,m[10]=R,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const as=new Z,Si=new en,sM=new Z(0,0,0),oM=new Z(1,1,1),za=new Z,Zl=new Z,Kn=new Z,g_=new en,__=new No;class Eu{constructor(e=0,i=0,s=0,l=Eu.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],m=l[1],p=l[5],g=l[9],S=l[2],y=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-S,x),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Hn(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(y,x),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Hn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return g_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(g_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return __.setFromEuler(this),this.setFromQuaternion(__,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Eu.DEFAULT_ORDER="XYZ";class M0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lM=0;const v_=new Z,rs=new No,Qi=new en,Kl=new Z,Ao=new Z,uM=new Z,cM=new No,S_=new Z(1,0,0),y_=new Z(0,1,0),M_=new Z(0,0,1),fM={type:"added"},hM={type:"removed"};class nn extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new Z,i=new Eu,s=new No,l=new Z(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new en},normalMatrix:{value:new ue}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new M0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return rs.setFromAxisAngle(e,i),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,i){return rs.setFromAxisAngle(e,i),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(S_,e)}rotateY(e){return this.rotateOnAxis(y_,e)}rotateZ(e){return this.rotateOnAxis(M_,e)}translateOnAxis(e,i){return v_.copy(e).applyQuaternion(this.quaternion),this.position.add(v_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(S_,e)}translateY(e){return this.translateOnAxis(y_,e)}translateZ(e){return this.translateOnAxis(M_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Kl.copy(e):Kl.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ao,Kl,this.up):Qi.lookAt(Kl,Ao,this.up),this.quaternion.setFromRotationMatrix(Qi),l&&(Qi.extractRotation(l.matrixWorld),rs.setFromRotationMatrix(Qi),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(fM)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(hM)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i){let s=[];this[e]===i&&s.push(this);for(let l=0,c=this.children.length;l<c;l++){const d=this.children[l].getObjectsByProperty(e,i);d.length>0&&(s=s.concat(d))}return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,uM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,cM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++){const c=i[s];(c.matrixWorldAutoUpdate===!0||e===!0)&&c.updateMatrixWorld(e)}}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++){const h=l[c];h.matrixWorldAutoUpdate===!0&&h.updateWorldMatrix(!1,!0)}}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const S=m[p];c(e.shapes,S)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),g=d(e.images),S=d(e.shapes),y=d(e.skeletons),x=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),S.length>0&&(s.shapes=S),y.length>0&&(s.skeletons=y),x.length>0&&(s.animations=x),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}nn.DEFAULT_UP=new Z(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new Z,Ji=new Z,eh=new Z,$i=new Z,ss=new Z,os=new Z,x_=new Z,nh=new Z,ih=new Z,ah=new Z;let Ql=!1;class Mi{constructor(e=new Z,i=new Z,s=new Z){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),yi.subVectors(e,i),l.cross(yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){yi.subVectors(l,i),Ji.subVectors(s,i),eh.subVectors(e,i);const d=yi.dot(yi),h=yi.dot(Ji),m=yi.dot(eh),p=Ji.dot(Ji),g=Ji.dot(eh),S=d*p-h*h;if(S===0)return c.set(-2,-1,-1);const y=1/S,x=(p*m-h*g)*y,T=(d*g-h*m)*y;return c.set(1-x-T,T,x)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,$i),$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getUV(e,i,s,l,c,d,h,m){return Ql===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ql=!0),this.getInterpolation(e,i,s,l,c,d,h,m)}static getInterpolation(e,i,s,l,c,d,h,m){return this.getBarycoord(e,i,s,l,$i),m.setScalar(0),m.addScaledVector(c,$i.x),m.addScaledVector(d,$i.y),m.addScaledVector(h,$i.z),m}static isFrontFacing(e,i,s,l){return yi.subVectors(s,i),Ji.subVectors(e,i),yi.cross(Ji).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),yi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Mi.getBarycoord(e,this.a,this.b,this.c,i)}getUV(e,i,s,l,c){return Ql===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ql=!0),Mi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}getInterpolation(e,i,s,l,c){return Mi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,h;ss.subVectors(l,s),os.subVectors(c,s),nh.subVectors(e,s);const m=ss.dot(nh),p=os.dot(nh);if(m<=0&&p<=0)return i.copy(s);ih.subVectors(e,l);const g=ss.dot(ih),S=os.dot(ih);if(g>=0&&S<=g)return i.copy(l);const y=m*S-g*p;if(y<=0&&m>=0&&g<=0)return d=m/(m-g),i.copy(s).addScaledVector(ss,d);ah.subVectors(e,c);const x=ss.dot(ah),T=os.dot(ah);if(T>=0&&x<=T)return i.copy(c);const R=x*p-m*T;if(R<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(s).addScaledVector(os,h);const M=g*T-x*S;if(M<=0&&S-g>=0&&x-T>=0)return x_.subVectors(c,l),h=(S-g)/(S-g+(x-T)),i.copy(l).addScaledVector(x_,h);const v=1/(M+R+y);return d=R*v,h=y*v,i.copy(s).addScaledVector(ss,d).addScaledVector(os,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const x0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pa={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function rh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ge{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=Jy(e,1),i=Hn(i,0,1),s=Hn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=rh(d,c,e+1/3),this.g=rh(d,c,e),this.b=rh(d,c,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=Mn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Mn){const s=x0[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Yf(e.r),this.g=Yf(e.g),this.b=Yf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return Ue.fromWorkingColorSpace(An.copy(this),e),Math.round(Hn(An.r*255,0,255))*65536+Math.round(Hn(An.g*255,0,255))*256+Math.round(Hn(An.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(An.copy(this),i);const s=An.r,l=An.g,c=An.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let m,p;const g=(h+d)/2;if(h===d)m=0,p=0;else{const S=d-h;switch(p=g<=.5?S/(d+h):S/(2-d-h),d){case s:m=(l-c)/S+(l<c?6:0);break;case l:m=(c-s)/S+2;break;case c:m=(s-l)/S+4;break}m/=6}return e.h=m,e.s=p,e.l=g,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(An.copy(this),i),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Mn){Ue.fromWorkingColorSpace(An.copy(this),e);const i=An.r,s=An.g,l=An.b;return e!==Mn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Pa),this.setHSL(Pa.h+e,Pa.s+i,Pa.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Pa),e.getHSL(Jl);const s=kf(Pa.h,Jl.h,i),l=kf(Pa.s,Jl.s,i),c=kf(Pa.l,Jl.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new ge;ge.NAMES=x0;let dM=0;class Ts extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=_s,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=Sh,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=du,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(s.blending=this.blending),this.side!==Va&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==vh&&(s.blendSrc=this.blendSrc),this.blendDst!==Sh&&(s.blendDst=this.blendDst),this.blendEquation!==hr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==du&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==l_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(s.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Dh extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=s0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $e=new Z,$l=new Te;class Di{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=u_,this.updateRange={offset:0,count:-1},this.gpuType=Ia,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)$l.fromBufferAttribute(this,i),$l.applyMatrix3(e),this.setXY(i,$l.x,$l.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)$e.fromBufferAttribute(this,i),$e.applyMatrix3(e),this.setXYZ(i,$e.x,$e.y,$e.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)$e.fromBufferAttribute(this,i),$e.applyMatrix4(e),this.setXYZ(i,$e.x,$e.y,$e.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)$e.fromBufferAttribute(this,i),$e.applyNormalMatrix(e),this.setXYZ(i,$e.x,$e.y,$e.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)$e.fromBufferAttribute(this,i),$e.transformDirection(e),this.setXYZ(i,$e.x,$e.y,$e.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Eo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=In(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Eo(i,this.array)),i}setX(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Eo(i,this.array)),i}setY(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Eo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Eo(i,this.array)),i}setW(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),s=In(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),s=In(s,this.array),l=In(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),s=In(s,this.array),l=In(l,this.array),c=In(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==u_&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class E0 extends Di{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class T0 extends Di{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class an extends Di{constructor(e,i,s){super(new Float32Array(e),i,s)}}let pM=0;const ci=new en,sh=new nn,ls=new Z,Qn=new vr,Ro=new vr,pn=new Z;class di extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?T0:E0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ue().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,i,s){return ci.makeTranslation(e,i,s),this.applyMatrix4(ci),this}scale(e,i,s){return ci.makeScale(e,i,s),this.applyMatrix4(ci),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const i=[];for(let s=0,l=e.length;s<l;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new an(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Qn.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Z,1/0);return}if(e){const s=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];Ro.setFromBufferAttribute(h),this.morphTargetsRelative?(pn.addVectors(Qn.min,Ro.min),Qn.expandByPoint(pn),pn.addVectors(Qn.max,Ro.max),Qn.expandByPoint(pn)):(Qn.expandByPoint(Ro.min),Qn.expandByPoint(Ro.max))}Qn.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)pn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(pn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)pn.fromBufferAttribute(h,p),m&&(ls.fromBufferAttribute(e,p),pn.add(ls)),l=Math.max(l,s.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.array,l=i.position.array,c=i.normal.array,d=i.uv.array,h=l.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*h),4));const m=this.getAttribute("tangent").array,p=[],g=[];for(let O=0;O<h;O++)p[O]=new Z,g[O]=new Z;const S=new Z,y=new Z,x=new Z,T=new Te,R=new Te,M=new Te,v=new Z,z=new Z;function w(O,ft,ut){S.fromArray(l,O*3),y.fromArray(l,ft*3),x.fromArray(l,ut*3),T.fromArray(d,O*2),R.fromArray(d,ft*2),M.fromArray(d,ut*2),y.sub(S),x.sub(S),R.sub(T),M.sub(T);const gt=1/(R.x*M.y-M.x*R.y);isFinite(gt)&&(v.copy(y).multiplyScalar(M.y).addScaledVector(x,-R.y).multiplyScalar(gt),z.copy(x).multiplyScalar(R.x).addScaledVector(y,-M.x).multiplyScalar(gt),p[O].add(v),p[ft].add(v),p[ut].add(v),g[O].add(z),g[ft].add(z),g[ut].add(z))}let D=this.groups;D.length===0&&(D=[{start:0,count:s.length}]);for(let O=0,ft=D.length;O<ft;++O){const ut=D[O],gt=ut.start,V=ut.count;for(let at=gt,I=gt+V;at<I;at+=3)w(s[at+0],s[at+1],s[at+2])}const P=new Z,H=new Z,B=new Z,$=new Z;function C(O){B.fromArray(c,O*3),$.copy(B);const ft=p[O];P.copy(ft),P.sub(B.multiplyScalar(B.dot(ft))).normalize(),H.crossVectors($,ft);const gt=H.dot(g[O])<0?-1:1;m[O*4]=P.x,m[O*4+1]=P.y,m[O*4+2]=P.z,m[O*4+3]=gt}for(let O=0,ft=D.length;O<ft;++O){const ut=D[O],gt=ut.start,V=ut.count;for(let at=gt,I=gt+V;at<I;at+=3)C(s[at+0]),C(s[at+1]),C(s[at+2])}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,x=s.count;y<x;y++)s.setXYZ(y,0,0,0);const l=new Z,c=new Z,d=new Z,h=new Z,m=new Z,p=new Z,g=new Z,S=new Z;if(e)for(let y=0,x=e.count;y<x;y+=3){const T=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,M),g.subVectors(d,c),S.subVectors(l,c),g.cross(S),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),h.add(g),m.add(g),p.add(g),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(R,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,x=i.count;y<x;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),g.subVectors(d,c),S.subVectors(l,c),g.cross(S),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)pn.fromBufferAttribute(e,i),pn.normalize(),e.setXYZ(i,pn.x,pn.y,pn.z)}toNonIndexed(){function e(h,m){const p=h.array,g=h.itemSize,S=h.normalized,y=new p.constructor(m.length*g);let x=0,T=0;for(let R=0,M=m.length;R<M;R++){h.isInterleavedBufferAttribute?x=m[R]*h.data.stride+h.offset:x=m[R]*g;for(let v=0;v<g;v++)y[T++]=p[x++]}return new Di(y,g,S)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new di,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,S=p.length;g<S;g++){const y=p[g],x=e(y,s);m.push(x)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let S=0,y=p.length;S<y;S++){const x=p[S];g.push(x.toJSON(e.data))}g.length>0&&(l[m]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const c=e.morphAttributes;for(const p in c){const g=[],S=c[p];for(let y=0,x=S.length;y<x;y++)g.push(S[y].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,g=d.length;p<g;p++){const S=d[p];this.addGroup(S.start,S.count,S.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const E_=new en,lr=new y0,tu=new xu,T_=new Z,us=new Z,cs=new Z,fs=new Z,oh=new Z,eu=new Z,nu=new Te,iu=new Te,au=new Te,b_=new Z,A_=new Z,R_=new Z,ru=new Z,su=new Z;class tn extends nn{constructor(e=new di,i=new Dh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){eu.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],S=c[m];g!==0&&(oh.fromBufferAttribute(S,e),d?eu.addScaledVector(oh,g):eu.addScaledVector(oh.sub(i),g))}i.add(eu)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),tu.copy(s.boundingSphere),tu.applyMatrix4(c),lr.copy(e.ray).recast(e.near),!(tu.containsPoint(lr.origin)===!1&&(lr.intersectSphere(tu,T_)===null||lr.origin.distanceToSquared(T_)>(e.far-e.near)**2))&&(E_.copy(c).invert(),lr.copy(e.ray).applyMatrix4(E_),!(s.boundingBox!==null&&lr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,lr)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,S=c.attributes.normal,y=c.groups,x=c.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,R=y.length;T<R;T++){const M=y[T],v=d[M.materialIndex],z=Math.max(M.start,x.start),w=Math.min(h.count,Math.min(M.start+M.count,x.start+x.count));for(let D=z,P=w;D<P;D+=3){const H=h.getX(D),B=h.getX(D+1),$=h.getX(D+2);l=ou(this,v,e,s,p,g,S,H,B,$),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,x.start),R=Math.min(h.count,x.start+x.count);for(let M=T,v=R;M<v;M+=3){const z=h.getX(M),w=h.getX(M+1),D=h.getX(M+2);l=ou(this,d,e,s,p,g,S,z,w,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,R=y.length;T<R;T++){const M=y[T],v=d[M.materialIndex],z=Math.max(M.start,x.start),w=Math.min(m.count,Math.min(M.start+M.count,x.start+x.count));for(let D=z,P=w;D<P;D+=3){const H=D,B=D+1,$=D+2;l=ou(this,v,e,s,p,g,S,H,B,$),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,x.start),R=Math.min(m.count,x.start+x.count);for(let M=T,v=R;M<v;M+=3){const z=M,w=M+1,D=M+2;l=ou(this,d,e,s,p,g,S,z,w,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function mM(o,e,i,s,l,c,d,h){let m;if(e.side===Gn?m=s.intersectTriangle(d,c,l,!0,h):m=s.intersectTriangle(l,c,d,e.side===Va,h),m===null)return null;su.copy(h),su.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(su);return p<i.near||p>i.far?null:{distance:p,point:su.clone(),object:o}}function ou(o,e,i,s,l,c,d,h,m,p){o.getVertexPosition(h,us),o.getVertexPosition(m,cs),o.getVertexPosition(p,fs);const g=mM(o,e,i,s,us,cs,fs,ru);if(g){l&&(nu.fromBufferAttribute(l,h),iu.fromBufferAttribute(l,m),au.fromBufferAttribute(l,p),g.uv=Mi.getInterpolation(ru,us,cs,fs,nu,iu,au,new Te)),c&&(nu.fromBufferAttribute(c,h),iu.fromBufferAttribute(c,m),au.fromBufferAttribute(c,p),g.uv1=Mi.getInterpolation(ru,us,cs,fs,nu,iu,au,new Te),g.uv2=g.uv1),d&&(b_.fromBufferAttribute(d,h),A_.fromBufferAttribute(d,m),R_.fromBufferAttribute(d,p),g.normal=Mi.getInterpolation(ru,us,cs,fs,b_,A_,R_,new Z),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const S={a:h,b:m,c:p,normal:new Z,materialIndex:0};Mi.getNormal(us,cs,fs,S.normal),g.face=S}return g}class Jn extends di{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],p=[],g=[],S=[];let y=0,x=0;T("z","y","x",-1,-1,s,i,e,d,c,0),T("z","y","x",1,-1,s,i,-e,d,c,1),T("x","z","y",1,1,e,s,i,l,d,2),T("x","z","y",1,-1,e,s,-i,l,d,3),T("x","y","z",1,-1,e,i,s,l,c,4),T("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(g,3)),this.setAttribute("uv",new an(S,2));function T(R,M,v,z,w,D,P,H,B,$,C){const O=D/B,ft=P/$,ut=D/2,gt=P/2,V=H/2,at=B+1,I=$+1;let W=0,st=0;const ht=new Z;for(let ot=0;ot<I;ot++){const E=ot*ft-gt;for(let N=0;N<at;N++){const J=N*O-ut;ht[R]=J*z,ht[M]=E*w,ht[v]=V,p.push(ht.x,ht.y,ht.z),ht[R]=0,ht[M]=0,ht[v]=H>0?1:-1,g.push(ht.x,ht.y,ht.z),S.push(N/B),S.push(1-ot/$),W+=1}}for(let ot=0;ot<$;ot++)for(let E=0;E<B;E++){const N=y+E+at*ot,J=y+E+at*(ot+1),lt=y+(E+1)+at*(ot+1),_t=y+(E+1)+at*ot;m.push(N,J,_t),m.push(J,lt,_t),st+=6}h.addGroup(x,st,C),x+=st,y+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xs(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Ln(o){const e={};for(let i=0;i<o.length;i++){const s=xs(o[i]);for(const l in s)e[l]=s[l]}return e}function gM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function b0(o){return o.getRenderTarget()===null?o.outputColorSpace:Ue.workingColorSpace}const _M={clone:xs,merge:Ln};var vM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sr extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vM,this.fragmentShader=SM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=gM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class A0 extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=na}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class $n extends A0{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=vu*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vu*2*Math.atan(Math.tan(Wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Wf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const hs=-90,ds=1;class yM extends nn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new $n(hs,ds,e,i);l.layers=this.layers,this.add(l);const c=new $n(hs,ds,e,i);c.layers=this.layers,this.add(c);const d=new $n(hs,ds,e,i);d.layers=this.layers,this.add(d);const h=new $n(hs,ds,e,i);h.layers=this.layers,this.add(h);const m=new $n(hs,ds,e,i);m.layers=this.layers,this.add(m);const p=new $n(hs,ds,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,m]=i;for(const p of i)this.remove(p);if(e===na)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===_u)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,m,p,g]=this.children,S=e.getRenderTarget(),y=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(S,y,x),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class R0 extends ti{constructor(e,i,s,l,c,d,h,m,p,g){e=e!==void 0?e:[],i=i!==void 0?i:Ss,super(e,i,s,l,c,d,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MM extends _r{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];i.encoding!==void 0&&(wo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gr?Mn:hi),this.texture=new R0(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:fi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Jn(5,5,5),c=new Sr({name:"CubemapFromEquirect",uniforms:xs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Gn,blending:Fa});c.uniforms.tEquirect.value=i;const d=new tn(l,c),h=i.minFilter;return i.minFilter===Lo&&(i.minFilter=fi),new yM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}const lh=new Z,xM=new Z,EM=new ue;class cr{constructor(e=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=lh.subVectors(s,i).cross(xM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(lh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||EM.getNormalMatrix(e),l=this.coplanarPoint(lh).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ur=new xu,lu=new Z;class Uh{constructor(e=new cr,i=new cr,s=new cr,l=new cr,c=new cr,d=new cr){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=na){const s=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],m=l[3],p=l[4],g=l[5],S=l[6],y=l[7],x=l[8],T=l[9],R=l[10],M=l[11],v=l[12],z=l[13],w=l[14],D=l[15];if(s[0].setComponents(m-c,y-p,M-x,D-v).normalize(),s[1].setComponents(m+c,y+p,M+x,D+v).normalize(),s[2].setComponents(m+d,y+g,M+T,D+z).normalize(),s[3].setComponents(m-d,y-g,M-T,D-z).normalize(),s[4].setComponents(m-h,y-S,M-R,D-w).normalize(),i===na)s[5].setComponents(m+h,y+S,M+R,D+w).normalize();else if(i===_u)s[5].setComponents(h,S,R,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(lu.x=l.normal.x>0?e.max.x:e.min.x,lu.y=l.normal.y>0?e.max.y:e.min.y,lu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(lu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function C0(){let o=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function TM(o,e){const i=e.isWebGL2,s=new WeakMap;function l(p,g){const S=p.array,y=p.usage,x=o.createBuffer();o.bindBuffer(g,x),o.bufferData(g,S,y),p.onUploadCallback();let T;if(S instanceof Float32Array)T=o.FLOAT;else if(S instanceof Uint16Array)if(p.isFloat16BufferAttribute)if(i)T=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else T=o.UNSIGNED_SHORT;else if(S instanceof Int16Array)T=o.SHORT;else if(S instanceof Uint32Array)T=o.UNSIGNED_INT;else if(S instanceof Int32Array)T=o.INT;else if(S instanceof Int8Array)T=o.BYTE;else if(S instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(S instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+S);return{buffer:x,type:T,bytesPerElement:S.BYTES_PER_ELEMENT,version:p.version}}function c(p,g,S){const y=g.array,x=g.updateRange;o.bindBuffer(S,p),x.count===-1?o.bufferSubData(S,0,y):(i?o.bufferSubData(S,x.offset*y.BYTES_PER_ELEMENT,y,x.offset,x.count):o.bufferSubData(S,x.offset*y.BYTES_PER_ELEMENT,y.subarray(x.offset,x.offset+x.count)),x.count=-1),g.onUploadCallback()}function d(p){return p.isInterleavedBufferAttribute&&(p=p.data),s.get(p)}function h(p){p.isInterleavedBufferAttribute&&(p=p.data);const g=s.get(p);g&&(o.deleteBuffer(g.buffer),s.delete(p))}function m(p,g){if(p.isGLBufferAttribute){const y=s.get(p);(!y||y.version<p.version)&&s.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}p.isInterleavedBufferAttribute&&(p=p.data);const S=s.get(p);S===void 0?s.set(p,l(p,g)):S.version<p.version&&(c(S.buffer,p,g),S.version=p.version)}return{get:d,remove:h,update:m}}class Tu extends di{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,g=m+1,S=e/h,y=i/m,x=[],T=[],R=[],M=[];for(let v=0;v<g;v++){const z=v*y-d;for(let w=0;w<p;w++){const D=w*S-c;T.push(D,-z,0),R.push(0,0,1),M.push(w/h),M.push(1-v/m)}}for(let v=0;v<m;v++)for(let z=0;z<h;z++){const w=z+p*v,D=z+p*(v+1),P=z+1+p*(v+1),H=z+1+p*v;x.push(w,D,H),x.push(D,P,H)}this.setIndex(x),this.setAttribute("position",new an(T,3)),this.setAttribute("normal",new an(R,3)),this.setAttribute("uv",new an(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.width,e.height,e.widthSegments,e.heightSegments)}}var bM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AM=`#ifdef USE_ALPHAHASH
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
#endif`,RM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wM=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,LM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DM=`#ifdef USE_AOMAP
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
#endif`,UM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PM=`#ifdef USE_IRIDESCENCE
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
#endif`,BM=`#ifdef USE_BUMPMAP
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
#endif`,IM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,XM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,kM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qM=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,YM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,jM=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ZM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$M="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ex=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,gx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,xx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Ex=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,wx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ix=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,rE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,cE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fE=`#ifdef USE_SKINNING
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
#endif`,hE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mE=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gE=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_E=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ME=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EE=`uniform sampler2D t2D;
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
}`,TE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CE=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,wE=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,LE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,DE=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OE=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,PE=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,BE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,IE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,FE=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,HE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,GE=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,VE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,XE=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,WE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,kE=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,YE=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jE=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,ZE=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,KE=`uniform float size;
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
}`,QE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,JE=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,$E=`uniform vec3 color;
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
}`,tT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,eT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,se={alphahash_fragment:bM,alphahash_pars_fragment:AM,alphamap_fragment:RM,alphamap_pars_fragment:CM,alphatest_fragment:wM,alphatest_pars_fragment:LM,aomap_fragment:DM,aomap_pars_fragment:UM,begin_vertex:NM,beginnormal_vertex:OM,bsdfs:zM,iridescence_fragment:PM,bumpmap_pars_fragment:BM,clipping_planes_fragment:IM,clipping_planes_pars_fragment:FM,clipping_planes_pars_vertex:HM,clipping_planes_vertex:GM,color_fragment:VM,color_pars_fragment:XM,color_pars_vertex:WM,color_vertex:kM,common:qM,cube_uv_reflection_fragment:YM,defaultnormal_vertex:jM,displacementmap_pars_vertex:ZM,displacementmap_vertex:KM,emissivemap_fragment:QM,emissivemap_pars_fragment:JM,colorspace_fragment:$M,colorspace_pars_fragment:tx,envmap_fragment:ex,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:ax,envmap_physical_pars_fragment:gx,envmap_vertex:rx,fog_vertex:sx,fog_pars_vertex:ox,fog_fragment:lx,fog_pars_fragment:ux,gradientmap_pars_fragment:cx,lightmap_fragment:fx,lightmap_pars_fragment:hx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:_x,lights_toon_pars_fragment:vx,lights_phong_fragment:Sx,lights_phong_pars_fragment:yx,lights_physical_fragment:Mx,lights_physical_pars_fragment:xx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:bx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:wx,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Ux,map_particle_pars_fragment:Nx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:zx,morphcolor_vertex:Px,morphnormal_vertex:Bx,morphtarget_pars_vertex:Ix,morphtarget_vertex:Fx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Xx,normal_vertex:Wx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Zx,opaque_fragment:Kx,packing:Qx,premultiplied_alpha_fragment:Jx,project_vertex:$x,dithering_fragment:tE,dithering_pars_fragment:eE,roughnessmap_fragment:nE,roughnessmap_pars_fragment:iE,shadowmap_pars_fragment:aE,shadowmap_pars_vertex:rE,shadowmap_vertex:sE,shadowmask_pars_fragment:oE,skinbase_vertex:lE,skinning_pars_vertex:uE,skinning_vertex:cE,skinnormal_vertex:fE,specularmap_fragment:hE,specularmap_pars_fragment:dE,tonemapping_fragment:pE,tonemapping_pars_fragment:mE,transmission_fragment:gE,transmission_pars_fragment:_E,uv_pars_fragment:vE,uv_pars_vertex:SE,uv_vertex:yE,worldpos_vertex:ME,background_vert:xE,background_frag:EE,backgroundCube_vert:TE,backgroundCube_frag:bE,cube_vert:AE,cube_frag:RE,depth_vert:CE,depth_frag:wE,distanceRGBA_vert:LE,distanceRGBA_frag:DE,equirect_vert:UE,equirect_frag:NE,linedashed_vert:OE,linedashed_frag:zE,meshbasic_vert:PE,meshbasic_frag:BE,meshlambert_vert:IE,meshlambert_frag:FE,meshmatcap_vert:HE,meshmatcap_frag:GE,meshnormal_vert:VE,meshnormal_frag:XE,meshphong_vert:WE,meshphong_frag:kE,meshphysical_vert:qE,meshphysical_frag:YE,meshtoon_vert:jE,meshtoon_frag:ZE,points_vert:KE,points_frag:QE,shadow_vert:JE,shadow_frag:$E,sprite_vert:tT,sprite_frag:eT},Rt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Li={basic:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ge(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ge(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ln([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ln([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ln([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ln([Rt.lights,Rt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Li.physical={uniforms:Ln([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const uu={r:0,b:0,g:0};function nT(o,e,i,s,l,c,d){const h=new ge(0);let m=c===!0?0:1,p,g,S=null,y=0,x=null;function T(M,v){let z=!1,w=v.isScene===!0?v.background:null;w&&w.isTexture&&(w=(v.backgroundBlurriness>0?i:e).get(w)),w===null?R(h,m):w&&w.isColor&&(R(w,1),z=!0);const D=o.xr.getEnvironmentBlendMode();D==="additive"?s.buffers.color.setClear(0,0,0,1,d):D==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||z)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),w&&(w.isCubeTexture||w.mapping===yu)?(g===void 0&&(g=new tn(new Jn(1,1,1),new Sr({name:"BackgroundCubeMaterial",uniforms:xs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(P,H,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),g.material.uniforms.envMap.value=w,g.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(w.colorSpace)!==Ie,(S!==w||y!==w.version||x!==o.toneMapping)&&(g.material.needsUpdate=!0,S=w,y=w.version,x=o.toneMapping),g.layers.enableAll(),M.unshift(g,g.geometry,g.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new tn(new Tu(2,2),new Sr({name:"BackgroundMaterial",uniforms:xs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.toneMapped=Ue.getTransfer(w.colorSpace)!==Ie,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(S!==w||y!==w.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,S=w,y=w.version,x=o.toneMapping),p.layers.enableAll(),M.unshift(p,p.geometry,p.material,0,0,null))}function R(M,v){M.getRGB(uu,b0(o)),s.buffers.color.setClear(uu.r,uu.g,uu.b,v,d)}return{getClearColor:function(){return h},setClearColor:function(M,v=1){h.set(M),m=v,R(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(M){m=M,R(h,m)},render:T}}function iT(o,e,i,s){const l=o.getParameter(o.MAX_VERTEX_ATTRIBS),c=s.isWebGL2?null:e.get("OES_vertex_array_object"),d=s.isWebGL2||c!==null,h={},m=M(null);let p=m,g=!1;function S(V,at,I,W,st){let ht=!1;if(d){const ot=R(W,I,at);p!==ot&&(p=ot,x(p.object)),ht=v(V,W,I,st),ht&&z(V,W,I,st)}else{const ot=at.wireframe===!0;(p.geometry!==W.id||p.program!==I.id||p.wireframe!==ot)&&(p.geometry=W.id,p.program=I.id,p.wireframe=ot,ht=!0)}st!==null&&i.update(st,o.ELEMENT_ARRAY_BUFFER),(ht||g)&&(g=!1,$(V,at,I,W),st!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i.get(st).buffer))}function y(){return s.isWebGL2?o.createVertexArray():c.createVertexArrayOES()}function x(V){return s.isWebGL2?o.bindVertexArray(V):c.bindVertexArrayOES(V)}function T(V){return s.isWebGL2?o.deleteVertexArray(V):c.deleteVertexArrayOES(V)}function R(V,at,I){const W=I.wireframe===!0;let st=h[V.id];st===void 0&&(st={},h[V.id]=st);let ht=st[at.id];ht===void 0&&(ht={},st[at.id]=ht);let ot=ht[W];return ot===void 0&&(ot=M(y()),ht[W]=ot),ot}function M(V){const at=[],I=[],W=[];for(let st=0;st<l;st++)at[st]=0,I[st]=0,W[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:at,enabledAttributes:I,attributeDivisors:W,object:V,attributes:{},index:null}}function v(V,at,I,W){const st=p.attributes,ht=at.attributes;let ot=0;const E=I.getAttributes();for(const N in E)if(E[N].location>=0){const lt=st[N];let _t=ht[N];if(_t===void 0&&(N==="instanceMatrix"&&V.instanceMatrix&&(_t=V.instanceMatrix),N==="instanceColor"&&V.instanceColor&&(_t=V.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;ot++}return p.attributesNum!==ot||p.index!==W}function z(V,at,I,W){const st={},ht=at.attributes;let ot=0;const E=I.getAttributes();for(const N in E)if(E[N].location>=0){let lt=ht[N];lt===void 0&&(N==="instanceMatrix"&&V.instanceMatrix&&(lt=V.instanceMatrix),N==="instanceColor"&&V.instanceColor&&(lt=V.instanceColor));const _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),st[N]=_t,ot++}p.attributes=st,p.attributesNum=ot,p.index=W}function w(){const V=p.newAttributes;for(let at=0,I=V.length;at<I;at++)V[at]=0}function D(V){P(V,0)}function P(V,at){const I=p.newAttributes,W=p.enabledAttributes,st=p.attributeDivisors;I[V]=1,W[V]===0&&(o.enableVertexAttribArray(V),W[V]=1),st[V]!==at&&((s.isWebGL2?o:e.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](V,at),st[V]=at)}function H(){const V=p.newAttributes,at=p.enabledAttributes;for(let I=0,W=at.length;I<W;I++)at[I]!==V[I]&&(o.disableVertexAttribArray(I),at[I]=0)}function B(V,at,I,W,st,ht,ot){ot===!0?o.vertexAttribIPointer(V,at,I,st,ht):o.vertexAttribPointer(V,at,I,W,st,ht)}function $(V,at,I,W){if(s.isWebGL2===!1&&(V.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;w();const st=W.attributes,ht=I.getAttributes(),ot=at.defaultAttributeValues;for(const E in ht){const N=ht[E];if(N.location>=0){let J=st[E];if(J===void 0&&(E==="instanceMatrix"&&V.instanceMatrix&&(J=V.instanceMatrix),E==="instanceColor"&&V.instanceColor&&(J=V.instanceColor)),J!==void 0){const lt=J.normalized,_t=J.itemSize,xt=i.get(J);if(xt===void 0)continue;const Ct=xt.buffer,Ut=xt.type,Ot=xt.bytesPerElement,xe=s.isWebGL2===!0&&(Ut===o.INT||Ut===o.UNSIGNED_INT||J.gpuType===l0);if(J.isInterleavedBufferAttribute){const $t=J.data,Q=$t.stride,un=J.offset;if($t.isInstancedInterleavedBuffer){for(let Bt=0;Bt<N.locationSize;Bt++)P(N.location+Bt,$t.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$t.meshPerAttribute*$t.count)}else for(let Bt=0;Bt<N.locationSize;Bt++)D(N.location+Bt);o.bindBuffer(o.ARRAY_BUFFER,Ct);for(let Bt=0;Bt<N.locationSize;Bt++)B(N.location+Bt,_t/N.locationSize,Ut,lt,Q*Ot,(un+_t/N.locationSize*Bt)*Ot,xe)}else{if(J.isInstancedBufferAttribute){for(let $t=0;$t<N.locationSize;$t++)P(N.location+$t,J.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $t=0;$t<N.locationSize;$t++)D(N.location+$t);o.bindBuffer(o.ARRAY_BUFFER,Ct);for(let $t=0;$t<N.locationSize;$t++)B(N.location+$t,_t/N.locationSize,Ut,lt,_t*Ot,_t/N.locationSize*$t*Ot,xe)}}else if(ot!==void 0){const lt=ot[E];if(lt!==void 0)switch(lt.length){case 2:o.vertexAttrib2fv(N.location,lt);break;case 3:o.vertexAttrib3fv(N.location,lt);break;case 4:o.vertexAttrib4fv(N.location,lt);break;default:o.vertexAttrib1fv(N.location,lt)}}}}H()}function C(){ut();for(const V in h){const at=h[V];for(const I in at){const W=at[I];for(const st in W)T(W[st].object),delete W[st];delete at[I]}delete h[V]}}function O(V){if(h[V.id]===void 0)return;const at=h[V.id];for(const I in at){const W=at[I];for(const st in W)T(W[st].object),delete W[st];delete at[I]}delete h[V.id]}function ft(V){for(const at in h){const I=h[at];if(I[V.id]===void 0)continue;const W=I[V.id];for(const st in W)T(W[st].object),delete W[st];delete I[V.id]}}function ut(){gt(),g=!0,p!==m&&(p=m,x(p.object))}function gt(){m.geometry=null,m.program=null,m.wireframe=!1}return{setup:S,reset:ut,resetDefaultState:gt,dispose:C,releaseStatesOfGeometry:O,releaseStatesOfProgram:ft,initAttributes:w,enableAttribute:D,disableUnusedAttributes:H}}function aT(o,e,i,s){const l=s.isWebGL2;let c;function d(p){c=p}function h(p,g){o.drawArrays(c,p,g),i.update(g,c,1)}function m(p,g,S){if(S===0)return;let y,x;if(l)y=o,x="drawArraysInstanced";else if(y=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",y===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[x](c,p,g,S),i.update(g,c,S)}this.setMode=d,this.render=h,this.renderInstances=m}function rT(o,e,i){let s;function l(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const d=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let h=i.precision!==void 0?i.precision:"highp";const m=c(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const p=d||e.has("WEBGL_draw_buffers"),g=i.logarithmicDepthBuffer===!0,S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),y=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_TEXTURE_SIZE),T=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),R=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),v=o.getParameter(o.MAX_VARYING_VECTORS),z=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),w=y>0,D=d||e.has("OES_texture_float"),P=w&&D,H=d?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:d,drawBuffers:p,getMaxAnisotropy:l,getMaxPrecision:c,precision:h,logarithmicDepthBuffer:g,maxTextures:S,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:T,maxAttributes:R,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:z,vertexTextures:w,floatFragmentTextures:D,floatVertexTextures:P,maxSamples:H}}function sT(o){const e=this;let i=null,s=0,l=!1,c=!1;const d=new cr,h=new ue,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,y){const x=S.length!==0||y||s!==0||l;return l=y,s=S.length,x},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,y){i=g(S,y,0)},this.setState=function(S,y,x){const T=S.clippingPlanes,R=S.clipIntersection,M=S.clipShadows,v=o.get(S);if(!l||T===null||T.length===0||c&&!M)c?g(null):p();else{const z=c?0:s,w=z*4;let D=v.clippingState||null;m.value=D,D=g(T,y,w,x);for(let P=0;P!==w;++P)D[P]=i[P];v.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(S,y,x,T){const R=S!==null?S.length:0;let M=null;if(R!==0){if(M=m.value,T!==!0||M===null){const v=x+R*4,z=y.matrixWorldInverse;h.getNormalMatrix(z),(M===null||M.length<v)&&(M=new Float32Array(v));for(let w=0,D=x;w!==R;++w,D+=4)d.copy(S[w]).applyMatrix4(z,h),d.normal.toArray(M,D),M[D+3]=d.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function oT(o){let e=new WeakMap;function i(d,h){return h===yh?d.mapping=Ss:h===Mh&&(d.mapping=ys),d}function s(d){if(d&&d.isTexture&&d.isRenderTargetTexture===!1){const h=d.mapping;if(h===yh||h===Mh)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const p=new MM(m.height/2);return p.fromEquirectangularTexture(o,d),e.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class w0 extends A0{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,d=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ms=4,C_=[.125,.215,.35,.446,.526,.582],dr=20,uh=new w0,w_=new ge;let ch=null,fh=0,hh=0;const fr=(1+Math.sqrt(5))/2,ps=1/fr,L_=[new Z(1,1,1),new Z(-1,1,1),new Z(1,1,-1),new Z(-1,1,-1),new Z(0,fr,ps),new Z(0,fr,-ps),new Z(ps,0,fr),new Z(-ps,0,fr),new Z(fr,ps,0),new Z(-fr,ps,0)];class D_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){ch=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,fh,hh),e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ss||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel();const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Do,format:Ei,colorSpace:ia,depthBuffer:!1},l=U_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U_(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lT(c)),this._blurMaterial=uT(c,e,i)}return l}_compileMaterial(e){const i=new tn(this._lodPlanes[0],e);this._renderer.compile(i,uh)}_sceneToCubeUV(e,i,s,l){const h=new $n(90,1,i,s),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,S=g.autoClear,y=g.toneMapping;g.getClearColor(w_),g.toneMapping=Ha,g.autoClear=!1;const x=new Dh({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),T=new tn(new Jn,x);let R=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,R=!0):(x.color.copy(w_),R=!0);for(let v=0;v<6;v++){const z=v%3;z===0?(h.up.set(0,m[v],0),h.lookAt(p[v],0,0)):z===1?(h.up.set(0,0,m[v]),h.lookAt(0,p[v],0)):(h.up.set(0,m[v],0),h.lookAt(0,0,p[v]));const w=this._cubeSize;cu(l,z*w,v>2?w:0,w,w),g.setRenderTarget(l),R&&g.render(T,h),g.render(e,h)}T.geometry.dispose(),T.material.dispose(),g.toneMapping=y,g.autoClear=S,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Ss||e.mapping===ys;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=O_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new tn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;cu(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,uh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=L_[(l-1)%L_.length];this._blur(e,l-1,l,c,d)}i.autoClear=s}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,S=new tn(this._lodPlanes[l],p),y=p.uniforms,x=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*dr-1),R=c/T,M=isFinite(c)?1+Math.floor(g*R):dr;M>dr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${dr}`);const v=[];let z=0;for(let B=0;B<dr;++B){const $=B/R,C=Math.exp(-$*$/2);v.push(C),B===0?z+=C:B<M&&(z+=2*C)}for(let B=0;B<v.length;B++)v[B]=v[B]/z;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=v,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:w}=this;y.dTheta.value=T,y.mipInt.value=w-s;const D=this._sizeLods[l],P=3*D*(l>w-ms?l-w+ms:0),H=4*(this._cubeSize-D);cu(i,P,H,3*D,2*D),m.setRenderTarget(i),m.render(S,uh)}}function lT(o){const e=[],i=[],s=[];let l=o;const c=o-ms+1+C_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>o-ms?m=C_[d-o+ms-1]:d===0&&(m=0),s.push(m);const p=1/(h-2),g=-p,S=1+p,y=[g,g,S,g,S,S,g,g,S,S,g,S],x=6,T=6,R=3,M=2,v=1,z=new Float32Array(R*T*x),w=new Float32Array(M*T*x),D=new Float32Array(v*T*x);for(let H=0;H<x;H++){const B=H%3*2/3-1,$=H>2?0:-1,C=[B,$,0,B+2/3,$,0,B+2/3,$+1,0,B,$,0,B+2/3,$+1,0,B,$+1,0];z.set(C,R*T*H),w.set(y,M*T*H);const O=[H,H,H,H,H,H];D.set(O,v*T*H)}const P=new di;P.setAttribute("position",new Di(z,R)),P.setAttribute("uv",new Di(w,M)),P.setAttribute("faceIndex",new Di(D,v)),e.push(P),l>ms&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function U_(o,e,i){const s=new _r(o,e,i);return s.texture.mapping=yu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function cu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function uT(o,e,i){const s=new Float32Array(dr),l=new Z(0,1,0);return new Sr({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function N_(){return new Sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function O_(){return new Sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function cT(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,p=m===yh||m===Mh,g=m===Ss||m===ys;if(p||g)if(h.isRenderTargetTexture&&h.needsPMREMUpdate===!0){h.needsPMREMUpdate=!1;let S=e.get(h);return i===null&&(i=new D_(o)),S=p?i.fromEquirectangular(h,S):i.fromCubemap(h,S),e.set(h,S),S.texture}else{if(e.has(h))return e.get(h).texture;{const S=h.image;if(p&&S&&S.height>0||g&&S&&l(S)){i===null&&(i=new D_(o));const y=p?i.fromEquirectangular(h):i.fromCubemap(h);return e.set(h,y),h.addEventListener("dispose",c),y.texture}else return null}}}return h}function l(h){let m=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fT(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(s){s.isWebGL2?i("EXT_color_buffer_float"):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(s){const l=i(s);return l===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function hT(o,e,i,s){const l={},c=new WeakMap;function d(S){const y=S.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);for(const T in y.morphAttributes){const R=y.morphAttributes[T];for(let M=0,v=R.length;M<v;M++)e.remove(R[M])}y.removeEventListener("dispose",d),delete l[y.id];const x=c.get(y);x&&(e.remove(x),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(S,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function m(S){const y=S.attributes;for(const T in y)e.update(y[T],o.ARRAY_BUFFER);const x=S.morphAttributes;for(const T in x){const R=x[T];for(let M=0,v=R.length;M<v;M++)e.update(R[M],o.ARRAY_BUFFER)}}function p(S){const y=[],x=S.index,T=S.attributes.position;let R=0;if(x!==null){const z=x.array;R=x.version;for(let w=0,D=z.length;w<D;w+=3){const P=z[w+0],H=z[w+1],B=z[w+2];y.push(P,H,H,B,B,P)}}else if(T!==void 0){const z=T.array;R=T.version;for(let w=0,D=z.length/3-1;w<D;w+=3){const P=w+0,H=w+1,B=w+2;y.push(P,H,H,B,B,P)}}else return;const M=new(g0(y)?T0:E0)(y,1);M.version=R;const v=c.get(S);v&&e.remove(v),c.set(S,M)}function g(S){const y=c.get(S);if(y){const x=S.index;x!==null&&y.version<x.version&&p(S)}else p(S);return c.get(S)}return{get:h,update:m,getWireframeAttribute:g}}function dT(o,e,i,s){const l=s.isWebGL2;let c;function d(y){c=y}let h,m;function p(y){h=y.type,m=y.bytesPerElement}function g(y,x){o.drawElements(c,x,h,y*m),i.update(x,c,1)}function S(y,x,T){if(T===0)return;let R,M;if(l)R=o,M="drawElementsInstanced";else if(R=e.get("ANGLE_instanced_arrays"),M="drawElementsInstancedANGLE",R===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}R[M](c,x,h,y*m,T),i.update(x,c,T)}this.setMode=d,this.setIndex=p,this.render=g,this.renderInstances=S}function pT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function mT(o,e){return o[0]-e[0]}function gT(o,e){return Math.abs(e[1])-Math.abs(o[1])}function _T(o,e,i){const s={},l=new Float32Array(8),c=new WeakMap,d=new mn,h=[];for(let p=0;p<8;p++)h[p]=[p,0];function m(p,g,S){const y=p.morphTargetInfluences;if(e.isWebGL2===!0){const T=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,R=T!==void 0?T.length:0;let M=c.get(g);if(M===void 0||M.count!==R){let at=function(){gt.dispose(),c.delete(g),g.removeEventListener("dispose",at)};var x=at;M!==void 0&&M.texture.dispose();const w=g.morphAttributes.position!==void 0,D=g.morphAttributes.normal!==void 0,P=g.morphAttributes.color!==void 0,H=g.morphAttributes.position||[],B=g.morphAttributes.normal||[],$=g.morphAttributes.color||[];let C=0;w===!0&&(C=1),D===!0&&(C=2),P===!0&&(C=3);let O=g.attributes.position.count*C,ft=1;O>e.maxTextureSize&&(ft=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const ut=new Float32Array(O*ft*4*R),gt=new S0(ut,O,ft,R);gt.type=Ia,gt.needsUpdate=!0;const V=C*4;for(let I=0;I<R;I++){const W=H[I],st=B[I],ht=$[I],ot=O*ft*4*I;for(let E=0;E<W.count;E++){const N=E*V;w===!0&&(d.fromBufferAttribute(W,E),ut[ot+N+0]=d.x,ut[ot+N+1]=d.y,ut[ot+N+2]=d.z,ut[ot+N+3]=0),D===!0&&(d.fromBufferAttribute(st,E),ut[ot+N+4]=d.x,ut[ot+N+5]=d.y,ut[ot+N+6]=d.z,ut[ot+N+7]=0),P===!0&&(d.fromBufferAttribute(ht,E),ut[ot+N+8]=d.x,ut[ot+N+9]=d.y,ut[ot+N+10]=d.z,ut[ot+N+11]=ht.itemSize===4?d.w:1)}}M={count:R,texture:gt,size:new Te(O,ft)},c.set(g,M),g.addEventListener("dispose",at)}let v=0;for(let w=0;w<y.length;w++)v+=y[w];const z=g.morphTargetsRelative?1:1-v;S.getUniforms().setValue(o,"morphTargetBaseInfluence",z),S.getUniforms().setValue(o,"morphTargetInfluences",y),S.getUniforms().setValue(o,"morphTargetsTexture",M.texture,i),S.getUniforms().setValue(o,"morphTargetsTextureSize",M.size)}else{const T=y===void 0?0:y.length;let R=s[g.id];if(R===void 0||R.length!==T){R=[];for(let D=0;D<T;D++)R[D]=[D,0];s[g.id]=R}for(let D=0;D<T;D++){const P=R[D];P[0]=D,P[1]=y[D]}R.sort(gT);for(let D=0;D<8;D++)D<T&&R[D][1]?(h[D][0]=R[D][0],h[D][1]=R[D][1]):(h[D][0]=Number.MAX_SAFE_INTEGER,h[D][1]=0);h.sort(mT);const M=g.morphAttributes.position,v=g.morphAttributes.normal;let z=0;for(let D=0;D<8;D++){const P=h[D],H=P[0],B=P[1];H!==Number.MAX_SAFE_INTEGER&&B?(M&&g.getAttribute("morphTarget"+D)!==M[H]&&g.setAttribute("morphTarget"+D,M[H]),v&&g.getAttribute("morphNormal"+D)!==v[H]&&g.setAttribute("morphNormal"+D,v[H]),l[D]=B,z+=B):(M&&g.hasAttribute("morphTarget"+D)===!0&&g.deleteAttribute("morphTarget"+D),v&&g.hasAttribute("morphNormal"+D)===!0&&g.deleteAttribute("morphNormal"+D),l[D]=0)}const w=g.morphTargetsRelative?1:1-z;S.getUniforms().setValue(o,"morphTargetBaseInfluence",w),S.getUniforms().setValue(o,"morphTargetInfluences",l)}}return{update:m}}function vT(o,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,g=m.geometry,S=e.get(m,g);if(l.get(S)!==p&&(e.update(S),l.set(S,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return S}function d(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:d}}const L0=new ti,D0=new S0,U0=new aM,N0=new R0,z_=[],P_=[],B_=new Float32Array(16),I_=new Float32Array(9),F_=new Float32Array(4);function bs(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=z_[l];if(c===void 0&&(c=new Float32Array(l),z_[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(c,h)}return c}function on(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function ln(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function bu(o,e){let i=P_[e];i===void 0&&(i=new Int32Array(e),P_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function ST(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function yT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(on(i,e))return;o.uniform2fv(this.addr,e),ln(i,e)}}function MT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(on(i,e))return;o.uniform3fv(this.addr,e),ln(i,e)}}function xT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(on(i,e))return;o.uniform4fv(this.addr,e),ln(i,e)}}function ET(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(on(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),ln(i,e)}else{if(on(i,s))return;F_.set(s),o.uniformMatrix2fv(this.addr,!1,F_),ln(i,s)}}function TT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(on(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),ln(i,e)}else{if(on(i,s))return;I_.set(s),o.uniformMatrix3fv(this.addr,!1,I_),ln(i,s)}}function bT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(on(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),ln(i,e)}else{if(on(i,s))return;B_.set(s),o.uniformMatrix4fv(this.addr,!1,B_),ln(i,s)}}function AT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function RT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(on(i,e))return;o.uniform2iv(this.addr,e),ln(i,e)}}function CT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(on(i,e))return;o.uniform3iv(this.addr,e),ln(i,e)}}function wT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(on(i,e))return;o.uniform4iv(this.addr,e),ln(i,e)}}function LT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function DT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(on(i,e))return;o.uniform2uiv(this.addr,e),ln(i,e)}}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(on(i,e))return;o.uniform3uiv(this.addr,e),ln(i,e)}}function NT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(on(i,e))return;o.uniform4uiv(this.addr,e),ln(i,e)}}function OT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2D(e||L0,l)}function zT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||U0,l)}function PT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||N0,l)}function BT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||D0,l)}function IT(o){switch(o){case 5126:return ST;case 35664:return yT;case 35665:return MT;case 35666:return xT;case 35674:return ET;case 35675:return TT;case 35676:return bT;case 5124:case 35670:return AT;case 35667:case 35671:return RT;case 35668:case 35672:return CT;case 35669:case 35673:return wT;case 5125:return LT;case 36294:return DT;case 36295:return UT;case 36296:return NT;case 35678:case 36198:case 36298:case 36306:case 35682:return OT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return PT;case 36289:case 36303:case 36311:case 36292:return BT}}function FT(o,e){o.uniform1fv(this.addr,e)}function HT(o,e){const i=bs(e,this.size,2);o.uniform2fv(this.addr,i)}function GT(o,e){const i=bs(e,this.size,3);o.uniform3fv(this.addr,i)}function VT(o,e){const i=bs(e,this.size,4);o.uniform4fv(this.addr,i)}function XT(o,e){const i=bs(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function WT(o,e){const i=bs(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function kT(o,e){const i=bs(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function qT(o,e){o.uniform1iv(this.addr,e)}function YT(o,e){o.uniform2iv(this.addr,e)}function jT(o,e){o.uniform3iv(this.addr,e)}function ZT(o,e){o.uniform4iv(this.addr,e)}function KT(o,e){o.uniform1uiv(this.addr,e)}function QT(o,e){o.uniform2uiv(this.addr,e)}function JT(o,e){o.uniform3uiv(this.addr,e)}function $T(o,e){o.uniform4uiv(this.addr,e)}function tb(o,e,i){const s=this.cache,l=e.length,c=bu(i,l);on(s,c)||(o.uniform1iv(this.addr,c),ln(s,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||L0,c[d])}function eb(o,e,i){const s=this.cache,l=e.length,c=bu(i,l);on(s,c)||(o.uniform1iv(this.addr,c),ln(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||U0,c[d])}function nb(o,e,i){const s=this.cache,l=e.length,c=bu(i,l);on(s,c)||(o.uniform1iv(this.addr,c),ln(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||N0,c[d])}function ib(o,e,i){const s=this.cache,l=e.length,c=bu(i,l);on(s,c)||(o.uniform1iv(this.addr,c),ln(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||D0,c[d])}function ab(o){switch(o){case 5126:return FT;case 35664:return HT;case 35665:return GT;case 35666:return VT;case 35674:return XT;case 35675:return WT;case 35676:return kT;case 5124:case 35670:return qT;case 35667:case 35671:return YT;case 35668:case 35672:return jT;case 35669:case 35673:return ZT;case 5125:return KT;case 36294:return QT;case 36295:return JT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}class rb{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.setValue=IT(i.type)}}class sb{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.size=i.size,this.setValue=ab(i.type)}}class ob{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const dh=/(\w+)(\])?(\[|\.)?/g;function H_(o,e){o.seq.push(e),o.map[e.id]=e}function lb(o,e,i){const s=o.name,l=s.length;for(dh.lastIndex=0;;){const c=dh.exec(s),d=dh.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){H_(i,p===void 0?new rb(h,o,e):new sb(h,o,e));break}else{let S=i.map[h];S===void 0&&(S=new ob(h),H_(i,S)),i=S}}}class hu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);lb(c,d,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function G_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const ub=37297;let cb=0;function fb(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}function hb(o){const e=Ue.getPrimaries(Ue.workingColorSpace),i=Ue.getPrimaries(o);let s;switch(e===i?s="":e===gu&&i===mu?s="LinearDisplayP3ToLinearSRGB":e===mu&&i===gu&&(s="LinearSRGBToLinearDisplayP3"),o){case ia:case Mu:return[s,"LinearTransferOETF"];case Mn:case Lh:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[s,"LinearTransferOETF"]}}function V_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+fb(o.getShaderSource(e),d)}else return l}function db(o,e){const i=hb(e);return`vec4 ${o}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function pb(o,e){let i;switch(e){case Ay:i="Linear";break;case Ry:i="Reinhard";break;case Cy:i="OptimizedCineon";break;case wy:i="ACESFilmic";break;case Ly:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function mb(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Co).join(`
`)}function gb(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function _b(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Co(o){return o!==""}function X_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function W_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(o){return o.replace(vb,yb)}const Sb=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function yb(o,e){let i=se[e];if(i===void 0){const s=Sb.get(e);if(s!==void 0)i=se[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Ah(i)}const Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k_(o){return o.replace(Mb,xb)}function xb(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function q_(o){let e="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eb(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===r0?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===ty?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ta&&(e="SHADOWMAP_TYPE_VSM"),e}function Tb(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ss:case ys:e="ENVMAP_TYPE_CUBE";break;case yu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bb(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function Ab(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case s0:e="ENVMAP_BLENDING_MULTIPLY";break;case Ty:e="ENVMAP_BLENDING_MIX";break;case by:e="ENVMAP_BLENDING_ADD";break}return e}function Rb(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function Cb(o,e,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=Eb(i),p=Tb(i),g=bb(i),S=Ab(i),y=Rb(i),x=i.isWebGL2?"":mb(i),T=gb(c),R=l.createProgram();let M,v,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Co).join(`
`),M.length>0&&(M+=`
`),v=[x,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Co).join(`
`),v.length>0&&(v+=`
`)):(M=[q_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),v=[x,q_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+S:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?se.tonemapping_pars_fragment:"",i.toneMapping!==Ha?pb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,db("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Co).join(`
`)),d=Ah(d),d=X_(d,i),d=W_(d,i),h=Ah(h),h=X_(h,i),h=W_(h,i),d=k_(d),h=k_(h),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,M=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===c_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===c_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const w=z+M+d,D=z+v+h,P=G_(l,l.VERTEX_SHADER,w),H=G_(l,l.FRAGMENT_SHADER,D);l.attachShader(R,P),l.attachShader(R,H),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function B(ft){if(o.debug.checkShaderErrors){const ut=l.getProgramInfoLog(R).trim(),gt=l.getShaderInfoLog(P).trim(),V=l.getShaderInfoLog(H).trim();let at=!0,I=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(at=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,P,H);else{const W=V_(l,P,"vertex"),st=V_(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Program Info Log: `+ut+`
`+W+`
`+st)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(gt===""||V==="")&&(I=!1);I&&(ft.diagnostics={runnable:at,programLog:ut,vertexShader:{log:gt,prefix:M},fragmentShader:{log:V,prefix:v}})}l.deleteShader(P),l.deleteShader(H),$=new hu(l,R),C=_b(l,R)}let $;this.getUniforms=function(){return $===void 0&&B(this),$};let C;this.getAttributes=function(){return C===void 0&&B(this),C};let O=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=l.getProgramParameter(R,ub)),O},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=cb++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=P,this.fragmentShader=H,this}let wb=0;class Lb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new Db(e),i.set(e,s)),s}}class Db{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}}function Ub(o,e,i,s,l,c,d){const h=new M0,m=new Lb,p=[],g=l.isWebGL2,S=l.logarithmicDepthBuffer,y=l.vertexTextures;let x=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(C){return C===0?"uv":`uv${C}`}function M(C,O,ft,ut,gt){const V=ut.fog,at=gt.geometry,I=C.isMeshStandardMaterial?ut.environment:null,W=(C.isMeshStandardMaterial?i:e).get(C.envMap||I),st=W&&W.mapping===yu?W.image.height:null,ht=T[C.type];C.precision!==null&&(x=l.getMaxPrecision(C.precision),x!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",x,"instead."));const ot=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,E=ot!==void 0?ot.length:0;let N=0;at.morphAttributes.position!==void 0&&(N=1),at.morphAttributes.normal!==void 0&&(N=2),at.morphAttributes.color!==void 0&&(N=3);let J,lt,_t,xt;if(ht){const Fe=Li[ht];J=Fe.vertexShader,lt=Fe.fragmentShader}else J=C.vertexShader,lt=C.fragmentShader,m.update(C),_t=m.getVertexShaderID(C),xt=m.getFragmentShaderID(C);const Ct=o.getRenderTarget(),Ut=gt.isInstancedMesh===!0,Ot=!!C.map,xe=!!C.matcap,$t=!!W,Q=!!C.aoMap,un=!!C.lightMap,Bt=!!C.bumpMap,jt=!!C.normalMap,At=!!C.displacementMap,re=!!C.emissiveMap,Kt=!!C.metalnessMap,kt=!!C.roughnessMap,_e=C.anisotropy>0,Ge=C.clearcoat>0,cn=C.iridescence>0,U=C.sheen>0,A=C.transmission>0,tt=_e&&!!C.anisotropyMap,Et=Ge&&!!C.clearcoatMap,St=Ge&&!!C.clearcoatNormalMap,Mt=Ge&&!!C.clearcoatRoughnessMap,Ht=cn&&!!C.iridescenceMap,bt=cn&&!!C.iridescenceThicknessMap,Dt=U&&!!C.sheenColorMap,Qt=U&&!!C.sheenRoughnessMap,ce=!!C.specularMap,vt=!!C.specularColorMap,fe=!!C.specularIntensityMap,Gt=A&&!!C.transmissionMap,Jt=A&&!!C.thicknessMap,qt=!!C.gradientMap,Nt=!!C.alphaMap,oe=C.alphaTest>0,X=!!C.alphaHash,wt=!!C.extensions,yt=!!at.attributes.uv1,dt=!!at.attributes.uv2,Tt=!!at.attributes.uv3;let Zt=Ha;return C.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Zt=o.toneMapping),{isWebGL2:g,shaderID:ht,shaderType:C.type,shaderName:C.name,vertexShader:J,fragmentShader:lt,defines:C.defines,customVertexShaderID:_t,customFragmentShaderID:xt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:x,instancing:Ut,instancingColor:Ut&&gt.instanceColor!==null,supportsVertexTextures:y,outputColorSpace:Ct===null?o.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ia,map:Ot,matcap:xe,envMap:$t,envMapMode:$t&&W.mapping,envMapCubeUVHeight:st,aoMap:Q,lightMap:un,bumpMap:Bt,normalMap:jt,displacementMap:y&&At,emissiveMap:re,normalMapObjectSpace:jt&&C.normalMapType===Xy,normalMapTangentSpace:jt&&C.normalMapType===m0,metalnessMap:Kt,roughnessMap:kt,anisotropy:_e,anisotropyMap:tt,clearcoat:Ge,clearcoatMap:Et,clearcoatNormalMap:St,clearcoatRoughnessMap:Mt,iridescence:cn,iridescenceMap:Ht,iridescenceThicknessMap:bt,sheen:U,sheenColorMap:Dt,sheenRoughnessMap:Qt,specularMap:ce,specularColorMap:vt,specularIntensityMap:fe,transmission:A,transmissionMap:Gt,thicknessMap:Jt,gradientMap:qt,opaque:C.transparent===!1&&C.blending===_s,alphaMap:Nt,alphaTest:oe,alphaHash:X,combine:C.combine,mapUv:Ot&&R(C.map.channel),aoMapUv:Q&&R(C.aoMap.channel),lightMapUv:un&&R(C.lightMap.channel),bumpMapUv:Bt&&R(C.bumpMap.channel),normalMapUv:jt&&R(C.normalMap.channel),displacementMapUv:At&&R(C.displacementMap.channel),emissiveMapUv:re&&R(C.emissiveMap.channel),metalnessMapUv:Kt&&R(C.metalnessMap.channel),roughnessMapUv:kt&&R(C.roughnessMap.channel),anisotropyMapUv:tt&&R(C.anisotropyMap.channel),clearcoatMapUv:Et&&R(C.clearcoatMap.channel),clearcoatNormalMapUv:St&&R(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&R(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&R(C.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&R(C.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&R(C.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&R(C.sheenRoughnessMap.channel),specularMapUv:ce&&R(C.specularMap.channel),specularColorMapUv:vt&&R(C.specularColorMap.channel),specularIntensityMapUv:fe&&R(C.specularIntensityMap.channel),transmissionMapUv:Gt&&R(C.transmissionMap.channel),thicknessMapUv:Jt&&R(C.thicknessMap.channel),alphaMapUv:Nt&&R(C.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(jt||_e),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,vertexUv1s:yt,vertexUv2s:dt,vertexUv3s:Tt,pointsUvs:gt.isPoints===!0&&!!at.attributes.uv&&(Ot||Nt),fog:!!V,useFog:C.fog===!0,fogExp2:V&&V.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:S,skinning:gt.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:N,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&ft.length>0,shadowMapType:o.shadowMap.type,toneMapping:Zt,useLegacyLights:o._useLegacyLights,decodeVideoTexture:Ot&&C.map.isVideoTexture===!0&&Ue.getTransfer(C.map.colorSpace)===Ie,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===ea,flipSided:C.side===Gn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:wt&&C.extensions.derivatives===!0,extensionFragDepth:wt&&C.extensions.fragDepth===!0,extensionDrawBuffers:wt&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&C.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:g||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:g||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:g||s.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function v(C){const O=[];if(C.shaderID?O.push(C.shaderID):(O.push(C.customVertexShaderID),O.push(C.customFragmentShaderID)),C.defines!==void 0)for(const ft in C.defines)O.push(ft),O.push(C.defines[ft]);return C.isRawShaderMaterial===!1&&(z(O,C),w(O,C),O.push(o.outputColorSpace)),O.push(C.customProgramCacheKey),O.join()}function z(C,O){C.push(O.precision),C.push(O.outputColorSpace),C.push(O.envMapMode),C.push(O.envMapCubeUVHeight),C.push(O.mapUv),C.push(O.alphaMapUv),C.push(O.lightMapUv),C.push(O.aoMapUv),C.push(O.bumpMapUv),C.push(O.normalMapUv),C.push(O.displacementMapUv),C.push(O.emissiveMapUv),C.push(O.metalnessMapUv),C.push(O.roughnessMapUv),C.push(O.anisotropyMapUv),C.push(O.clearcoatMapUv),C.push(O.clearcoatNormalMapUv),C.push(O.clearcoatRoughnessMapUv),C.push(O.iridescenceMapUv),C.push(O.iridescenceThicknessMapUv),C.push(O.sheenColorMapUv),C.push(O.sheenRoughnessMapUv),C.push(O.specularMapUv),C.push(O.specularColorMapUv),C.push(O.specularIntensityMapUv),C.push(O.transmissionMapUv),C.push(O.thicknessMapUv),C.push(O.combine),C.push(O.fogExp2),C.push(O.sizeAttenuation),C.push(O.morphTargetsCount),C.push(O.morphAttributeCount),C.push(O.numDirLights),C.push(O.numPointLights),C.push(O.numSpotLights),C.push(O.numSpotLightMaps),C.push(O.numHemiLights),C.push(O.numRectAreaLights),C.push(O.numDirLightShadows),C.push(O.numPointLightShadows),C.push(O.numSpotLightShadows),C.push(O.numSpotLightShadowsWithMaps),C.push(O.numLightProbes),C.push(O.shadowMapType),C.push(O.toneMapping),C.push(O.numClippingPlanes),C.push(O.numClipIntersection),C.push(O.depthPacking)}function w(C,O){h.disableAll(),O.isWebGL2&&h.enable(0),O.supportsVertexTextures&&h.enable(1),O.instancing&&h.enable(2),O.instancingColor&&h.enable(3),O.matcap&&h.enable(4),O.envMap&&h.enable(5),O.normalMapObjectSpace&&h.enable(6),O.normalMapTangentSpace&&h.enable(7),O.clearcoat&&h.enable(8),O.iridescence&&h.enable(9),O.alphaTest&&h.enable(10),O.vertexColors&&h.enable(11),O.vertexAlphas&&h.enable(12),O.vertexUv1s&&h.enable(13),O.vertexUv2s&&h.enable(14),O.vertexUv3s&&h.enable(15),O.vertexTangents&&h.enable(16),O.anisotropy&&h.enable(17),O.alphaHash&&h.enable(18),C.push(h.mask),h.disableAll(),O.fog&&h.enable(0),O.useFog&&h.enable(1),O.flatShading&&h.enable(2),O.logarithmicDepthBuffer&&h.enable(3),O.skinning&&h.enable(4),O.morphTargets&&h.enable(5),O.morphNormals&&h.enable(6),O.morphColors&&h.enable(7),O.premultipliedAlpha&&h.enable(8),O.shadowMapEnabled&&h.enable(9),O.useLegacyLights&&h.enable(10),O.doubleSided&&h.enable(11),O.flipSided&&h.enable(12),O.useDepthPacking&&h.enable(13),O.dithering&&h.enable(14),O.transmission&&h.enable(15),O.sheen&&h.enable(16),O.opaque&&h.enable(17),O.pointsUvs&&h.enable(18),O.decodeVideoTexture&&h.enable(19),C.push(h.mask)}function D(C){const O=T[C.type];let ft;if(O){const ut=Li[O];ft=_M.clone(ut.uniforms)}else ft=C.uniforms;return ft}function P(C,O){let ft;for(let ut=0,gt=p.length;ut<gt;ut++){const V=p[ut];if(V.cacheKey===O){ft=V,++ft.usedTimes;break}}return ft===void 0&&(ft=new Cb(o,O,C,c),p.push(ft)),ft}function H(C){if(--C.usedTimes===0){const O=p.indexOf(C);p[O]=p[p.length-1],p.pop(),C.destroy()}}function B(C){m.remove(C)}function $(){m.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:D,acquireProgram:P,releaseProgram:H,releaseShaderCache:B,programs:p,dispose:$}}function Nb(){let o=new WeakMap;function e(c){let d=o.get(c);return d===void 0&&(d={},o.set(c,d)),d}function i(c){o.delete(c)}function s(c,d,h){o.get(c)[d]=h}function l(){o=new WeakMap}return{get:e,remove:i,update:s,dispose:l}}function Ob(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Y_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function j_(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(S,y,x,T,R,M){let v=o[e];return v===void 0?(v={id:S.id,object:S,geometry:y,material:x,groupOrder:T,renderOrder:S.renderOrder,z:R,group:M},o[e]=v):(v.id=S.id,v.object=S,v.geometry=y,v.material=x,v.groupOrder=T,v.renderOrder=S.renderOrder,v.z=R,v.group=M),e++,v}function h(S,y,x,T,R,M){const v=d(S,y,x,T,R,M);x.transmission>0?s.push(v):x.transparent===!0?l.push(v):i.push(v)}function m(S,y,x,T,R,M){const v=d(S,y,x,T,R,M);x.transmission>0?s.unshift(v):x.transparent===!0?l.unshift(v):i.unshift(v)}function p(S,y){i.length>1&&i.sort(S||Ob),s.length>1&&s.sort(y||Y_),l.length>1&&l.sort(y||Y_)}function g(){for(let S=e,y=o.length;S<y;S++){const x=o[S];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:m,finish:g,sort:p}}function zb(){let o=new WeakMap;function e(s,l){const c=o.get(s);let d;return c===void 0?(d=new j_,o.set(s,[d])):l>=c.length?(d=new j_,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function Pb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Z,color:new ge};break;case"SpotLight":i={position:new Z,direction:new Z,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":i={color:new ge,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return o[e.id]=i,i}}}function Bb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Ib=0;function Fb(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Hb(o,e){const i=new Pb,s=Bb(),l={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)l.probe.push(new Z);const c=new Z,d=new en,h=new en;function m(g,S){let y=0,x=0,T=0;for(let ut=0;ut<9;ut++)l.probe[ut].set(0,0,0);let R=0,M=0,v=0,z=0,w=0,D=0,P=0,H=0,B=0,$=0,C=0;g.sort(Fb);const O=S===!0?Math.PI:1;for(let ut=0,gt=g.length;ut<gt;ut++){const V=g[ut],at=V.color,I=V.intensity,W=V.distance,st=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)y+=at.r*I*O,x+=at.g*I*O,T+=at.b*I*O;else if(V.isLightProbe){for(let ht=0;ht<9;ht++)l.probe[ht].addScaledVector(V.sh.coefficients[ht],I);C++}else if(V.isDirectionalLight){const ht=i.get(V);if(ht.color.copy(V.color).multiplyScalar(V.intensity*O),V.castShadow){const ot=V.shadow,E=s.get(V);E.shadowBias=ot.bias,E.shadowNormalBias=ot.normalBias,E.shadowRadius=ot.radius,E.shadowMapSize=ot.mapSize,l.directionalShadow[R]=E,l.directionalShadowMap[R]=st,l.directionalShadowMatrix[R]=V.shadow.matrix,D++}l.directional[R]=ht,R++}else if(V.isSpotLight){const ht=i.get(V);ht.position.setFromMatrixPosition(V.matrixWorld),ht.color.copy(at).multiplyScalar(I*O),ht.distance=W,ht.coneCos=Math.cos(V.angle),ht.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ht.decay=V.decay,l.spot[v]=ht;const ot=V.shadow;if(V.map&&(l.spotLightMap[B]=V.map,B++,ot.updateMatrices(V),V.castShadow&&$++),l.spotLightMatrix[v]=ot.matrix,V.castShadow){const E=s.get(V);E.shadowBias=ot.bias,E.shadowNormalBias=ot.normalBias,E.shadowRadius=ot.radius,E.shadowMapSize=ot.mapSize,l.spotShadow[v]=E,l.spotShadowMap[v]=st,H++}v++}else if(V.isRectAreaLight){const ht=i.get(V);ht.color.copy(at).multiplyScalar(I),ht.halfWidth.set(V.width*.5,0,0),ht.halfHeight.set(0,V.height*.5,0),l.rectArea[z]=ht,z++}else if(V.isPointLight){const ht=i.get(V);if(ht.color.copy(V.color).multiplyScalar(V.intensity*O),ht.distance=V.distance,ht.decay=V.decay,V.castShadow){const ot=V.shadow,E=s.get(V);E.shadowBias=ot.bias,E.shadowNormalBias=ot.normalBias,E.shadowRadius=ot.radius,E.shadowMapSize=ot.mapSize,E.shadowCameraNear=ot.camera.near,E.shadowCameraFar=ot.camera.far,l.pointShadow[M]=E,l.pointShadowMap[M]=st,l.pointShadowMatrix[M]=V.shadow.matrix,P++}l.point[M]=ht,M++}else if(V.isHemisphereLight){const ht=i.get(V);ht.skyColor.copy(V.color).multiplyScalar(I*O),ht.groundColor.copy(V.groundColor).multiplyScalar(I*O),l.hemi[w]=ht,w++}}z>0&&(e.isWebGL2||o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Rt.LTC_FLOAT_1,l.rectAreaLTC2=Rt.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(l.rectAreaLTC1=Rt.LTC_HALF_1,l.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),l.ambient[0]=y,l.ambient[1]=x,l.ambient[2]=T;const ft=l.hash;(ft.directionalLength!==R||ft.pointLength!==M||ft.spotLength!==v||ft.rectAreaLength!==z||ft.hemiLength!==w||ft.numDirectionalShadows!==D||ft.numPointShadows!==P||ft.numSpotShadows!==H||ft.numSpotMaps!==B||ft.numLightProbes!==C)&&(l.directional.length=R,l.spot.length=v,l.rectArea.length=z,l.point.length=M,l.hemi.length=w,l.directionalShadow.length=D,l.directionalShadowMap.length=D,l.pointShadow.length=P,l.pointShadowMap.length=P,l.spotShadow.length=H,l.spotShadowMap.length=H,l.directionalShadowMatrix.length=D,l.pointShadowMatrix.length=P,l.spotLightMatrix.length=H+B-$,l.spotLightMap.length=B,l.numSpotLightShadowsWithMaps=$,l.numLightProbes=C,ft.directionalLength=R,ft.pointLength=M,ft.spotLength=v,ft.rectAreaLength=z,ft.hemiLength=w,ft.numDirectionalShadows=D,ft.numPointShadows=P,ft.numSpotShadows=H,ft.numSpotMaps=B,ft.numLightProbes=C,l.version=Ib++)}function p(g,S){let y=0,x=0,T=0,R=0,M=0;const v=S.matrixWorldInverse;for(let z=0,w=g.length;z<w;z++){const D=g[z];if(D.isDirectionalLight){const P=l.directional[y];P.direction.setFromMatrixPosition(D.matrixWorld),c.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(v),y++}else if(D.isSpotLight){const P=l.spot[T];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(D.matrixWorld),c.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(v),T++}else if(D.isRectAreaLight){const P=l.rectArea[R];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(v),h.identity(),d.copy(D.matrixWorld),d.premultiply(v),h.extractRotation(d),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),P.halfWidth.applyMatrix4(h),P.halfHeight.applyMatrix4(h),R++}else if(D.isPointLight){const P=l.point[x];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(v),x++}else if(D.isHemisphereLight){const P=l.hemi[M];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(v),M++}}}return{setup:m,setupView:p,state:l}}function Z_(o,e){const i=new Hb(o,e),s=[],l=[];function c(){s.length=0,l.length=0}function d(S){s.push(S)}function h(S){l.push(S)}function m(S){i.setup(s,S)}function p(S){i.setupView(s,S)}return{init:c,state:{lightsArray:s,shadowsArray:l,lights:i},setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function Gb(o,e){let i=new WeakMap;function s(c,d=0){const h=i.get(c);let m;return h===void 0?(m=new Z_(o,e),i.set(c,[m])):d>=h.length?(m=new Z_(o,e),h.push(m)):m=h[d],m}function l(){i=new WeakMap}return{get:s,dispose:l}}class Vb extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xb extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`;function qb(o,e,i){let s=new Uh;const l=new Te,c=new Te,d=new mn,h=new Vb({depthPacking:Vy}),m=new Xb,p={},g=i.maxTextureSize,S={[Va]:Gn,[Gn]:Va,[ea]:ea},y=new Sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Wb,fragmentShader:kb}),x=y.clone();x.defines.HORIZONTAL_PASS=1;const T=new di;T.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new tn(T,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=r0;let v=this.type;this.render=function(P,H,B){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const $=o.getRenderTarget(),C=o.getActiveCubeFace(),O=o.getActiveMipmapLevel(),ft=o.state;ft.setBlending(Fa),ft.buffers.color.setClear(1,1,1,1),ft.buffers.depth.setTest(!0),ft.setScissorTest(!1);const ut=v!==ta&&this.type===ta,gt=v===ta&&this.type!==ta;for(let V=0,at=P.length;V<at;V++){const I=P[V],W=I.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const st=W.getFrameExtents();if(l.multiply(st),c.copy(W.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/st.x),l.x=c.x*st.x,W.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/st.y),l.y=c.y*st.y,W.mapSize.y=c.y)),W.map===null||ut===!0||gt===!0){const ot=this.type!==ta?{minFilter:Dn,magFilter:Dn}:{};W.map!==null&&W.map.dispose(),W.map=new _r(l.x,l.y,ot),W.map.texture.name=I.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const ht=W.getViewportCount();for(let ot=0;ot<ht;ot++){const E=W.getViewport(ot);d.set(c.x*E.x,c.y*E.y,c.x*E.z,c.y*E.w),ft.viewport(d),W.updateMatrices(I,ot),s=W.getFrustum(),D(H,B,W.camera,I,this.type)}W.isPointLightShadow!==!0&&this.type===ta&&z(W,B),W.needsUpdate=!1}v=this.type,M.needsUpdate=!1,o.setRenderTarget($,C,O)};function z(P,H){const B=e.update(R);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new _r(l.x,l.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(H,null,B,y,R,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(H,null,B,x,R,null)}function w(P,H,B,$){let C=null;const O=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)C=O;else if(C=B.isPointLight===!0?m:h,o.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){const ft=C.uuid,ut=H.uuid;let gt=p[ft];gt===void 0&&(gt={},p[ft]=gt);let V=gt[ut];V===void 0&&(V=C.clone(),gt[ut]=V),C=V}if(C.visible=H.visible,C.wireframe=H.wireframe,$===ta?C.side=H.shadowSide!==null?H.shadowSide:H.side:C.side=H.shadowSide!==null?H.shadowSide:S[H.side],C.alphaMap=H.alphaMap,C.alphaTest=H.alphaTest,C.map=H.map,C.clipShadows=H.clipShadows,C.clippingPlanes=H.clippingPlanes,C.clipIntersection=H.clipIntersection,C.displacementMap=H.displacementMap,C.displacementScale=H.displacementScale,C.displacementBias=H.displacementBias,C.wireframeLinewidth=H.wireframeLinewidth,C.linewidth=H.linewidth,B.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ft=o.properties.get(C);ft.light=B}return C}function D(P,H,B,$,C){if(P.visible===!1)return;if(P.layers.test(H.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===ta)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);const ut=e.update(P),gt=P.material;if(Array.isArray(gt)){const V=ut.groups;for(let at=0,I=V.length;at<I;at++){const W=V[at],st=gt[W.materialIndex];if(st&&st.visible){const ht=w(P,st,$,C);o.renderBufferDirect(B,null,ut,ht,P,W)}}}else if(gt.visible){const V=w(P,gt,$,C);o.renderBufferDirect(B,null,ut,V,P,null)}}const ft=P.children;for(let ut=0,gt=ft.length;ut<gt;ut++)D(ft[ut],H,B,$,C)}}function Yb(o,e,i){const s=i.isWebGL2;function l(){let X=!1;const wt=new mn;let yt=null;const dt=new mn(0,0,0,0);return{setMask:function(Tt){yt!==Tt&&!X&&(o.colorMask(Tt,Tt,Tt,Tt),yt=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,Zt,Se,Fe,fn){fn===!0&&(Tt*=Fe,Zt*=Fe,Se*=Fe),wt.set(Tt,Zt,Se,Fe),dt.equals(wt)===!1&&(o.clearColor(Tt,Zt,Se,Fe),dt.copy(wt))},reset:function(){X=!1,yt=null,dt.set(-1,0,0,0)}}}function c(){let X=!1,wt=null,yt=null,dt=null;return{setTest:function(Tt){Tt?Ot(o.DEPTH_TEST):xe(o.DEPTH_TEST)},setMask:function(Tt){wt!==Tt&&!X&&(o.depthMask(Tt),wt=Tt)},setFunc:function(Tt){if(yt!==Tt){switch(Tt){case _y:o.depthFunc(o.NEVER);break;case vy:o.depthFunc(o.ALWAYS);break;case Sy:o.depthFunc(o.LESS);break;case du:o.depthFunc(o.LEQUAL);break;case yy:o.depthFunc(o.EQUAL);break;case My:o.depthFunc(o.GEQUAL);break;case xy:o.depthFunc(o.GREATER);break;case Ey:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Tt}},setLocked:function(Tt){X=Tt},setClear:function(Tt){dt!==Tt&&(o.clearDepth(Tt),dt=Tt)},reset:function(){X=!1,wt=null,yt=null,dt=null}}}function d(){let X=!1,wt=null,yt=null,dt=null,Tt=null,Zt=null,Se=null,Fe=null,fn=null;return{setTest:function(Ce){X||(Ce?Ot(o.STENCIL_TEST):xe(o.STENCIL_TEST))},setMask:function(Ce){wt!==Ce&&!X&&(o.stencilMask(Ce),wt=Ce)},setFunc:function(Ce,hn,Vn){(yt!==Ce||dt!==hn||Tt!==Vn)&&(o.stencilFunc(Ce,hn,Vn),yt=Ce,dt=hn,Tt=Vn)},setOp:function(Ce,hn,Vn){(Zt!==Ce||Se!==hn||Fe!==Vn)&&(o.stencilOp(Ce,hn,Vn),Zt=Ce,Se=hn,Fe=Vn)},setLocked:function(Ce){X=Ce},setClear:function(Ce){fn!==Ce&&(o.clearStencil(Ce),fn=Ce)},reset:function(){X=!1,wt=null,yt=null,dt=null,Tt=null,Zt=null,Se=null,Fe=null,fn=null}}}const h=new l,m=new c,p=new d,g=new WeakMap,S=new WeakMap;let y={},x={},T=new WeakMap,R=[],M=null,v=!1,z=null,w=null,D=null,P=null,H=null,B=null,$=null,C=new ge(0,0,0),O=0,ft=!1,ut=null,gt=null,V=null,at=null,I=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,ht=0;const ot=o.getParameter(o.VERSION);ot.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(ot)[1]),st=ht>=1):ot.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),st=ht>=2);let E=null,N={};const J=o.getParameter(o.SCISSOR_BOX),lt=o.getParameter(o.VIEWPORT),_t=new mn().fromArray(J),xt=new mn().fromArray(lt);function Ct(X,wt,yt,dt){const Tt=new Uint8Array(4),Zt=o.createTexture();o.bindTexture(X,Zt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Se=0;Se<yt;Se++)s&&(X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY)?o.texImage3D(wt,0,o.RGBA,1,1,dt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(wt+Se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return Zt}const Ut={};Ut[o.TEXTURE_2D]=Ct(o.TEXTURE_2D,o.TEXTURE_2D,1),Ut[o.TEXTURE_CUBE_MAP]=Ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),s&&(Ut[o.TEXTURE_2D_ARRAY]=Ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ut[o.TEXTURE_3D]=Ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),h.setClear(0,0,0,1),m.setClear(1),p.setClear(0),Ot(o.DEPTH_TEST),m.setFunc(du),Kt(!1),kt(Lg),Ot(o.CULL_FACE),At(Fa);function Ot(X){y[X]!==!0&&(o.enable(X),y[X]=!0)}function xe(X){y[X]!==!1&&(o.disable(X),y[X]=!1)}function $t(X,wt){return x[X]!==wt?(o.bindFramebuffer(X,wt),x[X]=wt,s&&(X===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=wt),X===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=wt)),!0):!1}function Q(X,wt){let yt=R,dt=!1;if(X)if(yt=T.get(wt),yt===void 0&&(yt=[],T.set(wt,yt)),X.isWebGLMultipleRenderTargets){const Tt=X.texture;if(yt.length!==Tt.length||yt[0]!==o.COLOR_ATTACHMENT0){for(let Zt=0,Se=Tt.length;Zt<Se;Zt++)yt[Zt]=o.COLOR_ATTACHMENT0+Zt;yt.length=Tt.length,dt=!0}}else yt[0]!==o.COLOR_ATTACHMENT0&&(yt[0]=o.COLOR_ATTACHMENT0,dt=!0);else yt[0]!==o.BACK&&(yt[0]=o.BACK,dt=!0);dt&&(i.isWebGL2?o.drawBuffers(yt):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function un(X){return M!==X?(o.useProgram(X),M=X,!0):!1}const Bt={[hr]:o.FUNC_ADD,[ny]:o.FUNC_SUBTRACT,[iy]:o.FUNC_REVERSE_SUBTRACT};if(s)Bt[Og]=o.MIN,Bt[zg]=o.MAX;else{const X=e.get("EXT_blend_minmax");X!==null&&(Bt[Og]=X.MIN_EXT,Bt[zg]=X.MAX_EXT)}const jt={[ay]:o.ZERO,[ry]:o.ONE,[sy]:o.SRC_COLOR,[vh]:o.SRC_ALPHA,[hy]:o.SRC_ALPHA_SATURATE,[cy]:o.DST_COLOR,[ly]:o.DST_ALPHA,[oy]:o.ONE_MINUS_SRC_COLOR,[Sh]:o.ONE_MINUS_SRC_ALPHA,[fy]:o.ONE_MINUS_DST_COLOR,[uy]:o.ONE_MINUS_DST_ALPHA,[dy]:o.CONSTANT_COLOR,[py]:o.ONE_MINUS_CONSTANT_COLOR,[my]:o.CONSTANT_ALPHA,[gy]:o.ONE_MINUS_CONSTANT_ALPHA};function At(X,wt,yt,dt,Tt,Zt,Se,Fe,fn,Ce){if(X===Fa){v===!0&&(xe(o.BLEND),v=!1);return}if(v===!1&&(Ot(o.BLEND),v=!0),X!==ey){if(X!==z||Ce!==ft){if((w!==hr||H!==hr)&&(o.blendEquation(o.FUNC_ADD),w=hr,H=hr),Ce)switch(X){case _s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Dg:o.blendFunc(o.ONE,o.ONE);break;case Ug:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ng:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case _s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Dg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Ug:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ng:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}D=null,P=null,B=null,$=null,C.set(0,0,0),O=0,z=X,ft=Ce}return}Tt=Tt||wt,Zt=Zt||yt,Se=Se||dt,(wt!==w||Tt!==H)&&(o.blendEquationSeparate(Bt[wt],Bt[Tt]),w=wt,H=Tt),(yt!==D||dt!==P||Zt!==B||Se!==$)&&(o.blendFuncSeparate(jt[yt],jt[dt],jt[Zt],jt[Se]),D=yt,P=dt,B=Zt,$=Se),(Fe.equals(C)===!1||fn!==O)&&(o.blendColor(Fe.r,Fe.g,Fe.b,fn),C.copy(Fe),O=fn),z=X,ft=!1}function re(X,wt){X.side===ea?xe(o.CULL_FACE):Ot(o.CULL_FACE);let yt=X.side===Gn;wt&&(yt=!yt),Kt(yt),X.blending===_s&&X.transparent===!1?At(Fa):At(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),m.setFunc(X.depthFunc),m.setTest(X.depthTest),m.setMask(X.depthWrite),h.setMask(X.colorWrite);const dt=X.stencilWrite;p.setTest(dt),dt&&(p.setMask(X.stencilWriteMask),p.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),p.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ge(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Ot(o.SAMPLE_ALPHA_TO_COVERAGE):xe(o.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(X){ut!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),ut=X)}function kt(X){X!==JS?(Ot(o.CULL_FACE),X!==gt&&(X===Lg?o.cullFace(o.BACK):X===$S?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):xe(o.CULL_FACE),gt=X}function _e(X){X!==V&&(st&&o.lineWidth(X),V=X)}function Ge(X,wt,yt){X?(Ot(o.POLYGON_OFFSET_FILL),(at!==wt||I!==yt)&&(o.polygonOffset(wt,yt),at=wt,I=yt)):xe(o.POLYGON_OFFSET_FILL)}function cn(X){X?Ot(o.SCISSOR_TEST):xe(o.SCISSOR_TEST)}function U(X){X===void 0&&(X=o.TEXTURE0+W-1),E!==X&&(o.activeTexture(X),E=X)}function A(X,wt,yt){yt===void 0&&(E===null?yt=o.TEXTURE0+W-1:yt=E);let dt=N[yt];dt===void 0&&(dt={type:void 0,texture:void 0},N[yt]=dt),(dt.type!==X||dt.texture!==wt)&&(E!==yt&&(o.activeTexture(yt),E=yt),o.bindTexture(X,wt||Ut[X]),dt.type=X,dt.texture=wt)}function tt(){const X=N[E];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Et(){try{o.compressedTexImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{o.compressedTexImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{o.texSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qt(){try{o.texStorage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{o.texStorage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{o.texImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{o.texImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Gt(X){_t.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),_t.copy(X))}function Jt(X){xt.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),xt.copy(X))}function qt(X,wt){let yt=S.get(wt);yt===void 0&&(yt=new WeakMap,S.set(wt,yt));let dt=yt.get(X);dt===void 0&&(dt=o.getUniformBlockIndex(wt,X.name),yt.set(X,dt))}function Nt(X,wt){const dt=S.get(wt).get(X);g.get(wt)!==dt&&(o.uniformBlockBinding(wt,dt,X.__bindingPointIndex),g.set(wt,dt))}function oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),s===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),y={},E=null,N={},x={},T=new WeakMap,R=[],M=null,v=!1,z=null,w=null,D=null,P=null,H=null,B=null,$=null,C=new ge(0,0,0),O=0,ft=!1,ut=null,gt=null,V=null,at=null,I=null,_t.set(0,0,o.canvas.width,o.canvas.height),xt.set(0,0,o.canvas.width,o.canvas.height),h.reset(),m.reset(),p.reset()}return{buffers:{color:h,depth:m,stencil:p},enable:Ot,disable:xe,bindFramebuffer:$t,drawBuffers:Q,useProgram:un,setBlending:At,setMaterial:re,setFlipSided:Kt,setCullFace:kt,setLineWidth:_e,setPolygonOffset:Ge,setScissorTest:cn,activeTexture:U,bindTexture:A,unbindTexture:tt,compressedTexImage2D:Et,compressedTexImage3D:St,texImage2D:vt,texImage3D:fe,updateUBOMapping:qt,uniformBlockBinding:Nt,texStorage2D:Qt,texStorage3D:ce,texSubImage2D:Mt,texSubImage3D:Ht,compressedTexSubImage2D:bt,compressedTexSubImage3D:Dt,scissor:Gt,viewport:Jt,reset:oe}}function jb(o,e,i,s,l,c,d){const h=l.isWebGL2,m=l.maxTextures,p=l.maxCubemapSize,g=l.maxTextureSize,S=l.maxSamples,y=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new WeakMap;let R;const M=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function z(U,A){return v?new OffscreenCanvas(U,A):Su("canvas")}function w(U,A,tt,Et){let St=1;if((U.width>Et||U.height>Et)&&(St=Et/Math.max(U.width,U.height)),St<1||A===!0)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){const Mt=A?bh:Math.floor,Ht=Mt(St*U.width),bt=Mt(St*U.height);R===void 0&&(R=z(Ht,bt));const Dt=tt?z(Ht,bt):R;return Dt.width=Ht,Dt.height=bt,Dt.getContext("2d").drawImage(U,0,0,Ht,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+Ht+"x"+bt+")."),Dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),U;return U}function D(U){return f_(U.width)&&f_(U.height)}function P(U){return h?!1:U.wrapS!==xi||U.wrapT!==xi||U.minFilter!==Dn&&U.minFilter!==fi}function H(U,A){return U.generateMipmaps&&A&&U.minFilter!==Dn&&U.minFilter!==fi}function B(U){o.generateMipmap(U)}function $(U,A,tt,Et,St=!1){if(h===!1)return A;if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Mt=A;if(A===o.RED&&(tt===o.FLOAT&&(Mt=o.R32F),tt===o.HALF_FLOAT&&(Mt=o.R16F),tt===o.UNSIGNED_BYTE&&(Mt=o.R8)),A===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(Mt=o.R8UI),tt===o.UNSIGNED_SHORT&&(Mt=o.R16UI),tt===o.UNSIGNED_INT&&(Mt=o.R32UI),tt===o.BYTE&&(Mt=o.R8I),tt===o.SHORT&&(Mt=o.R16I),tt===o.INT&&(Mt=o.R32I)),A===o.RG&&(tt===o.FLOAT&&(Mt=o.RG32F),tt===o.HALF_FLOAT&&(Mt=o.RG16F),tt===o.UNSIGNED_BYTE&&(Mt=o.RG8)),A===o.RGBA){const Ht=St?pu:Ue.getTransfer(Et);tt===o.FLOAT&&(Mt=o.RGBA32F),tt===o.HALF_FLOAT&&(Mt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(Mt=Ht===Ie?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(Mt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(Mt=o.RGB5_A1)}return(Mt===o.R16F||Mt===o.R32F||Mt===o.RG16F||Mt===o.RG32F||Mt===o.RGBA16F||Mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),Mt}function C(U,A,tt){return H(U,tt)===!0||U.isFramebufferTexture&&U.minFilter!==Dn&&U.minFilter!==fi?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function O(U){return U===Dn||U===Pg||U===If?o.NEAREST:o.LINEAR}function ft(U){const A=U.target;A.removeEventListener("dispose",ft),gt(A),A.isVideoTexture&&T.delete(A)}function ut(U){const A=U.target;A.removeEventListener("dispose",ut),at(A)}function gt(U){const A=s.get(U);if(A.__webglInit===void 0)return;const tt=U.source,Et=M.get(tt);if(Et){const St=Et[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&V(U),Object.keys(Et).length===0&&M.delete(tt)}s.remove(U)}function V(U){const A=s.get(U);o.deleteTexture(A.__webglTexture);const tt=U.source,Et=M.get(tt);delete Et[A.__cacheKey],d.memory.textures--}function at(U){const A=U.texture,tt=s.get(U),Et=s.get(A);if(Et.__webglTexture!==void 0&&(o.deleteTexture(Et.__webglTexture),d.memory.textures--),U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(tt.__webglFramebuffer[St]))for(let Mt=0;Mt<tt.__webglFramebuffer[St].length;Mt++)o.deleteFramebuffer(tt.__webglFramebuffer[St][Mt]);else o.deleteFramebuffer(tt.__webglFramebuffer[St]);tt.__webglDepthbuffer&&o.deleteRenderbuffer(tt.__webglDepthbuffer[St])}else{if(Array.isArray(tt.__webglFramebuffer))for(let St=0;St<tt.__webglFramebuffer.length;St++)o.deleteFramebuffer(tt.__webglFramebuffer[St]);else o.deleteFramebuffer(tt.__webglFramebuffer);if(tt.__webglDepthbuffer&&o.deleteRenderbuffer(tt.__webglDepthbuffer),tt.__webglMultisampledFramebuffer&&o.deleteFramebuffer(tt.__webglMultisampledFramebuffer),tt.__webglColorRenderbuffer)for(let St=0;St<tt.__webglColorRenderbuffer.length;St++)tt.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(tt.__webglColorRenderbuffer[St]);tt.__webglDepthRenderbuffer&&o.deleteRenderbuffer(tt.__webglDepthRenderbuffer)}if(U.isWebGLMultipleRenderTargets)for(let St=0,Mt=A.length;St<Mt;St++){const Ht=s.get(A[St]);Ht.__webglTexture&&(o.deleteTexture(Ht.__webglTexture),d.memory.textures--),s.remove(A[St])}s.remove(A),s.remove(U)}let I=0;function W(){I=0}function st(){const U=I;return U>=m&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+m),I+=1,U}function ht(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function ot(U,A){const tt=s.get(U);if(U.isVideoTexture&&Ge(U),U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){const Et=U.image;if(Et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(tt,U,A);return}}i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+A)}function E(U,A){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){Ot(tt,U,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+A)}function N(U,A){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){Ot(tt,U,A);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+A)}function J(U,A){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){xe(tt,U,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+A)}const lt={[xh]:o.REPEAT,[xi]:o.CLAMP_TO_EDGE,[Eh]:o.MIRRORED_REPEAT},_t={[Dn]:o.NEAREST,[Pg]:o.NEAREST_MIPMAP_NEAREST,[If]:o.NEAREST_MIPMAP_LINEAR,[fi]:o.LINEAR,[Dy]:o.LINEAR_MIPMAP_NEAREST,[Lo]:o.LINEAR_MIPMAP_LINEAR},xt={[Wy]:o.NEVER,[Qy]:o.ALWAYS,[ky]:o.LESS,[Yy]:o.LEQUAL,[qy]:o.EQUAL,[Ky]:o.GEQUAL,[jy]:o.GREATER,[Zy]:o.NOTEQUAL};function Ct(U,A,tt){if(tt?(o.texParameteri(U,o.TEXTURE_WRAP_S,lt[A.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,lt[A.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,lt[A.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,_t[A.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,_t[A.minFilter])):(o.texParameteri(U,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(U,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(A.wrapS!==xi||A.wrapT!==xi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(U,o.TEXTURE_MAG_FILTER,O(A.magFilter)),o.texParameteri(U,o.TEXTURE_MIN_FILTER,O(A.minFilter)),A.minFilter!==Dn&&A.minFilter!==fi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,xt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const Et=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Dn||A.minFilter!==If&&A.minFilter!==Lo||A.type===Ia&&e.has("OES_texture_float_linear")===!1||h===!1&&A.type===Do&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||s.get(A).__currentAnisotropy)&&(o.texParameterf(U,Et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy)}}function Ut(U,A){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",ft));const Et=A.source;let St=M.get(Et);St===void 0&&(St={},M.set(Et,St));const Mt=ht(A);if(Mt!==U.__cacheKey){St[Mt]===void 0&&(St[Mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),St[Mt].usedTimes++;const Ht=St[U.__cacheKey];Ht!==void 0&&(St[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&V(A)),U.__cacheKey=Mt,U.__webglTexture=St[Mt].texture}return tt}function Ot(U,A,tt){let Et=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Et=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Et=o.TEXTURE_3D);const St=Ut(U,A),Mt=A.source;i.bindTexture(Et,U.__webglTexture,o.TEXTURE0+tt);const Ht=s.get(Mt);if(Mt.version!==Ht.__version||St===!0){i.activeTexture(o.TEXTURE0+tt);const bt=Ue.getPrimaries(Ue.workingColorSpace),Dt=A.colorSpace===hi?null:Ue.getPrimaries(A.colorSpace),Qt=A.colorSpace===hi||bt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const ce=P(A)&&D(A.image)===!1;let vt=w(A.image,ce,!1,g);vt=cn(A,vt);const fe=D(vt)||h,Gt=c.convert(A.format,A.colorSpace);let Jt=c.convert(A.type),qt=$(A.internalFormat,Gt,Jt,A.colorSpace,A.isVideoTexture);Ct(Et,A,fe);let Nt;const oe=A.mipmaps,X=h&&A.isVideoTexture!==!0,wt=Ht.__version===void 0||St===!0,yt=C(A,vt,fe);if(A.isDepthTexture)qt=o.DEPTH_COMPONENT,h?A.type===Ia?qt=o.DEPTH_COMPONENT32F:A.type===Ba?qt=o.DEPTH_COMPONENT24:A.type===pr?qt=o.DEPTH24_STENCIL8:qt=o.DEPTH_COMPONENT16:A.type===Ia&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===mr&&qt===o.DEPTH_COMPONENT&&A.type!==wh&&A.type!==Ba&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ba,Jt=c.convert(A.type)),A.format===Ms&&qt===o.DEPTH_COMPONENT&&(qt=o.DEPTH_STENCIL,A.type!==pr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=pr,Jt=c.convert(A.type))),wt&&(X?i.texStorage2D(o.TEXTURE_2D,1,qt,vt.width,vt.height):i.texImage2D(o.TEXTURE_2D,0,qt,vt.width,vt.height,0,Gt,Jt,null));else if(A.isDataTexture)if(oe.length>0&&fe){X&&wt&&i.texStorage2D(o.TEXTURE_2D,yt,qt,oe[0].width,oe[0].height);for(let dt=0,Tt=oe.length;dt<Tt;dt++)Nt=oe[dt],X?i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Nt.width,Nt.height,Gt,Jt,Nt.data):i.texImage2D(o.TEXTURE_2D,dt,qt,Nt.width,Nt.height,0,Gt,Jt,Nt.data);A.generateMipmaps=!1}else X?(wt&&i.texStorage2D(o.TEXTURE_2D,yt,qt,vt.width,vt.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,vt.width,vt.height,Gt,Jt,vt.data)):i.texImage2D(o.TEXTURE_2D,0,qt,vt.width,vt.height,0,Gt,Jt,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){X&&wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,yt,qt,oe[0].width,oe[0].height,vt.depth);for(let dt=0,Tt=oe.length;dt<Tt;dt++)Nt=oe[dt],A.format!==Ei?Gt!==null?X?i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Nt.width,Nt.height,vt.depth,Gt,Nt.data,0,0):i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,qt,Nt.width,Nt.height,vt.depth,0,Nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Nt.width,Nt.height,vt.depth,Gt,Jt,Nt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,qt,Nt.width,Nt.height,vt.depth,0,Gt,Jt,Nt.data)}else{X&&wt&&i.texStorage2D(o.TEXTURE_2D,yt,qt,oe[0].width,oe[0].height);for(let dt=0,Tt=oe.length;dt<Tt;dt++)Nt=oe[dt],A.format!==Ei?Gt!==null?X?i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,Nt.width,Nt.height,Gt,Nt.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,qt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Nt.width,Nt.height,Gt,Jt,Nt.data):i.texImage2D(o.TEXTURE_2D,dt,qt,Nt.width,Nt.height,0,Gt,Jt,Nt.data)}else if(A.isDataArrayTexture)X?(wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,yt,qt,vt.width,vt.height,vt.depth),i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Gt,Jt,vt.data)):i.texImage3D(o.TEXTURE_2D_ARRAY,0,qt,vt.width,vt.height,vt.depth,0,Gt,Jt,vt.data);else if(A.isData3DTexture)X?(wt&&i.texStorage3D(o.TEXTURE_3D,yt,qt,vt.width,vt.height,vt.depth),i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Gt,Jt,vt.data)):i.texImage3D(o.TEXTURE_3D,0,qt,vt.width,vt.height,vt.depth,0,Gt,Jt,vt.data);else if(A.isFramebufferTexture){if(wt)if(X)i.texStorage2D(o.TEXTURE_2D,yt,qt,vt.width,vt.height);else{let dt=vt.width,Tt=vt.height;for(let Zt=0;Zt<yt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,qt,dt,Tt,0,Gt,Jt,null),dt>>=1,Tt>>=1}}else if(oe.length>0&&fe){X&&wt&&i.texStorage2D(o.TEXTURE_2D,yt,qt,oe[0].width,oe[0].height);for(let dt=0,Tt=oe.length;dt<Tt;dt++)Nt=oe[dt],X?i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Gt,Jt,Nt):i.texImage2D(o.TEXTURE_2D,dt,qt,Gt,Jt,Nt);A.generateMipmaps=!1}else X?(wt&&i.texStorage2D(o.TEXTURE_2D,yt,qt,vt.width,vt.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,Jt,vt)):i.texImage2D(o.TEXTURE_2D,0,qt,Gt,Jt,vt);H(A,fe)&&B(Et),Ht.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function xe(U,A,tt){if(A.image.length!==6)return;const Et=Ut(U,A),St=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+tt);const Mt=s.get(St);if(St.version!==Mt.__version||Et===!0){i.activeTexture(o.TEXTURE0+tt);const Ht=Ue.getPrimaries(Ue.workingColorSpace),bt=A.colorSpace===hi?null:Ue.getPrimaries(A.colorSpace),Dt=A.colorSpace===hi||Ht===bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,ce=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let dt=0;dt<6;dt++)!Qt&&!ce?vt[dt]=w(A.image[dt],!1,!0,p):vt[dt]=ce?A.image[dt].image:A.image[dt],vt[dt]=cn(A,vt[dt]);const fe=vt[0],Gt=D(fe)||h,Jt=c.convert(A.format,A.colorSpace),qt=c.convert(A.type),Nt=$(A.internalFormat,Jt,qt,A.colorSpace),oe=h&&A.isVideoTexture!==!0,X=Mt.__version===void 0||Et===!0;let wt=C(A,fe,Gt);Ct(o.TEXTURE_CUBE_MAP,A,Gt);let yt;if(Qt){oe&&X&&i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,Nt,fe.width,fe.height);for(let dt=0;dt<6;dt++){yt=vt[dt].mipmaps;for(let Tt=0;Tt<yt.length;Tt++){const Zt=yt[Tt];A.format!==Ei?Jt!==null?oe?i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt,0,0,Zt.width,Zt.height,Jt,Zt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt,Nt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt,0,0,Zt.width,Zt.height,Jt,qt,Zt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt,Nt,Zt.width,Zt.height,0,Jt,qt,Zt.data)}}}else{yt=A.mipmaps,oe&&X&&(yt.length>0&&wt++,i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,Nt,vt[0].width,vt[0].height));for(let dt=0;dt<6;dt++)if(ce){oe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,vt[dt].width,vt[dt].height,Jt,qt,vt[dt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Nt,vt[dt].width,vt[dt].height,0,Jt,qt,vt[dt].data);for(let Tt=0;Tt<yt.length;Tt++){const Se=yt[Tt].image[dt].image;oe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt+1,0,0,Se.width,Se.height,Jt,qt,Se.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt+1,Nt,Se.width,Se.height,0,Jt,qt,Se.data)}}else{oe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Jt,qt,vt[dt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Nt,Jt,qt,vt[dt]);for(let Tt=0;Tt<yt.length;Tt++){const Zt=yt[Tt];oe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt+1,0,0,Jt,qt,Zt.image[dt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt+1,Nt,Jt,qt,Zt.image[dt])}}}H(A,Gt)&&B(o.TEXTURE_CUBE_MAP),Mt.__version=St.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function $t(U,A,tt,Et,St,Mt){const Ht=c.convert(tt.format,tt.colorSpace),bt=c.convert(tt.type),Dt=$(tt.internalFormat,Ht,bt,tt.colorSpace);if(!s.get(A).__hasExternalTextures){const ce=Math.max(1,A.width>>Mt),vt=Math.max(1,A.height>>Mt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,Mt,Dt,ce,vt,A.depth,0,Ht,bt,null):i.texImage2D(St,Mt,Dt,ce,vt,0,Ht,bt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),_e(A)?y.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Et,St,s.get(tt).__webglTexture,0,kt(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Et,St,s.get(tt).__webglTexture,Mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Q(U,A,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),A.depthBuffer&&!A.stencilBuffer){let Et=h===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(tt||_e(A)){const St=A.depthTexture;St&&St.isDepthTexture&&(St.type===Ia?Et=o.DEPTH_COMPONENT32F:St.type===Ba&&(Et=o.DEPTH_COMPONENT24));const Mt=kt(A);_e(A)?y.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Mt,Et,A.width,A.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,Mt,Et,A.width,A.height)}else o.renderbufferStorage(o.RENDERBUFFER,Et,A.width,A.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,U)}else if(A.depthBuffer&&A.stencilBuffer){const Et=kt(A);tt&&_e(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Et,o.DEPTH24_STENCIL8,A.width,A.height):_e(A)?y.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Et,o.DEPTH24_STENCIL8,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,U)}else{const Et=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let St=0;St<Et.length;St++){const Mt=Et[St],Ht=c.convert(Mt.format,Mt.colorSpace),bt=c.convert(Mt.type),Dt=$(Mt.internalFormat,Ht,bt,Mt.colorSpace),Qt=kt(A);tt&&_e(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Dt,A.width,A.height):_e(A)?y.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,Dt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Dt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function un(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ot(A.depthTexture,0);const Et=s.get(A.depthTexture).__webglTexture,St=kt(A);if(A.depthTexture.format===mr)_e(A)?y.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,St):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(A.depthTexture.format===Ms)_e(A)?y.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,St):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Bt(U){const A=s.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");un(A.__webglFramebuffer,U)}else if(tt){A.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Et]),A.__webglDepthbuffer[Et]=o.createRenderbuffer(),Q(A.__webglDepthbuffer[Et],U,!1)}else i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=o.createRenderbuffer(),Q(A.__webglDepthbuffer,U,!1);i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(U,A,tt){const Et=s.get(U);A!==void 0&&$t(Et.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Bt(U)}function At(U){const A=U.texture,tt=s.get(U),Et=s.get(A);U.addEventListener("dispose",ut),U.isWebGLMultipleRenderTargets!==!0&&(Et.__webglTexture===void 0&&(Et.__webglTexture=o.createTexture()),Et.__version=A.version,d.memory.textures++);const St=U.isWebGLCubeRenderTarget===!0,Mt=U.isWebGLMultipleRenderTargets===!0,Ht=D(U)||h;if(St){tt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(h&&A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer[bt]=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)tt.__webglFramebuffer[bt][Dt]=o.createFramebuffer()}else tt.__webglFramebuffer[bt]=o.createFramebuffer()}else{if(h&&A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer=[];for(let bt=0;bt<A.mipmaps.length;bt++)tt.__webglFramebuffer[bt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Mt)if(l.drawBuffers){const bt=U.texture;for(let Dt=0,Qt=bt.length;Dt<Qt;Dt++){const ce=s.get(bt[Dt]);ce.__webglTexture===void 0&&(ce.__webglTexture=o.createTexture(),d.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(h&&U.samples>0&&_e(U)===!1){const bt=Mt?A:[A];tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<bt.length;Dt++){const Qt=bt[Dt];tt.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Dt]);const ce=c.convert(Qt.format,Qt.colorSpace),vt=c.convert(Qt.type),fe=$(Qt.internalFormat,ce,vt,Qt.colorSpace,U.isXRRenderTarget===!0),Gt=kt(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,Gt,fe,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Q(tt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(St){i.bindTexture(o.TEXTURE_CUBE_MAP,Et.__webglTexture),Ct(o.TEXTURE_CUBE_MAP,A,Ht);for(let bt=0;bt<6;bt++)if(h&&A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)$t(tt.__webglFramebuffer[bt][Dt],U,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Dt);else $t(tt.__webglFramebuffer[bt],U,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);H(A,Ht)&&B(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Mt){const bt=U.texture;for(let Dt=0,Qt=bt.length;Dt<Qt;Dt++){const ce=bt[Dt],vt=s.get(ce);i.bindTexture(o.TEXTURE_2D,vt.__webglTexture),Ct(o.TEXTURE_2D,ce,Ht),$t(tt.__webglFramebuffer,U,ce,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,0),H(ce,Ht)&&B(o.TEXTURE_2D)}i.unbindTexture()}else{let bt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(h?bt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(bt,Et.__webglTexture),Ct(bt,A,Ht),h&&A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)$t(tt.__webglFramebuffer[Dt],U,A,o.COLOR_ATTACHMENT0,bt,Dt);else $t(tt.__webglFramebuffer,U,A,o.COLOR_ATTACHMENT0,bt,0);H(A,Ht)&&B(bt),i.unbindTexture()}U.depthBuffer&&Bt(U)}function re(U){const A=D(U)||h,tt=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let Et=0,St=tt.length;Et<St;Et++){const Mt=tt[Et];if(H(Mt,A)){const Ht=U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,bt=s.get(Mt).__webglTexture;i.bindTexture(Ht,bt),B(Ht),i.unbindTexture()}}}function Kt(U){if(h&&U.samples>0&&_e(U)===!1){const A=U.isWebGLMultipleRenderTargets?U.texture:[U.texture],tt=U.width,Et=U.height;let St=o.COLOR_BUFFER_BIT;const Mt=[],Ht=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,bt=s.get(U),Dt=U.isWebGLMultipleRenderTargets===!0;if(Dt)for(let Qt=0;Qt<A.length;Qt++)i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Qt=0;Qt<A.length;Qt++){Mt.push(o.COLOR_ATTACHMENT0+Qt),U.depthBuffer&&Mt.push(Ht);const ce=bt.__ignoreDepthValues!==void 0?bt.__ignoreDepthValues:!1;if(ce===!1&&(U.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Dt&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,bt.__webglColorRenderbuffer[Qt]),ce===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Ht]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Ht])),Dt){const vt=s.get(A[Qt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,vt,0)}o.blitFramebuffer(0,0,tt,Et,0,0,tt,Et,St,o.NEAREST),x&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Mt)}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let Qt=0;Qt<A.length;Qt++){i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,bt.__webglColorRenderbuffer[Qt]);const ce=s.get(A[Qt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,ce,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}}function kt(U){return Math.min(S,U.samples)}function _e(U){const A=s.get(U);return h&&U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ge(U){const A=d.render.frame;T.get(U)!==A&&(T.set(U,A),U.update())}function cn(U,A){const tt=U.colorSpace,Et=U.format,St=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===Th||tt!==ia&&tt!==hi&&(Ue.getTransfer(tt)===Ie?h===!1?e.has("EXT_sRGB")===!0&&Et===Ei?(U.format=Th,U.minFilter=fi,U.generateMipmaps=!1):A=_0.sRGBToLinear(A):(Et!==Ei||St!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),A}this.allocateTextureUnit=st,this.resetTextureUnits=W,this.setTexture2D=ot,this.setTexture2DArray=E,this.setTexture3D=N,this.setTextureCube=J,this.rebindTextures=jt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=_e}function Zb(o,e,i){const s=i.isWebGL2;function l(c,d=hi){let h;const m=Ue.getTransfer(d);if(c===Ga)return o.UNSIGNED_BYTE;if(c===u0)return o.UNSIGNED_SHORT_4_4_4_4;if(c===c0)return o.UNSIGNED_SHORT_5_5_5_1;if(c===Uy)return o.BYTE;if(c===Ny)return o.SHORT;if(c===wh)return o.UNSIGNED_SHORT;if(c===l0)return o.INT;if(c===Ba)return o.UNSIGNED_INT;if(c===Ia)return o.FLOAT;if(c===Do)return s?o.HALF_FLOAT:(h=e.get("OES_texture_half_float"),h!==null?h.HALF_FLOAT_OES:null);if(c===Oy)return o.ALPHA;if(c===Ei)return o.RGBA;if(c===zy)return o.LUMINANCE;if(c===Py)return o.LUMINANCE_ALPHA;if(c===mr)return o.DEPTH_COMPONENT;if(c===Ms)return o.DEPTH_STENCIL;if(c===Th)return h=e.get("EXT_sRGB"),h!==null?h.SRGB_ALPHA_EXT:null;if(c===By)return o.RED;if(c===f0)return o.RED_INTEGER;if(c===Iy)return o.RG;if(c===h0)return o.RG_INTEGER;if(c===d0)return o.RGBA_INTEGER;if(c===Ff||c===Hf||c===Gf||c===Vf)if(m===Ie)if(h=e.get("WEBGL_compressed_texture_s3tc_srgb"),h!==null){if(c===Ff)return h.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Hf)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===Gf)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===Vf)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(h=e.get("WEBGL_compressed_texture_s3tc"),h!==null){if(c===Ff)return h.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Hf)return h.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===Gf)return h.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===Vf)return h.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===Bg||c===Ig||c===Fg||c===Hg)if(h=e.get("WEBGL_compressed_texture_pvrtc"),h!==null){if(c===Bg)return h.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===Ig)return h.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===Fg)return h.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===Hg)return h.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===Fy)return h=e.get("WEBGL_compressed_texture_etc1"),h!==null?h.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===Gg||c===Vg)if(h=e.get("WEBGL_compressed_texture_etc"),h!==null){if(c===Gg)return m===Ie?h.COMPRESSED_SRGB8_ETC2:h.COMPRESSED_RGB8_ETC2;if(c===Vg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:h.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===Xg||c===Wg||c===kg||c===qg||c===Yg||c===jg||c===Zg||c===Kg||c===Qg||c===Jg||c===$g||c===t_||c===e_||c===n_)if(h=e.get("WEBGL_compressed_texture_astc"),h!==null){if(c===Xg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:h.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===Wg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:h.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===kg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:h.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===qg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:h.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===Yg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:h.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===jg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:h.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===Zg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:h.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===Kg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:h.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===Qg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:h.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===Jg)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:h.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===$g)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:h.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===t_)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:h.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===e_)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:h.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===n_)return m===Ie?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:h.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===Xf||c===i_||c===a_)if(h=e.get("EXT_texture_compression_bptc"),h!==null){if(c===Xf)return m===Ie?h.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:h.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===i_)return h.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===a_)return h.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===Hy||c===r_||c===s_||c===o_)if(h=e.get("EXT_texture_compression_rgtc"),h!==null){if(c===Xf)return h.COMPRESSED_RED_RGTC1_EXT;if(c===r_)return h.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===s_)return h.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===o_)return h.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===pr?s?o.UNSIGNED_INT_24_8:(h=e.get("WEBGL_depth_texture"),h!==null?h.UNSIGNED_INT_24_8_WEBGL:null):o[c]!==void 0?o[c]:null}return{convert:l}}class Kb extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gs extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qb={type:"move"};class ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),v=this._getHandJoint(p,R);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const g=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],y=g.position.distanceTo(S.position),x=.02,T=.005;p.inputState.pinching&&y>x+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=x-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new gs;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Jb extends ti{constructor(e,i,s,l,c,d,h,m,p,g){if(g=g!==void 0?g:mr,g!==mr&&g!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===mr&&(s=Ba),s===void 0&&g===Ms&&(s=pr),super(null,l,c,d,h,m,g,s,p),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:Dn,this.minFilter=m!==void 0?m:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class $b extends Es{constructor(e,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",m=1,p=null,g=null,S=null,y=null,x=null,T=null;const R=i.getContextAttributes();let M=null,v=null;const z=[],w=[],D=new $n;D.layers.enable(1),D.viewport=new mn;const P=new $n;P.layers.enable(2),P.viewport=new mn;const H=[D,P],B=new Kb;B.layers.enable(1),B.layers.enable(2);let $=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let N=z[E];return N===void 0&&(N=new ph,z[E]=N),N.getTargetRaySpace()},this.getControllerGrip=function(E){let N=z[E];return N===void 0&&(N=new ph,z[E]=N),N.getGripSpace()},this.getHand=function(E){let N=z[E];return N===void 0&&(N=new ph,z[E]=N),N.getHandSpace()};function O(E){const N=w.indexOf(E.inputSource);if(N===-1)return;const J=z[N];J!==void 0&&(J.update(E.inputSource,E.frame,p||d),J.dispatchEvent({type:E.type,data:E.inputSource}))}function ft(){l.removeEventListener("select",O),l.removeEventListener("selectstart",O),l.removeEventListener("selectend",O),l.removeEventListener("squeeze",O),l.removeEventListener("squeezestart",O),l.removeEventListener("squeezeend",O),l.removeEventListener("end",ft),l.removeEventListener("inputsourceschange",ut);for(let E=0;E<z.length;E++){const N=w[E];N!==null&&(w[E]=null,z[E].disconnect(N))}$=null,C=null,e.setRenderTarget(M),x=null,y=null,S=null,l=null,v=null,ot.stop(),s.isPresenting=!1,s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){c=E,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){h=E,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(E){p=E},this.getBaseLayer=function(){return y!==null?y:x},this.getBinding=function(){return S},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(E){if(l=E,l!==null){if(M=e.getRenderTarget(),l.addEventListener("select",O),l.addEventListener("selectstart",O),l.addEventListener("selectend",O),l.addEventListener("squeeze",O),l.addEventListener("squeezestart",O),l.addEventListener("squeezeend",O),l.addEventListener("end",ft),l.addEventListener("inputsourceschange",ut),R.xrCompatible!==!0&&await i.makeXRCompatible(),l.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const N={antialias:l.renderState.layers===void 0?R.antialias:!0,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(l,i,N),l.updateRenderState({baseLayer:x}),v=new _r(x.framebufferWidth,x.framebufferHeight,{format:Ei,type:Ga,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil})}else{let N=null,J=null,lt=null;R.depth&&(lt=R.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,N=R.stencil?Ms:mr,J=R.stencil?pr:Ba);const _t={colorFormat:i.RGBA8,depthFormat:lt,scaleFactor:c};S=new XRWebGLBinding(l,i),y=S.createProjectionLayer(_t),l.updateRenderState({layers:[y]}),v=new _r(y.textureWidth,y.textureHeight,{format:Ei,type:Ga,depthTexture:new Jb(y.textureWidth,y.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0});const xt=e.properties.get(v);xt.__ignoreDepthValues=y.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),ot.setContext(l),ot.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function ut(E){for(let N=0;N<E.removed.length;N++){const J=E.removed[N],lt=w.indexOf(J);lt>=0&&(w[lt]=null,z[lt].disconnect(J))}for(let N=0;N<E.added.length;N++){const J=E.added[N];let lt=w.indexOf(J);if(lt===-1){for(let xt=0;xt<z.length;xt++)if(xt>=w.length){w.push(J),lt=xt;break}else if(w[xt]===null){w[xt]=J,lt=xt;break}if(lt===-1)break}const _t=z[lt];_t&&_t.connect(J)}}const gt=new Z,V=new Z;function at(E,N,J){gt.setFromMatrixPosition(N.matrixWorld),V.setFromMatrixPosition(J.matrixWorld);const lt=gt.distanceTo(V),_t=N.projectionMatrix.elements,xt=J.projectionMatrix.elements,Ct=_t[14]/(_t[10]-1),Ut=_t[14]/(_t[10]+1),Ot=(_t[9]+1)/_t[5],xe=(_t[9]-1)/_t[5],$t=(_t[8]-1)/_t[0],Q=(xt[8]+1)/xt[0],un=Ct*$t,Bt=Ct*Q,jt=lt/(-$t+Q),At=jt*-$t;N.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(At),E.translateZ(jt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert();const re=Ct+jt,Kt=Ut+jt,kt=un-At,_e=Bt+(lt-At),Ge=Ot*Ut/Kt*re,cn=xe*Ut/Kt*re;E.projectionMatrix.makePerspective(kt,_e,Ge,cn,re,Kt),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}function I(E,N){N===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(N.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(l===null)return;B.near=P.near=D.near=E.near,B.far=P.far=D.far=E.far,($!==B.near||C!==B.far)&&(l.updateRenderState({depthNear:B.near,depthFar:B.far}),$=B.near,C=B.far);const N=E.parent,J=B.cameras;I(B,N);for(let lt=0;lt<J.length;lt++)I(J[lt],N);J.length===2?at(B,D,P):B.projectionMatrix.copy(D.projectionMatrix),W(E,B,N)};function W(E,N,J){J===null?E.matrix.copy(N.matrixWorld):(E.matrix.copy(J.matrixWorld),E.matrix.invert(),E.matrix.multiply(N.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(N.projectionMatrix),E.projectionMatrixInverse.copy(N.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=vu*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(y===null&&x===null))return m},this.setFoveation=function(E){m=E,y!==null&&(y.fixedFoveation=E),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=E)};let st=null;function ht(E,N){if(g=N.getViewerPose(p||d),T=N,g!==null){const J=g.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let lt=!1;J.length!==B.cameras.length&&(B.cameras.length=0,lt=!0);for(let _t=0;_t<J.length;_t++){const xt=J[_t];let Ct=null;if(x!==null)Ct=x.getViewport(xt);else{const Ot=S.getViewSubImage(y,xt);Ct=Ot.viewport,_t===0&&(e.setRenderTargetTextures(v,Ot.colorTexture,y.ignoreDepthValues?void 0:Ot.depthStencilTexture),e.setRenderTarget(v))}let Ut=H[_t];Ut===void 0&&(Ut=new $n,Ut.layers.enable(_t),Ut.viewport=new mn,H[_t]=Ut),Ut.matrix.fromArray(xt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(xt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),_t===0&&(B.matrix.copy(Ut.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),lt===!0&&B.cameras.push(Ut)}}for(let J=0;J<z.length;J++){const lt=w[J],_t=z[J];lt!==null&&_t!==void 0&&_t.update(lt,N,p||d)}st&&st(E,N),N.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:N}),T=null}const ot=new C0;ot.setAnimationLoop(ht),this.setAnimationLoop=function(E){st=E},this.dispose=function(){}}}function tA(o,e){function i(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function s(M,v){v.color.getRGB(M.fogColor.value,b0(o)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function l(M,v,z,w,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(M,v):v.isMeshToonMaterial?(c(M,v),S(M,v)):v.isMeshPhongMaterial?(c(M,v),g(M,v)):v.isMeshStandardMaterial?(c(M,v),y(M,v),v.isMeshPhysicalMaterial&&x(M,v,D)):v.isMeshMatcapMaterial?(c(M,v),T(M,v)):v.isMeshDepthMaterial?c(M,v):v.isMeshDistanceMaterial?(c(M,v),R(M,v)):v.isMeshNormalMaterial?c(M,v):v.isLineBasicMaterial?(d(M,v),v.isLineDashedMaterial&&h(M,v)):v.isPointsMaterial?m(M,v,z,w):v.isSpriteMaterial?p(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,i(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Gn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,i(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Gn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,i(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,i(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const z=e.get(v).envMap;if(z&&(M.envMap.value=z,M.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap){M.lightMap.value=v.lightMap;const w=o._useLegacyLights===!0?Math.PI:1;M.lightMapIntensity.value=v.lightMapIntensity*w,i(v.lightMap,M.lightMapTransform)}v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,M.aoMapTransform))}function d(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform))}function h(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function m(M,v,z,w){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*z,M.scale.value=w*.5,v.map&&(M.map.value=v.map,i(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function p(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function g(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function S(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function y(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,M.roughnessMapTransform)),e.get(v).envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function x(M,v,z){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Gn&&M.clearcoatNormalScale.value.negate())),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,v){v.matcap&&(M.matcap.value=v.matcap)}function R(M,v){const z=e.get(v).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function eA(o,e,i,s){let l={},c={},d=[];const h=i.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function m(z,w){const D=w.program;s.uniformBlockBinding(z,D)}function p(z,w){let D=l[z.id];D===void 0&&(T(z),D=g(z),l[z.id]=D,z.addEventListener("dispose",M));const P=w.program;s.updateUBOMapping(z,P);const H=e.render.frame;c[z.id]!==H&&(y(z),c[z.id]=H)}function g(z){const w=S();z.__bindingPointIndex=w;const D=o.createBuffer(),P=z.__size,H=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,P,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,D),D}function S(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(z){const w=l[z.id],D=z.uniforms,P=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let H=0,B=D.length;H<B;H++){const $=D[H];if(x($,H,P)===!0){const C=$.__offset,O=Array.isArray($.value)?$.value:[$.value];let ft=0;for(let ut=0;ut<O.length;ut++){const gt=O[ut],V=R(gt);typeof gt=="number"?($.__data[0]=gt,o.bufferSubData(o.UNIFORM_BUFFER,C+ft,$.__data)):gt.isMatrix3?($.__data[0]=gt.elements[0],$.__data[1]=gt.elements[1],$.__data[2]=gt.elements[2],$.__data[3]=gt.elements[0],$.__data[4]=gt.elements[3],$.__data[5]=gt.elements[4],$.__data[6]=gt.elements[5],$.__data[7]=gt.elements[0],$.__data[8]=gt.elements[6],$.__data[9]=gt.elements[7],$.__data[10]=gt.elements[8],$.__data[11]=gt.elements[0]):(gt.toArray($.__data,ft),ft+=V.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,C,$.__data)}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(z,w,D){const P=z.value;if(D[w]===void 0){if(typeof P=="number")D[w]=P;else{const H=Array.isArray(P)?P:[P],B=[];for(let $=0;$<H.length;$++)B.push(H[$].clone());D[w]=B}return!0}else if(typeof P=="number"){if(D[w]!==P)return D[w]=P,!0}else{const H=Array.isArray(D[w])?D[w]:[D[w]],B=Array.isArray(P)?P:[P];for(let $=0;$<H.length;$++){const C=H[$];if(C.equals(B[$])===!1)return C.copy(B[$]),!0}}return!1}function T(z){const w=z.uniforms;let D=0;const P=16;let H=0;for(let B=0,$=w.length;B<$;B++){const C=w[B],O={boundary:0,storage:0},ft=Array.isArray(C.value)?C.value:[C.value];for(let ut=0,gt=ft.length;ut<gt;ut++){const V=ft[ut],at=R(V);O.boundary+=at.boundary,O.storage+=at.storage}if(C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=D,B>0){H=D%P;const ut=P-H;H!==0&&ut-O.boundary<0&&(D+=P-H,C.__offset=D)}D+=O.storage}return H=D%P,H>0&&(D+=P-H),z.__size=D,z.__cache={},this}function R(z){const w={boundary:0,storage:0};return typeof z=="number"?(w.boundary=4,w.storage=4):z.isVector2?(w.boundary=8,w.storage=8):z.isVector3||z.isColor?(w.boundary=16,w.storage=12):z.isVector4?(w.boundary=16,w.storage=16):z.isMatrix3?(w.boundary=48,w.storage=48):z.isMatrix4?(w.boundary=64,w.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),w}function M(z){const w=z.target;w.removeEventListener("dispose",M);const D=d.indexOf(w.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(l[w.id]),delete l[w.id],delete c[w.id]}function v(){for(const z in l)o.deleteBuffer(l[z]);d=[],l={},c={}}return{bind:m,update:p,dispose:v}}class O0{constructor(e={}){const{canvas:i=$y(),context:s=null,depth:l=!0,stencil:c=!0,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:S=!1}=e;this.isWebGLRenderer=!0;let y;s!==null?y=s.getContextAttributes().alpha:y=d;const x=new Uint32Array(4),T=new Int32Array(4);let R=null,M=null;const v=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this._useLegacyLights=!1,this.toneMapping=Ha,this.toneMappingExposure=1;const w=this;let D=!1,P=0,H=0,B=null,$=-1,C=null;const O=new mn,ft=new mn;let ut=null;const gt=new ge(0);let V=0,at=i.width,I=i.height,W=1,st=null,ht=null;const ot=new mn(0,0,at,I),E=new mn(0,0,at,I);let N=!1;const J=new Uh;let lt=!1,_t=!1,xt=null;const Ct=new en,Ut=new Te,Ot=new Z,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $t(){return B===null?W:1}let Q=s;function un(L,q){for(let et=0;et<L.length;et++){const it=L[et],rt=i.getContext(it,q);if(rt!==null)return rt}return null}try{const L={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:S};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Ch}`),i.addEventListener("webglcontextlost",oe,!1),i.addEventListener("webglcontextrestored",X,!1),i.addEventListener("webglcontextcreationerror",wt,!1),Q===null){const q=["webgl2","webgl","experimental-webgl"];if(w.isWebGL1Renderer===!0&&q.shift(),Q=un(q,L),Q===null)throw un(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Bt,jt,At,re,Kt,kt,_e,Ge,cn,U,A,tt,Et,St,Mt,Ht,bt,Dt,Qt,ce,vt,fe,Gt,Jt;function qt(){Bt=new fT(Q),jt=new rT(Q,Bt,e),Bt.init(jt),fe=new Zb(Q,Bt,jt),At=new Yb(Q,Bt,jt),re=new pT(Q),Kt=new Nb,kt=new jb(Q,Bt,At,Kt,jt,fe,re),_e=new oT(w),Ge=new cT(w),cn=new TM(Q,jt),Gt=new iT(Q,Bt,cn,jt),U=new hT(Q,cn,re,Gt),A=new vT(Q,U,cn,re),Qt=new _T(Q,jt,kt),Ht=new sT(Kt),tt=new Ub(w,_e,Ge,Bt,jt,Gt,Ht),Et=new tA(w,Kt),St=new zb,Mt=new Gb(Bt,jt),Dt=new nT(w,_e,Ge,At,A,y,m),bt=new qb(w,A,jt),Jt=new eA(Q,re,jt,At),ce=new aT(Q,Bt,re,jt),vt=new dT(Q,Bt,re,jt),re.programs=tt.programs,w.capabilities=jt,w.extensions=Bt,w.properties=Kt,w.renderLists=St,w.shadowMap=bt,w.state=At,w.info=re}qt();const Nt=new $b(w,Q);this.xr=Nt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const L=Bt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Bt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize(at,I,!1))},this.getSize=function(L){return L.set(at,I)},this.setSize=function(L,q,et=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}at=L,I=q,i.width=Math.floor(L*W),i.height=Math.floor(q*W),et===!0&&(i.style.width=L+"px",i.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(at*W,I*W).floor()},this.setDrawingBufferSize=function(L,q,et){at=L,I=q,W=et,i.width=Math.floor(L*et),i.height=Math.floor(q*et),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(ot)},this.setViewport=function(L,q,et,it){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,q,et,it),At.viewport(O.copy(ot).multiplyScalar(W).floor())},this.getScissor=function(L){return L.copy(E)},this.setScissor=function(L,q,et,it){L.isVector4?E.set(L.x,L.y,L.z,L.w):E.set(L,q,et,it),At.scissor(ft.copy(E).multiplyScalar(W).floor())},this.getScissorTest=function(){return N},this.setScissorTest=function(L){At.setScissorTest(N=L)},this.setOpaqueSort=function(L){st=L},this.setTransparentSort=function(L){ht=L},this.getClearColor=function(L){return L.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(L=!0,q=!0,et=!0){let it=0;if(L){let rt=!1;if(B!==null){const Lt=B.texture.format;rt=Lt===d0||Lt===h0||Lt===f0}if(rt){const Lt=B.texture.type,Pt=Lt===Ga||Lt===Ba||Lt===wh||Lt===pr||Lt===u0||Lt===c0,Xt=Dt.getClearColor(),Wt=Dt.getClearAlpha(),Ft=Xt.r,te=Xt.g,ee=Xt.b;Pt?(x[0]=Ft,x[1]=te,x[2]=ee,x[3]=Wt,Q.clearBufferuiv(Q.COLOR,0,x)):(T[0]=Ft,T[1]=te,T[2]=ee,T[3]=Wt,Q.clearBufferiv(Q.COLOR,0,T))}else it|=Q.COLOR_BUFFER_BIT}q&&(it|=Q.DEPTH_BUFFER_BIT),et&&(it|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",oe,!1),i.removeEventListener("webglcontextrestored",X,!1),i.removeEventListener("webglcontextcreationerror",wt,!1),St.dispose(),Mt.dispose(),Kt.dispose(),_e.dispose(),Ge.dispose(),A.dispose(),Gt.dispose(),Jt.dispose(),tt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",fn),Nt.removeEventListener("sessionend",Ce),xt&&(xt.dispose(),xt=null),hn.stop()};function oe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const L=re.autoReset,q=bt.enabled,et=bt.autoUpdate,it=bt.needsUpdate,rt=bt.type;qt(),re.autoReset=L,bt.enabled=q,bt.autoUpdate=et,bt.needsUpdate=it,bt.type=rt}function wt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function yt(L){const q=L.target;q.removeEventListener("dispose",yt),dt(q)}function dt(L){Tt(L),Kt.remove(L)}function Tt(L){const q=Kt.get(L).programs;q!==void 0&&(q.forEach(function(et){tt.releaseProgram(et)}),L.isShaderMaterial&&tt.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,et,it,rt,Lt){q===null&&(q=xe);const Pt=rt.isMesh&&rt.matrixWorld.determinant()<0,Xt=xn(L,q,et,it,rt);At.setMaterial(it,Pt);let Wt=et.index,Ft=1;if(it.wireframe===!0){if(Wt=U.getWireframeAttribute(et),Wt===void 0)return;Ft=2}const te=et.drawRange,ee=et.attributes.position;let be=te.start*Ft,Ye=(te.start+te.count)*Ft;Lt!==null&&(be=Math.max(be,Lt.start*Ft),Ye=Math.min(Ye,(Lt.start+Lt.count)*Ft)),Wt!==null?(be=Math.max(be,0),Ye=Math.min(Ye,Wt.count)):ee!=null&&(be=Math.max(be,0),Ye=Math.min(Ye,ee.count));const je=Ye-be;if(je<0||je===1/0)return;Gt.setup(rt,it,Xt,et,Wt);let ei,Oe=ce;if(Wt!==null&&(ei=cn.get(Wt),Oe=vt,Oe.setIndex(ei)),rt.isMesh)it.wireframe===!0?(At.setLineWidth(it.wireframeLinewidth*$t()),Oe.setMode(Q.LINES)):Oe.setMode(Q.TRIANGLES);else if(rt.isLine){let le=it.linewidth;le===void 0&&(le=1),At.setLineWidth(le*$t()),rt.isLineSegments?Oe.setMode(Q.LINES):rt.isLineLoop?Oe.setMode(Q.LINE_LOOP):Oe.setMode(Q.LINE_STRIP)}else rt.isPoints?Oe.setMode(Q.POINTS):rt.isSprite&&Oe.setMode(Q.TRIANGLES);if(rt.isInstancedMesh)Oe.renderInstances(be,je,rt.count);else if(et.isInstancedBufferGeometry){const le=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,sa=Math.min(et.instanceCount,le);Oe.renderInstances(be,je,sa)}else Oe.render(be,je)};function Zt(L,q,et){L.transparent===!0&&L.side===ea&&L.forceSinglePass===!1?(L.side=Gn,L.needsUpdate=!0,Xa(L,q,et),L.side=Va,L.needsUpdate=!0,Xa(L,q,et),L.side=ea):Xa(L,q,et)}this.compile=function(L,q,et=null){et===null&&(et=L),M=Mt.get(et),M.init(),z.push(M),et.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),L!==et&&L.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),M.setupLights(w._useLegacyLights);const it=new Set;return L.traverse(function(rt){const Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let Pt=0;Pt<Lt.length;Pt++){const Xt=Lt[Pt];Zt(Xt,et,rt),it.add(Xt)}else Zt(Lt,et,rt),it.add(Lt)}),z.pop(),M=null,it},this.compileAsync=function(L,q,et=null){const it=this.compile(L,q,et);return new Promise(rt=>{function Lt(){if(it.forEach(function(Pt){Kt.get(Pt).currentProgram.isReady()&&it.delete(Pt)}),it.size===0){rt(L);return}setTimeout(Lt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Se=null;function Fe(L){Se&&Se(L)}function fn(){hn.stop()}function Ce(){hn.start()}const hn=new C0;hn.setAnimationLoop(Fe),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(L){Se=L,Nt.setAnimationLoop(L),L===null?hn.stop():hn.start()},Nt.addEventListener("sessionstart",fn),Nt.addEventListener("sessionend",Ce),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(q),q=Nt.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,q,B),M=Mt.get(L,z.length),M.init(),z.push(M),Ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,lt=Ht.init(this.clippingPlanes,_t),R=St.get(L,v.length),R.init(),v.push(R),Vn(L,q,0,w.sortObjects),R.finish(),w.sortObjects===!0&&R.sort(st,ht),this.info.render.frame++,lt===!0&&Ht.beginShadows();const et=M.state.shadowsArray;if(bt.render(et,L,q),lt===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),Dt.render(R,L),M.setupLights(w._useLegacyLights),q.isArrayCamera){const it=q.cameras;for(let rt=0,Lt=it.length;rt<Lt;rt++){const Pt=it[rt];As(R,L,Pt,Pt.viewport)}}else As(R,L,q);B!==null&&(kt.updateMultisampleRenderTarget(B),kt.updateRenderTargetMipmap(B)),L.isScene===!0&&L.onAfterRender(w,L,q),Gt.resetDefaultState(),$=-1,C=null,z.pop(),z.length>0?M=z[z.length-1]:M=null,v.pop(),v.length>0?R=v[v.length-1]:R=null};function Vn(L,q,et,it){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){it&&Ot.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ct);const Pt=A.update(L),Xt=L.material;Xt.visible&&R.push(L,Pt,Xt,et,Ot.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){const Pt=A.update(L),Xt=L.material;if(it&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ot.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ot.copy(Pt.boundingSphere.center)),Ot.applyMatrix4(L.matrixWorld).applyMatrix4(Ct)),Array.isArray(Xt)){const Wt=Pt.groups;for(let Ft=0,te=Wt.length;Ft<te;Ft++){const ee=Wt[Ft],be=Xt[ee.materialIndex];be&&be.visible&&R.push(L,Pt,be,et,Ot.z,ee)}}else Xt.visible&&R.push(L,Pt,Xt,et,Ot.z,null)}}const Lt=L.children;for(let Pt=0,Xt=Lt.length;Pt<Xt;Pt++)Vn(Lt[Pt],q,et,it)}function As(L,q,et,it){const rt=L.opaque,Lt=L.transmissive,Pt=L.transparent;M.setupLightsView(et),lt===!0&&Ht.setGlobalState(w.clippingPlanes,et),Lt.length>0&&Rs(rt,Lt,q,et),it&&At.viewport(O.copy(it)),rt.length>0&&aa(rt,q,et),Lt.length>0&&aa(Lt,q,et),Pt.length>0&&aa(Pt,q,et),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Rs(L,q,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;const Lt=jt.isWebGL2;xt===null&&(xt=new _r(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")?Do:Ga,minFilter:Lo,samples:Lt?4:0})),w.getDrawingBufferSize(Ut),Lt?xt.setSize(Ut.x,Ut.y):xt.setSize(bh(Ut.x),bh(Ut.y));const Pt=w.getRenderTarget();w.setRenderTarget(xt),w.getClearColor(gt),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear();const Xt=w.toneMapping;w.toneMapping=Ha,aa(L,et,it),kt.updateMultisampleRenderTarget(xt),kt.updateRenderTargetMipmap(xt);let Wt=!1;for(let Ft=0,te=q.length;Ft<te;Ft++){const ee=q[Ft],be=ee.object,Ye=ee.geometry,je=ee.material,ei=ee.group;if(je.side===ea&&be.layers.test(it.layers)){const Oe=je.side;je.side=Gn,je.needsUpdate=!0,Cs(be,et,it,Ye,je,ei),je.side=Oe,je.needsUpdate=!0,Wt=!0}}Wt===!0&&(kt.updateMultisampleRenderTarget(xt),kt.updateRenderTargetMipmap(xt)),w.setRenderTarget(Pt),w.setClearColor(gt,V),w.toneMapping=Xt}function aa(L,q,et){const it=q.isScene===!0?q.overrideMaterial:null;for(let rt=0,Lt=L.length;rt<Lt;rt++){const Pt=L[rt],Xt=Pt.object,Wt=Pt.geometry,Ft=it===null?Pt.material:it,te=Pt.group;Xt.layers.test(et.layers)&&Cs(Xt,q,et,Wt,Ft,te)}}function Cs(L,q,et,it,rt,Lt){L.onBeforeRender(w,q,et,it,rt,Lt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),rt.onBeforeRender(w,q,et,it,L,Lt),rt.transparent===!0&&rt.side===ea&&rt.forceSinglePass===!1?(rt.side=Gn,rt.needsUpdate=!0,w.renderBufferDirect(et,q,it,rt,L,Lt),rt.side=Va,rt.needsUpdate=!0,w.renderBufferDirect(et,q,it,rt,L,Lt),rt.side=ea):w.renderBufferDirect(et,q,it,rt,L,Lt),L.onAfterRender(w,q,et,it,rt,Lt)}function Xa(L,q,et){q.isScene!==!0&&(q=xe);const it=Kt.get(L),rt=M.state.lights,Lt=M.state.shadowsArray,Pt=rt.state.version,Xt=tt.getParameters(L,rt.state,Lt,q,et),Wt=tt.getProgramCacheKey(Xt);let Ft=it.programs;it.environment=L.isMeshStandardMaterial?q.environment:null,it.fog=q.fog,it.envMap=(L.isMeshStandardMaterial?Ge:_e).get(L.envMap||it.environment),Ft===void 0&&(L.addEventListener("dispose",yt),Ft=new Map,it.programs=Ft);let te=Ft.get(Wt);if(te!==void 0){if(it.currentProgram===te&&it.lightsStateVersion===Pt)return qe(L,Xt),te}else Xt.uniforms=tt.getUniforms(L),L.onBuild(et,Xt,w),L.onBeforeCompile(Xt,w),te=tt.acquireProgram(Xt,Wt),Ft.set(Wt,te),it.uniforms=Xt.uniforms;const ee=it.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ee.clippingPlanes=Ht.uniform),qe(L,Xt),it.needsLights=ws(L),it.lightsStateVersion=Pt,it.needsLights&&(ee.ambientLightColor.value=rt.state.ambient,ee.lightProbe.value=rt.state.probe,ee.directionalLights.value=rt.state.directional,ee.directionalLightShadows.value=rt.state.directionalShadow,ee.spotLights.value=rt.state.spot,ee.spotLightShadows.value=rt.state.spotShadow,ee.rectAreaLights.value=rt.state.rectArea,ee.ltc_1.value=rt.state.rectAreaLTC1,ee.ltc_2.value=rt.state.rectAreaLTC2,ee.pointLights.value=rt.state.point,ee.pointLightShadows.value=rt.state.pointShadow,ee.hemisphereLights.value=rt.state.hemi,ee.directionalShadowMap.value=rt.state.directionalShadowMap,ee.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ee.spotShadowMap.value=rt.state.spotShadowMap,ee.spotLightMatrix.value=rt.state.spotLightMatrix,ee.spotLightMap.value=rt.state.spotLightMap,ee.pointShadowMap.value=rt.state.pointShadowMap,ee.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.currentProgram=te,it.uniformsList=null,te}function pi(L){if(L.uniformsList===null){const q=L.currentProgram.getUniforms();L.uniformsList=hu.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function qe(L,q){const et=Kt.get(L);et.outputColorSpace=q.outputColorSpace,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function xn(L,q,et,it,rt){q.isScene!==!0&&(q=xe),kt.resetTextureUnits();const Lt=q.fog,Pt=it.isMeshStandardMaterial?q.environment:null,Xt=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ia,Wt=(it.isMeshStandardMaterial?Ge:_e).get(it.envMap||Pt),Ft=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,te=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ee=!!et.morphAttributes.position,be=!!et.morphAttributes.normal,Ye=!!et.morphAttributes.color;let je=Ha;it.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(je=w.toneMapping);const ei=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Oe=ei!==void 0?ei.length:0,le=Kt.get(it),sa=M.state.lights;if(lt===!0&&(_t===!0||L!==C)){const Cn=L===C&&it.id===$;Ht.setState(it,L,Cn)}let ze=!1;it.version===le.__version?(le.needsLights&&le.lightsStateVersion!==sa.state.version||le.outputColorSpace!==Xt||rt.isInstancedMesh&&le.instancing===!1||!rt.isInstancedMesh&&le.instancing===!0||rt.isSkinnedMesh&&le.skinning===!1||!rt.isSkinnedMesh&&le.skinning===!0||rt.isInstancedMesh&&le.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&le.instancingColor===!1&&rt.instanceColor!==null||le.envMap!==Wt||it.fog===!0&&le.fog!==Lt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Ht.numPlanes||le.numIntersection!==Ht.numIntersection)||le.vertexAlphas!==Ft||le.vertexTangents!==te||le.morphTargets!==ee||le.morphNormals!==be||le.morphColors!==Ye||le.toneMapping!==je||jt.isWebGL2===!0&&le.morphTargetsCount!==Oe)&&(ze=!0):(ze=!0,le.__version=it.version);let gn=le.currentProgram;ze===!0&&(gn=Xa(it,q,rt));let Rn=!1,oa=!1,Ls=!1;const rn=gn.getUniforms(),Ti=le.uniforms;if(At.useProgram(gn.program)&&(Rn=!0,oa=!0,Ls=!0),it.id!==$&&($=it.id,oa=!0),Rn||C!==L){rn.setValue(Q,"projectionMatrix",L.projectionMatrix),rn.setValue(Q,"viewMatrix",L.matrixWorldInverse);const Cn=rn.map.cameraPosition;Cn!==void 0&&Cn.setValue(Q,Ot.setFromMatrixPosition(L.matrixWorld)),jt.logarithmicDepthBuffer&&rn.setValue(Q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&rn.setValue(Q,"isOrthographic",L.isOrthographicCamera===!0),C!==L&&(C=L,oa=!0,Ls=!0)}if(rt.isSkinnedMesh){rn.setOptional(Q,rt,"bindMatrix"),rn.setOptional(Q,rt,"bindMatrixInverse");const Cn=rt.skeleton;Cn&&(jt.floatVertexTextures?(Cn.boneTexture===null&&Cn.computeBoneTexture(),rn.setValue(Q,"boneTexture",Cn.boneTexture,kt),rn.setValue(Q,"boneTextureSize",Cn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const la=et.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0&&jt.isWebGL2===!0)&&Qt.update(rt,et,gn),(oa||le.receiveShadow!==rt.receiveShadow)&&(le.receiveShadow=rt.receiveShadow,rn.setValue(Q,"receiveShadow",rt.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Ti.envMap.value=Wt,Ti.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),oa&&(rn.setValue(Q,"toneMappingExposure",w.toneMappingExposure),le.needsLights&&ra(Ti,Ls),Lt&&it.fog===!0&&Et.refreshFogUniforms(Ti,Lt),Et.refreshMaterialUniforms(Ti,it,W,I,xt),hu.upload(Q,pi(le),Ti,kt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(hu.upload(Q,pi(le),Ti,kt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&rn.setValue(Q,"center",rt.center),rn.setValue(Q,"modelViewMatrix",rt.modelViewMatrix),rn.setValue(Q,"normalMatrix",rt.normalMatrix),rn.setValue(Q,"modelMatrix",rt.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Cn=it.uniformsGroups;for(let En=0,Ds=Cn.length;En<Ds;En++)if(jt.isWebGL2){const Us=Cn[En];Jt.update(Us,gn),Jt.bind(Us,gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gn}function ra(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function ws(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,q,et){Kt.get(L.texture).__webglTexture=q,Kt.get(L.depthTexture).__webglTexture=et;const it=Kt.get(L);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=et===void 0,it.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,q){const et=Kt.get(L);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,et=0){B=L,P=q,H=et;let it=!0,rt=null,Lt=!1,Pt=!1;if(L){const Wt=Kt.get(L);Wt.__useDefaultFramebuffer!==void 0?(At.bindFramebuffer(Q.FRAMEBUFFER,null),it=!1):Wt.__webglFramebuffer===void 0?kt.setupRenderTarget(L):Wt.__hasExternalTextures&&kt.rebindTextures(L,Kt.get(L.texture).__webglTexture,Kt.get(L.depthTexture).__webglTexture);const Ft=L.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);const te=Kt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(te[q])?rt=te[q][et]:rt=te[q],Lt=!0):jt.isWebGL2&&L.samples>0&&kt.useMultisampledRTT(L)===!1?rt=Kt.get(L).__webglMultisampledFramebuffer:Array.isArray(te)?rt=te[et]:rt=te,O.copy(L.viewport),ft.copy(L.scissor),ut=L.scissorTest}else O.copy(ot).multiplyScalar(W).floor(),ft.copy(E).multiplyScalar(W).floor(),ut=N;if(At.bindFramebuffer(Q.FRAMEBUFFER,rt)&&jt.drawBuffers&&it&&At.drawBuffers(L,rt),At.viewport(O),At.scissor(ft),At.setScissorTest(ut),Lt){const Wt=Kt.get(L.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+q,Wt.__webglTexture,et)}else if(Pt){const Wt=Kt.get(L.texture),Ft=q||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Wt.__webglTexture,et||0,Ft)}$=-1},this.readRenderTargetPixels=function(L,q,et,it,rt,Lt,Pt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Xt=Xt[Pt]),Xt){At.bindFramebuffer(Q.FRAMEBUFFER,Xt);try{const Wt=L.texture,Ft=Wt.format,te=Wt.type;if(Ft!==Ei&&fe.convert(Ft)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ee=te===Do&&(Bt.has("EXT_color_buffer_half_float")||jt.isWebGL2&&Bt.has("EXT_color_buffer_float"));if(te!==Ga&&fe.convert(te)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(te===Ia&&(jt.isWebGL2||Bt.has("OES_texture_float")||Bt.has("WEBGL_color_buffer_float")))&&!ee){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-it&&et>=0&&et<=L.height-rt&&Q.readPixels(q,et,it,rt,fe.convert(Ft),fe.convert(te),Lt)}finally{const Wt=B!==null?Kt.get(B).__webglFramebuffer:null;At.bindFramebuffer(Q.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(L,q,et=0){const it=Math.pow(2,-et),rt=Math.floor(q.image.width*it),Lt=Math.floor(q.image.height*it);kt.setTexture2D(q,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,et,0,0,L.x,L.y,rt,Lt),At.unbindTexture()},this.copyTextureToTexture=function(L,q,et,it=0){const rt=q.image.width,Lt=q.image.height,Pt=fe.convert(et.format),Xt=fe.convert(et.type);kt.setTexture2D(et,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,et.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,et.unpackAlignment),q.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,it,L.x,L.y,rt,Lt,Pt,Xt,q.image.data):q.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,it,L.x,L.y,q.mipmaps[0].width,q.mipmaps[0].height,Pt,q.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,it,L.x,L.y,Pt,Xt,q.image),it===0&&et.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(L,q,et,it,rt=0){if(w.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Lt=L.max.x-L.min.x+1,Pt=L.max.y-L.min.y+1,Xt=L.max.z-L.min.z+1,Wt=fe.convert(it.format),Ft=fe.convert(it.type);let te;if(it.isData3DTexture)kt.setTexture3D(it,0),te=Q.TEXTURE_3D;else if(it.isDataArrayTexture)kt.setTexture2DArray(it,0),te=Q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,it.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,it.unpackAlignment);const ee=Q.getParameter(Q.UNPACK_ROW_LENGTH),be=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ye=Q.getParameter(Q.UNPACK_SKIP_PIXELS),je=Q.getParameter(Q.UNPACK_SKIP_ROWS),ei=Q.getParameter(Q.UNPACK_SKIP_IMAGES),Oe=et.isCompressedTexture?et.mipmaps[0]:et.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Oe.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Oe.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,L.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,L.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,L.min.z),et.isDataTexture||et.isData3DTexture?Q.texSubImage3D(te,rt,q.x,q.y,q.z,Lt,Pt,Xt,Wt,Ft,Oe.data):et.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(te,rt,q.x,q.y,q.z,Lt,Pt,Xt,Wt,Oe.data)):Q.texSubImage3D(te,rt,q.x,q.y,q.z,Lt,Pt,Xt,Wt,Ft,Oe),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,ee),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,be),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ye),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,je),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,ei),rt===0&&it.generateMipmaps&&Q.generateMipmap(te),At.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?kt.setTextureCube(L,0):L.isData3DTexture?kt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?kt.setTexture2DArray(L,0):kt.setTexture2D(L,0),At.unbindTexture()},this.resetState=function(){P=0,H=0,B=null,At.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return na}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=e===Lh?"display-p3":"srgb",i.unpackColorSpace=Ue.workingColorSpace===Mu?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mn?gr:p0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gr?Mn:ia}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class nA extends O0{}nA.prototype.isWebGL1Renderer=!0;let iA=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i}};class z0 extends Ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const K_=new Z,Q_=new Z,J_=new en,mh=new y0,fu=new xu;class aA extends nn{constructor(e=new di,i=new z0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)K_.fromBufferAttribute(i,l-1),Q_.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=K_.distanceTo(Q_);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),fu.copy(s.boundingSphere),fu.applyMatrix4(l),fu.radius+=c,e.ray.intersectsSphere(fu)===!1)return;J_.copy(l).invert(),mh.copy(e.ray).applyMatrix4(J_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=new Z,g=new Z,S=new Z,y=new Z,x=this.isLineSegments?2:1,T=s.index,M=s.attributes.position;if(T!==null){const v=Math.max(0,d.start),z=Math.min(T.count,d.start+d.count);for(let w=v,D=z-1;w<D;w+=x){const P=T.getX(w),H=T.getX(w+1);if(p.fromBufferAttribute(M,P),g.fromBufferAttribute(M,H),mh.distanceSqToSegment(p,g,y,S)>m)continue;y.applyMatrix4(this.matrixWorld);const $=e.ray.origin.distanceTo(y);$<e.near||$>e.far||i.push({distance:$,point:S.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}else{const v=Math.max(0,d.start),z=Math.min(M.count,d.start+d.count);for(let w=v,D=z-1;w<D;w+=x){if(p.fromBufferAttribute(M,w),g.fromBufferAttribute(M,w+1),mh.distanceSqToSegment(p,g,y,S)>m)continue;y.applyMatrix4(this.matrixWorld);const H=e.ray.origin.distanceTo(y);H<e.near||H>e.far||i.push({distance:H,point:S.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}const $_=new Z,t0=new Z;class rA extends aA{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)$_.fromBufferAttribute(i,l),t0.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+$_.distanceTo(t0);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oh extends di{constructor(e=1,i=1,s=1,l=32,c=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const g=[],S=[],y=[],x=[];let T=0;const R=[],M=s/2;let v=0;z(),d===!1&&(e>0&&w(!0),i>0&&w(!1)),this.setIndex(g),this.setAttribute("position",new an(S,3)),this.setAttribute("normal",new an(y,3)),this.setAttribute("uv",new an(x,2));function z(){const D=new Z,P=new Z;let H=0;const B=(i-e)/s;for(let $=0;$<=c;$++){const C=[],O=$/c,ft=O*(i-e)+e;for(let ut=0;ut<=l;ut++){const gt=ut/l,V=gt*m+h,at=Math.sin(V),I=Math.cos(V);P.x=ft*at,P.y=-O*s+M,P.z=ft*I,S.push(P.x,P.y,P.z),D.set(at,B,I).normalize(),y.push(D.x,D.y,D.z),x.push(gt,1-O),C.push(T++)}R.push(C)}for(let $=0;$<l;$++)for(let C=0;C<c;C++){const O=R[C][$],ft=R[C+1][$],ut=R[C+1][$+1],gt=R[C][$+1];g.push(O,ft,gt),g.push(ft,ut,gt),H+=6}p.addGroup(v,H,0),v+=H}function w(D){const P=T,H=new Te,B=new Z;let $=0;const C=D===!0?e:i,O=D===!0?1:-1;for(let ut=1;ut<=l;ut++)S.push(0,M*O,0),y.push(0,O,0),x.push(.5,.5),T++;const ft=T;for(let ut=0;ut<=l;ut++){const V=ut/l*m+h,at=Math.cos(V),I=Math.sin(V);B.x=C*I,B.y=M*O,B.z=C*at,S.push(B.x,B.y,B.z),y.push(0,O,0),H.x=at*.5+.5,H.y=I*.5*O+.5,x.push(H.x,H.y),T++}for(let ut=0;ut<l;ut++){const gt=P+ut,V=ft+ut;D===!0?g.push(V,V+1,gt):g.push(V+1,V,gt),$+=3}p.addGroup(v,$,D===!0?1:2),v+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zh extends di{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let p=0;const g=[],S=new Z,y=new Z,x=[],T=[],R=[],M=[];for(let v=0;v<=s;v++){const z=[],w=v/s;let D=0;v===0&&d===0?D=.5/i:v===s&&m===Math.PI&&(D=-.5/i);for(let P=0;P<=i;P++){const H=P/i;S.x=-e*Math.cos(l+H*c)*Math.sin(d+w*h),S.y=e*Math.cos(d+w*h),S.z=e*Math.sin(l+H*c)*Math.sin(d+w*h),T.push(S.x,S.y,S.z),y.copy(S).normalize(),R.push(y.x,y.y,y.z),M.push(H+D,1-w),z.push(p++)}g.push(z)}for(let v=0;v<s;v++)for(let z=0;z<i;z++){const w=g[v][z+1],D=g[v][z],P=g[v+1][z],H=g[v+1][z+1];(v!==0||d>0)&&x.push(w,D,H),(v!==s-1||m<Math.PI)&&x.push(D,P,H)}this.setIndex(x),this.setAttribute("position",new an(T,3)),this.setAttribute("normal",new an(R,3)),this.setAttribute("uv",new an(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ph extends di{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const d=[],h=[],m=[],p=[],g=new Z,S=new Z,y=new Z;for(let x=0;x<=s;x++)for(let T=0;T<=l;T++){const R=T/l*c,M=x/s*Math.PI*2;S.x=(e+i*Math.cos(M))*Math.cos(R),S.y=(e+i*Math.cos(M))*Math.sin(R),S.z=i*Math.sin(M),h.push(S.x,S.y,S.z),g.x=e*Math.cos(R),g.y=e*Math.sin(R),y.subVectors(S,g).normalize(),m.push(y.x,y.y,y.z),p.push(T/l),p.push(x/s)}for(let x=1;x<=s;x++)for(let T=1;T<=l;T++){const R=(l+1)*x+T-1,M=(l+1)*(x-1)+T-1,v=(l+1)*(x-1)+T,z=(l+1)*x+T;d.push(R,M,z),d.push(M,v,z)}this.setIndex(d),this.setAttribute("position",new an(h,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ph(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wi extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=m0,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bh extends nn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),i}}class sA extends Bh{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const gh=new en,e0=new Z,n0=new Z;class P0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uh,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;e0.setFromMatrixPosition(e.matrixWorld),i.position.copy(e0),n0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(n0),i.updateMatrixWorld(),gh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class oA extends P0{constructor(){super(new $n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const i=this.camera,s=vu*2*e.angle*this.focus,l=this.mapSize.width/this.mapSize.height,c=e.distance||i.far;(s!==i.fov||l!==i.aspect||c!==i.far)&&(i.fov=s,i.aspect=l,i.far=c,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class i0 extends Bh{constructor(e,i,s=0,l=Math.PI/3,c=0,d=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=s,this.angle=l,this.penumbra=c,this.decay=d,this.map=null,this.shadow=new oA}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lA extends P0{constructor(){super(new w0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uA extends Bh{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new lA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cA{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=a0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=a0();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function a0(){return(typeof performance>"u"?Date:performance).now()}class fA extends rA{constructor(e=10,i=10,s=4473924,l=8947848){s=new ge(s),l=new ge(l);const c=i/2,d=e/i,h=e/2,m=[],p=[];for(let y=0,x=0,T=-h;y<=i;y++,T+=d){m.push(-h,0,T,h,0,T),m.push(T,0,-h,T,0,h);const R=y===c?s:l;R.toArray(p,x),x+=3,R.toArray(p,x),x+=3,R.toArray(p,x),x+=3,R.toArray(p,x),x+=3}const g=new di;g.setAttribute("position",new an(m,3)),g.setAttribute("color",new an(p,3));const S=new z0({vertexColors:!0,toneMapped:!1});super(g,S),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);function hA(){const o=_h.useRef(null);return _h.useEffect(()=>{const e=o.current;if(!e)return;const i=e.clientWidth,s=Math.max(400,e.clientHeight),l=new iA;l.background=new ge(12571109);const c=new $n(60,i/s,.1,2e3);c.position.set(0,6,10);const d=new O0({antialias:!0});d.setSize(i,s),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.domElement.style.display="block",e.appendChild(d.domElement);const h=new sA(16777215,4473924,.6);h.position.set(0,20,0),l.add(h);const m=new uA(16777215,.6);m.position.set(-3,10,-10),l.add(m);const p=800,g=new Tu(8,p),S=new wi({color:2829099}),y=new tn(g,S);y.rotation.x=-Math.PI/2,y.position.z=-p/2+5,l.add(y);const x=new Dh({color:16777215});for(let At=0;At>-p;At-=8){const re=new tn(new Jn(.2,.01,2),x);re.position.set(0,.01,At),l.add(re)}const T=new gs,R=[],M=new wi({color:43520,metalness:.4,roughness:.35}),v=new Jn(1.4,.5,2.2),z=new tn(v,M);z.position.set(0,.45,0),T.add(z);const w=new wi({color:39168,metalness:.45,roughness:.35}),D=new Jn(1.4,.12,.9),P=new tn(D,w);P.position.set(0,.6,.7),P.rotation.x=-.15,T.add(P);const H=new wi({color:6737151,metalness:.05,roughness:.2,opacity:.85,transparent:!0}),B=new Jn(.9,.45,1),$=new tn(B,H);$.position.set(0,.9,-.1),T.add($);const C=new wi({color:2236962,metalness:.6,roughness:.4}),O=new tn(new Jn(1.2,.12,.12),C);O.position.set(0,.35,1.25),T.add(O);const ft=new tn(new Jn(1.2,.12,.12),C);ft.position.set(0,.35,-1.25),T.add(ft);const ut=new wi({color:13073,metalness:.2,roughness:.5}),gt=new tn(new Jn(.18,.08,.06),ut);gt.position.set(-.9,.9,.1),gt.rotation.y=.2,T.add(gt);const V=gt.clone();V.position.set(.9,.9,.1),V.rotation.y=-.2,T.add(V);const at=new Oh(.25,.25,.22,20),I=new wi({color:1118481,metalness:.1,roughness:.8}),W=new wi({color:13421772,metalness:.8,roughness:.25}),st=[[-.55,.25,.8],[.55,.25,.8],[-.55,.25,-.8],[.55,.25,-.8]];for(const At of st){const re=new gs,Kt=new tn(at,I);Kt.rotation.z=Math.PI/2,Kt.position.set(0,0,0),re.add(Kt);const kt=new tn(new Ph(.18,.04,8,24),W);kt.rotation.x=Math.PI/2,kt.position.set(0,0,0),re.add(kt),re.position.set(At[0],At[1],At[2]),T.add(re),R.push(re)}const ht=new wi({color:16777164,emissive:16777164,emissiveIntensity:.8}),ot=new tn(new zh(.08,8,8),ht);ot.position.set(-.35,.45,1.15),T.add(ot);const E=ot.clone();E.position.set(.35,.45,1.15),T.add(E);const N=new i0(16773575,.8,8,Math.PI/8,.5);N.position.set(-.35,.45,1.15),N.target.position.set(-.35,.35,4),l.add(N),l.add(N.target);const J=new i0(16773575,.8,8,Math.PI/8,.5);J.position.set(.35,.45,1.15),J.target.position.set(.35,.35,4),l.add(J),l.add(J.target),T.position.set(0,.6,5),l.add(T);const lt=[],_t=new wi({color:11141120});for(let At=1;At<=30;At++){const re=-At*(Math.random()*15+10),Kt=Math.random()*6-3,kt=Math.random()*.8+.6,_e=new tn(new Jn(kt,kt,kt),_t);_e.position.set(Kt,kt/2,re),l.add(_e),lt.push(_e)}const xt=new fA(p,50,1118481,1118481);xt.rotation.x=0,xt.position.y=.001,l.add(xt);let Ct=.4,Ut=!0;const Ot=new vr,xe=new vr,$t=At=>{(At.key==="ArrowLeft"||At.key==="a")&&(T.position.x=Math.max(T.position.x-.6,-3)),(At.key==="ArrowRight"||At.key==="d")&&(T.position.x=Math.min(T.position.x+.6,3)),At.key===" "&&(Ut=!Ut,Ut&&Ct===0&&(Ct=.4)),At.key==="r"&&(T.position.set(0,.6,5),Ct=.4,_t.color.set(11141120),M.color.set(43520),Ut=!0)};window.addEventListener("keydown",$t);const Q=()=>{const At=e.clientWidth,re=Math.max(400,e.clientHeight);c.aspect=At/re,c.updateProjectionMatrix(),d.setSize(At,re)};window.addEventListener("resize",Q);const un=new cA,Bt=()=>{un.getDelta(),Ut&&Ct>0&&(T.position.z-=Ct),c.position.lerp(new Z(T.position.x,T.position.y+4,T.position.z+10),.08),c.lookAt(T.position.x,T.position.y,T.position.z),Ot.setFromObject(z);for(const At of lt)if(xe.setFromObject(At),Ot.intersectsBox(xe)){Ct=0,Ut=!1,M.color.set(16711680),_t.color.set(5570560);break}if(Ut&&Ct>0)for(const At of R)At.rotation.x-=Ct*.6;d.render(l,c),jt=requestAnimationFrame(Bt)};let jt=requestAnimationFrame(Bt);return()=>{cancelAnimationFrame(jt),window.removeEventListener("resize",Q),window.removeEventListener("keydown",$t),e.removeChild(d.domElement),l.traverse(At=>{At.geometry&&At.geometry.dispose(),At.material&&(Array.isArray(At.material)?At.material.forEach(re=>re.dispose()):At.material.dispose())})}},[]),Fn.jsx("div",{style:{width:"100%",height:"600px",borderRadius:6,overflow:"hidden"},ref:o})}function dA(){return Fn.jsxs("div",{style:{padding:12,fontFamily:"Arial, Helvetica, sans-serif"},children:[Fn.jsx("h1",{children:"Simple 3D Car Track"}),Fn.jsxs("p",{style:{marginTop:0},children:["Controls: ",Fn.jsx("strong",{children:"ArrowLeft"}),"/",Fn.jsx("strong",{children:"A"})," and ",Fn.jsx("strong",{children:"ArrowRight"}),"/",Fn.jsx("strong",{children:"D"})," to steer,",Fn.jsx("strong",{children:" Space"})," to pause, ",Fn.jsx("strong",{children:"R"})," to reset."]}),Fn.jsx(hA,{}),Fn.jsx("p",{style:{marginTop:8,color:"#444"},children:"Car moves forward automatically; avoid red obstacles."})]})}QS.createRoot(document.getElementById("root")).render(Fn.jsx(_h.StrictMode,{children:Fn.jsx(dA,{})}));
