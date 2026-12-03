# Abraço Virtual API

API REST (Express + Prisma + PostgreSQL) do projeto Abraço Virtual.

## Rotas
| Método | Rota | Tarefa |
|---|---|---|
| GET | `/` e `/api/status` | API-02 healthcheck |
| GET/POST | `/api/grupos-apoio` (`?tipo=AA`) | API-03 / API-04 |
| GET | `/api/emergencia` | API-05 |
| GET/POST/DELETE | `/api/humor` (`?usuarioAnonimoId=`) | API-06 / API-07 |
| GET/POST/DELETE | `/api/contatos-confianca` | API-08 |

## Rodar localmente
```
cp .env.example .env   # preencha DATABASE_URL
npm install
npx prisma migrate deploy
npm run seed
npm run dev
```

## Publicar no Render
1. Render → New → **PostgreSQL** (plano Free). Copie a *Internal Database URL*.
2. Render → New → **Web Service** → conecte o repositório `abraco-virtual-api`.
   - Root Directory: `abraco-virtual-api`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Variáveis: `DATABASE_URL` = URL do passo 1; `CORS_ORIGIN` = URL do site na Vercel.
3. Após o deploy, abra `https://SEU-SERVICO.onrender.com/api/status`.
4. (Opcional) Shell do Render: `npm run seed` para criar grupos de exemplo.

Obs.: no plano Free o serviço "dorme" e a primeira requisição pode levar ~1 min.
