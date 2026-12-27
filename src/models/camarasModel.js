const pool = require('../config/database');

const camarasModel = {

    async consultaAlarme(nome){
        const[resultado] = await pool.query(
            "SELECT * FROM camaras WHERE nome = ? AND alarme = 'ativo'",
            [nome]
        );

        return resultado[0];
    },
    
    async salvar({nome, temperatura, set_temp_elevada, mensagem}){
        await pool.query('INSERT INTO camaras(nome, temperatura, set_temp_elevada, mensagem)VALUES(?, ?, ?, ?)', [
            nome,
            temperatura,
            set_temp_elevada,
            mensagem,
        ]);
    }}


module.exports = camarasModel;