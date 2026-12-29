/* MED QUEST 2.0 — núcleo modular inicial */
(function () {
  "use strict";
  const VERSION = "2.0.0-alpha.1", PREFIX = "mq-v2:";
  const modules = [
    {id:"ultron",name:"ULTRON",description:"Orientação e acompanhamento",page:"ultron",state:"local"},
    {id:"library",name:"Biblioteca",description:"Matriz, explicações e materiais",page:"contents",state:"available"},
    {id:"practice",name:"Questões",description:"Treino, simulados e correções",page:"practice",state:"available"},
    {id:"planner",name:"Planejamento",description:"Metas e rotina de estudos",page:"home",state:"foundation"},
    {id:"analytics",name:"Desempenho",description:"Histórico e indicadores",page:"analysis",state:"foundation"},
    {id:"essay",name:"Redação",description:"Texto e autoavaliação",page:"essay",state:"available"},
    {id:"review",name:"Revisão inteligente",description:"Revisões espaçadas e flashcards",page:"contents",state:"planned"}
  ];
  const events = new EventTarget();
  function read(key,fallback){try{const raw=localStorage.getItem(PREFIX+key);return raw===null?fallback:JSON.parse(raw)}catch(_){return fallback}}
  function write(key,value){localStorage.setItem(PREFIX+key,JSON.stringify(value));events.dispatchEvent(new CustomEvent("change",{detail:{key,value}}));return value}
  const storage={get:(key,fallback)=>read(key,fallback),set:(key,value)=>write(key,value),remove:key=>localStorage.removeItem(PREFIX+key)};
  function legacy(key,fallback){try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch(_){return fallback}}
  function metrics(){
    const raw=legacy("mq-quiz-history",[]),attempts=Array.isArray(raw)?raw:[];
    const questions=attempts.reduce((n,x)=>n+Number(x.total||0),0),correct=attempts.reduce((n,x)=>n+Number(x.correct||0),0);
    return {attempts:attempts.length,questions,correct,accuracy:questions?Math.round(correct/questions*100):null,localStorageAvailable:(()=>{try{return !!window.localStorage}catch(_){return false}})()};
  }
  function navigate(page){const button=document.querySelector('[data-page="'+CSS.escape(page)+'"]');if(button)button.click();else if(page==="home")window.scrollTo({top:0,behavior:"smooth"})}
  function mountHub(){
    const home=document.getElementById("home");if(!home||document.getElementById("mqV2Hub"))return;
    const hub=document.createElement("section");hub.id="mqV2Hub";hub.className="card";hub.style.marginTop="16px";
    hub.innerHTML='<div class="row"><div><div class="eyebrow">MED QUEST 2.0 · NÚCLEO</div><h2 style="font-size:19px;margin:5px 0">Central da plataforma</h2><p class="muted" style="margin:0">Módulos conectados em uma única estrutura.</p></div><span class="tag">ALPHA 0.1</span></div><div class="mq-v2-modules" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-top:16px"></div><div class="mq-v2-metrics" style="display:flex;gap:18px;flex-wrap:wrap;margin-top:16px;padding-top:13px;border-top:1px solid var(--line)"></div><p class="notice">Os dados desta etapa permanecem neste navegador. Sincronização entre dispositivos e IA generativa ainda não estão ativadas.</p>';
    const grid=hub.querySelector(".mq-v2-modules");
    modules.forEach(item=>{
      const card=document.createElement("button");card.type="button";card.className="btn";card.style.textAlign="left";card.style.padding="12px";
      const label=item.state==="available"?"Disponível":item.state==="local"?"Motor local":item.state==="foundation"?"Estrutura inicial":"Planejado";
      card.innerHTML='<strong style="display:block">'+item.name+'</strong><small style="display:block;color:var(--muted);font-weight:400;margin-top:3px">'+item.description+'</small><small style="display:block;color:var(--gold);margin-top:7px">'+label+'</small>';
      card.addEventListener("click",()=>navigate(item.page));grid.appendChild(card);
    });
    const m=metrics(),stats=hub.querySelector(".mq-v2-metrics");
    [["Tentativas",m.attempts],["Questões respondidas",m.questions],["Aproveitamento",m.accuracy===null?"—":m.accuracy+"%"]].forEach(([label,value])=>{const el=document.createElement("div");el.innerHTML='<small class="muted">'+label+'</small><strong style="display:block;font-size:20px">'+value+'</strong>';stats.appendChild(el)});
    const welcome=home.querySelector(".welcome");if(welcome)welcome.insertAdjacentElement("afterend",hub);else home.prepend(hub);
  }
  window.MEDQUEST=Object.freeze({version:VERSION,modules:modules.map(x=>({...x})),storage,metrics,onChange(callback){events.addEventListener("change",event=>callback(event.detail))},navigate});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mountHub,{once:true});else mountHub();
})();