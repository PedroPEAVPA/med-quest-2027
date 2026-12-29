/* MED QUEST 2.0 — núcleo modular integrado */
(function () {
  "use strict";
  const VERSION="2.1.0", PREFIX="mq-v2:";
  const modules=[
    {id:"ultron",name:"ULTRON",description:"Assistente local, histórico e orientação",url:"index.html#ultronPanel",state:"local"},
    {id:"library",name:"Biblioteca",description:"209 conteúdos e explicações",url:"index.html#contents",state:"available"},
    {id:"practice",name:"Questões",description:"Treinos, simulados e correções",url:"index.html#practice",state:"available"},
    {id:"planner",name:"Planejamento",description:"Tarefas, datas e blocos de estudo",url:"workspace.html#planner",state:"available"},
    {id:"analytics",name:"Desempenho",description:"Tentativas, acertos e sessões registradas",url:"workspace.html#analytics",state:"available"},
    {id:"essay",name:"Redação",description:"Editor e autoavaliação por competências",url:"index.html#essay",state:"available"},
    {id:"review",name:"Revisão e flashcards",description:"Cartões e repetição espaçada local",url:"workspace.html#review",state:"available"},
    {id:"teacher",name:"Painel do professor",description:"Planejamento de turmas · protótipo local",url:"teacher.html",state:"prototype"}
  ];
  const events=new EventTarget();
  function read(key,fallback){try{const raw=localStorage.getItem(PREFIX+key);return raw===null?fallback:JSON.parse(raw)}catch(_){return fallback}}
  function write(key,value){localStorage.setItem(PREFIX+key,JSON.stringify(value));events.dispatchEvent(new CustomEvent("change",{detail:{key,value}}));return value}
  const storage={get:(key,fallback)=>read(key,fallback),set:(key,value)=>write(key,value),remove:key=>localStorage.removeItem(PREFIX+key)};
  function legacy(key,fallback){try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch(_){return fallback}}
  function metrics(){
    const attempts=legacy("mq-quiz-history",[]),safe=Array.isArray(attempts)?attempts:[];
    const questions=safe.reduce((n,x)=>n+Number(x.total||0),0),correct=safe.reduce((n,x)=>n+Number(x.correct||0),0);
    let ultron={};try{ultron=JSON.parse(localStorage.getItem("ultron-v1-state")||"{}")}catch(_){}
    const logs=Array.isArray(ultron.studyLog)?ultron.studyLog:[];
    return {attempts:safe.length,questions,correct,accuracy:questions?Math.round(correct/questions*100):null,studyMinutes:logs.reduce((n,x)=>n+Number(x.minutes||0),0),localStorageAvailable:(()=>{try{return !!window.localStorage}catch(_){return false}})()};
  }
  function mountHub(){
    const home=document.getElementById("home");if(!home||document.getElementById("mqV2Hub"))return;
    const hub=document.createElement("section");hub.id="mqV2Hub";hub.className="card";hub.style.marginTop="16px";
    hub.innerHTML='<div class="row"><div><div class="eyebrow">MED QUEST 2.0 · CENTRAL</div><h2 style="font-size:19px;margin:5px 0">Sua plataforma de estudos</h2><p class="muted" style="margin:0">Acesse os módulos integrados em um só lugar.</p></div><span class="tag">2.1</span></div><div class="mq-v2-modules" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-top:16px"></div><div class="mq-v2-metrics" style="display:flex;gap:18px;flex-wrap:wrap;margin-top:16px;padding-top:13px;border-top:1px solid var(--line)"></div><p class="notice">Dados de tarefas e flashcards ficam neste navegador. Sincronização em nuvem e IA generativa externa ainda não estão ativadas.</p>';
    const grid=hub.querySelector(".mq-v2-modules");
    modules.forEach(item=>{
      const card=document.createElement("a");card.href=item.url;card.className="btn";card.style.cssText="display:block;text-align:left;text-decoration:none;padding:12px";
      card.innerHTML='<strong style="display:block">'+item.name+'</strong><small style="display:block;color:var(--muted);font-weight:400;margin-top:3px">'+item.description+'</small><small style="display:block;color:var(--gold);margin-top:7px">Abrir módulo ↗</small>';
      grid.appendChild(card);
    });
    const m=metrics(),stats=hub.querySelector(".mq-v2-metrics");
    [["Tentativas",m.attempts],["Questões",m.questions],["Aproveitamento",m.accuracy===null?"—":m.accuracy+"%"],["Estudo registrado",m.studyMinutes+" min"]].forEach(([label,value])=>{const el=document.createElement("div");el.innerHTML='<small class="muted">'+label+'</small><strong style="display:block;font-size:20px">'+value+'</strong>';stats.appendChild(el)});
    const welcome=home.querySelector(".welcome");if(welcome)welcome.insertAdjacentElement("afterend",hub);else home.prepend(hub);
  }
  window.MEDQUEST=Object.freeze({version:VERSION,modules:modules.map(x=>({...x})),storage,metrics,onChange(callback){events.addEventListener("change",event=>callback(event.detail))}});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mountHub,{once:true});else mountHub();
})();