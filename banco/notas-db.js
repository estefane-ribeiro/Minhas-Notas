import { pool } from "./db.js";
export async function buscarNotas() {
    const result = await pool.query("SELECT * FROM notas ORDER BY id DESC");
    return result.rows;
}
export async function inserirNota(titulo, corpo, cor) {
    const result = await pool.query("INSERT INTO notas (titulo, corpo, cor) VALUES ($1, $2, $3) RETURNING *", [titulo, corpo, cor]);
    return result.rows[0];
}
export async function editarNota(id, dados) {
    // COALESCE mantém o valor atual quando o novo é null
    const result = await pool.query(`UPDATE notas SET
       titulo = COALESCE($1, titulo),
       corpo = COALESCE($2, corpo),
       concluida = COALESCE($3, concluida),
       cor = COALESCE($4, cor)
     WHERE id = $5
     RETURNING *`, [
        dados.titulo ?? null,
        dados.corpo ?? null,
        dados.concluida ?? null,
        dados.cor ?? null,
        id,
    ]);
    return result.rows[0];
}
export async function removerNota(id) {
    const result = await pool.query("DELETE FROM notas WHERE id = $1", [id]);
    return (result.rowCount ?? 0) > 0;
}
