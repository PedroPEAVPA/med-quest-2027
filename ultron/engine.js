/* ULTRON 1.0 — local assistant engine. No secrets or external calls. */
(function(){
"use strict";
const KEY="ultron-v1-state";
const defaults={profile:{tone:"balanced",explanations:"adaptive",initiative:"moderate",focus:"ENEM + EXATO + UNITINS"},history:[],studyLog:[],mistakes:[],memories:[],version:"2.3.0"};
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return {...defaults}}}
let state=load();if(!Array.isArray(state.memories))state.memories=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch(error){console.warn("ULTRON: não foi possível salvar no armazenamento local.",error);return false}}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function addMessage(role,text){state.history.push({role,text,at:new Date().toISOString()});state.history=state.history.slice(-100);save();return {role,text}}
function summarize(){const total=state.studyLog.reduce((a,x)=>a+(+x.minutes||0),0);const by={};state.studyLog.forEach(x=>{const k=x.subject||"Outros";by[k]=(by[k]||0)+(+x.minutes||0)});const mistakes={};state.mistakes.forEach(x=>{const k=x.topic||"Não classificado";mistakes[k]=(mistakes[k]||0)+1});return {sessions:state.studyLog.length,minutes:total,bySubject:by,mistakes,history:state.history.length}}
function plan(){const focus=state.profile.focus||"ENEM + EXATO + UNITINS";return "Plano sugerido (ajuste à sua rotina):\n1. 50 min — Matemática: fundamentos e exercícios.\n2. 50 min — Biologia: conteúdo atual + mapa mental à mão.\n3. 30 min — Questões e correção ativa.\n4. 15 min — Revisão dos erros registrados.\nFoco selecionado: "+focus+". Registre o que realmente concluir para alimentar sua análise."}
function weak(){const s=summarize(),entries=Object.entries(s.mistakes).sort((a,b)=>b[1]-a[1]);if(!entries.length)return "Ainda não há erros registrados no ULTRON. Use o botão Registrar erro após corrigir exercícios para construir um diagnóstico baseado em evidências.";return "Assuntos com mais erros registrados:\n"+entries.slice(0,5).map(([k,v],i)=>(i+1)+". "+k+" — "+v+" erro(s)").join("\n")+"\nIsso indica pontos para revisar, não uma medida definitiva da sua capacidade."}
function review(){const entries=state.mistakes.slice(-8).reverse();if(!entries.length)return "Ainda não há erros para revisar. Registre assunto, questão e motivo do erro após seus exercícios.";return "Revisão ativa sugerida:\n"+entries.map((x,i)=>(i+1)+". "+x.topic+": tente explicar o conceito sem consultar. Depois confira a anotação: "+(x.note||"refaça uma questão semelhante.")).join("\n")}
function respond(input){
 const value=String(input||"").trim();
 if(!value)return "Escreva uma mensagem para começarmos.";
 if(value.length>5000)return "Sua mensagem passou de 5.000 caracteres. Divida em partes para eu processar com segurança.";
 const q=value.toLocaleLowerCase("pt-BR");let answer;
 if(/o que você lembra|minhas memórias|minhas memorias|preferências salvas|preferencias salvas/.test(q)){
  answer=state.memories.length?"Memórias salvas neste dispositivo:\n"+state.memories.map((m,i)=>(i+1)+". "+m.text).join("\n"):"Ainda não há memórias salvas. Você pode adicionar uma preferência no painel de memória.";
 }else if(/plano|amanh|hoje|organiza/.test(q))answer=plan();
 else if(/dificuld|erro|fraco|desempenho/.test(q))answer=weak();
 else if(/revis/.test(q))answer=review();
 else if(/progresso|horas|tempo|estudei/.test(q)){
  const s=summarize();answer="Seu registro local: "+s.sessions+" sessões, "+s.minutes+" minutos estudados.\n"+Object.entries(s.bySubject).map(([k,v])=>k+": "+v+" min").join("\n");
 }else if(/ajuda|o que você faz|comandos/.test(q))answer="Posso montar um plano, resumir seus registros, sugerir revisões e ajudar a registrar erros. Use os botões de ação ou registre uma sessão no painel. A conexão com IA externa ainda está desativada; esta versão trabalha apenas com os registros locais.";
 else answer="Entendi sua solicitação: “"+value+"”. Posso executar as funções locais de plano, revisão e análise de registros. Para responder perguntas abertas com conhecimento amplo, esta versão precisa da conexão opcional com IA descrita no guia. Não vou inventar uma resposta nem afirmar que consultei provas sem uma fonte.";
 addMessage("user",value);addMessage("assistant",answer);return answer;
}
function logStudy(subject,topic,minutes){if(!String(subject||"").trim()||!Number.isFinite(Number(minutes))||Number(minutes)<1||Number(minutes)>1440)throw Error("Informe disciplina e minutos válidos (1 a 1.440).");state.studyLog.push({subject,topic:topic||"",minutes:+minutes,at:new Date().toISOString()});save();return summarize()}
function logMistake(topic,note){if(!String(topic||"").trim())throw Error("Informe o assunto do erro.");state.mistakes.push({topic,note:note||"",at:new Date().toISOString()});save();return weak()}
function setProfile(profile){state.profile={...state.profile,...profile};save()}
function remember(text){const value=String(text||"").trim();if(!value)throw Error("Escreva algo para salvar.");if(value.length>240)throw Error("Use até 240 caracteres.");if(state.memories.some(m=>m.text.toLowerCase()===value.toLowerCase()))return getMemories();state.memories.push({text:value,at:new Date().toISOString()});state.memories=state.memories.slice(-50);save();return getMemories()}
function forgetMemory(index){if(!Number.isInteger(index)||index<0||index>=state.memories.length)return false;state.memories.splice(index,1);save();return true}
function clearMemories(){state.memories=[];save();return true}
function getMemories(){return state.memories.map((m,i)=>({index:i,text:m.text,at:m.at}))}
function getState(){return JSON.parse(JSON.stringify(state))}
window.ULTRON={respond,summarize,logStudy,logMistake,setProfile,getState,remember,forgetMemory,clearMemories,getMemories,clearHistory(){state.history=[];save()},escapeHTML};
})();