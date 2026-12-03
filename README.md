# Controle de Pedidos de Restaurante

Aplicação web para registrar e acompanhar os pedidos das mesas de um restaurante.

**Publicada em: https://controle-pedidos-restaurante.vercel.app**

## Perfis e permissões

| Perfil | O que pode fazer |
| --- | --- |
| Administrador | Gerenciar produtos e mesas (CRUD). Ver todos os pedidos, mudar o status e excluir. |
| Usuário | Registrar pedidos e acompanhar apenas os próprios pedidos. |

Todo cadastro novo entra como **usuário**. O banco já vem com um administrador: **admin@restaurante.com** / **admin123**.

## Tecnologias

- **React + Vite**: interface
- **React Router**: páginas e rotas protegidas
- **TanStack Query**: consultas e atualizações dos dados remotos
- **Tailwind CSS**: estilo responsivo
- **Node.js + Express**: API (pasta `Backend`)
- **MySQL**: banco de dados
- **JWT + bcrypt**: login com token e senha guardada criptografada

## Arquitetura

```
React (Frontend, publicado na Vercel)
↓  fetch, com o token JWT no cabeçalho
API Node.js + Express (Backend, publicada no Railway)
├── /auth      → cadastro, login e perfil de quem está logado
├── /produtos  → cardápio
├── /mesas     → mesas do salão
└── /pedidos   → pedidos e seus itens
↓  mysql2
MySQL (no Railway)
└── usuarios, perfis, mesas, produtos, pedidos, itens_pedidos
```

- **Frontend** controla o que o usuário vê: o menu muda por perfil, `RotaPrivada` exige login e `RotaAdmin` exige administrador.
- **API** controla o que ele realmente pode fazer: o middleware `autenticar` confere o token em toda rota e `somenteAdmin` barra o que é só do administrador. Mesmo chamando a API direto, o usuário comum recebe 403.
- O pedido grava o preço do cadastro do produto e o total é calculado pela API, nunca pela tela.

## Organização das pastas

```
Frontend/src/
├── api/          chamadas à API (requisicao.js + um arquivo por assunto)
├── assets/       imagens
├── components/   componentes reutilizáveis (layout, menu, rotas protegidas, formulários, cards)
├── context/      UsuarioContext: usuário logado disponível para qualquer componente
├── pages/        uma página por rota
├── App.jsx       sessão do usuário e rotas
└── main.jsx      React Router + TanStack Query

Backend/
├── database.sql        tabelas e dados iniciais
├── docker-compose.yml  MySQL local
├── src/
│   ├── server.js       Express: rotas e tratamento de erros
│   ├── db.js           conexão com o MySQL
│   ├── middlewares/    autenticar e somenteAdmin
│   └── routes/         auth, produtos, mesas e pedidos
└── test/               teste das permissões direto na API
```

## Rodando localmente

Precisa de Node 22 (`nvm use 22`) e Docker (ou um MySQL 8 instalado).

1. **Banco**, na pasta `Backend`: `docker compose up -d`. Na primeira vez ele já roda o `database.sql`. Com um MySQL instalado, ajuste o `.env`: na primeira vez, a própria API cria o banco rodando o `database.sql`.
2. **API**, na pasta `Backend`: `cp .env.example .env`, `npm install` e `npm run dev` (http://localhost:3001).
3. **Frontend**, na pasta `Frontend`: `npm install` e `npm run dev` (http://localhost:5173).

Com a API rodando, `npm test` na pasta `Backend` confere as permissões direto na API.

Para zerar o banco: `docker compose down -v` e depois `docker compose up -d`.

## Publicação

| Parte | Onde | Endereço |
| --- | --- | --- |
| Frontend | Vercel | https://controle-pedidos-restaurante.vercel.app |
| API | Railway | https://api-production-3516f3a4.up.railway.app |
| MySQL | Railway | rede interna, só a API acessa |

- Na Vercel, a variável `VITE_API_URL` diz ao frontend o endereço da API. O `vercel.json` faz o React Router funcionar ao recarregar a página.
- No Railway, a API lê o endereço e a senha do banco das variáveis `DB_*` e assina os tokens com `JWT_SECRET`.
- Num servidor novo, sem o banco, a API roda o `database.sql` ao iniciar e cria as tabelas e os dados iniciais.
