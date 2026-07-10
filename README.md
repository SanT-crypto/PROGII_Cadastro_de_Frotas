# Sistema de Cadastro de Veículos de Frota Empresarial

Este projeto é um sistema web completo desenvolvido como Atividade Avaliativa para a disciplina de Programação II - Web. O objetivo do sistema é o gerenciamento do cadastro de veículos de uma frota empresarial, permitindo operações completas de CRUD (Create, Read, Update, Delete).

## Tecnologias Utilizadas

- **Front-end**: HTML5, CSS3, JavaScript, Bootstrap 5 (via CDN)
- **Back-end**: Node.js, Express
- **Banco de Dados**: MySQL
- **Outras Dependências**: `mysql2`, `cors`, `dotenv`, `body-parser`, `nodemon` (desenvolvimento)

## Estrutura do Projeto

```
/
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── index.html
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── veiculoController.js
│   ├── models/
│   │   └── Veiculo.js
│   ├── routes/
│   │   └── veiculos.js
│   ├── .env
│   ├── app.js
│   └── package.json
├── database/
│   └── dump.sql
├── README.md
└── .gitignore
```

## Instruções de Instalação e Execução

### 1. Clone o repositório
```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_DIRETORIO>
```

### 2. Configure o Banco de Dados
1. Certifique-se de ter o MySQL instalado e rodando.
2. Importe o arquivo `database/dump.sql` para criar o banco de dados `frota_veiculos`, a tabela `veiculos` e inserir dados iniciais de teste.
   ```bash
   mysql -u root -p < database/dump.sql
   ```

### 3. Configure as Variáveis de Ambiente
No diretório `backend`, edite o arquivo `.env` com as credenciais do seu banco de dados MySQL:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=frota_veiculos
```

### 4. Instale as Dependências do Back-end
Navegue até o diretório `backend` e instale as dependências:
```bash
cd backend
npm install
```

### 5. Execute o Back-end
Ainda no diretório `backend`, inicie o servidor:
```bash
npm start
# ou para modo de desenvolvimento com nodemon:
npm run dev
```
O servidor estará rodando em `http://localhost:3000`.

### 6. Execute o Front-end
Abra o arquivo `frontend/index.html` diretamente no seu navegador ou utilize uma extensão como o Live Server no VS Code.

## Principais Funcionalidades

- **Listagem de Veículos**: Exibe todos os veículos cadastrados na frota em uma tabela responsiva.
- **Cadastro de Veículo**: Permite adicionar um novo veículo informando marca, modelo, ano, placa, chassi, cor, quilometragem, status e data de aquisição.
- **Edição de Veículo**: Permite atualizar os dados de um veículo existente.
- **Exclusão de Veículo**: Permite remover um veículo do sistema, com confirmação prévia.

## Documentação dos Endpoints da API

A API RESTful está disponível em `http://localhost:3000/api/veiculos`.

| Rota | Método HTTP | Finalidade | Exemplo de Requisição (Body) |
|---|---|---|---|
| `/api/veiculos` | GET | Listar todos os veículos | N/A |
| `/api/veiculos/:id` | GET | Buscar um veículo específico pelo ID | N/A |
| `/api/veiculos` | POST | Inserir um novo veículo | `{"marca": "Fiat", "modelo": "Gol", "ano": 2020, "placa": "XYZ1234", "chassi": "12345678901234567", "cor": "Branco", "quilometragem": 10000, "status": "ativo", "data_aquisicao": "2020-01-01"}` |
| `/api/veiculos/:id` | PUT | Atualizar um veículo existente | `{"marca": "Fiat", "modelo": "Gol", "ano": 2020, "placa": "XYZ1234", "chassi": "12345678901234567", "cor": "Preto", "quilometragem": 15000, "status": "manutencao", "data_aquisicao": "2020-01-01"}` |
| `/api/veiculos/:id` | DELETE | Excluir um veículo | N/A |

---
