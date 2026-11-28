import express, { Router } from "express";
import cors from "cors";

type Cor = "rosa" | "lilas" | "azul" | "verde" | "amarelo" | "branco";

interface Nota {
  id: number;
  titulo: string;
  corpo: string;
  concluida: boolean;
  cor: Cor;
}

const CORES: Cor[] = ["rosa", "lilas", "azul", "verde", "amarelo", "branco"];

const app = express();
app.use(cors()); // middleware
app.use(express.json()); // middleware

let notas: Nota[] = [
  {
    id: 1,
    titulo: "Aplicação fullStack de notas",
    corpo:
      "Essa foi a atividade passada pela professora, onde pela primeira vez integramos o front-end com o back-end.",
    concluida: false,
    cor: "branco",
  },
  {
    id: 2,
    titulo: "Aplicação fullStack de notas",
    corpo:
      "Essa foi a atividade passada pela professora, onde pela primeira vez integramos o front-end com o back-end.",
    concluida: false,
    cor: "branco",
  },
  {
    id: 3,
    titulo: "Aplicação fullStack de notas",
    corpo:
      "Essa foi a atividade passada pela professora, onde pela primeira vez integramos o front-end com o back-end.",
    concluida: false,
    cor: "branco",
  },
];
let proximoId = 4;

// ver notas
app.get("/notas", (req, res) => {
  res.json(notas);
});

// criar notas
app.post("/notas", (req, res) => {
  const { titulo, corpo, cor } = req.body ?? {};
  if (!titulo || !corpo)
    return res.status(400).json({ erro: "Informe a nota" });

  const nova: Nota = {
    id: proximoId++,
    titulo,
    corpo,
    concluida: false,
    cor: CORES.includes(cor) ? cor : "branco",
  };
  notas.unshift(nova);
  res.status(201).json(nova);
});

// deletar notas
app.delete("/notas/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!notas.some((n) => n.id === id)) {
    return res.status(404).json({ erro: "Nota não encontrada" });
  }

  notas = notas.filter((n) => n.id !== id);
  res.status(201).send();
});

// atualizar nota
app.put("/notas/:id", (req, res) => {
  const id = Number(req.params.id);
  const encontrada = notas.find((n) => n.id === id);

  if (!encontrada)
    return res.status(404).json({ erro: "Nota não encontrada." });

  const { titulo, corpo, concluida, cor } = req.body ?? {};
  if (typeof titulo === "string" && titulo.trim())
    encontrada.titulo = titulo.trim();
  if (typeof corpo === "string" && corpo.trim())
    encontrada.corpo = corpo.trim();
  if (typeof concluida === "boolean") encontrada.concluida = concluida;
  if (CORES.includes(cor)) encontrada.cor = cor;
  res.json(encontrada);
});

app.listen(3000, () => {
  console.log("Servidor rodando: http://localhost:3000");
});
