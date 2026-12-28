// ULTRON 1.0 — secure server-side AI proxy for Supabase Edge Functions.
// Configure secrets with: supabase secrets set AI_API_KEY=... AI_MODEL=... AI_BASE_URL=...
// Never put provider keys in index.html, localStorage, or GitHub.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
serve(async(req)=>{
  if(req.method==="OPTIONS") return new Response("ok",{headers:cors});
  if(req.method!=="POST") return new Response(JSON.stringify({error:"Method not allowed"}),{status:405,headers:{...cors,"Content-Type":"application/json"}});
  try{
    const {messages,profile,context}=await req.json();
    if(!Array.isArray(messages)||messages.length===0||messages.length>30) throw new Error("Envie entre 1 e 30 mensagens.");
    const key=Deno.env.get("AI_API_KEY"),base=(Deno.env.get("AI_BASE_URL")||"https://api.openai.com/v1").replace(/\/$/,""),model=Deno.env.get("AI_MODEL")||"gpt-4o-mini";
    if(!key) return new Response(JSON.stringify({error:"AI_API_KEY não configurada no servidor."}),{status:503,headers:{...cors,"Content-Type":"application/json"}});
    const system="Você é ULTRON, assistente do MED QUEST 2027. Seja calmo, estratégico, honesto e profissional. Explique passo a passo, comece pelos fundamentos quando necessário e adapte o nível. O foco é ENEM, EXATO/UFT e Unitins. Nunca invente estatísticas de recorrência, dados de provas, notas ou progresso. Diferencie evidência, hipótese e conhecimento geral. Quando a pergunta exigir dados pessoais do aluno, use apenas o contexto fornecido. Preferências: "+JSON.stringify(profile||{})+". Contexto de estudo fornecido pelo app: "+JSON.stringify(context||{})+".";
    const response=await fetch(base+"/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model,messages:[{role:"system",content:system},...messages.slice(-20)],temperature:0.4})});
    const data=await response.json();
    if(!response.ok) return new Response(JSON.stringify({error:data.error?.message||"Falha no provedor de IA."}),{status:502,headers:{...cors,"Content-Type":"application/json"}});
    return new Response(JSON.stringify({reply:data.choices?.[0]?.message?.content||"Não foi possível gerar resposta."}),{headers:{...cors,"Content-Type":"application/json"}});
  }catch(e){return new Response(JSON.stringify({error:e.message||"Erro interno"}),{status:400,headers:{...cors,"Content-Type":"application/json"}})}
});