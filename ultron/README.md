# ULTRON 1.0 — MED QUEST 2027

## Status\nA implementação do código 1.0 está na branch `ultron-0.1`. Ela ainda não foi publicada na branch principal. A conexão externa com IA requer configurar o projeto Supabase e um provedor de IA; sem isso, o modo local funciona normalmente.\n\n## O que esta versão entrega
- Assistente local com atalhos de plano, revisão, análise de erros e resumo de sessões.
- Perfil configurável persistido no navegador.
- Registro local de sessões e erros.
- Histórico local limitado às 100 mensagens mais recentes.
- Proxy opcional para IA por Supabase Edge Function; a chave do provedor fica somente nos secrets do servidor.
- Sem estatísticas de vestibulares inventadas e sem alegar que uma integração inexistente está ativa.

## Ativar a conversa com IA (etapa externa necessária)
O site estático do GitHub Pages não pode guardar uma chave privada. Para habilitar IA:
1. Crie um projeto Supabase e instale a CLI em um computador (a CLI não é necessária para usar o modo local).
2. No repositório, publique `supabase/functions/ultron-chat/index.ts` como Edge Function chamada `ultron-chat`.
3. Configure os secrets do projeto: `AI_API_KEY`, `AI_MODEL` e opcionalmente `AI_BASE_URL` (compatível com API Chat Completions).
4. No painel ULTRON do site, informe a URL pública da Edge Function e a chave pública `anon` do projeto Supabase (ela não é a chave secreta do provedor). O gateway deve continuar com verificação JWT habilitada; para uma implantação com usuários reais, implemente autenticação e limite de uso antes de disponibilizar publicamente. Exemplo de URL: `https://SEU-PROJETO.supabase.co/functions/v1/ultron-chat`.
5. Teste com uma pergunta simples. A chave nunca deve ser colocada no site.

**Custos:** o Supabase e o provedor de IA podem ter limites e cobrança conforme plano/uso. Não ative cobrança sem conferir os termos e limites.

## Dados e privacidade
Os dados locais ficam no armazenamento do navegador daquele dispositivo. Limpar os dados do navegador pode apagá-los. Esta versão não sincroniza automaticamente entre aparelhos e não oferece autenticação multiusuário. Não registre informações sensíveis.

## Limites da versão
O modo local executa funções determinísticas com base nos registros salvos. Não lê provas online automaticamente, não corrige redações por IA e não prevê questões. A análise de recorrência depende de uma base de provas classificadas e verificadas, separada por instituição e edição.
