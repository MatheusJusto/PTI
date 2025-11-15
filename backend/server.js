require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRouter = require('./routes/auth');
const categoriasRouter = require('./routes/categorias');
const solicitacoesRouter = require('./routes/solicitacoes');
const propostasRouter = require('./routes/propostas');
const avaliacoesRouter = require('./routes/avaliacoes');

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rotas
app.use('/api/auth', authRouter);
app.use('/api/categorias', categoriasRouter);
app.use('/api/solicitacoes', solicitacoesRouter);
app.use('/api/propostas', propostasRouter);
app.use('/api/avaliacoes', avaliacoesRouter);

// Porta do servidor
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
