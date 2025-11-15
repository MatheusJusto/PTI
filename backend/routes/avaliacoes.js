const express = require('express');
const router = express.Router();
router.post('/', (req,res)=> res.status(201).json({message:'avaliacao criada'}));
router.get('/prestador/:id', (req,res)=> res.json([]));
router.get('/solicitacao/:id', (req,res)=> res.json([]));
module.exports = router;