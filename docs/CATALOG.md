# Catálogo Open Megazord

> **Regra:** `mega` instala apenas itens compatíveis. Itens com capacidade exclusiva ou conflito ficam catalogados, mas fora do `mega` até o usuário escolher explicitamente.

## Plugins

| ID | Nome | Status | Fornece | Overlap/Conflito | Instalação | Fonte |
|---|---|---|---|---|---|---|
| ponytail | Ponytail | stable | discipline, review | overlap: chisle | `opencode plugin add @dietrichgebert/ponytail` | [GH](https://github.com/DietrichGebert/ponytail) |
| plannotator | Plannotator | stable | plan-review-ui | overlap: open-plan-annotator | `opencode plugin add @plannotator/opencode@latest` | [GH](https://github.com/backnotprop/plannotator) |
| opencode-notifier | Notifier | stable | notifications | overlap: agent-notifications/ntfy | `opencode plugin add @mohak34/opencode-notifier@latest` | [GH](https://github.com/mohak34/opencode-notifier) |
| opencode-quota | Quota | stable | quota-monitoring | overlap: usage-monitor | `opencode plugin add @slkiser/opencode-quota` | [GH](https://github.com/slkiser/opencode-quota) |
| opencode-pty | PTY | stable | interactive-terminal | - | `opencode plugin add opencode-pty` | [GH](https://github.com/shekohex/opencode-pty) |
| envsitter-guard | Envsitter Guard | stable | env-protection | overlap: rehydra/vibeguard | `opencode plugin add envsitter-guard` | [GH](https://github.com/boxpositron/envsitter-guard) |
| type-inject | Type Inject | stable | ts-types | - | `opencode plugin add @nick-vi/opencode-type-inject` | [GH](https://github.com/nick-vi/type-inject) |
| snip | snip | stable | tool-output-filter | overlap: chisle | `opencode plugin add opencode-snip` | [GH](https://github.com/VincentHardouin/opencode-snip) |
| dcp | Dynamic Context Pruning | beta | **context-compression (exclusivo)** | context-mode/magic-context | `opencode plugin add @tarquinen/opencode-dcp@latest` | [GH](https://github.com/Tarquinen/opencode-dynamic-context-pruning) |
| context-mode | Context Mode | stable | **context-compression (exclusivo)** | dcp/magic-context | `opencode plugin add context-mode` | [GH](https://github.com/mksglu/context-mode) |
| opencode-mem | OpenCode Mem | stable | **memory-primary (exclusivo)** | supermemory/mem0 | `opencode plugin add opencode-mem@latest` | [GH](https://github.com/tickernelz/opencode-mem) |
| supermemory | Supermemory | stable | **memory-primary (exclusivo)** | opencode-mem/honcho | `opencode plugin add opencode-supermemory` | [GH](https://github.com/supermemoryai/opencode-supermemory) |
| working-memory | Working Memory | stable | **memory-primary (exclusivo)** | opencode-mem/supermemory | `opencode plugin add opencode-working-memory` | [GH](https://github.com/sdwolf4103/opencode-working-memory) |
| opencode-swarm | OpenCode Swarm | stable | **orchestration (exclusivo/pesado)** | oh-my-opencode/micode | `bunx opencode-swarm install` | [GH](https://github.com/zaxbysauce/opencode-swarm) |
| oh-my-opencode | Oh My OpenCode/OpenAgent | stable | **orchestration (exclusivo/pesado)** | swarm/slim/micode | `opencode plugin add oh-my-opencode` | [GH](https://github.com/code-yeongyu/oh-my-opencode) |

## MCPs

| ID | Nome | Status | Fornece | Overlap | Config | Fonte |
|---|---|---|---|---|---|---|
| context7 | Context7 | stable | library-docs | - | `npx -y @upstash/context7-mcp` | [GH](https://github.com/upstash/context7) |
| gh-grep | Grep by Vercel | stable | code-search | - | remote `https://mcp.grep.app` | [PRL](https://parallel.ai/articles/best-mcp-servers-for-opencode) |
| playwright | Playwright MCP | stable | browser-automation | browse/chrome-devtools | `npx -y @playwright/mcp@latest` | [GH](https://github.com/microsoft/playwright-mcp) |
| github-mcp | GitHub MCP | stable | github | gh-cli | remote `https://api.githubcopilot.com/mcp/` | [GH](https://github.com/github/github-mcp-server) |
| sentry | Sentry MCP | stable | observability | - | remote `https://mcp.sentry.dev/mcp` | [GH](https://github.com/getsentry/sentry-mcp) |
| filesystem | Filesystem MCP | stable | filesystem-extra | builtin files | `@modelcontextprotocol/server-filesystem` | [MCP](https://github.com/modelcontextprotocol/servers) |
| memory-mcp | Memory MCP | stable | **memory-primary (exclusivo)** | mem plugins | `@modelcontextprotocol/server-memory` | [MCP](https://github.com/modelcontextprotocol/servers) |
| sequential-thinking | Sequential Thinking MCP | stable | structured-reasoning | built-in plan | `@modelcontextprotocol/server-sequential-thinking` | [MCP](https://github.com/modelcontextprotocol/servers) |

## Skills / Packs

| ID | Nome | Status | Notas | Fonte |
|---|---|---|---|---|
| opencode-skills | OpenCode native skills | stable | Base nativa | [docs](https://opencode.ai/docs/skills) |
| superpowers | Superpowers | stable | Workflow SDD/TDD/debug | [GH](https://github.com/obra/superpowers) |
| anthropic-skills | Anthropic Skills | stable | Catálogo referência | [GH](https://github.com/anthropics/skills) |
| mattpocock-skills | Matt Pocock Skills | stable | Skills práticas dev | [GH](https://github.com/mattpocock/skills) |
| agency-agents | Agency Agents | stable | 283 agentes; OpenCode ~119 ativos | [GH](https://github.com/msitarzewski/agency-agents) |

## Índices "tudo que existe" (para expansão contínua)

- [awesome-opencode](https://github.com/awesome-opencode/awesome-opencode)
- [opencodeskills.dev/plugins](https://opencodeskills.dev/plugins)
- [opencodeskills.dev/mcp](https://opencodeskills.dev/mcp)
- [OpenDock MCP](https://www.opendock.net/categories/mcp)
- [HOL Best OpenCode Plugins](https://hol.org/plugins/best-opencode-plugins)
- [Composio Best OpenCode MCP Servers](https://composio.dev/content/best-opencode-mcp-servers)
- [Parallel Best MCP Servers for OpenCode](https://parallel.ai/articles/best-mcp-servers-for-opencode)
