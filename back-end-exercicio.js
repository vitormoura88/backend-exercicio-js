// Exercício backend em Node.js
// Objetivo: criar uma API simples para gerenciar tarefas

const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Lista de tarefas
let tarefas = [
  { id: 1, titulo: "Estudar JavaScript", concluida: false },
  { id: 2, titulo: "Criar projeto backend", concluida: false }
];

// Rota inicial
app.get("/", (req, res) => {
  res.send("Bem-vindo à API de Tarefas 🚀");
});

// Retornar todas as tarefas
app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

// Buscar tarefa por ID
app.get("/tarefas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  res.json(tarefa);
});

// Criar nova tarefa
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;
  const novaTarefa = {
    id: tarefas.length + 1,
    titulo,
    concluida: false
  };

  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

// Atualizar tarefa
app.put("/tarefas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo, concluida } = req.body;

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefa.titulo = titulo !== undefined ? titulo : tarefa.titulo;
  tarefa.concluida = concluida !== undefined ? concluida : tarefa.concluida;

  res.json(tarefa);
});

// Deletar tarefa
app.delete("/tarefas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = tarefas.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefas.splice(index, 1);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
