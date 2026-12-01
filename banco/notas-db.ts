import { pool } from "./db.js";

export type Cor = "rosa" | "lilas" | "azul" | "verde" | "amarelo" | "branco";

export interface Nota {
  id: number;
  titulo: string;
  corpo: string;
  concluida: boolean;
  cor: Cor;
}

export async function buscarNotas(): Promise<Nota[]> {
  const result = await pool.query<Nota>("SELECT * FROM notas ORDER BY id DESC");
  return result.rows;
}

export async function inserirNota(
  titulo: string,
  corpo: string,
  cor: Cor,
): Promise<Nota> {
  const result = await pool.query<Nota>(
    "INSERT INTO notas (titulo, corpo, cor) VALUES ($1, $2, $3) RETURNING *",
    [titulo, corpo, cor],
  );
  return result.rows[0];
}

export async function editarNota(
  id: number,
  dados: Partial<Omit<Nota, "id">>,
): Promise<Nota | undefined> {
  // COALESCE mantém o valor atual quando o novo é null
  const result = await pool.query<Nota>(
    `UPDATE notas SET
       titulo = COALESCE($1, titulo),
       corpo = COALESCE($2, corpo),
       concluida = COALESCE($3, concluida),
       cor = COALESCE($4, cor)
     WHERE id = $5
     RETURNING *`,
    [
      dados.titulo ?? null,
      dados.corpo ?? null,
      dados.concluida ?? null,
      dados.cor ?? null,
      id,
    ],
  );
  return result.rows[0];
}

export async function removerNota(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM notas WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}
