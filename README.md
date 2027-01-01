# camaras-alerta

API para acompanhar a temperatura de câmaras frias e alertar quando passa do limite.

> 🚧 Em desenvolvimento

## Sobre
Cada câmara tem nome, temperatura e um set de temperatura elevada. Quando a temperatura passa do set, ela entra em alerta.
Com o alarme ativo, a câmara não gera novos registros até alguém resetar.

## Front-end
A tela foi gerada com auxílio de IA, para visualizar e testar a dinâmica da aplicação. Meu foco neste projeto é o back-end.

## Tecnologias
Node.js, Express, MySQL (mysql2), CORS, dotenv e nodemon

## Estrutura
```text
camaras-alerta/
├── database/schema.sql
├── frontend/index.js
├── src/
│   ├── config/database.js
│   ├── controllers/camarasController.js
│   ├── models/camarasModel.js
│   ├── routes/camarasRoute.js
│   ├── services/camarasService.js
│   ├── app.js
│   └── server.js
├── .env.example 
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

3. Copie o `.env.example` para `.env` e preencha com os dados do seu MySQL:
```bash
cp .env.example .env
```
4. Rode `npm run dev`.
## Rotas

| Método | Rota | O que faz |
|---|---|---|
| POST | /api/camaras/avaliar | Avalia a leitura e gera alarme |
| GET | /api/alarmes | Lista os alarmes ativos |
| PATCH | /api/alarmes/:id/resetar | Reseta o alarme |

## Autor
**Tiago Tudiçaki**, quase 20 anos em refrigeração, em transição para desenvolvimento back-end.