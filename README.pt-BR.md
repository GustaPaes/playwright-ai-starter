# Playwright AI Starter

[English](README.md) | **Portugues (Brasil)**

[![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33)](https://playwright.dev/)
[![CI](https://github.com/GustaPaes/playwright-ai-starter/actions/workflows/playwright.yml/badge.svg)](https://github.com/GustaPaes/playwright-ai-starter/actions/workflows/playwright.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Uma base minima e sustentavel de Playwright com TypeScript, preparada para pessoas e agentes de IA. O repositorio inclui um smoke test publico real, verificacoes de qualidade, evidencias de falha, GitHub Actions e Azure DevOps sem complexidade especifica de uma aplicacao.

## Por Que Usar Esta Base

- Comeca em poucos minutos, com um navegador e um exemplo claro.
- Usa locators semanticos e assertions web-first.
- Separa testes, page objects e configuracao.
- Fornece para a IA um processo obrigatorio de sete etapas e prompts reutilizaveis.
- Executa os mesmos comandos localmente, no GitHub e no Azure DevOps.
- Nao depende de credenciais, banco, mocks ou regras de uma empresa.

O exemplo abre este repositorio publico e valida resposta HTTP, URL, titulo visivel do repositorio, titulo da pagina e conteudo principal. Forks testam automaticamente seu proprio endereco no GitHub Actions.

## Requisitos

- Node.js 20 ou superior.
- npm.
- Chromium instalado pelo Playwright.

## Inicio Rapido

```bash
git clone https://github.com/GustaPaes/playwright-ai-starter.git
cd playwright-ai-starter
npm ci
npm run pw:install
npm run verify
```

Para uma nova aplicacao, siga [Adotando o Template](docs/ADOPTING_THE_TEMPLATE.md). Para configuracao assistida por IA, comece pelo [Guia de IA](docs/AI_GUIDE.md) ou por `.github/prompts/adopt-template.prompt.md`.

Abra o relatorio HTML depois de uma execucao:

```bash
npm run report
```

## Usar Em Seu Projeto

### 1. Crie Seu Repositorio

Use este repositorio como GitHub Template ou clone e substitua o historico:

```powershell
git clone https://github.com/GustaPaes/playwright-ai-starter.git meus-testes-e2e
Set-Location meus-testes-e2e
Remove-Item -Recurse -Force .git
git init
```

### 2. Configure A URL Da Aplicacao

Copie `.env.example` para `.env` e informe a URL:

```dotenv
BASE_URL=https://example.com
IGNORE_HTTPS_ERRORS=false
```

O `.env` e ignorado pelo Git. Credenciais de CI devem ficar no cofre de secrets do provedor, nunca no codigo.

### 3. Substitua O Exemplo

- Renomeie `src/pages/github-repository.page.ts` para representar sua tela.
- Substitua `tests/smoke/github-repository.spec.ts` pelo primeiro resultado esperado do usuario.
- Mantenha assertions visiveis no spec.
- Mantenha page objects limitados a comportamento de UI.

Exemplo:

```ts
import { expect, test } from '@playwright/test';

test('exibe a pagina inicial da aplicacao', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole('main')).toBeVisible();
});
```

### 4. Execute O Ciclo Rapido

```bash
npm run check
npm run test:smoke
```

Para desenvolvimento interativo:

```bash
npm run test:ui
npm run test:headed
npm run test:debug
npm run codegen -- https://example.com
```

### 5. Continue Com Uma IA

O repositorio possui instrucoes canonicas em `AGENTS.md`, processo completo em `docs/AI_GUIDE.md` e prompts reutilizaveis em `.github/prompts/`.

Prompt inicial recomendado:

```text
Leia AGENTS.md e docs/ADOPTING_THE_TEMPLATE.md.
Adapte esta base para <projeto> em <URL>.
O primeiro resultado esperado do usuario e <resultado>. O cenario e <somente leitura/mutavel>.
Inspecione a aplicacao antes de escrever codigo, apresente um plano curto e implemente o menor teste confiavel.
Execute npm run check e o teste focado. Informe evidencias e bloqueios usando o handoff padrao.
```

A IA deve seguir esta sequencia:

1. Ler instrucoes e testes existentes.
2. Descobrir o comportamento real da aplicacao.
3. Classificar risco, autenticacao e mutacao de dados.
4. Apresentar um plano de teste curto.
5. Implementar um cenario vertical.
6. Executar checks estaticos e teste focado.
7. Informar alvo, comandos, resultado, evidencias e bloqueios.

A IA deve parar e perguntar antes de codificar se o alvo puder ser producao, a permissao de mutacao estiver incerta, o resultado esperado estiver ambiguo ou o dono dos dados de teste for desconhecido.

O [Guia de IA](docs/AI_GUIDE.md) possui prompts para adotar o template, criar um teste, diagnosticar falhas e revisar automacao.

## Comandos

| Comando | Objetivo |
| --- | --- |
| `npm run check` | Formato, lint, typecheck e descoberta dos testes |
| `npm run docs:check` | Valida links Markdown locais e portaveis |
| `npm run verify` | Gate local completo, incluindo o smoke test |
| `npm run test:smoke` | Executa a suite de exemplo |
| `npm run test:headed` | Executa com navegador visivel |
| `npm run test:ui` | Abre o Playwright UI Mode |
| `npm run test:debug` | Abre o Playwright Inspector |
| `npm run codegen -- <URL>` | Abre o codegen para exploracao |
| `npm run format` | Formata o repositorio com Biome |
| `npm run report` | Abre o ultimo relatorio HTML |

## Estrutura

```text
src/config/          Leitura do ambiente
src/pages/           Page objects somente de UI
tests/smoke/         Exemplos executaveis
.github/prompts/     Tarefas reutilizaveis para IA
.github/workflows/   GitHub Actions
azure-pipelines.yml  Pipeline Azure DevOps
docs/                Adocao, arquitetura, fluxo de IA e Definition of Done
```

## Evidencias De CI

As duas pipelines executam checks e testes Chromium. Elas publicam:

- Relatorio HTML do Playwright.
- Resultado JUnit.
- Trace mantido em falha.
- Screenshot em falha.
- Video mantido em falha.

O GitHub Actions deriva `BASE_URL` do repositorio atual. O Azure DevOps expoe `targetUrl` como parametro da execucao.

## Azure DevOps

1. Crie uma pipeline para o repositorio.
2. Selecione `azure-pipelines.yml`.
3. Informe em `targetUrl` a aplicacao publica que sera testada.
4. Execute a pipeline.
5. Revise a aba Tests e o artefato `playwright-evidence`.

O YAML usa `ubuntu-latest`. Agentes self-hosted ou Azure DevOps Server podem substituir o pool e `PublishPipelineArtifact@1` pela task suportada na instalacao.

Ao adotar a base, substitua no workflow GitHub a `BASE_URL` derivada do repositorio pela variavel de URL do seu ambiente de teste.

## Adicionando Autenticacao

Quando houver um cenario real de login:

1. Crie um projeto Playwright de setup.
2. Salve o storage state em `playwright/.auth/`.
3. Mantenha esse diretorio ignorado.
4. Use um state por ambiente e perfil.
5. Nunca publique credenciais ou storage state.

Nao adicione infraestrutura de autenticacao antes de um cenario exigir isso.

## O Que Nao Esta Incluido De Proposito

- Framework de banco ou API.
- Premissas de autenticacao.
- Docker ou servicos cloud de teste.
- Matriz de navegadores no CI.
- Regressao visual ou dependencias de acessibilidade.
- Reporters e dashboards customizados.
- Hooks, classes base ou fixtures sem reutilizacao comprovada.

Esses recursos podem ser adicionados quando o risco do produto justificar. Consulte `docs/ARCHITECTURE.md`.

## Solucao De Problemas

### Navegador nao instalado

```bash
npm run pw:install
```

### URL incorreta

Atualize `BASE_URL` no `.env` ou use uma variavel explicita:

```powershell
$env:BASE_URL = "https://example.com"
npm run test:smoke
```

### Alvo externo indisponivel

Mantenha o teste falhando e registre a indisponibilidade. Nao transforme erro HTTP ou timeout em sucesso.

## Mantenedor

Criado por [GustaPaes](https://github.com/GustaPaes) como uma base reutilizavel para desenvolvedores e equipes. Este projeto e mantido pela comunidade e nao possui afiliacao com a Microsoft ou com o time do Playwright.

Contribuicoes sao bem-vindas. Leia [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) e a [Licenca MIT](LICENSE).
