const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const camaraRoute = require('./routes/camarasRoute');

app.use(cors());
app.use(express.json());

app.use("/api", camaraRoute);
app.use(express.static(path.join(__dirname, "../frontend")));



module.exports = app;
