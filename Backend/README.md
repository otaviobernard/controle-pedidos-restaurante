# API do Controle de Pedidos

API Node.js + Express que liga o frontend React ao banco MySQL e garante as permissões de cada perfil.

Publicada no Railway: https://api-production-3516f3a4.up.railway.app

## Rodando

Precisa de Node 22 (`nvm use 22`) e Docker (ou um MySQL 8 instalado).

1. `docker compose up -d`: sobe o MySQL e, na primeira vez, roda o `database.sql`. (Sem o banco criado, a própria API também roda o `database.sql` ao iniciar.)
2. `cp .env.example .env`
3. `npm install`
4. `npm run dev`: API em http://localhost:3001

Com a API rodando, `npm test` confere as permissões. Administrador inicial: **admin@restaurante.com** / **admin123**.

## Rotas

Todas, menos cadastro e login, exigem o token no cabeçalho `Authorization: Bearer <token>`.

| Rota | Quem pode | O que faz |
| --- | --- | --- |
| `POST /auth/cadastrar` | qualquer um | cria a conta, sempre como `usuario` |
| `POST /auth/entrar` | qualquer um | confere e-mail e senha e devolve o token |
| `GET /auth/perfil` | logado | dados de quem está logado |
| `GET /produtos` e `GET /mesas` | logado | listam o cardápio e as mesas |
| `POST`, `PUT /:id`, `DELETE /:id` em `/produtos` e `/mesas` | admin | cadastram, editam e excluem |
| `GET /pedidos` | logado | admin vê todos; usuário vê só os dele |
| `POST /pedidos` | logado | cria o pedido; preço e total vêm do banco |
| `PATCH /pedidos/:id/status` | admin | muda o status |
| `DELETE /pedidos/:id` | admin | exclui o pedido e seus itens |
