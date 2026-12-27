const express = require('express');
const app = express();
const cors = require('cors');
const camaraRoute = require('./routes/camarasRoute');

app.use(cors());
app.use(express.json());

app.use("/api", camaraRoute);



module.exports = app;
