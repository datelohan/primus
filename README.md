# Primus - Loja de materiais para construção

Base completa com backend em Node.js/Fastify + MySQL e frontend em React (Vite) para a Primus. Inclui landing page de produtos e esqueleto de painel admin com controle de estoque interno (não é venda).

## Estrutura
- `server/` – API Fastify (produtos, estoque, auth JWT, MySQL via @fastify/mysql)
- `web/` – Landing page e shell do admin em React + Vite
- `server/db/schema.sql` – SQL inicial de produtos e movimentações de estoque

## Backend (Fastify)
```bash
cd server
cp .env.example .env # ajuste credenciais do MySQL e JWT
mysql -uUSER -p -hHOST < db/schema.sql # cria tabelas
npm install
npm run dev
```
Endpoints principais:
- `POST /auth/login` (body: `{ email, password }` – use `ADMIN_EMAIL`/`ADMIN_PASSWORD`)
- `GET /products`, `POST/PUT/DELETE /products/:id` (rotas protegidas para mutação)
- `GET /inventory` (resumo de estoque) e `POST /inventory/movements` (entrada/saída)

## Frontend (React + Vite)
```bash
cd web
npm install
npm run dev
```
Defina o backend em `.env`:
```
VITE_API_URL=http://localhost:3333
```

## Próximos passos sugeridos
- Adicionar autenticação real com usuários persistidos e refresh token
- Criar UI completa do painel admin (CRUD de produtos, formulário de movimentações)
- Subir MySQL via Docker e scripts de seed
- Configurar CI + lint/format (ESLint/Prettier) e testes de integração da API
