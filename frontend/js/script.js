const API_URL = "/api/clientes";

const formCliente = document.getElementById("formCliente");
const clienteId = document.getElementById("clienteId");
const nome = document.getElementById("nome");
const email = document.getElementById("email");

const tabelaClientes = document.getElementById("tabelaClientes");

const tituloFormulario = document.getElementById("tituloFormulario");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

const mensagem = document.getElementById("mensagem");

async function listarClientes() {

    try {

        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar clientes.");
        }

        const clientes = await resposta.json();

        tabelaClientes.innerHTML = "";

        if (clientes.length === 0) {

            tabelaClientes.innerHTML = `
                <tr>
                    <td colspan="4" class="vazio">
                        Nenhum cliente cadastrado.
                    </td>
                </tr>
            `;

            return;
        }

        clientes.forEach(cliente => {

            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${cliente.id}</td>

                <td>${cliente.nome}</td>

                <td>${cliente.email}</td>

                <td>

                    <button
                        class="btn-editar"
                        onclick="editarCliente(${cliente.id}, '${cliente.nome.replace(/'/g, "\\'")}', '${cliente.email.replace(/'/g, "\\'")}')"
                    >
                        Editar
                    </button>

                    <button
                        class="btn-excluir"
                        onclick="excluirCliente(${cliente.id})"
                    >
                        Excluir
                    </button>

                </td>
            `;

            tabelaClientes.appendChild(linha);
        });

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            "Não foi possível carregar os clientes.",
            "erro"
        );
    }
}

formCliente.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    const dados = {
        nome: nome.value,
        email: email.value
    };

    const id = clienteId.value;

    try {

        let resposta;

        // UPDATE
        if (id) {

            resposta = await fetch(`${API_URL}/${id}`, {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(dados)
            });

        }

        // CREATE
        else {

            resposta = await fetch(API_URL, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(dados)
            });

        }

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem);
        }

        mostrarMensagem(
            resultado.mensagem,
            "sucesso"
        );

        limparFormulario();

        listarClientes();

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            erro.message || "Erro ao salvar cliente.",
            "erro"
        );
    }
});

function editarCliente(id, nomeCliente, emailCliente) {

    clienteId.value = id;
    nome.value = nomeCliente;
    email.value = emailCliente;

    tituloFormulario.textContent = "Editar Cliente";

    btnSalvar.textContent = "Salvar Alterações";

    btnCancelar.hidden = false;

    nome.focus();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function excluirCliente(id) {

    const confirmar = confirm(
        "Tem certeza que deseja excluir este cliente?"
    );

    if (!confirmar) {
        return;
    }

    try {

        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem);
        }

        mostrarMensagem(
            resultado.mensagem,
            "sucesso"
        );

        listarClientes();

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            erro.message || "Erro ao excluir cliente.",
            "erro"
        );
    }
}

function cancelarEdicao() {

    limparFormulario();

}

function limparFormulario() {

    formCliente.reset();

    clienteId.value = "";

    tituloFormulario.textContent = "Cadastrar Cliente";

    btnSalvar.textContent = "Cadastrar Cliente";

    btnCancelar.hidden = true;
}

function mostrarMensagem(texto, tipo) {

    mensagem.textContent = texto;

    mensagem.className = tipo;

    setTimeout(() => {
        mensagem.textContent = "";
        mensagem.className = "";
    }, 3000);
}

listarClientes();
