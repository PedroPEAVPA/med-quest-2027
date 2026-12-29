# MED QUEST ULTIMATE — arquitetura e implantação

## Camadas
- Interface: HTML/CSS/JavaScript modular, responsivo e compatível com GitHub Pages.
- Aprendizagem: banco de questões, currículo, redação, simulados, revisão e métricas.
- Persistência local: armazenamento local namespaced; IndexedDB poderá receber grandes coleções e fila offline em fase posterior.
- Offline/PWA: manifesto e Service Worker com cache do shell, páginas e conteúdo de estudo.
- Acessibilidade: controles persistentes de tamanho do texto, contraste, sublinhado de links e redução de movimento.
- Sincronização: backup JSON implementado; sincronização em nuvem depende de projeto Supabase configurado, autenticação e RLS.
- Professor: página inicial de planejamento local; dados reais de alunos/turmas só após autorização de papéis no servidor.

## Segurança e privacidade
1. Nunca inserir chave service_role ou segredo no navegador/repositório.
2. Chave publicável/anon do Supabase só pode ser usada no cliente com RLS habilitada e políticas testadas.
3. Dados de cada estudante devem ser isolados por auth.uid(); professores precisam de vínculo explícito e verificável com suas turmas.
4. Não confiar em campos editáveis pelo usuário para conceder papel de professor.
5. Não armazenar dados pessoais reais de estudantes no protótipo local.

## Estado desta etapa
- [x] Manifesto PWA.
- [x] Service Worker com cache offline do app e conteúdo.
- [x] Preferências básicas de acessibilidade.
- [x] Backup e restauração local em JSON.
- [x] Protótipo local do painel do professor, sem dados reais.
- [ ] Sincronização real multi-dispositivo: requer URL/chave publicável do Supabase, configuração Auth e políticas RLS aplicadas/testadas.
- [ ] Painel docente real com gestão de turmas e permissões server-side.
- [ ] Testes automatizados de sincronização, conflito e acessibilidade.

## Verificação manual após publicar
1. Abrir o site online, aguardar o cache inicial e recarregar.
2. Ativar modo avião e testar navegação, conteúdos e questões.
3. Alterar o tamanho do texto em Acessibilidade e recarregar para confirmar persistência.
4. Exportar backup, usar dados de teste e restaurar o arquivo.
5. O painel docente atual é apenas local; não usar com dados pessoais de estudantes.
