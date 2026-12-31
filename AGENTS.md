# AGENTS.md

## Sobre o projeto

**tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construída com o auxílio de agentes de IA.

## Stack

- **Next.js** (App Router)
- **React**
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run services:up`: sobe o Postgres local no Docker (credenciais em `.env.development`)
- `npm run services:stop` / `npm run services:down`: para / remove o contêiner do Postgres
- `npm test`: sobe o Postgres, faz o build e roda os testes com o Vitest

## Convenções

- Conteúdo e textos da interface em português (pt-BR)

## Testes

- Toda rota (página ou API) precisa de um teste E2E em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status/get.test.js` para `GET /api/v1/status`).
- O teste E2E faz requisições HTTP ao servidor de verdade (o `next start` iniciado em `tests/servidor.js`, com a URL obtida via `inject("urlBase")`), que por sua vez acessa o banco Postgres de verdade. Nada de mocks do banco ou de chamar o handler diretamente.

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`: todo trabalho acontece em uma branch e entra na `main` por meio de um pull request.
- Antes de criar a branch, atualize a `main` (`git checkout main && git pull`) e crie a nova branch a partir dela.
- Use nomes de branch descritivos com prefixo do tipo de mudança (ex.: `feat/...`, `fix/...`, `chore/...`, `docs/...`).
- Depois do merge do PR, apague a branch remota (`git push origin --delete <branch>`) e a local (`git branch -d <branch>`), e volte para a `main` atualizada.
