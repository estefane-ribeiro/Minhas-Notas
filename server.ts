import express, { Router } from "express";
import cors from "cors";
import {
  buscarNotas,
  inserirNota,
  editarNota,
  removerNota,
} from "./banco/notas-db";
import type { Cor, Nota } from "./banco/notas-db";

const CORES: Cor[] = ["rosa", "lilas", "azul", "verde", "amarelo", "branco"];

const app = express();
app.use(cors()); // middleware
app.use(express.json()); // middleware

// buscar notas
app.get("/notas", async (req, res) => {
  res.json(await buscarNotas());
});

// criar notas
app.post("/notas", async (req, res) => {
  const { titulo, corpo, cor } = req.body ?? {};
  if (!titulo || !corpo)
    return res.status(400).json({ erro: "Informe a nota" });

  const nova = await inserirNota(
    titulo,
    corpo,
    CORES.includes(cor) ? cor : "branco",
  );
  res.status(201).json(nova);
});

// deletar notas
app.delete("/notas/:id", async (req, res) => {
  const removida = await removerNota(Number(req.params.id));

  if (!removida) return res.status(404).json({ erro: "Nota não encontrada" });
  res.status(204).send();
});

// atualizar nota
app.put("/notas/:id", async (req, res) => {
  const { titulo, corpo, concluida, cor } = req.body ?? {};
  const dados: Partial<Omit<Nota, "id">> = {};

  if (typeof titulo === "string" && titulo.trim()) dados.titulo = titulo.trim();
  if (typeof corpo === "string" && corpo.trim()) dados.corpo = corpo.trim();
  if (typeof concluida === "boolean") dados.concluida = concluida;
  if (CORES.includes(cor)) dados.cor = cor;

  const atualizada = await editarNota(Number(req.params.id), dados);
  if (!atualizada)
    return res.status(404).json({ erro: "Nota não encontrada." });
  res.json(atualizada);
});

app.listen(3000, () => {
  console.log("Servidor rodando: http://localhost:3000");
});
