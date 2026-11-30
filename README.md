<div align="center">

# 🦾 Open Megazord

**O setup OpenCode curado, moderno e sem conflitos — com catálogo do ecossistema, perfis e caminho para fork.**

*Tudo que existe está catalogado. Só o que combina junto entra no mega.*

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![OpenCode](https://img.shields.io/badge/OpenCode-V2-black)](https://opencode.ai)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Catalog](https://img.shields.io/badge/catalog-curated-blue)](./docs/CATALOG.md)
[![No Conflicts](https://img.shields.io/badge/mega-no_conflicts-success)](./docs/COMPATIBILITY.md)

</div>

---

## Por que existe

Instalar "todas as extensões" de uma vez quebra: há plugins que fazem a mesma coisa (compressão de contexto, memória primária, orquestração, auth do mesmo provider). O **Open Megazord** resolve isso com:

- **Catálogo amplo** do ecossistema OpenCode (plugins, MCPs, skills, agents).
- **Perfis compatíveis** — `mega` só inclui itens sem conflito conhecido.
- **Conflitos explícitos** — o que não pode coexistir fica documentado.
- **Fork-friendly** — manifests JSON, CI de validação, templates de PR/issue.

## ⚡ Quick Start

```bash
git clone https://github.com/luis-botelho/open-megazord.git
cd open-megazord
./scripts/install.sh --profile mega --dry-run
./scripts/install.sh --profile mega
```

> O instalador é **safe mode** (não sobrescreve seu `opencode.json`). Ele cria base se faltar e mostra próximos passos. Merge automático completo vem após validação do catálogo.

## 🧩 Perfis

| Perfil | Objetivo | Plugins | MCPs | Skills | Agents | Conflitos |
|---|---|---:|---:|---:|---:|---|
| `core` | base segura | 0 | 1 | 1 | 0 | 0 |
| `vibe` | vibe coding | 0 | 2 | 2 | 0 | 0 |
| `builder` | dev full-stack | 0 | 3 | 2 | 0 | 0 |
| `mega` | tudo compatível | 7 | 5 | 5 | 1 | 0 |

## 🦾 Stack Mega (compatível)

**Plugins:** Ponytail, Plannotator, Notifier, Quota, PTY, Envsitter Guard, Type Inject, snip  
**MCPs:** Context7, Grep (Vercel), Playwright, GitHub MCP, Sentry  
**Skills/Packs:** OpenCode native skills, Superpowers, Anthropic skills, Matt Pocock skills, Agency Agents  
**Agents:** The Agency (roster completo, usar por divisões devido limite ~119 ativos no OpenCode)

## 🚫 Sem conflitos (regra)

Capacidades exclusivas — escolha **1** por grupo:

| Capacidade | Exemplos que competem | Regra |
|---|---|---|
| `context-compression` | DCP vs Context Mode vs Magic Context | 1 só |
| `memory-primary` | opencode-mem vs Supermemory vs Working Memory vs Memory MCP | 1 só |
| `orchestration` | Swarm vs Oh My OpenCode vs Micode | 1 só |
| `provider-auth` (mesmo provider) | Antigravity variants, Claude auth variants | 1 por provider |

Detalhes: [docs/COMPATIBILITY.md](./docs/COMPATIBILITY.md).

## 📚 Catálogo e pesquisa

- [docs/CATALOG.md](./docs/CATALOG.md) — catálogo curado + índices "tudo que existe"
- [docs/RESEARCH.md](./docs/RESEARCH.md) — fontes e decisões
- [manifests/](./manifests/) — fonte-da-verdade JSON

Fontes principais: [awesome-opencode](https://github.com/awesome-opencode/awesome-opencode), [opencodeskills.dev](https://opencodeskills.dev/plugins), [OpenDock MCP](https://www.opendock.net/categories/mcp), [HOL plugins](https://hol.org/plugins/best-opencode-plugins), [Composio](https://composio.dev/content/best-opencode-mcp-servers), [Parallel](https://parallel.ai/articles/best-mcp-servers-for-opencode).

## 🗂️ Estrutura

```text
open-megazord/
├── manifests/          # plugins, mcp, skills, agents, conflicts
├── profiles/           # core, vibe, builder, mega
├── configs/            # opencode base template
├── scripts/            # install + validate
├── docs/               # catalog, compatibility, research
└── .github/            # CI, issue/PR templates
```

## 🤝 Contribuir

Quer adicionar item? Abra PR. Obrigatório: URL, instalação, status, licença/manutenção, `provides`, `conflicts_with`, `overlaps_with`. Veja [CONTRIBUTING.md](./CONTRIBUTING.md).

## Segurança

- Não commitamos segredos. Use `{env:VAR}` em configs MCP.
- Plugins/MCPs executam código: pinagem, revisão e escopo por agente são recomendados.
- Catálogo não é auditoria formal.

## Licença

MIT — [LICENSE](./LICENSE).
