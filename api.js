const URL_BASE = "http://localhost:3000/notas";
// listar todas as notas
export async function listarNotas() {
    const response = await fetch(URL_BASE);
    if (!response.ok)
        throw new Error("Erro ao listar notas");
    return response.json();
}
// cadastrar novas notas
export async function criarNota(nota) {
    const response = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nota),
    });
    if (!response.ok)
        throw new Error("Erro ao criar nota");
    return response.json();
}
// excluir nota
export async function deletarNota(id) {
    const response = await fetch(`${URL_BASE}/${id}`, { method: "DELETE" });
    if (!response.ok)
        throw new Error("Erro ao excluir nota");
}
// atualizar nota
export async function atualizarNota(id, dados) {
    const response = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    });
    if (!response.ok)
        throw new Error("Erro ao atualizar nota.");
    return response.json();
}
