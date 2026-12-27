# camaras-alerta

API para acompanhar a temperatura de câmaras frias e alertar quando passa do limite.

> 🚧 Em desenvolvimento

## Sobre
Cada câmara tem nome, temperatura e um set de temperatura elevada. Quando a temperatura passa do set, ela entra em alerta.

## Tecnologias
Node.js, Express, MySQL (mysql2), CORS, dotenv e nodemon

## Estrutura
```text
camaras-alerta/
├── database/schema.sql
├── src/
│   ├── config/database.js
│   ├── controllers/camarasController.js
│   ├── routes/camaras.routes.js
│   ├── app.js
│   └── server.js
└── package.json
```

## Como rodar
1. Clone e instale:
```bash
git clone https://github.com/TiagoTudicaki/camaras-alerta.git
cd camaras-alerta
npm install
```
2. Execute o `database/schema.sql` no MySQL.
3. Crie o `.env` na raiz:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=camaras_alerta
```
4. Rode `npm run dev`.

## Rotas
Em construção.

## Autor
**Tiago Tudiçaki**, quase 20 anos em refrigeração, em transição para desenvolvimento back-end.