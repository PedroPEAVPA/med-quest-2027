# MED QUEST ULTIMATE — arquitetura e implantação

## Camadas
- Interface: HTML/CSS/JavaScript modular, responsivo e compatível com GitHub Pages.
- Aprendizagem: banco de questões, currículo, redação, simulados, revisão e métricas.
- Persistência local: armazenamento local namespaced; IndexedDB poderá receber grandes coleções e fila offline em fase posterior.
- Offline/PWA: manifesto e Service Worker com cache do shell, páginas e conteúdo de estudo.
- Acessibilidade: controles persistentes de tamanho do texto, contraste, sublinhado de links e redução de movimento.
- Sincronização: backup JSON implementado; sincronização em nuvem depende de projeto Supabase configurado, autenticação e RLS.
- Modo Tutor: orientação pedagógica individual, diagnóstico de estudo e checagem de aprendizagem armazenados localmente no dispositivo.

## Segurança e privacidade
1. Nunca inserir chave service_role ou segredo no navegador/repositório.
2. Chave publicável/anon do Supabase só pode ser usada no cliente com RLS habilitada e políticas testadas.
3. A conta é individual: os dados de cada usuário devem ser isolados por auth.uid(); não há turmas, alunos ou papéis docentes.
4. Não confiar em campos editáveis pelo usuário para conceder papel de professor.
5. Não armazenar dados pessoais reais de estudantes no protótipo local.

## Estado desta etapa
- [x] Manifesto PWA.
- [x] Service Worker com cache offline do app e conteúdo.
- [x] Preferências básicas de acessibilidade.
- [x] Backup e restauração local em JSON.
- [x] Modo Tutor individual com orientação de estudo e checagem local.
- [ ] Sincronização real multi-dispositivo: requer URL/chave publicável do Supabase, configuração Auth e políticas RLS aplicadas/testadas.
- [ ] Recomendações adaptativas integradas ao histórico real de desempenho.
- [ ] Testes automatizados de sincronização, conflito e acessibilidade.

## Verificação manual após publicar
1. Abrir o site online, aguardar o cache inicial e recarregar.
2. Ativar modo avião e testar navegação, conteúdos e questões.
3. Alterar o tamanho do texto em Acessibilidade e recarregar para confirmar persistência.
4. Exportar backup, usar dados de teste e restaurar o arquivo.
5. O Modo Tutor registra apenas as escolhas de estudo no dispositivo atual.
