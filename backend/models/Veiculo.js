const pool = require("../config/db");

class Veiculo {
  static async create(veiculo) {
    const { marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao } = veiculo;
    const [result] = await pool.execute(
      "INSERT INTO veiculos (marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao]
    );
    return { id: result.insertId, ...veiculo };
  }

  static async findAll() {
    const [rows] = await pool.execute("SELECT * FROM veiculos");
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute("SELECT * FROM veiculos WHERE id = ?", [id]);
    return rows[0];
  }

  static async update(id, veiculo) {
    const { marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao } = veiculo;
    const [result] = await pool.execute(
      "UPDATE veiculos SET marca = ?, modelo = ?, ano = ?, placa = ?, chassi = ?, cor = ?, quilometragem = ?, status = ?, data_aquisicao = ? WHERE id = ?",
      [marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao, id]
    );
    return result.affectedRows > 0 ? { id, ...veiculo } : null;
  }

  static async delete(id) {
    const [result] = await pool.execute("DELETE FROM veiculos WHERE id = ?", [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Veiculo;
