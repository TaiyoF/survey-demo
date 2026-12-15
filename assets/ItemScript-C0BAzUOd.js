import{a as y,j as w,h as B}from"./preview-url-xXZd0WO1.js";import{u as D,r as H,p as G}from"./parts-static-CpFlfqbq.js";import{n as U}from"./item-script-CdqjVkav.js";const b=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),A=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join(""),N=e=>(e instanceof Error?e.message:String(e??"Item script failed")).slice(0,500),Z=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),Q=String.raw`
(function(config){
  'use strict';
  let stopped=false,loaded=false,sequence=0,current=structuredClone(config.value);
  const pending=new Map(),loads=new Set(),changes=new Set(),disposals=new Set();
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function request(op,payload){
    if(stopped)return Promise.reject(new Error('Item script is stopped'));
    if(pending.size>=64)return Promise.reject(new Error('Too many pending item operations'));
    const seq=++sequence;
    return new Promise((resolve,reject)=>{pending.set(seq,{resolve,reject});parent.postMessage({kind:'request',channel:config.channel,seq,op,payload},'*');});
  }
  function report(error){if(stopped)return;void request('error',{message:error instanceof Error?error.message:String(error)}).catch(()=>{});}
  function invoke(fn,value){try{return Promise.resolve(fn(value));}catch(error){return Promise.reject(error);}}
  function apply(value){if(same(current,value))return;current=structuredClone(value);for(const fn of changes)void invoke(fn,structuredClone(current)).catch(report);}
  function register(set,fn){if(typeof fn!=='function')throw new TypeError('Lifecycle handler must be a function');set.add(fn);return ()=>set.delete(fn);}
  function dispose(){
    if(stopped)return;stopped=true;
    for(const fn of disposals)try{Promise.resolve(fn()).catch(()=>{});}catch{}
    for(const p of pending.values())p.reject(new Error('Item script was disposed'));
    pending.clear();loads.clear();changes.clear();disposals.clear();
  }
  addEventListener('message',event=>{
    if(event.source!==parent||!event.data||event.data.channel!==config.channel)return;
    const data=event.data;
    if(data.kind==='shutdown'){dispose();return;}
    if(stopped)return;
    if(data.kind==='value'){apply(data.value);return;}
    if(data.kind!=='ack')return;
    const p=pending.get(data.seq);if(!p)return;pending.delete(data.seq);
    if(data.ok)p.resolve(data.value);else p.reject(new Error(data.error||'Item operation failed'));
  });
  addEventListener('pagehide',dispose);
  addEventListener('error',event=>report(event.error||event.message));
  addEventListener('unhandledrejection',event=>report(event.reason));
  const api=Object.freeze({
    getValue:()=>structuredClone(current),
    setValue:async value=>{const normalized=await request('write',{value});apply(normalized);},
    recordTrial:(trialId,values)=>request('trial',{trialId,values}),
    complete:()=>request('complete',{}),
    onLoad:fn=>{const remove=register(loads,fn);if(loaded)void invoke(fn,structuredClone(current)).catch(report);return remove;},
    onChange:fn=>register(changes,fn),
    onDispose:fn=>register(disposals,fn),
    item:Object.freeze(structuredClone(config.item)),
    context:Object.freeze(structuredClone(config.context)),
  });
  Object.defineProperty(window,'SurveyItem',{value:api,writable:false,configurable:false});
  const root=document.getElementById('item-root'),template=document.createElement('template');
  template.innerHTML=config.html;
  const clean=fragment=>{
    for(const node of [...fragment.querySelectorAll('*')]){
      if(['SCRIPT','IFRAME','FRAME','FRAMESET','OBJECT','EMBED','BASE','LINK','META','SVG','MATH'].includes(node.tagName)){node.remove();continue;}
      if(node.tagName==='TEMPLATE')clean(node.content);
      if(node.tagName==='FORM'){node.replaceWith(...node.childNodes);continue;}
      for(const attr of [...node.attributes]){
        const name=attr.name.toLowerCase();
        if(name.startsWith('on')||['href','xlink:href','src','srcset','poster','background','srcdoc','nonce','target','formaction','action','ping','download','autofocus'].includes(name))node.removeAttribute(attr.name);
      }
    }
  };
  clean(template.content);root.append(template.content);
  const style=document.createElement('style');style.textContent='body{margin:0;font-family:system-ui,sans-serif}*{box-sizing:border-box}'+config.css;document.head.append(style);
  let resizePending=false;
  function resize(){if(stopped||resizePending)return;resizePending=true;requestAnimationFrame(()=>{resizePending=false;if(!stopped)void request('resize',{height:Math.ceil(root.getBoundingClientRect().height)+12}).catch(()=>{});});}
  if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(resize);observer.observe(root);disposals.add(()=>observer.disconnect());}
  async function finish(){for(const fn of loads)await invoke(fn,structuredClone(current));loaded=true;await request('ready');resize();}
  const doneKey='__itemScriptLoaded_'+config.nonce;
  Object.defineProperty(window,doneKey,{value:()=>{delete window[doneKey];void finish().catch(report);},configurable:true});
  const script=document.createElement('script');script.nonce=config.nonce;
  script.textContent='(async()=>{'+config.code+'\n})().then(()=>window['+JSON.stringify(doneKey)+']()).catch(error=>{throw error;});';
  document.body.append(script);
})(CONFIG_PLACEHOLDER);
`;function X(e,n){const u=n.item.script;if(!u)throw new Error("No item script is configured");const r=A(),g=A();let a=!1,c=!1,h=!1,E=0,m=0,I=0,d=structuredClone(n.value),f=Promise.resolve();const l=new Map,s=t=>{a||e.contentWindow?.postMessage(t,"*")},v=()=>{window.removeEventListener("message",C),e.removeEventListener("load",q),e.removeAttribute("src"),e.srcdoc=""},x=t=>{a||c||(c=!0,clearTimeout(j),n.onError(N(t),!0),s({kind:"shutdown",channel:r}),v())},j=setTimeout(()=>x("Item script initialization timed out"),3e4);async function P(t){if(a||c)throw new Error("Item script was disposed or stopped");if(t.op==="ready"){if(!h){if(clearTimeout(j),await n.onReady(),a||c)throw new Error("Item script was disposed or stopped");h=!0}return}if(t.op==="error"){x(b(t.payload)&&typeof t.payload.message=="string"?t.payload.message:"Item script failed");return}if(t.op==="resize"){const i=b(t.payload)?t.payload.height:void 0;if(typeof i!="number"||!Number.isFinite(i))throw new Error("Invalid item frame size");e.style.height=`${Math.max(48,Math.min(1200,Math.ceil(i)))}px`;return}if(t.op==="trial"){const i=t.payload;if(!b(i)||typeof i.trialId!="string"||!/^[A-Za-z0-9_-]{1,63}$/.test(i.trialId)||!b(i.values))throw new Error("Invalid item trial");if(!n.canWrite()||!n.onTrial)throw new Error("This question cannot record a trial now");await n.onTrial(i.trialId,i.values);return}if(t.op==="complete"){if(!n.canWrite()||!n.onComplete)throw new Error("This question cannot continue now");await n.onComplete();return}if(t.op!=="write"||!b(t.payload)||!Object.hasOwn(t.payload,"value"))throw new Error("Unknown item script operation");if(!n.canWrite())throw new Error("Wait until this page is available before changing its answer");const o=U(n.item,n.choices,t.payload.value);if(await n.onValue(structuredClone(o)),a||c)throw new Error("Item script was disposed or stopped");return d=structuredClone(o),o}const C=t=>{if(a||c||t.source!==e.contentWindow||t.origin!=="null"||!b(t.data))return;const o=t.data;if(o.channel!==r||o.kind!=="request"||!Number.isSafeInteger(o.seq)||o.seq<1||typeof o.op!="string")return;const i=p=>{n.onError(p,!1),s({kind:"ack",channel:r,seq:o.seq,ok:!1,error:p})};let S;try{if(S=JSON.stringify(o),new TextEncoder().encode(S).byteLength>96*1024){i("Item script operation exceeds its byte limit");return}}catch{i("Item script operation must contain serializable data");return}const k=l.get(o.seq);if(k){if(k.fingerprint!==S){i("Item request ID was reused with different content");return}k.promise.then(s);return}if(o.seq<=I){i("Item request ID expired");return}if(m>=64){i("Item script operation queue is full");return}I=o.seq,m++;const z=f.then(()=>P(o)).then(p=>({kind:"ack",channel:r,seq:o.seq,ok:!0,value:p}),p=>{const O=N(p);return!a&&!c&&n.onError(O,!1),{kind:"ack",channel:r,seq:o.seq,ok:!1,error:O}});for(l.set(o.seq,{fingerprint:S,promise:z});l.size>256;)l.delete(l.keys().next().value);f=z.then(p=>{m--,s(p)})},q=()=>{++E>1&&x("Item script frame navigated or reloaded unexpectedly")};window.addEventListener("message",C),e.addEventListener("load",q),e.setAttribute("sandbox","allow-scripts"),e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("credentialless",""),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; clipboard-read 'none'; clipboard-write 'none'");const{id:T,type:L,required:M,min:R,max:W,sliderStep:$,text:_,variableName:J}=n.item,F={channel:r,nonce:g,html:u.html,css:u.css,code:u.js,value:d,item:{id:T,type:L,required:!!M,min:R,max:W,sliderStep:$,text:_,variableName:J,choices:n.choices.map(({id:t,code:o,label:i})=>({id:t,code:o,label:i}))},context:{...n.context,itemId:T}},K=`default-src 'none'; script-src 'nonce-${g}'; script-src-attr 'none'; style-src 'unsafe-inline'; connect-src 'none'; img-src data: blob:; media-src data: blob:; font-src 'none'; worker-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; navigate-to 'none'`,V=Q.replace("CONFIG_PLACEHOLDER",()=>Z(F));return e.srcdoc=`<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${K}"><meta http-equiv="Content-Security-Policy" content="script-src 'unsafe-inline'; script-src-attr 'none'"><style>@layer survey-defaults{${D}${H}${G}}</style></head><body class="survey-script-ui"><div id="item-root"></div><script nonce="${g}">${V}<\/script></body></html>`,{update(t){a||c||JSON.stringify(d)===JSON.stringify(t)||(d=structuredClone(t),s({kind:"value",channel:r,value:d}))},dispose(){a||(s({kind:"shutdown",channel:r}),a=!0,clearTimeout(j),l.clear(),v())}}}function ne(e){const n=y.useRef(null),u=y.useRef(null),r=y.useRef(e),[g,a]=y.useState(null);y.useLayoutEffect(()=>{r.current=e,u.current?.update(e.value)});const c=e.item.script,h=c?.html,E=c?.css,m=c?.js;return y.useEffect(()=>{const I=n.current,d=r.current;if(!I||!d.item.script||h===void 0||E===void 0||m===void 0)return;let f=!0;const l=`script:${e.item.id}`;a(null),r.current.report(l,"loading");try{u.current=X(I,{item:{...d.item,id:e.item.id,script:{...d.item.script,html:h,css:E,js:m}},choices:d.choices,value:r.current.value,context:{pageKey:e.pageKey,attempt:e.attempt},canWrite:()=>f&&r.current.canWrite,onValue:s=>{if(!f||!r.current.canWrite||!r.current.setValue(e.item.id,s))throw new Error("Wait until this page is available before changing its answer");a(null)},onTrial:async(s,v)=>{if(!r.current.recordTrial)throw Error("Trial recording is unavailable");await r.current.recordTrial(e.item.id,s,v)},onComplete:async()=>{if(!r.current.completePage)throw Error("Page continuation is unavailable");await r.current.completePage()},onReady:()=>{f&&r.current.report(l,"ready")},onError:(s,v)=>{f&&(a(s),v&&r.current.report(l,"failed"))}})}catch(s){a(s instanceof Error?s.message:String(s)),r.current.report(l,"failed")}return()=>{f=!1,u.current?.dispose(),u.current=null}},[e.item.id,e.pageKey,e.attempt,h,E,m]),w.jsxs("div",{className:"sp-item-script",children:[g&&w.jsxs("div",{className:"sp-alert",role:"alert",children:[w.jsx("p",{className:"sp-alert__title",children:"この質問の追加処理で問題が発生しました"}),w.jsx("p",{children:B(g)})]}),w.jsx("div",{inert:e.disabled||void 0,children:w.jsx("iframe",{ref:n,className:"sp-item-script__frame",title:`${e.item.variableName} の追加表示`,sandbox:"allow-scripts"})})]})}export{ne as default};
