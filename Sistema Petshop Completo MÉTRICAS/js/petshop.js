// ==============================
// FUNÇÃO PRINCIPAL DO SISTEMA
// ==============================
// Essa função é chamada quando o usuário clica no botão "Cadastrar"
function cadastrarPet() {

  // ==============================
  // 1) PEGAR DADOS DIGITADOS
  // ==============================

  let nomePet = document.getElementById("nome").value;
  let especiePet = document.getElementById("especie").value;

  let opcaoSexo = document.querySelector('input[name="sexo"]:checked');
  let servicosSelecionados = document.querySelectorAll(".serv:checked");
  let data = document.getElementById("data").value;

  // ==============================
  // 🛑 VALIDAÇÕES
  // ==============================

  if (nomePet.trim() === "") {
    mostrarErro("Digite o nome do animal!");
    return;
  }

  if (!opcaoSexo) {
    mostrarErro("Selecione o sexo do pet!");
    alert("Selecione o sexo do pet!");
    return;
  }

  if (servicosSelecionados.length === 0) {
    mostrarErro("Selecione pelo menos um serviço!");
    alert("Selecione pelo menos um serviço!");
    return;
  }

  if (data === "") {
    mostrarErro("Selecione a data!");
    return;
  }

  // ==============================
  // CONTINUA NORMAL
  // ==============================

  let sexoPet = opcaoSexo.value;

  let listaServicos = "";
  for (let cont = 0; cont < servicosSelecionados.length; cont++) {
    listaServicos += servicosSelecionados[cont].value + " ";
  }

  // ==============================
  // OBJETO PET
  // ==============================

  let pet = {
    nome: nomePet,
    especie: especiePet,
    sexo: sexoPet,
    servicos: listaServicos,
    data: data
  };

  // ==============================
  // LISTA (CRUD)
  // ==============================

  let lista = JSON.parse(localStorage.getItem("pets")) || [];

  let editando = localStorage.getItem("petEditando");

  if (editando !== null) {
    lista[editando] = pet;
    localStorage.removeItem("petEditando");
  } else {
    lista.push(pet);
  }

  localStorage.setItem("pets", JSON.stringify(lista));

  // ==============================
  // COMPATIBILIDADE COM COMPROVANTE
  // ==============================

  localStorage.setItem("nomePet", nomePet);
  localStorage.setItem("especiePet", especiePet);
  localStorage.setItem("sexoPet", sexoPet);
  localStorage.setItem("listaServicos", listaServicos);

  // ==============================
  // REDIRECIONAMENTO
  // ==============================

  window.location.href = "comprovante.html";
}

//
// ===================================================
// ❗ MOSTRAR ERRO
// ===================================================
function mostrarErro(msg) {

  let area = document.getElementById("resultado");

  if (area) {
    area.innerHTML = `
    <div style="background:#ffebee;color:#c62828;padding:10px;border-radius:5px;font-weight:bold;">
      ⚠️ ${msg}
    </div>`;
  }
}

//
// ===================================================
// LISTAR + DASHBOARD
// ===================================================
function carregarLista() {

  let lista = JSON.parse(localStorage.getItem("pets")) || [];

  let html = "";
  let dash = "";

  if (lista.length === 0) {
    html = "<div class='erro'>Nenhum pet cadastrado.</div>";
  } else {

    let total = lista.length;
    let cachorros = lista.filter(p => p.especie === "Cachorro").length;
    let gatos = lista.filter(p => p.especie === "Gato").length;

    dash = `<div class="comprovante">
    <strong>Total:</strong> ${total} | 🐶 ${cachorros} | 🐱 ${gatos}
    </div><br>`;

    html += "<table class='tabela-horario'>";
    html += "<tr><th>Nome</th><th>Espécie</th><th>Sexo</th><th>Ações</th></tr>";

    lista.forEach((pet, index) => {
      html += `
      <tr>
        <td>${pet.nome}</td>
        <td>${pet.especie}</td>
        <td>${pet.sexo}</td>
        <td>
          <button onclick="editarPet(${index})">Editar</button>
          <button onclick="excluirPet(${index})">Excluir</button>
        </td>
      </tr>`;
    });

    html += "</table>";
  }

  document.getElementById("lista").innerHTML = html;
  document.getElementById("dashboard").innerHTML = dash;
}

//
// ===================================================
// FILTRO
// ===================================================
function filtrar() {

  let busca = document.getElementById("busca").value.toLowerCase();
  let filtro = document.getElementById("filtro").value;

  let lista = JSON.parse(localStorage.getItem("pets")) || [];

  let filtrados = lista.filter(p =>
    p.nome.toLowerCase().includes(busca) &&
    (filtro === "" || p.especie === filtro)
  );

  mostrarListaFiltrada(filtrados);
}

//
// ===================================================
// MOSTRAR FILTRADOS
// ===================================================
function mostrarListaFiltrada(lista) {

  let html = "";

  if (lista.length === 0) {
    html = "<div class='erro'>Nenhum resultado.</div>";
  } else {

    html += "<table class='tabela-horario'>";
    html += "<tr><th>Nome</th><th>Espécie</th><th>Sexo</th><th>Ações</th></tr>";

    lista.forEach((pet, index) => {
      html += `
      <tr>
        <td>${pet.nome}</td>
        <td>${pet.especie}</td>
        <td>${pet.sexo}</td>
        <td>
          <button onclick="editarPet(${index})">Editar</button>
          <button onclick="excluirPet(${index})">Excluir</button>
        </td>
      </tr>`;
    });

    html += "</table>";
  }

  document.getElementById("lista").innerHTML = html;
}

//
// ===================================================
// EXCLUIR
// ===================================================
function excluirPet(indice) {

  let lista = JSON.parse(localStorage.getItem("pets")) || [];
  lista.splice(indice, 1);
  localStorage.setItem("pets", JSON.stringify(lista));
  location.reload();
}

//
// ===================================================
// EDITAR
// ===================================================
function editarPet(indice) {

  localStorage.setItem("petEditando", indice);
  window.location.href = "cadastro_animais.html";
}

//
// ===================================================
// CARREGAR PARA EDIÇÃO
// ===================================================
window.onload = function () {

  let indice = localStorage.getItem("petEditando");

  if (indice !== null) {

    let lista = JSON.parse(localStorage.getItem("pets"));
    let pet = lista[indice];

    document.getElementById("nome").value = pet.nome;
    document.getElementById("especie").value = pet.especie;

    document.querySelector(`input[value="${pet.sexo}"]`).checked = true;

    let servicos = pet.servicos.split(" ");

    document.querySelectorAll(".serv").forEach(s => {
      if (servicos.includes(s.value)) {
        s.checked = true;
      }
    });

    document.getElementById("data").value = pet.data;
  }
};

// ==============================
// 📊 IR PARA MÉTRICA
// ==============================
// Apenas redireciona para a página de gráfico
// (os dados já estão salvos no localStorage)
function irParaMetrica() {
    window.location.href = "metrica_barra.html";
}