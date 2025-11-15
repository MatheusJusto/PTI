const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// POST /api/auth/register
router.post('/register', async (req, res) => {
    const {
        nome, email, senha, telefone, endereco, observacao,
        eh_prestador, categoria_id, valor_hora
    } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ message: 'nome, email e senha são obrigatórios' });
    }

    try {
        // verifica duplicado
        const exists = await db.query('SELECT id FROM usuarios WHERE email = $1', [email]);
        if (exists.rows.length > 0) {
            return res.status(409).json({ message: 'Email já cadastrado' });
        }

        const hash = await bcrypt.hash(senha, 10);

        const result = await db.query(
            `INSERT INTO usuarios
            (nome, email, senha, telefone, endereco, observacao, eh_prestador, categoria_id, valor_hora)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id, nome, email, telefone, endereco, observacao, eh_prestador, categoria_id, valor_hora, created_at`,
            [nome, email, hash, telefone || null, endereco || null, observacao || null, eh_prestador || false, categoria_id || null, valor_hora || null]
        );

        const user = result.rows[0];
        // opcional: criar token
        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

        res.status(201).json({ usuario: user, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro no servidor' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    if (!email || !senha) return res.status(400).json({ message: 'Email e senha obrigatórios' });

    try {
        const result = await db.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        if (result.rows.length === 0) return res.status(401).json({ message: 'Credenciais inválidas' });

        const user = result.rows[0];
        const ok = await bcrypt.compare(senha, user.senha);
        if (!ok) return res.status(401).json({ message: 'Credenciais inválidas' });

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
        // don't send password hash
        delete user.senha;
        res.json({ usuario: user, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro no servidor' });
    }
});

module.exports = router;