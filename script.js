const BASE_URL = "https://crudcrud.com/api/5bc5c75eb3a3435fa619f07494b0b142/clientes";

const form = document.getElementById("cliente-form");
const lista = document.getElementById("lista-clientes");

// Carregar lista ao abrir
window.onload = function () {
  buscarClientes();
};

// POST - criar cliente
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: nome, email: email })
  })
    .then(function () {
      form.reset();
      buscarClientes();
    })
    .catch(function (erro) {
      console.log("Erro ao salvar:", erro);
    });
});

// GET - listar clientes
function buscarClientes() {
  fetch(BASE_URL)
    .then(function (res) {
      return res.json();
    })
    .then(function (clientes) {
      renderizar(clientes);
    })
    .catch(function (erro) {
      console.log("Erro ao buscar:", erro);
    });
}

// mostrar na tela
function renderizar(clientes) {
  lista.innerHTML = "";

  clientes.forEach(function (c) {
    const li = document.createElement("li");

    li.innerHTML = `
      ${c.nome} - ${c.email}
      <button onclick="excluirCliente('${c._id}')">Excluir</button>
    `;

    lista.appendChild(li);
  });
}

// DELETE - excluir cliente
function excluirCliente(id) {
  fetch(BASE_URL + "/" + id, {
    method: "DELETE"
  })
    .then(function () {
      buscarClientes();
    })
    .catch(function (erro) {
      console.log("Erro ao excluir:", erro);
    });
}
