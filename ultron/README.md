# ULTRON 1.0 — MED QUEST 2027

## Status
A implementação do código 1.0 está na branch `ultron-0.1`. Ela ainda não foi publicada na branch principal. O modo local funciona sem chave de IA e sem cobrança de provedor.

## O que esta versão entrega
- Assistente local com atalhos de plano, revisão, análise de erros e resumo de sessões.
- Perfil configurável persistido no navegador.
- Registro local de sessões e erros.
- Histórico local limitado às 100 mensagens mais recentes.
- Proxy opcional para provedores compatíveis com a API Chat Completions, por Supabase Edge Function.
- A chave privada do provedor fica somente nos secrets do servidor.
- Sem estatísticas de vestibulares inventadas e sem alegar que uma integração inexistente está ativa.

## Provedor de IA: situação e escolha
A função foi preparada para uma API compatível com Chat Completions. O endereço padrão no código é o da API da OpenAI, mas isso **não significa que a integração esteja ativada**: ainda não existe chave configurada, função publicada ou chamada real testada.

A documentação da OpenAI prevê salvaguardas adicionais para aplicações que atendem menores de 18 anos e exige consentimento dos pais ou responsáveis para que menores usem os serviços por uma aplicação de cliente. Portanto, antes de qualquer ativação, um responsável deve ler e aceitar os termos aplicáveis, administrar a conta de desenvolvedor e avaliar a privacidade e os custos. Não use uma conta de outra pessoa sem autorização, não compartilhe credenciais e não tente contornar requisitos de idade.

Referências oficiais:
- https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance
- https://openai.com/policies/services-agreement/

## Ativar a conversa com IA (não executar sem autorização)
1. Um responsável deve revisar os termos, decidir se autoriza o provedor e verificar preços/limites atuais.
2. O projeto Supabase deve publicar `supabase/functions/ultron-chat/index.ts` como Edge Function chamada `ultron-chat`.
3. Somente o responsável autorizado deve configurar `AI_API_KEY`, `AI_MODEL` e, se necessário, `AI_BASE_URL` nos secrets do servidor.
4. No painel ULTRON, configurar a URL pública da Edge Function e a chave pública `anon` do projeto Supabase. A chave privada do provedor nunca deve ser colocada em `index.html`, GitHub ou armazenamento do navegador.
5. Antes de disponibilizar para outros estudantes, implementar e testar autenticação, autorização, limites de uso, monitoramento de custos, política de privacidade e salvaguardas adequadas à idade.
6. Fazer testes controlados e verificar os logs e o consumo antes de qualquer liberação.

**Custos:** a API de IA pode gerar cobrança por uso. Supabase também possui limites e planos próprios. Não ative serviços pagos sem autorização explícita do responsável e sem conferir os preços atuais. Não há promessa de uso ilimitado ou gratuito.

## Dados e privacidade
Os dados locais ficam no armazenamento do navegador daquele dispositivo. Limpar os dados do navegador pode apagá-los. Esta versão não sincroniza automaticamente entre aparelhos e não oferece autenticação multiusuário no modo local. Não registre informações sensíveis. Antes de usar IA externa, informe claramente quais dados serão enviados ao provedor e obtenha as autorizações necessárias.

## Limites da versão
O modo local executa funções determinísticas com base nos registros salvos. Não lê provas online automaticamente, não corrige redações por IA e não prevê questões. A análise de recorrência depende de uma base de provas classificadas e verificadas, separada por instituição e edição. A integração externa ainda não foi ativada nem testada.
