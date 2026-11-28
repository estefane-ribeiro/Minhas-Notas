import { response } from "express";

export type Cor = "rosa" | "lilas" | "azul" | "verde" | "amarelo" | "branco";

export interface Nota {
  id: number;
  titulo: string;
  corpo: string;
  concluida: boolean;
  cor: Cor;
}

export type NovaNota = Pick<Nota, "titulo" | "corpo" | "cor">;

const URL_BASE = "http://localhost:3000/notas";

// listar todas as notas
export async function listarNotas(): Promise<Nota[]> {
  const response = await fetch(URL_BASE);
  if (!response.ok) throw new Error("Erro ao listar notas");
  return response.json();
}

// cadastrar novas notas
export async function criarNota(nota: Nota): Promise<Nota> {
  const response = await fetch(URL_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nota),
  });
  if (!response.ok) throw new Error("Erro ao criar nota");
  return response.json();
}

// excluir nota
export async function deletarNota(id: number): Promise<void> {
  const response = await fetch(`${URL_BASE}/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Erro ao excluir nota");
}

// atualizar nota
export async function atualizarNota(
  id: number,
  dados: Partial<Omit<Nota, "id">>,
): Promise<Nota> {
  const response = await fetch(`${URL_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });

  if (!response.ok) throw new Error("Erro ao atualizar nota.");
  return response.json();
}
