# Compatibilidade e Conflitos

## Modelo

Cada item declara capacidades (`provides`). Dois itens conflitam quando:
- fornecem a mesma capacidade exclusiva (`memory-primary`, `context-compressor`, `provider-auth` para o mesmo provider), ou
- estão listados explicitamente em `conflicts_with`, ou
- são conhecidos por quebrar o OpenCode/config.

## Grupos mutuamente exclusivos (exemplos)

| Capacidade | Regra | Exemplos |
|---|---|---|
| `context-compression` | escolher 1 | DCP vs Context Mode vs outros compressores |
| `memory-primary` | escolher 1 | opencode-mem vs supermemory vs memory packs |
| `provider-auth:<id>` | escolher 1 por provider | múltiplos plugins de auth para mesmo provider |
| `notification-primary` | 1 recomendado | múltiplos notifiers podem spammar |

## Política

- **core/vibe/builder/mega**: sem conflitos conhecidos.
- **experimental**: pode conter conflitos; instalar conscientemente.
- Sempre preferir itens com fonte oficial, licença clara e manutenção recente.
