import{u as ne,r as re,p as oe}from"./parts-static-CpFlfqbq.js";import{b as _,f as J}from"./survey-html-DoaylrOr.js";import{C as se,h as ae}from"./SurveyText-Do0iIAdi.js";import{n as de}from"./item-script-CdqjVkav.js";import{a as le}from"./main-DT3MNlqU.js";const ce=String.raw`
  let viewport=null,fixedFrame=0;
  const fixedNodes=new Map(),fixedDirty=new Set([document.body]);
  const fixedOptions={subtree:true,childList:true,attributes:true,attributeFilter:['style','class','hidden']};
  const fixedObserver=new MutationObserver(records=>{
   for(const record of records){
    if(record.type==='childList'){for(const node of record.addedNodes)if(node.nodeType===1)fixedDirty.add(node.tagName==='STYLE'?document.body:node);}
    else if(record.target.nodeType===1)fixedDirty.add(record.target);
   }
   scheduleFixed();
  });
  const restoreFixed=(node,entry)=>{if(entry.source)node.style.setProperty('transform',entry.source,entry.priority);else node.style.removeProperty('transform');};
  function hasFixedContainer(node){for(let parent=node.parentElement;parent;parent=parent.parentElement){const style=getComputedStyle(parent);if(style.transform!=='none'||style.filter!=='none'||style.perspective!=='none')return true;}return false;}
  function trackFixed(node){
   if(!(node instanceof HTMLElement)||fixedNodes.has(node)||getComputedStyle(node).position!=='fixed')return;
   // A transformed/filter containing block is not the viewport and is left alone.
   if(hasFixedContainer(node))return;
   fixedNodes.set(node,{source:node.style.getPropertyValue('transform'),priority:node.style.getPropertyPriority('transform'),applied:null});
  }
  function scheduleFixed(){if(!fixedFrame&&!stopped)fixedFrame=requestAnimationFrame(updateFixed);}
  function updateFixed(){
   fixedFrame=0;if(stopped)return;fixedObserver.disconnect();pauseDisplayObserver();
   try{
    // Discovery follows authored DOM/style changes, never each viewport scroll.
    for(const root of fixedDirty){if(!root.isConnected)continue;trackFixed(root);for(const node of root.querySelectorAll('*'))trackFixed(node);}fixedDirty.clear();
    for(const [node,entry]of fixedNodes){
     if(!node.isConnected){fixedNodes.delete(node);continue;}
     const value=node.style.getPropertyValue('transform'),priority=node.style.getPropertyPriority('transform');
     if(entry.applied===null||value!==entry.applied||priority!=='important'){entry.source=value;entry.priority=priority;}
     restoreFixed(node,entry);entry.applied=null;
     const style=getComputedStyle(node);if(style.position!=='fixed'||hasFixedContainer(node)){fixedNodes.delete(node);continue;}
     if(!viewport||style.display==='none')continue;
     const typed=node.computedStyleMap?.();
     const top=String(typed?.get('top')??(node.style.top||style.top)),bottom=String(typed?.get('bottom')??(node.style.bottom||style.bottom));
     // Stretched fixed layouts and descendants of transformed containers retain
     // their source CSS. The iframe itself remains the clipping boundary.
     let offset;if(top==='auto'&&bottom!=='auto')offset=viewport.bottom-window.innerHeight;
     else if(bottom==='auto'&&top!=='auto')offset=viewport.top;else continue;
     if(Math.abs(offset)<0.01)continue;
     node.style.setProperty('transform','translateY('+offset+'px)'+(style.transform==='none'?'':' '+style.transform),'important');
     entry.applied=node.style.getPropertyValue('transform');
    }
   }finally{if(!stopped)fixedObserver.observe(document.body,fixedOptions);resumeDisplayObserver();}
  }
  function setViewport(value){
   if(!value||![value.top,value.bottom].every(v=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=200000)||value.bottom<value.top)return;
   viewport=value;scheduleFixed();
  }
  fixedObserver.observe(document.body,fixedOptions);addEventListener('resize',scheduleFixed);scheduleFixed();
  disposals.add(()=>{fixedObserver.disconnect();removeEventListener('resize',scheduleFixed);cancelAnimationFrame(fixedFrame);for(const [node,entry]of fixedNodes)restoreFixed(node,entry);fixedNodes.clear();});
`,ue=String.raw`
 let qualtricsRuntime=null;
 if(config.qualtrics){
  let owner=null,submitting=false,loaded=false;
  const callbacks={load:[],ready:[],submit:[],unload:[]},seen=new Set(config.qualtrics.seen||[]),scriptedWrites=new Set();
  const embedded=Object.assign(Object.create(null),config.qualtrics.embedded),storage=Object.assign(Object.create(null),config.qualtrics.storage);
  const questionEntries=new Map();
  for(const entry of config.items){const q=entry.item.qualtrics;if(q&&!questionEntries.has(q.questionId))questionEntries.set(q.questionId,entry);}
  const next=document.getElementById('NextButton');
  VIEWPORT_PLACEHOLDER
  // The frame grows to its source content; the respondent document owns the
  // visible scroll position. Forward only vertical, frame-relative scrolling.
  const nativeScrollTo=window.scrollTo.bind(window);
  window.scroll=window.scrollTo=function(leftOrOptions,top){
   const options=leftOrOptions&&typeof leftOrOptions==='object'?leftOrOptions:{left:leftOrOptions,top};
   const y=Number(options.top??window.scrollY),behavior=options.behavior??'auto';
   if(!Number.isFinite(y)||!['auto','smooth','instant'].includes(behavior))throw TypeError('Invalid scroll position');
   nativeScrollTo(options);
   void request('qsf-scroll',{top:y,behavior}).catch(()=>{});
  };
  for(const [id,nodes]of controls){const q=items.get(id).item.qualtrics;if(!q)continue;for(const input of nodes){const choice=q.choiceIds?.[input.value];if(input.tagName==='SELECT'){for(const option of input.options){const original=q.choiceIds?.[option.value];if(original)option.dataset.qsfChoice=original;}}else if(choice){input.dataset.qsfChoice=choice;input.id='QR~'+q.questionId+'~'+(q.rowId?q.rowId+'~':'')+choice;}input.name='QR~'+q.questionId+(q.rowId?'~'+q.rowId:'');}}

  const storageApi={get length(){return Object.keys(storage).length;},key:index=>Object.keys(storage)[index]??null,getItem:key=>Object.hasOwn(storage,String(key))?storage[String(key)]:null,setItem:(key,value)=>{storage[String(key)]=String(value);checkpoint();},removeItem:key=>{delete storage[String(key)];checkpoint();},clear:()=>{for(const key of Object.keys(storage))delete storage[key];checkpoint();}};
  Object.defineProperty(window,'sessionStorage',{value:storageApi,configurable:false});
  const visible=node=>!!node&&!!node.getClientRects().length&&getComputedStyle(node).visibility!=='hidden';
  function observeDisplay(){if(!loaded)return;for(const [id,node]of elements)if(visible(node))seen.add(id);}
  function snapshot(){observeDisplay();return {embedded:clone(embedded),storage:clone(storage),displayedItemIds:[...seen]};}
  let pendingCheckpoint=false;
  function checkpoint(){if(!loaded||pendingCheckpoint)return;pendingCheckpoint=true;queueMicrotask(()=>{pendingCheckpoint=false;if(!stopped)void request('qsf-checkpoint',{...snapshot(),values:clone(current)}).catch(e=>fatal(e));});}
  const observer=new MutationObserver(()=>{observeDisplay();checkpoint();});
  const displayObserverOptions={attributes:true,childList:true,subtree:true,attributeFilter:['style','class','hidden']};
  observer.observe(root,displayObserverOptions);disposals.add(()=>observer.disconnect());
  function pauseDisplayObserver(){if(observer.takeRecords().length){observeDisplay();checkpoint();}observer.disconnect();}
  function resumeDisplayObserver(){if(!stopped)observer.observe(root,displayObserverOptions);}
  root.addEventListener('change',checkpoint);root.addEventListener('input',checkpoint);
  function changeInput(input,type){
   // Author defaults run before the display acknowledgement unlocks user input.
   const event=new Event(type,{bubbles:true});scriptedInputEvents.add(event);
   const pending=readInput({target:input,type},true);
   if(pending){scriptedWrites.add(pending);void pending.catch(e=>fatal(e)).finally(()=>scriptedWrites.delete(pending));}
   input.dispatchEvent(event);
  }
  async function flushScriptedWrites(){while(scriptedWrites.size)await Promise.all([...scriptedWrites]);}
  const questionApi=id=>{
   const container=document.getElementById(id),entry=questionEntries.get(id);
   const inputs=()=>all(container,'[data-answer-item]');
   const choiceId=input=>input.tagName==='SELECT'?(input.selectedOptions[0]?.dataset.qsfChoice??input.value):(input.dataset.qsfChoice??input.value);
   const api={questionId:id,getQuestionContainer:()=>container,getQuestionTextContainer:()=>container.querySelector('.QuestionText'),
    getChoices:()=>entry?.choices.map(c=>entry.item.qualtrics.choiceIds?.[c.code]??c.id)??[],
    getSelectedChoices:()=>inputs().filter(input=>input.checked||input.tagName==='SELECT'&&input.value).map(choiceId),
    getChoiceValue:choice=>inputs().some(input=>choiceId(input)===String(choice)&&(input.tagName==='SELECT'?!!input.value:input.checked)),
    getChoiceRecodeValue:choice=>entry?.choices.find(c=>(entry.item.qualtrics.choiceIds?.[c.code]??c.id)===String(choice))?.code,
    getChoiceText:choice=>entry?.choices.find(c=>(entry.item.qualtrics.choiceIds?.[c.code]??c.id)===String(choice))?.label,
    setChoiceValue:(choice,value)=>{choice=String(choice);const input=inputs().find(input=>input.tagName==='SELECT'?[...input.options].some(option=>(option.dataset.qsfChoice??option.value)===choice):choiceId(input)===choice);if(!input)throw Error('Unknown Qualtrics choice: '+choice);if(input.tagName==='SELECT'){const option=[...input.options].find(option=>(option.dataset.qsfChoice??option.value)===choice);if(value)input.value=option.value;else if(input.value===option.value)input.value='';}else input.checked=!!value;changeInput(input,'change');},
    getTextValue:()=>inputs().find(input=>input.type==='text'||input.tagName==='TEXTAREA')?.value??'',
    setTextValue:value=>{const input=inputs().find(input=>input.type==='text'||input.tagName==='TEXTAREA');if(!input)throw Error('This question has no text response');input.value=String(value);changeInput(input,'input');},
    hideNextButton:()=>{next.hidden=true;},showNextButton:()=>{next.hidden=false;},disableNextButton:()=>{next.dataset.qsfDisabled='true';next.disabled=true;},enableNextButton:()=>{delete next.dataset.qsfDisabled;next.disabled=disabled;},
    clickNextButton:()=>next.click(),hideQuestion:()=>{container.hidden=true;},showQuestion:()=>{container.hidden=false;}};
   return Object.freeze(api);
  };
  function registerHook(phase,fn){if(typeof fn!=='function'||!owner)throw Error('Qualtrics lifecycle registration requires a question');callbacks[phase].push({id:owner,fn});}
  const engine={addOnload:fn=>registerHook('load',fn),addOnReady:fn=>registerHook('ready',fn),addOnPageSubmit:fn=>registerHook('submit',fn),addOnUnload:fn=>registerHook('unload',fn),
   getEmbeddedData:name=>embedded[String(name)]??'',getJSEmbeddedData:name=>embedded[String(name)]??'',
   setEmbeddedData:(name,value)=>{name=String(name);if(!Object.hasOwn(config.qualtrics.names,name))throw Error('Undeclared Qualtrics embedded field: '+name);embedded[name]=value===null?'':String(value);checkpoint();},
   setJSEmbeddedData:(name,value)=>engine.setEmbeddedData(name,value)};
  Object.defineProperty(window,'Qualtrics',{value:Object.freeze({SurveyEngine:Object.freeze(engine)}),writable:false});
  async function call(phase,arg){for(const {id,fn}of callbacks[phase])await fn.call(questionApi(id),arg);}
  async function submit(){
   if(submitting||disabled||stopped)return;submitting=true;next.disabled=true;
   const before=snapshot();
   try{
    observeDisplay();
    await call('submit','next');await call('unload');await flushScriptedWrites();
    // Read controls after submit hooks, including assignments made without DOM events.
    for(const [id,entry]of items){if(entry.item.type==='description'||!seen.has(id))continue;const nodes=controls.get(id)||[],item=entry.item;let value=null;
     if(item.type==='single')value=item.choiceDisplay==='dropdown'?(nodes[0]?.value||null):(nodes.find(n=>n.checked)?.value??null);
     else if(item.type==='multiple'){value=nodes.filter(n=>n.checked).map(n=>n.value);if(!value.length)value=null;}
     else if(item.type==='slider')value=current[id]??null;
     else value=nodes[0]?.value||null;
     await write(id,value,item.type==='integer'||item.type==='decimal'?String(value??''):undefined);
    }
    await request('qsf-submit',snapshot());
   }catch(error){
    // A rejected save has not advanced the page. Repeating submit must not
    // accumulate the previous attempt's embedded-data or storage effects.
    for(const key of Object.keys(embedded))delete embedded[key];Object.assign(embedded,before.embedded);
    for(const key of Object.keys(storage))delete storage[key];Object.assign(storage,before.storage);
    checkpoint();fatalSubmission(error);
   }finally{submitting=false;next.disabled=disabled||next.dataset.qsfDisabled==='true';}
  }
  function fatalSubmission(error){void request('qsf-submit-error',{message:String(error&&error.message||error)}).catch(()=>{});}
  // Bubble after the original script's capture handlers. A cancelled click advances only its stage.
  document.addEventListener('click',event=>{if(event.target===next&&!event.defaultPrevented)void submit();});
  qualtricsRuntime={
   viewport:setViewport,
   async initialize(){
    for(const entry of config.items){const q=entry.item.qualtrics;if(!q)continue;owner=q.questionId;const prompt=elements.get(entry.item.id).querySelector('.group-prompt');prompt.replaceChildren();await addFullHtml(prompt,entry.sourceHtml,'');}
    for(const entry of config.items){const q=entry.item.qualtrics;if(q?.javascript){owner=q.questionId;await run(q.javascript,undefined);}}
    owner=null;await call('load');await flushScriptedWrites();await call('ready');await flushScriptedWrites();loaded=true;observeDisplay();checkpoint();
   },
   update(){next.disabled=disabled||submitting||next.dataset.qsfDisabled==='true';},
   changed:checkpoint
  };
 }
`.replace("VIEWPORT_PLACEHOLDER",()=>ce),O=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),G=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join(""),pe=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),D=e=>(e instanceof Error?e.message:String(e??"Group script failed")).slice(0,500),p=e=>String(e??"").replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]);function fe(e,i,y){if(e.type!=="single"&&e.type!=="multiple")return[];const s=i.find(r=>r.id===e.responseSetId);if(!s)throw Error("Missing response set for "+e.id);const v=y[e.id];if(!v)return[...s.choices].sort((r,d)=>r.order-d.order);if(new Set(v).size!==v.length||v.some(r=>!s.choices.some(d=>d.id===r)))throw Error("Invalid displayed choice order for "+e.id);return v.map(r=>s.choices.find(d=>d.id===r))}function me(e){const i=[],y=e.items.map(r=>({item:r,choices:fe(r,e.responseSets,e.choiceOrders),sourceHtml:r.textFormat==="html"?r.text:p(r.text),prompt:r.script?.mode==="full"?"":r.textFormat==="html"?ae(_(r.text)):p(r.text)})),s=(r,d)=>{d&&i.push({key:r,stimulus:d,media:e.media.find(o=>o.id===d.mediaId)})};s("target",e.stimulus);for(const{item:r}of y)if(r.stimulusId&&r.stimulusId!==e.stimulus?.id){const d=e.stimuli?.find(o=>o.id===r.stimulusId);if(!d)throw Error("Missing stimulus for "+r.id);s("item:"+r.id,d)}const v=new Set([...y.flatMap(({item:r,choices:d})=>J((r.textFormat==="html"?r.text:"")+(r.script?.mode==="full"?r.script.html:"")+(r.choiceDisplay==="dropdown"?"":d.map(o=>o.labelHtml??"").join("")))),...J(e.script.mode==="full"?e.script.html:"")]);for(const r of e.media)v.has(r.url)&&r.mimeType.startsWith("image/")&&i.push({key:"inline:"+r.id,media:r,stimulus:{id:"inline_"+r.id,label:r.name,mediaId:r.id}});return{items:y,slots:i}}function ge(e,i,y=!1){const s=o=>{const w=i.find(x=>x.key===o);return w?w.stimulus.mediaId?'<div class="group-media" data-media-slot="'+p(o)+'"></div>':'<div class="group-stimulus">'+p(w.stimulus.label)+"</div>":""},v=e.map(({item:o,choices:w,prompt:x},c)=>{const q="group-item-"+c,m=q+"-label",f=' data-answer-item="'+p(o.id)+'" aria-labelledby="'+m+'" aria-describedby="'+q+'-errors" aria-required="'+!!o.required+'"';let E="";return o.type==="single"&&o.choiceDisplay==="dropdown"?E='<select class="sp-input sp-input--dropdown"'+f+'><option value="">選択してください</option>'+w.map(S=>'<option value="'+p(S.code)+'">'+p(S.label)+"</option>").join("")+"</select>":o.type==="single"||o.type==="multiple"?(E=w.map(S=>'<label class="group-choice sp-choice"><input type="'+(o.type==="single"?"radio":"checkbox")+'" name="'+q+'" value="'+p(S.code)+'"'+f+"><span>"+(S.labelHtml?_(S.labelHtml):p(S.label))+"</span></label>").join(""),o.choiceLayout==="horizontal"&&(E='<div class="sp-choices sp-choices--horizontal">'+E+"</div>")):o.type==="slider"?E='<input type="range" min="'+p(o.min??0)+'" max="'+p(o.max??100)+'" step="1"'+f+'><div class="group-range-labels"><span>'+p(o.min??0)+"</span><span>"+p(o.max??100)+'</span></div><output data-output-item="'+p(o.id)+'">未回答</output><button type="button" data-clear-item="'+p(o.id)+'">回答を取り消す</button>':o.type==="long_text"?E='<textarea class="sp-input" rows="5"'+f+"></textarea>":o.type!=="description"&&(E='<input class="sp-input" type="text" autocomplete="off"'+f+">"),'<section class="group-item" id="'+q+'" data-item-id="'+p(o.id)+'" tabindex="-1"><div id="'+m+'" class="group-prompt">'+x+(o.required&&o.type!=="description"?'<span aria-label="必須"> *</span>':"")+"</div>"+s("item:"+o.id)+'<div class="group-item-errors" id="'+q+'-errors" role="alert"></div>'+E+'<div data-item-script="'+p(o.id)+'"></div></section>'});if(!y)return'<div id="group-extra"></div>'+s("target")+v.join("");let r="",d="";for(const[o,w]of e.entries()){const x=w.item.qualtrics,c=x?.questionId??w.item.id;c!==d&&(d&&(r+="</div></div>"),r+='<div class="QuestionOuter" id="'+p(c)+'"><div class="QuestionBody">',d=c),r+=v[o].replace('class="group-prompt"','class="group-prompt QuestionText"')}return d&&(r+="</div></div>"),'<div id="group-extra"></div><div class="Skin"><div id="SkinContent"><div id="Questions">'+s("target")+r+'</div><div id="Buttons" class="sp-actions"><button type="button" class="sp-button sp-button--primary" id="NextButton">次へ</button></div></div></div>'}const ye=String.raw`
(function(config){
 'use strict';
 let stopped=false,sequence=0,current=structuredClone(config.state.values),disabled=config.state.disabled;
 const requests=new Map(),writes=new Map(),generations=new Map(),disposals=new Set(),apis=new Map(),elements=new Map(),controls=new Map();
 const root=document.getElementById('group-root'),inlineUrls=new Map();
 root.innerHTML=config.page;
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=v=>structuredClone(v),all=(node,selector)=>[...node.querySelectorAll(selector)];
 const items=new Map(config.items.map(entry=>[entry.item.id,entry]));
 for(const node of all(root,'[data-item-id]'))elements.set(node.dataset.itemId,node);
 for(const node of all(root,'[data-answer-item]')){const id=node.dataset.answerItem;controls.set(id,[...(controls.get(id)||[]),node]);}
 function request(op,payload){if(stopped)return Promise.reject(Error('Group script stopped'));if(requests.size>=128)return Promise.reject(Error('Too many pending group operations'));const seq=++sequence;return new Promise((resolve,reject)=>{requests.set(seq,{resolve,reject});parent.postMessage({kind:'request',channel:config.channel,seq,op,payload},'*');});}
 function fatal(error,slot='group-script'){if(!stopped)void request('error',{message:String(error&&error.message||error),slot}).catch(()=>{});}
 function invoke(fn,value){try{return Promise.resolve(fn(value));}catch(e){return Promise.reject(e);}}
 function lifecycle(){return {loads:new Set(),changes:new Set(),disposals:new Set(),loaded:false};}
 const groupLife=lifecycle(),itemLives=new Map(config.items.filter(e=>e.item.script).map(e=>[e.item.id,lifecycle()]));
 function register(set,fn){if(typeof fn!=='function')throw TypeError('Lifecycle handler must be a function');set.add(fn);return ()=>set.delete(fn);}
 function renderValue(id){const entry=items.get(id);if(!entry)return;const item=entry.item,value=current[id]??null;
  for(const input of controls.get(id)||[]){input.disabled=disabled;if(item.type==='single'&&item.choiceDisplay==='dropdown')input.value=value===null?'':String(value);else if(item.type==='single')input.checked=value===input.value;else if(item.type==='multiple')input.checked=Array.isArray(value)&&value.includes(input.value);else if(item.type==='slider'){const mid=(item.min??0)/2+(item.max??100)/2;input.value=typeof value==='number'?String(value):String(Math.round(mid));input.setAttribute('aria-valuetext',typeof value==='number'?String(value):'未回答');}else{const text=value===null?'':String(value);if(input.value!==text&&!(typeof value==='number'&&Number(input.value)===value&&input.value.trim()!==''))input.value=text;}}
  for(const output of all(root,'[data-output-item]'))if(output.dataset.outputItem===id)output.textContent=value===null?'未回答':String(value);
  for(const button of all(root,'[data-clear-item]'))if(button.dataset.clearItem===id){button.disabled=disabled;button.hidden=value===null;}
 }
 function apply(id,value){const changed=!same(current[id]??null,value);current[id]=clone(value);renderValue(id);qualtricsRuntime?.changed();if(!changed)return;for(const fn of groupLife.changes)void invoke(fn,{id,value:clone(value),values:clone(current)}).catch(e=>fatal(e));const life=itemLives.get(id);if(life)for(const fn of life.changes)void invoke(fn,clone(value)).catch(e=>fatal(e,'script:'+id));}
 function updateIssues(issues){for(const [id,node]of elements){const target=node.querySelector('.group-item-errors'),messages=issues.filter(issue=>issue.path===id).map(issue=>issue.message);if(target)target.textContent=messages.join('\n');for(const input of controls.get(id)||[])input.setAttribute('aria-invalid',String(messages.length>0));}}
 async function write(id,value,nativeText){if(!items.has(id))throw Error('Unknown item');const generation=(generations.get(id)||0)+1;generations.set(id,generation);writes.set(id,(writes.get(id)||0)+1);try{const accepted=await request('write',{id,value,...(nativeText!==undefined?{nativeText}: {})});if(generations.get(id)===generation)apply(id,accepted);return accepted;}finally{writes.set(id,writes.get(id)-1);}}
 const scriptedInputEvents=new WeakSet();
 function readInput(event,programmatic=false){const input=event.target,id=input&&input.dataset&&input.dataset.answerItem,entry=items.get(id);if(!entry||disabled&&!programmatic)return;const item=entry.item;if((item.type==='single'||item.type==='multiple')&&event.type!=='change')return;if(item.type==='description')return;
  let value;
  if(item.type==='single'){if(item.choiceDisplay!=='dropdown'&&!input.checked){if(!programmatic)return;value=(controls.get(id)||[]).find(node=>node.checked)?.value??null;}else value=input.value||null;}else if(item.type==='multiple'){const exclusive=new Set(entry.choices.filter(c=>c.exclusive||(item.exclusiveCodes||[]).includes(c.code)).map(c=>c.code));let selected=(controls.get(id)||[]).filter(n=>n.checked).map(n=>n.value);if(input.checked)selected=exclusive.has(input.value)?[input.value]:selected.filter(c=>!exclusive.has(c));value=entry.choices.map(c=>c.code).filter(c=>selected.includes(c));if(!value.length)value=null;}else if(item.type==='slider')value=Number(input.value);else value=input.value===''?null:input.value;
  return write(id,value,item.type==='integer'||item.type==='decimal'?input.value:undefined);
 }
 function nativeInput(event){if(scriptedInputEvents.has(event))return;void readInput(event)?.catch(()=>{});}
 root.addEventListener('input',nativeInput);root.addEventListener('change',nativeInput);
 let pointer=null;root.addEventListener('pointerdown',event=>{if(event.target.type==='range'&&!disabled)pointer={id:event.pointerId,target:event.target};});root.addEventListener('pointercancel',()=>{pointer=null;});root.addEventListener('pointerup',event=>{if(pointer&&pointer.id===event.pointerId&&pointer.target===event.target)nativeInput(event);pointer=null;});root.addEventListener('keyup',event=>{if(event.target.type==='range'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key))nativeInput(event);});
 root.addEventListener('click',event=>{const id=event.target.dataset&&event.target.dataset.clearItem;if(id&&!disabled)void write(id,null).catch(()=>{});});
 root.addEventListener('submit',event=>event.preventDefault());
 function dispose(){if(stopped)return;stopped=true;for(const life of [groupLife,...itemLives.values()])for(const fn of life.disposals)try{Promise.resolve(fn()).catch(()=>{});}catch{}for(const fn of disposals)try{fn();}catch{}for(const pending of requests.values())pending.reject(Error('Group script disposed'));requests.clear();}
 addEventListener('pagehide',dispose);addEventListener('error',event=>fatal(event.error||event.message));addEventListener('unhandledrejection',event=>fatal(event.reason));
 addEventListener('message',event=>{if(event.source!==parent||!event.data||event.data.channel!==config.channel)return;const data=event.data;if(data.kind==='shutdown'){dispose();return;}if(stopped)return;if(data.kind==='ack'){const pending=requests.get(data.seq);if(!pending)return;requests.delete(data.seq);data.ok?pending.resolve(data.value):pending.reject(Error(data.error));return;}
  if(data.kind==='state'){disabled=data.state.disabled;for(const id of items.keys()){if(!(writes.get(id)>0))apply(id,data.state.values[id]??null);else renderValue(id);}updateIssues(data.state.issues);qualtricsRuntime?.update();return;}
  if(data.kind==='viewport'){qualtricsRuntime?.viewport(data.viewport);return;}
  if(data.kind==='focus'){const node=elements.get(data.id);if(node){node.scrollIntoView({block:'center'});const input=(controls.get(data.id)||[])[0];(input||node).focus();}return;}
  if(data.kind==='media'&&String(data.key).startsWith('inline:')){
   if(data.failed){void request('asset',{key:data.key,state:'failed'}).catch(()=>{});return;}
   inlineUrls.set(data.key,data.url);
   const matches=[...root.querySelectorAll('img')].filter(node=>node.getAttribute('data-inline-media')===data.key);
   for(const node of matches)applyInlineImage(node,data.key,data.url);
   return;
  }
  if(data.kind==='media'){const slot=config.slots.find(s=>s.key===data.key),container=all(root,'[data-media-slot]').find(n=>n.dataset.mediaSlot===data.key);if(!slot||!container)return;if(data.failed){container.textContent='メディアを読み込めませんでした。';void request('asset',{key:data.key,state:'failed'}).catch(()=>{});return;}
   const kind=slot.media.mimeType.split('/')[0],tag=kind==='image'?'img':kind==='audio'?'audio':'video',node=document.createElement(tag);node.setAttribute('aria-label',slot.stimulus.label||slot.media.name);if(tag==='img')node.alt=slot.stimulus.label;else{node.controls=true;node.preload='auto';}
   node.addEventListener(tag==='img'?'load':'loadedmetadata',()=>{void request('asset',{key:data.key,state:'ready'}).catch(()=>{});resize();});node.addEventListener('error',()=>{void request('asset',{key:data.key,state:'failed'}).catch(()=>{});});node.src=data.url;container.replaceChildren(node);disposals.add(()=>{if(tag!=='img'){node.pause();node.removeAttribute('src');node.load();}});
  }
 });
 function applyInlineImage(node,key,url){
  node.addEventListener('load',()=>{void request('asset',{key,state:'ready'}).catch(()=>{});resize();},{once:true});
  node.addEventListener('error',()=>{void request('asset',{key,state:'failed'}).catch(()=>{});},{once:true});
  node.src=url;
 }
 function prepareInlineImages(fragment){
  for(const node of [...fragment.querySelectorAll('img')]){
   const slot=config.slots.find(slot=>slot.key.startsWith('inline:')&&slot.media?.url===node.getAttribute('src'));
   if(!slot)continue;
   node.removeAttribute('src');node.setAttribute('data-inline-media',slot.key);
   const url=inlineUrls.get(slot.key);if(url)applyInlineImage(node,slot.key,url);
  }
 }
 function addHtml(container,html,css){const template=document.createElement('template');template.innerHTML=html;function clean(fragment){for(const node of [...fragment.querySelectorAll('*')]){if(['SCRIPT','IFRAME','FRAME','FRAMESET','OBJECT','EMBED','BASE','LINK','META','SVG','MATH'].includes(node.tagName)){node.remove();continue;}if(node.tagName==='TEMPLATE')clean(node.content);if(node.tagName==='FORM'){node.replaceWith(...node.childNodes);continue;}for(const attr of [...node.attributes]){const name=attr.name.toLowerCase();if(name.startsWith('on')||['href','xlink:href','src','srcset','poster','background','srcdoc','nonce','target','formaction','action','ping','download','autofocus'].includes(name))node.removeAttribute(attr.name);}}}clean(template.content);container.append(template.content);const style=document.createElement('style');style.textContent=css;document.head.append(style);}
 const groupApi=Object.freeze({root,getItemElement:id=>elements.get(id)||null,getValue:id=>clone(current[id]??null),getValues:()=>clone(current),setValue:(id,value)=>write(id,value),onLoad:fn=>{const remove=register(groupLife.loads,fn);if(groupLife.loaded)void invoke(fn,clone(current)).catch(e=>fatal(e));return remove;},onChange:fn=>register(groupLife.changes,fn),onDispose:fn=>register(groupLife.disposals,fn),context:Object.freeze(clone(config.context))});
 Object.defineProperty(window,'SurveyGroup',{value:groupApi,writable:false,configurable:false});
 const runners=new Map();let runnerId=0;
 const doneKey='__groupScriptDone_'+config.nonce;
 Object.defineProperty(window,doneKey,{value:(key,error)=>{const pending=runners.get(key);if(!pending)return;runners.delete(key);error?pending.reject(error):pending.resolve();}});
 const apiKey='__groupScriptApis_'+config.nonce;Object.defineProperty(window,apiKey,{value:apis});
 function run(code,api){const key=String(++runnerId);apis.set(key,api);return new Promise((resolve,reject)=>{runners.set(key,{resolve,reject});const script=document.createElement('script');script.nonce=config.nonce;script.textContent='(async function(SurveyItem,window,self,globalThis){'+code+'\n})(window['+JSON.stringify(apiKey)+'].get('+JSON.stringify(key)+'),...Array(3).fill(new Proxy(window,{get(target,key){if(key==="SurveyItem")return target['+JSON.stringify(apiKey)+'].get('+JSON.stringify(key)+');const v=Reflect.get(target,key,target);return typeof v==="function"?v.bind(target):v},set(target,key,value){return Reflect.set(target,key,value,target)}}))).then(()=>window['+JSON.stringify(doneKey)+']('+JSON.stringify(key)+'),error=>window['+JSON.stringify(doneKey)+']('+JSON.stringify(key)+',error));';document.body.append(script);});}
 const authoredApis=new Map();
 Object.defineProperty(window,'SurveyItem',{configurable:false,get:()=>{
  const owner=document.currentScript?.getAttribute('data-survey-item')||window.event?.target?.closest?.('[data-item-id]')?.getAttribute('data-item-id');
  return authoredApis.get(owner)||(config.singleItem?authoredApis.values().next().value:undefined);
 }});
 async function installScript(original,placeholder,api){
  const script=document.createElement('script');
  for(const attr of [...original.attributes])script.setAttribute(attr.name,attr.value);
  if(api)script.setAttribute('data-survey-item',api.item.id);
  script.textContent=original.textContent;
  const type=(script.getAttribute('type')||'').trim().toLowerCase();
  const executable=!type||['module','text/javascript','application/javascript','text/ecmascript','application/ecmascript'].includes(type);
  const wait=executable&&(script.hasAttribute('src')||type==='module');
  script.async=false;
  if(wait)await new Promise((resolve,reject)=>{
   script.addEventListener('load',resolve,{once:true});
   script.addEventListener('error',()=>reject(Error('Unable to load authored script: '+(script.getAttribute('src')||'module'))),{once:true});
   placeholder.replaceWith(script);
  });
  else placeholder.replaceWith(script);
 }
 async function addFullHtml(container,html,css,api){
  const template=document.createElement('template');template.innerHTML=html;prepareInlineImages(template.content);
  const scripts=[];
  for(const node of [...template.content.querySelectorAll('script')]){
   const placeholder=document.createElement('span');placeholder.hidden=true;
   node.replaceWith(placeholder);scripts.push({node,placeholder});
  }
  container.append(template.content);
  const style=document.createElement('style');style.textContent=css;document.head.append(style);
  for(const {node,placeholder}of scripts){if(stopped)return;await installScript(node,placeholder,api);}
 }
 function runFullCode(code,api){
  if(!code.trim())return;
  const script=document.createElement('script');if(api)script.setAttribute('data-survey-item',api.item.id);
  script.textContent=code;document.body.append(script);
 }

 let resizePending=false;function resize(){if(stopped||resizePending)return;resizePending=true;requestAnimationFrame(()=>{resizePending=false;if(!stopped)void request('resize',{height:Math.ceil(root.getBoundingClientRect().height)+20}).catch(()=>{});});}
 // Height reports include padding and borders, so observe the same box.
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(resize);observer.observe(root,{box:'border-box'});disposals.add(()=>observer.disconnect());}
 prepareInlineImages(root);
 QUALTRICS_PLACEHOLDER
 for(const id of items.keys())renderValue(id);updateIssues(config.state.issues);
 if(config.script.mode!=='full')addHtml(document.getElementById('group-extra'),config.script.html,config.script.css);
 async function initialize(){
  if(qualtricsRuntime)await qualtricsRuntime.initialize();
  for(const entry of config.items){const {item,choices}=entry;if(!item.script)continue;const life=itemLives.get(item.id),container=all(root,'[data-item-script]').find(n=>n.dataset.itemScript===item.id);if(item.script.mode!=='full')addHtml(container,item.script.html,item.script.css);
   const api=Object.freeze({root:item.script.mode==='full'?elements.get(item.id):container,item:Object.freeze({...clone(item),choices:clone(choices)}),context:Object.freeze({...clone(config.context),itemId:item.id}),getValue:()=>clone(current[item.id]??null),setValue:value=>write(item.id,value),recordTrial:(trialId,values)=>request('trial',{id:item.id,trialId,values}),complete:()=>request('complete',{id:item.id}),onLoad:fn=>{const remove=register(life.loads,fn);if(life.loaded)void invoke(fn,clone(current[item.id]??null)).catch(e=>fatal(e,'script:'+item.id));return remove;},onChange:fn=>register(life.changes,fn),onDispose:fn=>register(life.disposals,fn)});
   try{
    authoredApis.set(item.id,api);
    if(item.script.mode==='full'){
     const prompt=elements.get(item.id).querySelector('.group-prompt'),required=prompt.querySelector('[aria-label="必須"]');
     required?.remove();
     // Qualtrics already installed this prompt and its inline scripts before
     // running its ready handlers. A native supplement must not install it twice.
     await addFullHtml(prompt,item.qualtrics&&qualtricsRuntime?'':entry.sourceHtml,item.script.css,api);
     if(required)prompt.append(required);
     await addFullHtml(container,item.script.html,'',api);
     if(item.script.jsMode==='async')await run(item.script.js,api);else runFullCode(item.script.js,api);
    }else await run(item.script.js,api);
    for(const fn of life.loads)await invoke(fn,clone(current[item.id]??null));life.loaded=true;await request('asset',{key:'script:'+item.id,state:'ready'});}catch(error){fatal(error,'script:'+item.id);throw error;}
  }
  if(config.script.mode==='full'){await addFullHtml(document.getElementById('group-extra'),config.script.html,config.script.css);if(config.script.jsMode==='async')await run(config.script.js,undefined);else runFullCode(config.script.js);}else await run(config.script.js,undefined);for(const fn of groupLife.loads)await invoke(fn,clone(current));groupLife.loaded=true;await request('ready');resize();
 }
 void initialize().catch(e=>fatal(e));
})(CONFIG_PLACEHOLDER);
`;function ke(e,i){const y=me(i),s=G(),v=G(),r=new Map,d=new AbortController,o=new Map(y.items.map(t=>[t.item.id,t])),w=new Set([...y.slots.filter(t=>t.stimulus.mediaId).map(t=>t.key),...i.items.filter(t=>t.script).map(t=>"script:"+t.id)]),x=i.qualtrics&&i.responseId?"sp-qsf:"+i.responseId:null;let c=null;try{x&&(c=JSON.parse(sessionStorage.getItem(x)||"null"))}catch{}const q=c?.pageKey===i.context.pageKey&&O(c?.values)&&O(c?.embedded)&&O(c?.storage)&&Array.isArray(c?.displayedItemIds);if(q&&O(c?.values))for(const t of i.items)Object.hasOwn(c.values,t.id)&&i.onValue(t.id,c.values[t.id]);let m=!1,f=!1,E=!1,S=!1,K=0,z=0,N=0,H=Promise.resolve(),C=structuredClone({values:q?{...i.values,...c.values}:i.values,disabled:i.disabled,issues:i.issues});const I=t=>{m||e.contentWindow?.postMessage(t,"*")},h=i.qualtrics?e.ownerDocument?.defaultView:null;let L=0,F="",T=0;const Y=()=>{if(L=0,m||f||!e.isConnected||!h)return;const t=e.getBoundingClientRect();if(T){const k=t.height+(parseFloat(e.style.marginBottom)||0),u=e.closest(".sp-panel")??e.parentElement,l=e.closest(".sp-shell"),b=u?Math.max(0,u.getBoundingClientRect().bottom-(t.top+k)):0,g=l&&parseFloat(h.getComputedStyle(l).paddingBottom)||0,j=h.innerHeight-(t.top+h.scrollY+T),U=Math.max(0,Math.min(1e4,Math.max(b+g,j)));e.style.height=T+U+"px",e.style.marginBottom=-U+"px"}const n={top:-t.top,bottom:h.innerHeight-t.top},a=JSON.stringify(n);a!==F&&(F=a,I({kind:"viewport",channel:s,viewport:n}))},A=()=>{!L&&h?.requestAnimationFrame&&(L=h.requestAnimationFrame(Y))};h?.addEventListener?.("scroll",A,{passive:!0}),h?.addEventListener?.("resize",A);const M=h&&typeof ResizeObserver=="function"?new ResizeObserver(A):null;M&&M.observe(e.ownerDocument.documentElement);const V=()=>{M?.disconnect(),h?.removeEventListener?.("scroll",A),h?.removeEventListener?.("resize",A),L&&h?.cancelAnimationFrame?.(L),e.style.marginBottom="",window.removeEventListener("message",B),e.removeEventListener("load",W),e.removeAttribute("src"),e.srcdoc=""},P=(t,n="group-script")=>{m||f||(f=!0,clearTimeout(R),d.abort(),i.onAsset(n,"failed"),i.onAsset("group-script","failed"),i.onError(D(t),!0),I({kind:"shutdown",channel:s}),V())},R=setTimeout(()=>P("Group script initialization timed out"),3e4);i.onAsset("group-script","loading");for(const t of w)i.onAsset(t,"loading");async function $(){for(const t of y.slots)if(t.stimulus.mediaId)try{const n=t.media;if(!n||!/^(image\/(png|jpeg|webp|gif)|audio\/(mpeg|wav|ogg)|video\/(mp4|webm))$/.test(n.mimeType))throw Error("Unavailable media");const a=new URL(n.url,location.href);if(a.origin!==location.origin||!/^\/api\/media\/[a-f0-9]{64}\/[^/]+$/.test(a.pathname)||a.search||a.hash)throw Error("Unretained media URL");const k=await fetch(a,{credentials:"same-origin",redirect:"error",signal:d.signal});if(!k.ok)throw Error("Media request failed");const u=await k.arrayBuffer();if(u.byteLength>25*1024*1024)throw Error("Media exceeds byte limit");let l="";const b=new Uint8Array(u);for(let g=0;g<b.length;g+=32768)l+=String.fromCharCode(...b.subarray(g,g+32768));!m&&!f&&I({kind:"media",channel:s,key:t.key,url:"data:"+n.mimeType+";base64,"+btoa(l)})}catch{!m&&!f&&(i.onAsset(t.key,"failed"),I({kind:"media",channel:s,key:t.key,failed:!0}))}}async function X(t){if(m||f)throw Error("Group script stopped");const n=O(t.payload)?t.payload:{};if(t.op==="ready"){E||(E=!0,clearTimeout(R),i.onAsset("group-script","ready")),F="",A();return}if(t.op==="error"){P(n.message,typeof n.slot=="string"&&w.has(n.slot)?n.slot:"group-script");return}if(t.op==="resize"){if(typeof n.height!="number"||!Number.isFinite(n.height))throw Error("Invalid group frame size");const l=Math.ceil(n.height);if(T=Math.max(80,Math.min(1e5,l)),h?.requestAnimationFrame){const b=l>1e5?"auto":"no";e.getAttribute("scrolling")!==b&&e.setAttribute("scrolling",b),A()}else e.style.height=T+"px",e.style.marginBottom="";return}if(t.op==="qsf-scroll"){if(!i.qualtrics||!e.isConnected||typeof n.top!="number"||!Number.isFinite(n.top)||!["auto","smooth","instant"].includes(String(n.behavior)))throw Error("Invalid Qualtrics scroll request");const l=e.ownerDocument.defaultView;if(!l)return;const b=e.getBoundingClientRect().top+l.scrollY+Math.max(0,Math.min(e.clientHeight,n.top));l.scrollTo({top:b,behavior:n.behavior});return}if(t.op==="asset"){if(typeof n.key!="string"||!w.has(n.key)||!["ready","failed"].includes(String(n.state)))throw Error("Unknown group asset");i.onAsset(n.key,n.state);return}if(t.op==="qsf-checkpoint"||t.op==="qsf-submit"||t.op==="qsf-submit-error"){if(!i.qualtrics)throw Error("Qualtrics runtime is unavailable");if(t.op==="qsf-submit-error"){i.onError(D(n.message),!1);return}if(t.op==="qsf-checkpoint"&&S)return;if(!O(n.embedded)||!O(n.storage)||!Array.isArray(n.displayedItemIds)||n.displayedItemIds.some(l=>typeof l!="string"||!o.has(l)))throw Error("Invalid Qualtrics page state");if(x)try{sessionStorage.setItem(x,JSON.stringify({...n,pageKey:i.context.pageKey,values:C.values}))}catch{throw Error("Unable to retain Qualtrics page state")}if(t.op==="qsf-submit"){if(!i.canWrite()||!i.onQualtricsSubmit)throw Error("Wait until this page is available");if(await i.onQualtricsSubmit(n),S=!0,x)try{JSON.parse(sessionStorage.getItem(x)||"null")?.pageKey===i.context.pageKey&&sessionStorage.removeItem(x)}catch{}}return}if(t.op==="trial"||t.op==="complete"){if(typeof n.id!="string"||!o.get(n.id)?.item.script)throw Error("Unknown scripted question");if(!i.canWrite())throw Error("Wait until this page is available");if(t.op==="complete"){if(!i.onComplete)throw Error("Page continuation is unavailable");await i.onComplete();return}if(typeof n.trialId!="string"||!/^[A-Za-z0-9_-]{1,63}$/.test(n.trialId)||!O(n.values)||!i.onTrial)throw Error("Invalid item trial");await i.onTrial(n.id,n.trialId,n.values);return}if(t.op!=="write"||typeof n.id!="string"||!o.has(n.id))throw Error("Unknown group script operation or item");if(!i.canWrite())throw Error("Wait until this page is available before changing its answer");const{item:a,choices:k}=o.get(n.id);let u;if(Object.hasOwn(n,"nativeText")){if(!["integer","decimal"].includes(a.type)||typeof n.nativeText!="string"||n.nativeText.length>1e5)throw Error("Invalid native numeric answer");u=le(n.nativeText,a.type==="decimal")}else u=de(a,k,n.value);if(a.type==="multiple"&&Array.isArray(u)&&u.length>1&&u.some(l=>(a.exclusiveCodes??[]).includes(l)||k.find(b=>b.code===l)?.exclusive))throw Error("Exclusive choice cannot be combined");if(await i.onValue(a.id,structuredClone(u)),m||f)throw Error("Group script stopped");return C.values[a.id]=structuredClone(u),u}const B=t=>{if(m||f||t.source!==e.contentWindow||t.origin!=="null"||!O(t.data))return;const n=t.data;if(n.kind!=="request"||n.channel!==s||!Number.isSafeInteger(n.seq)||Number(n.seq)<1||typeof n.op!="string")return;const a=n.seq,k=g=>{i.onError(g,!1),I({kind:"ack",channel:s,seq:a,ok:!1,error:g})};let u;try{if(u=JSON.stringify(n),new TextEncoder().encode(u).byteLength>128*1024){k("Group operation exceeds byte limit");return}}catch{k("Group operation must be serializable");return}const l=r.get(a);if(l){if(l.fingerprint!==u){k("Group request ID reused with different content");return}l.promise.then(I);return}if(a<=z){k("Group request ID expired");return}if(N>=128){k("Group operation queue full");return}N++,z=a;const b=H.then(()=>X(n)).then(g=>({kind:"ack",channel:s,seq:a,ok:!0,value:g}),g=>{const j=D(g);return!m&&!f&&i.onError(j,!1),{kind:"ack",channel:s,seq:a,ok:!1,error:j}});for(r.set(a,{fingerprint:u,promise:b});r.size>256;)r.delete(r.keys().next().value);H=b.then(g=>{N--,I(g)})},W=()=>{++K>1?P("Group script frame navigated or reloaded unexpectedly"):$()};window.addEventListener("message",B),e.addEventListener("load",W),e.setAttribute("sandbox","allow-scripts"),e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("credentialless",""),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; clipboard-read 'none'; clipboard-write 'none'"),i.qualtrics&&e.setAttribute("scrolling","no");const Z={channel:s,nonce:v,state:C,...i.qualtrics?{qualtrics:{...i.qualtrics,embedded:q?c.embedded:i.qualtrics.embedded,storage:q?c.storage:i.qualtrics.storage,seen:q?c.displayedItemIds:[]}}:{},singleItem:!!i.singleItem,context:i.context,language:i.language,script:i.script,...y,page:ge(y.items,y.slots,!!i.qualtrics)},Q=!!i.qualtrics||i.script.mode==="full"||i.items.some(t=>t.script?.mode==="full"),ee="default-src 'none'; script-src 'unsafe-inline'; script-src-attr 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; img-src data: blob:; media-src data: blob:; font-src data:; worker-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'",te=Q?"":`<meta http-equiv="Content-Security-Policy" content="script-src 'unsafe-inline'; script-src-attr 'none'">`,ie=Q?ee:`default-src 'none'; script-src 'nonce-${v}'; script-src-attr 'none'; style-src 'unsafe-inline'; connect-src 'none'; img-src data:; media-src data:; font-src 'none'; worker-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; navigate-to 'none'`;return e.srcdoc='<!doctype html><html lang="'+p(i.language)+'"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+ie+'">'+te+"<style>@layer survey-defaults{"+ne+re+oe+'body{margin:0;color:var(--sp-ink);font:var(--ui-type-content)/var(--ui-leading-content) var(--ui-font)}*{box-sizing:border-box}.group-item{margin:0 0 28px}.group-prompt{margin-bottom:10px;white-space:pre-wrap}.group-prompt.QuestionText{white-space:normal}.group-item>.group-choice{margin:8px 0}.group-item input[type=range]{appearance:none;width:100%;height:var(--ui-answer-height);background:transparent;cursor:pointer}.group-item input[type=range]::-webkit-slider-runnable-track{height:12px;border:1px solid var(--sp-line);border-radius:999px;background:var(--sp-accent-soft)}.group-item input[type=range]::-moz-range-track{height:12px;border:1px solid var(--sp-line);border-radius:999px;background:var(--sp-accent-soft)}.group-item input[type=range]::-webkit-slider-thumb{appearance:none;width:24px;height:24px;margin-top:-7px;border:2px solid #fff;border-radius:50%;background:var(--sp-accent);box-shadow:0 0 0 1px var(--sp-accent)}.group-item input[type=range]::-moz-range-thumb{width:20px;height:20px;border:2px solid #fff;border-radius:50%;background:var(--sp-accent);box-shadow:0 0 0 1px var(--sp-accent)}.group-item input[type=range]:focus-visible{outline:2px solid var(--sp-accent);outline-offset:2px}.group-item input[type=range]:disabled{cursor:default;opacity:.65}.group-range-labels{display:flex;justify-content:space-between}.group-item-errors{color:var(--sp-danger);white-space:pre-wrap}.group-media img,.group-media video{max-width:100%;max-height:480px}.group-media audio{max-width:100%}.group-stimulus{white-space:pre-wrap}.group-prompt code { font-family:Consolas, "SFMono-Regular", ui-monospace, monospace; font-size:.92em; padding:.12em .35em; border:1px solid #d8dee6; border-radius:4px; background:#f1f3f5; box-decoration-break:clone; -webkit-box-decoration-break:clone; }.group-prompt pre { margin:.75em 0; padding:14px 16px; border:1px solid #d8dee6; border-radius:6px; background:#f1f3f5; overflow-x:auto; white-space:pre; line-height:1.6; tab-size:2; }.group-prompt pre code { display:block; padding:0; border:0; border-radius:0; background:transparent; font-size:1em; white-space:inherit; }'+se+'}</style></head><body><main id="group-root"></main><script nonce="'+v+'">'+ye.replace("QUALTRICS_PLACEHOLDER",()=>ue).replace("CONFIG_PLACEHOLDER",()=>pe(Z))+"<\/script></body></html>",{update(t){m||f||JSON.stringify(C)===JSON.stringify(t)||(C=structuredClone(t),I({kind:"state",channel:s,state:C}))},focusItem(t){o.has(t)&&I({kind:"focus",channel:s,id:t})},dispose(){m||(I({kind:"shutdown",channel:s}),m=!0,clearTimeout(R),d.abort(),r.clear(),V())}}}export{ke as m};
