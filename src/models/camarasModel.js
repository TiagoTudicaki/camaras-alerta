const pool = require('../config/database');

const camarasModel = {
    async salvar({nome, temperatura, set_temp_elevada, mensagem}){
        await pool.query('INSERT INTO camaras(nome, temperatura, set_temp_elevada, mensagem)VALUES(?, ?, ?, ?)', [
            nome,
            temperatura,
            set_temp_elevada,
            mensagem,
        ]);
    }
}

module.exports = camarasModel;