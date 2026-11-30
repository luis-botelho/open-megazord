# Research Notes (2026-11-30)

Fontes usadas para curadoria inicial:

- [awesome-opencode/awesome-opencode](https://github.com/awesome-opencode/awesome-opencode) - lista grande de plugins, temas, agentes, projetos e recursos.
- [OpenCode Plugins](https://opencodeskills.dev/plugins) - catálogo de plugins com notas de instalação.
- [OpenDock MCP category](https://www.opendock.net/categories/mcp) - diretório MCP.
- [HOL Best OpenCode Plugins](https://hol.org/plugins/best-opencode-plugins) - ranking/sinais de segurança.
- [Composio: Best OpenCode Plugins/MCP Servers](https://composio.dev/content/best-opencode-plugins) - seleções práticas.
- [Parallel: Best MCP servers for OpenCode](https://parallel.ai/articles/best-mcp-servers-for-opencode) - seleções práticas.

## Decisão de design

O pedido foi "instalar tudo que existe sem conflito". Isso é inviável como instalação simultânea: existem capacidades exclusivas (ex.: múltiplos compressores de contexto, memórias primárias, auths do mesmo provider). A estratégia do repo é:

1. **Catalogar amplamente** (índice de tudo que existe).
2. **Instalar por perfis compatíveis** (mega = tudo compatível).
3. **Isolar conflitos** em `experimental`/notas de conflito.
4. **Validar em CI** duplicidade e campos obrigatórios.

## Itens seed (curados, baixo risco de conflito)

- Ponytail plugin (disciplina/review)
- Context7 (docs MCP)
- Playwright MCP (browser automation)
- GitHub MCP (devtools, escopo recomendado)
- DCP (context compression, beta - escolher 1 compressor)
- Superpowers (workflow skills)
- The Agency agents (roster grande; OpenCode tem limite ~119 ativos)
