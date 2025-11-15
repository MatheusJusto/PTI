const express = require('express');
const router = express.Router();
router.post('/', (req,res)=> res.status(201).json({message:'proposta criada'}));
router.get('/minhas', (req,res)=> res.json([]));
router.put('/:id/aceitar', (req,res)=> res.json({message:'aceita'}));
router.put('/:id/recusar', (req,res)=> res.json({message:'recusada'}));
router.put('/:id/finalizar', (req,res)=> res.json({message:'finalizado'}));
module.exports = router;