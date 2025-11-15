const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/categorias
router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT id, nome, descricao FROM categorias_servicos ORDER BY id');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao buscar categorias' });
    }
});

module.exports = router;