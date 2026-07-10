const API_URL = "http://localhost:3000/api/veiculos";

document.addEventListener("DOMContentLoaded", () => {
  fetchVeiculos();
});

async function fetchVeiculos() {
  try {
    const response = await fetch(API_URL);
    const veiculos = await response.json();
    renderVeiculos(veiculos);
  } catch (error) {
    console.error("Erro ao buscar veículos:", error);
    alert("Erro ao carregar veículos.");
  }
}

function renderVeiculos(veiculos) {
  const tableBody = document.getElementById("veiculosTableBody");
  tableBody.innerHTML = "";
  veiculos.forEach((veiculo) => {
    const row = tableBody.insertRow();
    row.innerHTML = `
            <td>${veiculo.id}</td>
            <td>${veiculo.marca}</td>
            <td>${veiculo.modelo}</td>
            <td>${veiculo.ano}</td>
            <td>${veiculo.placa}</td>
            <td>${veiculo.chassi}</td>
            <td>${veiculo.cor || "N/A"}</td>
            <td>${veiculo.quilometragem}</td>
            <td>${veiculo.status}</td>
            <td>${new Date(veiculo.data_aquisicao).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-sm btn-warning edit-btn" data-id="${veiculo.id}">Editar</button>
                <button class="btn btn-sm btn-danger delete-btn" data-id="${veiculo.id}">Excluir</button>
            </td>
        `;
  });
  attachEventListeners();
}

function attachEventListeners() {
  document.querySelectorAll(".edit-btn").forEach((button) => {
    button.addEventListener("click", (e) => openEditModal(e.target.dataset.id));
  });
  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", (e) => openDeleteConfirmModal(e.target.dataset.id));
  });
}

function openAddModal() {
  document.getElementById("veiculoForm").reset();
  document.getElementById("veiculoId").value = "";
  document.getElementById("veiculoModalLabel").textContent = "Adicionar Veículo";
  const veiculoModal = new bootstrap.Modal(document.getElementById("veiculoModal"));
  veiculoModal.show();
}

async function openEditModal(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const veiculo = await response.json();
    if (veiculo) {
      document.getElementById("veiculoId").value = veiculo.id;
      document.getElementById("marca").value = veiculo.marca;
      document.getElementById("modelo").value = veiculo.modelo;
      document.getElementById("ano").value = veiculo.ano;
      document.getElementById("placa").value = veiculo.placa;
      document.getElementById("chassi").value = veiculo.chassi;
      document.getElementById("cor").value = veiculo.cor;
      document.getElementById("quilometragem").value = veiculo.quilometragem;
      document.getElementById("status").value = veiculo.status;
      document.getElementById("data_aquisicao").value = veiculo.data_aquisicao.split("T")[0];
      document.getElementById("veiculoModalLabel").textContent = "Editar Veículo";
      const veiculoModal = new bootstrap.Modal(document.getElementById("veiculoModal"));
      veiculoModal.show();
    }
  } catch (error) {
    console.error("Erro ao carregar veículo para edição:", error);
    alert("Erro ao carregar dados do veículo.");
  }
}

document.getElementById("veiculoForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("veiculoId").value;
  const veiculo = {
    marca: document.getElementById("marca").value,
    modelo: document.getElementById("modelo").value,
    ano: parseInt(document.getElementById("ano").value),
    placa: document.getElementById("placa").value,
    chassi: document.getElementById("chassi").value,
    cor: document.getElementById("cor").value,
    quilometragem: parseInt(document.getElementById("quilometragem").value),
    status: document.getElementById("status").value,
    data_aquisicao: document.getElementById("data_aquisicao").value,
  };

  try {
    let response;
    if (id) {
      // Editar
      response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(veiculo),
      });
    } else {
      // Adicionar
      response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(veiculo),
      });
    }

    if (response.ok) {
      alert(`Veículo ${id ? "atualizado" : "adicionado"} com sucesso!`);
      bootstrap.Modal.getInstance(document.getElementById("veiculoModal")).hide();
      fetchVeiculos();
    } else {
      const errorData = await response.json();
      alert(`Erro: ${errorData.message || "Ocorreu um erro."}`);
    }
  } catch (error) {
    console.error("Erro ao salvar veículo:", error);
    alert("Erro ao salvar veículo.");
  }
});

let veiculoToDeleteId = null;
function openDeleteConfirmModal(id) {
  veiculoToDeleteId = id;
  const deleteModal = new bootstrap.Modal(document.getElementById("deleteConfirmModal"));
  deleteModal.show();
}

document.getElementById("confirmDeleteBtn").addEventListener("click", async () => {
  if (veiculoToDeleteId) {
    try {
      const response = await fetch(`${API_URL}/${veiculoToDeleteId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Veículo excluído com sucesso!");
        bootstrap.Modal.getInstance(document.getElementById("deleteConfirmModal")).hide();
        fetchVeiculos();
      } else {
        const errorData = await response.json();
        alert(`Erro: ${errorData.message || "Ocorreu um erro."}`);
      }
    } catch (error) {
      console.error("Erro ao excluir veículo:", error);
      alert("Erro ao excluir veículo.");
    }
  }
});
