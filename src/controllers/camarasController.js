const camarasService = require("../services/camarasService");

const camaraController = {
  async avaliar(req, res) {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ erro: "Corpo da requisição vazio" });
    }

    try {
      const { nome, temperatura, set_temp_elevada } = req.body;

      const camara = await camarasService.avaliar({
        nome,
        temperatura,
        set_temp_elevada,
      });
      res.status(200).json(camara);
    } catch (erro) {
      console.log(erro.message);
      res.status(erro.status || 500).json({
        erro: erro.status ? erro.message : "Erro interno",
      });
    }
  },

  async resetar(req, res) {
    try {
      const { id } = req.params;
      const camaraAlarme = await camarasService.resetar(id);
      res.status(200).json(camaraAlarme);
    } catch (erro) {
      console.log(erro.message);
      res.status(erro.status || 500).json({
        erro: erro.status ? erro.message : "Erro interno",
      });
    }
  },

  async listar(req, res) {
  try {
    res.json(await camarasService.listar());
  } catch (erro) {
    console.log(erro.message);
    res.status(500).json({ erro: "Erro interno" });
  }
},
};

module.exports = camaraController;
