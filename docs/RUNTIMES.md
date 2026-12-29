# Open Megazord | Agentes e continuidade

## Decisão

Uma única central. Os perfis existentes continuam específicos do OpenCode. O catálogo de runtimes descreve executáveis independentes. Um plugin de uma CLI não é instalado nas outras. O núcleo Node usa apenas a biblioteca padrão.

| Caminho | Onde ajuda | Custo operacional |
|---|---|---|
| ACP direto | Validar Kilo e OpenCode no terminal | Um processo por teste, sem gateway |
| [ACPX](https://github.com/openclaw/acpx/tree/main/agents) | Automatizar sessões e reaproveitar adaptadores | Alguns lançadores usam npx ou uvx. Revisar e fixar versões antes do uso |
| [OpenClaw](https://docs.openclaw.ai/tools/acp-agents-setup) | Controlar sessões por chat, delegar e coordenar canais | Gateway, credenciais, políticas, manutenção e possíveis chamadas de modelo |

Adotar OpenClaw quando houver demanda por esses canais. Usar um único coordenador por missão. Não iniciar uma segunda fila que possa repetir a mesma tarefa. O catálogo [ACP Registry](https://agentclientprotocol.com/get-started/registry) é uma fonte para revisão manual de novos agentes.

## Diagnóstico local

Em PowerShell na raiz do Open Megazord, com Node 24 e Git disponíveis.

```powershell
node scripts/megazord.mjs doctor
node scripts/megazord.mjs handoff 'C:\caminho\projeto'
```

- doctor procura nomes no PATH. Um resultado positivo não confirma a versão, autenticação ou compatibilidade. No Windows pode indicar um wrapper npm.
- inventory significa apenas detecção. probe indica que existe uma receita de teste ACP v1. Pi e pi-acp, Codex e codex-acp, Claude e claude-agent-acp são executáveis distintos. O detector do Antigravity procura o servidor ACP no PATH e pode não encontrar um componente interno do aplicativo.
- handoff requer uma raiz Git confiável com pelo menos um commit. Usa Git local e verifica a presença de documentos conhecidos. Não copia conteúdos, nomes de arquivos modificados, credenciais ou diffs. Não grava estado. Git pode executar filtros configurados localmente. Revise o repositório antes de usá-lo.
- Para manter um checkpoint, salve a saída em um diretório privado externo ao projeto com nome único. Complete missão, testes, pendências e próxima ação. Não publique esse registro automaticamente.

## Teste opcional de comunicação

Use apenas uma CLI já revisada, em ambiente isolado e com permissões limitadas. O processo externo pode acessar recursos do usuário e iniciar subprocessos ou conexões. Variáveis reduzidas, pasta temporária e permissões ACP não constituem uma sandbox. O encerramento cobre o processo direto. O teste não é garantia de custo ou tráfego zero.

```powershell
$kilo = Get-Command kilo.exe -CommandType Application -ErrorAction Stop
node scripts/megazord.mjs probe kilo $kilo.Source
$openCode = Get-Command opencode.exe -CommandType Application -ErrorAction Stop
node scripts/megazord.mjs probe opencode $openCode.Source
```

Se houver apenas .cmd ou .ps1, fique no diagnóstico. Não renomeie wrappers. O teste aceita o caminho absoluto do binário nativo com nome correspondente ou uma entrada Node com o mesmo nome e extensão .js, .mjs ou .cjs. Revise a origem do executável. O Megazord não chama npx, não instala adaptadores e não executa por shell.

A negociação envia somente [initialize](https://agentclientprotocol.com/protocol/v1/initialization). Espera a primeira resposta JSON-RPC v1 do ACP em até 10 segundos e com limite de 64 KiB. loadSession indica capacidade anunciada, sem garantir restauração entre ferramentas. Nenhum prompt ou sessão de trabalho é criado.

## Protocolo para a próxima fase

1. START. Escolher projeto autorizado, tarefa, agente e modelo. Registrar raiz canônica, HEAD e alterações locais. Consultar instruções e a missão atual sob demanda.
2. WORK. Uma execução por vez no piloto. Manter dados empresariais e segredos fora de prompts, logs e do repositório central. Aprovação para escrita, execução, publicação e pagamentos.
3. CHECKPOINT. Salvar localmente tarefa, etapa, testes, alterações esperadas e identificador de sessão por projeto. Registrar consumo conhecido separadamente de estimativas.
4. HANDOFF. Em caso de interrupção, comparar HEAD, estado e diff com o último checkpoint. Exigir revisão se houver divergência ou ação externa de resultado incerto. Retomar sessão compatível ou transferir um resumo mínimo aprovado.
5. END. Validar critérios de aceite, registrar testes e devolver controle humano. Sem push ou merge automáticos.

## Limites para execução futura

- Começar com um repositório descartável e dados fictícios. Só liberar projeto real após testar isolamento e bloqueio de custos. A versão atual não executa missões.
- Centralizar limites por conta, provedor e modelo. Duas CLIs na mesma conta podem consumir a mesma quota. Evitar alternar contas para contornar limites. Tratar 429 com espera e número máximo de tentativas conforme [Groq](https://console.groq.com/docs/rate-limits).
- Em [OpenRouter](https://openrouter.ai/docs/guides/routing/model-variants/free), exigir uma variante gratuita explícita, validar preço e privacidade e bloquear fallback pago. Preço desconhecido ou política ausente bloqueia a execução. Uma CLI sem controle verificável fica restrita ao modo manual.
- Próximo teste de aceitação. Interromper uma tarefa simulada entre dois checkpoints, reiniciar, detectar edição concorrente e impedir repetição de ações. Testar em Windows e Linux antes de habilitar retomada automática.
