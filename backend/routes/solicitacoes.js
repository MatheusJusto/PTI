const express = require('express');
const router = express.Router();
router.get('/disponiveis', (req,res)=> res.json([]));
router.get('/minhas', (req,res)=> res.json([]));
router.post('/', (req,res)=> res.status(201).json({message:'created'}));
router.get('/:id/propostas', (req,res)=> res.json([]));
module.exports = router;