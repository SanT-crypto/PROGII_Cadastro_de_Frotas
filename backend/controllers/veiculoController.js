const Veiculo = require("../models/Veiculo");

exports.createVeiculo = async (req, res) => {
  try {
    const { marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao } = req.body;
    if (!marca || !modelo || !ano || !placa || !chassi || !cor || !quilometragem || !status || !data_aquisicao) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }
    const newVeiculo = await Veiculo.create(req.body);
    res.status(201).json(newVeiculo);
  } catch (error) {
    console.error("Erro ao criar veículo:", error);
    res.status(500).json({ message: "Erro interno do servidor." });
  }
};

exports.getAllVeiculos = async (req, res) => {
  try {
    const veiculos = await Veiculo.findAll();
    res.status(200).json(veiculos);
  } catch (error) {
    console.error("Erro ao buscar veículos:", error);
    res.status(500).json({ message: "Erro interno do servidor." });
  }
};

exports.getVeiculoById = async (req, res) => {
  try {
    const veiculo = await Veiculo.findById(req.params.id);
    if (!veiculo) {
      return res.status(404).json({ message: "Veículo não encontrado." });
    }
    res.status(200).json(veiculo);
  } catch (error) {
    console.error("Erro ao buscar veículo por ID:", error);
    res.status(500).json({ message: "Erro interno do servidor." });
  }
};

exports.updateVeiculo = async (req, res) => {
  try {
    const { marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao } = req.body;
    if (!marca || !modelo || !ano || !placa || !chassi || !cor || !quilometragem || !status || !data_aquisicao) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }
    const updatedVeiculo = await Veiculo.update(req.params.id, req.body);
    if (!updatedVeiculo) {
      return res.status(404).json({ message: "Veículo não encontrado." });
    }
    res.status(200).json(updatedVeiculo);
  } catch (error) {
    console.error("Erro ao atualizar veículo:", error);
    res.status(500).json({ message: "Erro interno do servidor." });
  }
};

exports.deleteVeiculo = async (req, res) => {
  try {
    const deleted = await Veiculo.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Veículo não encontrado." });
    }
    res.status(204).send(); // No Content
  } catch (error) {
    console.error("Erro ao deletar veículo:", error);
    res.status(500).json({ message: "Erro interno do servidor." });
  }
};
