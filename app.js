// index.js

const express = require('express');
const app = express();
const port = 3000;

// Middleware para processar JSON no corpo das requisições (POST, PUT, etc.)
app.use(express.json());

// ----------------------
// Rota inicial (Endpoint GET)
// Responde com uma mensagem simples quando você acessa http://localhost:3000
// ----------------------
app.get('/', (req, res) => {
  res.send('Olá do meu servidor Express!');
});

// ----------------------
// Rota de usuários (Endpoint GET com dados)
// Responde com uma lista de usuários
// ----------------------
app.get('/usuarios', (req, res) => {
  const usuarios = [
    { id: 1, nome: 'João' },
    { id: 2, nome: 'Maria' },
    { id: 3, nome: 'Pedro' }
  ];
  res.json(usuarios);
});

// ----------------------
// Rota para criar um usuário (Endpoint POST)
// Aceita dados JSON e retorna uma resposta com o usuário criado
// ----------------------
app.post('/usuarios', (req, res) => {
  // O corpo da requisição está em req.body, graças ao 'express.json()'
  const novoUsuario = req.body;
  console.log('Novo usuário recebido:', novoUsuario);
  
  // Resposta de sucesso (status 201: Created)
  res.status(201).json({ 
    mensagem: 'Usuário criado com sucesso!',
    usuario: novoUsuario 
  });
});

// ----------------------
// Servidor "escuta" na porta especificada
// ----------------------
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});