# Contribuindo para o Open Megazord

## Como adicionar um item

1. Adicione a entrada no manifest correto (`manifests/plugins.json`, `mcp.json`, `skills.json` ou `agents.json`).
2. Preencha: `id`, `name`, `category`, `url`, `install`, `status`, `provides`, `conflicts_with`, `overlaps_with`, `notes`, `source`.
3. Atualize `docs/CATALOG.md` se for item curado.
4. Não adicione itens sem fonte pública.

## Critérios de aceite

- **Manutenção**: ativo ou claramente útil/estável.
- **Segurança**: sem comportamento malicioso óbvio; sinalizar riscos.
- **Compatibilidade**: declarar conflitos/overlaps.
- **Reprodutibilidade**: comando de instalação verificável.

## Perfis

Itens só entram em `mega` se forem compatíveis com o perfil. Conflitos vão para `experimental` ou ficam só catalogados.
