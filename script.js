import { criarNota, listarNotas, deletarNota, atualizarNota, } from "./api.js";
const container = document.querySelector("#app-estado");
const form = document.getElementById("form-produto");
const qtdNotas = document.getElementById("qtd-notas");
const qtdFinalizadas = document.getElementById("qtd-finalizadas");
async function carregarTela() {
    if (!container)
        return;
    container.innerHTML = `<p class="loading">⏳ Carregando notas...</p>`;
    try {
        const notas = await listarNotas();
        // retorno para lista vazia
        if (notas.length === 0) {
            container.innerHTML = "<p>Nenhum nota adicionada</p>";
            return;
        }
        if (!qtdNotas || !qtdFinalizadas)
            return;
        let notasFinalizadas = notas.filter((nota) => nota.concluida === true);
        qtdNotas.textContent = `${notas.length}`;
        qtdFinalizadas.textContent = `${notasFinalizadas.length}`;
        const listaHTML = notas
            .map((nota) => `
            <li class="cor-${nota.cor}">
            <h3>${nota.titulo}</h3>
                <div class="nota item${nota.id} ${nota.concluida ? "concluida" : ""}">
                <input type="checkbox" class="check" data-id="${nota.id}" ${nota.concluida ? "checked" : ""} / >
                <p>${nota.corpo}</p>
                </div>
                <div class="controls">
                <button data-id="${nota.id}" class="btn-editar">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.1739 6.812C21.7026 6.28342 21.9997 5.56647 21.9998 4.81885C21.9999 4.07124 21.703 3.35421 21.1744 2.8255C20.6459 2.29679 19.9289 1.99971 19.1813 1.99962C18.4337 1.99952 17.7166 2.29642 17.1879 2.825L3.84193 16.174C3.60975 16.4055 3.43805 16.6905 3.34193 17.004L2.02093 21.356C1.99509 21.4425 1.99314 21.5343 2.01529 21.6219C2.03743 21.7094 2.08285 21.7892 2.14673 21.853C2.21061 21.9168 2.29055 21.9621 2.37809 21.9841C2.46563 22.0061 2.55749 22.004 2.64393 21.978L6.99693 20.658C7.3101 20.5628 7.59511 20.3921 7.82693 20.161L21.1739 6.812Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="current"/>
                <path d="M15 5L19 9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="current"/>
                </svg>

                </button>
                <button data-id="${nota.id}" class="btn-deletar">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="current"/>
                <path d="M3 6H21" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="current"/>
                <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="current"/>
                </svg>

                </button>
                </div>
            </li>
            `)
            .join("");
        // moostra a lista na tela
        container.innerHTML = `<ul>${listaHTML}</ul>`;
        // adicionando os listeners nos botões de excluir
        document.querySelectorAll(".btn-deletar").forEach((btn) => {
            btn.addEventListener("click", async () => {
                const id = Number(btn.getAttribute("data-id"));
                await deletarNota(id);
                carregarTela();
            });
        });
        // marcar como concluida
        document.querySelectorAll(".check").forEach((check) => {
            check.addEventListener("change", async () => {
                await atualizarNota(Number(check.dataset.id), {
                    concluida: check.checked,
                });
                await carregarTela();
            });
        });
        // editar texto
        document
            .querySelectorAll(".btn-editar")
            .forEach((btn) => {
            btn.addEventListener("click", async () => {
                const nota = notas.find((n) => n.id === Number(btn.dataset.id));
                if (nota)
                    abrirModal(nota);
            });
        });
    }
    catch (erro) {
        container.innerHTML = `
            <div class="error"> ⚠️ ${erro.message} 
            <button id="btn-tentar">Tentar novamente</button>
            </div>
        `;
        document
            .getElementById("btn-tentar")
            ?.addEventListener("click", carregarTela);
    }
}
async function handleSubmit(event) {
    event.preventDefault();
    // lê a nota digitada
    const inputTitulo = document.getElementById("titulo");
    const inputCorpo = document.getElementById("corpo");
    if (!inputTitulo || !inputCorpo)
        return;
    const titulo = inputTitulo.value.trim();
    const corpo = inputCorpo.value.trim();
    const cor = new FormData(form).get("cor");
    try {
        // funcao criar ou editar
        if (idEmEdicao === null) {
            await criarNota({ titulo, corpo, cor });
        }
        else {
            await atualizarNota(idEmEdicao, { titulo, corpo, cor });
        }
        fecharModal();
        await carregarTela();
    }
    catch (erro) {
        alert(erro.message);
    }
}
form?.addEventListener("submit", handleSubmit);
carregarTela();
const btnMode = document.querySelector(".btn-mode");
function mudarTema() {
    if (!btnMode)
        return;
    const body = document.body;
    body.classList.toggle("dark-mode");
    if (body.classList.contains("dark-mode")) {
        btnMode.innerHTML = `<img src="./imgs/sol.svg" alt="mudar tema"/>`;
    }
    else {
        btnMode.innerHTML = `<img src="./imgs/lua.svg" alt="mudar tema"/>`;
    }
}
btnMode?.addEventListener("click", mudarTema);
const btnAbrirModal = document.querySelector(".novaNota");
const btnFecharModal = document.querySelector(".btn-fechar");
const modal = document.querySelector(".modal");
let idEmEdicao = null;
function abrirModal(nota) {
    form?.reset();
    idEmEdicao = nota?.id ?? null;
    document.getElementById("modal-titulo").textContent = nota
        ? "Editar nota"
        : "Crie uma nova nota";
    document.getElementById("texto-botao").textContent = nota
        ? "Salvar"
        : "Adicionar";
    if (nota) {
        document.getElementById("titulo").value = nota.titulo;
        document.getElementById("corpo").value =
            nota.corpo;
        const radio = document.querySelector(`input[name="cor"][value="${nota.cor}"]`);
        if (radio)
            radio.checked = true;
    }
    modal?.classList.add("ativo");
}
function fecharModal() {
    form?.reset();
    idEmEdicao = null;
    modal?.classList.remove("ativo");
}
btnAbrirModal?.addEventListener("click", () => abrirModal());
btnFecharModal?.addEventListener("click", fecharModal);
