/* ULTRON Voice Chat — browser-native speech APIs; no audio is sent to the MED QUEST server. */
(function(){
  const button=document.getElementById("ultronMic");
  const input=document.getElementById("ultronInput");
  const status=document.getElementById("voiceStatus");
  if(!button||!input||!status)return;
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  let recognition=null, listening=false;
  function setStatus(message){status.textContent=message;}
  function speak(text){
    if(!("speechSynthesis" in window)||!text)return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang="pt-BR"; utterance.rate=1; utterance.pitch=1;
    window.speechSynthesis.speak(utterance);
  }
  function stop(){
    if(recognition&&listening){try{recognition.stop();}catch(e){}}
    listening=false;button.textContent="🎙️";button.setAttribute("aria-label","Iniciar conversa por voz");
  }
  if(SpeechRecognition){
    recognition=new SpeechRecognition();
    recognition.lang="pt-BR";recognition.continuous=false;recognition.interimResults=true;recognition.maxAlternatives=1;
    recognition.onstart=()=>{listening=true;button.textContent="⏹️";button.setAttribute("aria-label","Parar gravação");setStatus("Ouvindo… fale sua mensagem.");};
    recognition.onresult=(event)=>{
      let finalText="",interim="";
      for(let i=event.resultIndex;i<event.results.length;i++){
        const transcript=event.results[i][0].transcript;
        if(event.results[i].isFinal)finalText+=transcript;else interim+=transcript;
      }
      if(interim)setStatus("Entendi até agora: "+interim);
      if(finalText.trim()){
        input.value=finalText.trim();
        const form=document.getElementById("ultronForm");
        if(form)form.requestSubmit();
      }
    };
    recognition.onerror=(event)=>{setStatus(event.error==="not-allowed"?"Permissão de microfone negada. Libere o microfone nas configurações do navegador.":"Não consegui reconhecer a fala ("+event.error+"). Tente novamente ou digite.");stop();};
    recognition.onend=()=>{listening=false;button.textContent="🎙️";button.setAttribute("aria-label","Iniciar conversa por voz");if(status.textContent==="Ouvindo… fale sua mensagem.")setStatus("Voz pronta · toque no microfone para falar novamente.");};
    button.addEventListener("click",()=>{if(listening){stop();setStatus("Escuta encerrada.");return;}try{window.speechSynthesis&&window.speechSynthesis.cancel();recognition.start();}catch(e){setStatus("Não foi possível iniciar o microfone. Aguarde e tente novamente.");}});
  }else{
    button.disabled=true;button.title="Reconhecimento de voz não suportado neste navegador.";
    setStatus("Este navegador não oferece reconhecimento de voz. Tente Chrome ou digite sua mensagem.");
  }
  window.ULTRONVoice={speak,stop};
})();