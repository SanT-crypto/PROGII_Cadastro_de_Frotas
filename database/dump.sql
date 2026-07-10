CREATE DATABASE IF NOT EXISTS frota_veiculos;
USE frota_veiculos;

CREATE TABLE IF NOT EXISTS veiculos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    ano INT NOT NULL,
    placa VARCHAR(10) UNIQUE NOT NULL,
    chassi VARCHAR(17) UNIQUE NOT NULL,
    cor VARCHAR(50),
    quilometragem INT DEFAULT 0,
    status ENUM("ativo", "inativo", "manutencao") DEFAULT "ativo",
    data_aquisicao DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO veiculos (marca, modelo, ano, placa, chassi, cor, quilometragem, status, data_aquisicao) VALUES
("Toyota", "Corolla", 2022, "ABC1D23", "1234567890ABCDEFF", "Prata", 15000, "ativo", "2022-01-15"),
("Honda", "Civic", 2021, "DEF4G56", "FEDCBA09876543210", "Preto", 22000, "ativo", "2021-03-20"),
("Ford", "Ranger", 2023, "GHI7J89", "9876543210FEDCBAA", "Branco", 8000, "ativo", "2023-05-10"),
("Chevrolet", "Onix", 2020, "JKL0L12", "ABCDEF12345678901", "Vermelho", 45000, "manutencao", "2020-07-01"),
("Volkswagen", "Virtus", 2022, "MNO3P45", "1029384756ABCDEF0", "Azul", 18000, "ativo", "2022-09-25");
