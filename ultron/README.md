# ULTRON — MED QUEST 2027

## Identidade e visual
- Interface em tema escuro com identidade vermelha/carmesim.
- Personalidade: técnica, profissional, estratégica e analítica; tranquila, acessível e adaptável.
- Perfil estruturado em `profile.json`, com princípios de adaptação controlável ao estilo de comunicação e às preferências explicitadas pelo usuário.

## O que existe hoje
- Motor local determinístico para plano, registros de estudo, erros e revisões.
- Preferências e histórico locais no navegador.
- Reconhecimento de fala e síntese de voz fornecidos pelo navegador, quando compatíveis.
- Proxy server-side preparado para um provedor compatível, mas não implantado nem configurado.

## O que ainda não existe
- Não há modelo generativo conectado ou ativo.
- Não há conversa natural de IA no site neste momento.
- A voz atual não é uma sessão de áudio bidirecional em tempo real.
- Não existe consciência artificial, emoções humanas ou autonomia como a ficção cinematográfica.

## Caminho para um assistente avançado
1. Um responsável revisa termos, privacidade, idade mínima e custos do provedor escolhido.
2. O responsável autoriza a conta e o uso do serviço, se permitido pelos termos.
3. A chave é configurada exclusivamente como secret no servidor; nunca no frontend ou no GitHub.
4. Implantar e proteger a função de IA com autenticação, limites de uso, controle de custos e proteção contra abuso.
5. Integrar o chat ao frontend enviando apenas o contexto necessário e mantendo o histórico de forma transparente.
6. Escolher uma solução de voz em tempo real, com consentimento explícito para microfone, indicador de gravação e opção clara de encerrar.
7. Adicionar memória editável e controlável pelo usuário, com retenção mínima e possibilidade de apagar os dados locais/servidor.
8. Testar segurança, privacidade, acessibilidade, falhas e custos antes de liberar.

## Autorização e custos
Nenhuma autorização de provedor, verificação de idade, contratação ou cobrança pode ser concluída por este repositório ou pelo assistente. Como o usuário é menor de idade, um responsável deve conduzir e aprovar essas etapas diretamente com o provedor. Não há garantia de uso gratuito ou ilimitado.

## Privacidade e segurança
- Não inserir chaves privadas em arquivos públicos, código frontend, GitHub ou localStorage.
- Não pedir senhas ao usuário.
- Informar claramente quando mensagens ou áudio forem enviados a um serviço externo.
- Enviar somente o contexto necessário.
- Preferências devem ser controláveis e corrigíveis pelo usuário.
- Não inferir características pessoais sensíveis nem alegar conhecer a personalidade completa do usuário.


## Diagnóstico de execução local (etapa inicial)
- O painel do ULTRON possui um botão **Diagnosticar IA local**.
- O teste verifica contexto HTTPS, disponibilidade de WebGPU e, quando o navegador expõe essa informação, uma estimativa de memória.
- O teste não baixa modelos, não envia conversas e não solicita permissões.
- Um resultado positivo de WebGPU não garante que um modelo caiba na memória nem que o navegador/dispositivo seja oficialmente compatível.
- A execução de um modelo WebLLM ainda não está ativada. A integração só deve avançar depois de confirmar compatibilidade e tamanho adequado do modelo; downloads grandes podem consumir bastante armazenamento e dados.
- Se WebGPU não estiver disponível, o motor local atual continua funcionando normalmente.
