# MED QUEST 2.0 — Arquitetura inicial

## Direção de produto
- Identidade visual: futurista, com vermelho carmesim como cor principal.
- Centro equilibrado: ULTRON, biblioteca, questões, planejamento, desempenho e redação.
- Escopo completo, desenvolvido em etapas verificáveis e responsivas.

## Camadas
1. Apresentação: interface responsiva e navegação por módulos.
2. Aplicação: catálogo de módulos, navegação e eventos internos.
3. Aprendizagem: currículo, questões, simulados, redação, sessões e revisões.
4. ULTRON: motor local atual, perfil e histórico; eventual IA generativa depende de provedor e condições de uso adequados.
5. Persistência: armazenamento local versionado inicialmente; camada preparada para sincronização futura.
6. Qualidade: validação, testes, acessibilidade e telemetria transparente.

## Estado da implementação
- [x] Núcleo modular MEDQUEST com versão, catálogo, navegação, eventos e armazenamento namespaced.
- [x] Central inicial na página principal com atalhos para módulos.
- [x] Métricas agregadas das tentativas de questões existentes.
- [ ] Unificar dados legados do ULTRON, simulados e planejamento sem perda de histórico.
- [ ] Planejador semanal e calendário de revisões.
- [ ] Análise por disciplina e assunto.
- [ ] Banco de questões com filtros, fontes e rastreabilidade.
- [ ] Sincronização segura e exportação/backup.
- [ ] Testes automatizados e auditoria de acessibilidade.

## Regras
- Não sobrescrever dados antigos durante a migração.
- Não inventar estatísticas, questões oficiais, fontes ou notas.
- Diferenciar conteúdo autoral de questões oficiais.
- Identificar funções locais, experimentais ou planejadas.
- Não guardar credenciais ou chaves de API no código do navegador.

## Próximas etapas
- 2.0-alpha.2: painel de desempenho com histórico de questões e sessões ULTRON.
- 2.0-alpha.3: planejamento e revisão espaçada.
- 2.0-beta: migração de dados testada, backup/exportação e testes.
