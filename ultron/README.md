# ULTRON 2.0 — MED QUEST 2027

## Identidade
A personalidade oficial está documentada em `ultron/personality.md` e estruturada em `ultron/profile.json`. A essência é técnica, profissional, estratégica e analítica, com comunicação tranquila, acessível e adaptável.

## O que foi preparado nesta etapa
- Perfil 2.0 com identidade consistente, continuidade de contexto e iniciativa moderada.
- Instruções completas de personalidade para o modelo generativo.
- Proxy server-side preparado para conversas com histórico, com validação de papéis e limites de tamanho.
- O proxy aceita apenas turnos `user` e `assistant`; mensagens de sistema enviadas pelo navegador são rejeitadas.
- Nenhuma chave privada é colocada no frontend ou no repositório.

## O que ainda NÃO está ativo
- O proxy ainda não foi implantado nesta etapa.
- Não há chave de provedor de IA configurada.
- A interface atual continua usando o motor local determinístico.
- A voz atual usa recursos de fala do navegador; não é áudio bidirecional em tempo real.
- Portanto, a conversa generativa natural ainda não está disponível no site.

## Próxima etapa para ativação real
Um responsável deve revisar os termos do provedor, privacidade, requisitos de idade e preços. Depois disso, será necessário:
1. Escolher e autorizar um provedor de IA compatível.
2. Configurar a chave somente nos secrets do servidor.
3. Implantar a Edge Function `ultron-chat`.
4. Conectar o frontend com autenticação, limites de uso e proteção contra abuso.
5. Implementar voz em tempo real ou turn-taking confiável, com indicação clara de quando o microfone está ativo.
6. Testar histórico, interrupção de fala, erros, privacidade e consumo antes de liberar.

Não há promessa de uso ilimitado ou gratuito. Não ative serviços pagos sem autorização explícita do responsável e sem conferir os preços atuais.

## Segurança e privacidade
- Nunca coloque chaves privadas em `index.html`, JavaScript público, GitHub ou localStorage.
- O contexto enviado ao modelo deve ser mínimo e necessário.
- Antes de enviar conversas a um provedor externo, informe claramente o que será compartilhado e obtenha as autorizações necessárias.
- Não registre senhas ou dados sensíveis.
- A versão local mantém dados no navegador e não sincroniza automaticamente entre aparelhos.
