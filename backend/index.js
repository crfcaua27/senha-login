const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');
const desenvolvedorController = require('./controller/desenvolvedorController');

const app = express();
app.use(express.json());
app.use(cors());

app.post('/register', desenvolvedorController.register);
app.post('/login', desenvolvedorController.login);

const PORT = process.env.PORT || 3001;

db.getConnection()
    .then(() => {
        console.log('Banco de dados conectado!');
        app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
    })
    .catch((err) => console.error('Erro no banco:', err));