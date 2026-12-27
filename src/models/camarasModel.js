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
    },

    async resetar(id){
        const [resultado] = await pool.query(
            "UPDATE camaras SET alarme = 'desativado' WHERE id = ?",
            [id]
        );
        return resultado.affectedRows;
    }
}



module.exports = camarasModel;