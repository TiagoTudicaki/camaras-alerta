const camarasModel = require("../models/camarasModel");

const camarasService = {
  async avaliar({ nome, temperatura, set_temp_elevada }) {
    if (typeof nome !== "string") {
      throw new Error("Nome deve ser apenas texto");
    }

    const nomeTrimado = nome.trim();
    if (!nomeTrimado) {
      throw new Error("Nome não pode ser vazio");
    }

    const nomeFormatado = nomeTrimado.toLocaleUpperCase();

    if (typeof temperatura !== "number") {
      throw new Error("Temperatura deve ser numero");
    }

    if (typeof set_temp_elevada !== "number") {
      throw new Error("Set deve ser numero");
    }

    if (temperatura > set_temp_elevada) {
      const aberto = await camarasModel.consultaAlarme(nomeFormatado);
      const mensagem = `ALERTA: Câmara ${nomeFormatado} acima do set`;

      if (!aberto) {
        await camarasModel.salvar({
          nome: nomeFormatado,
          temperatura,
          set_temp_elevada,
          mensagem,
        });
      }
      return { alerta: true, mensagem };
    }

    return { alerta: false };
  },

  async resetar(id) {
    const camaraAlarme = await camarasModel.resetar(id);
    if (camaraAlarme === 0) {
      throw new Error("Alarme não encontrado");
    }

    return { mensagem: "Alarme resetado" };
  },

  async listar() {
  return camarasModel.listarAtivos();
},
};
module.exports = camarasService;
