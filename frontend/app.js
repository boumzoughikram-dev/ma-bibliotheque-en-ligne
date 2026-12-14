const API = "http://127.0.0.1:8000/api/livres";
const HEADERS = { "Accept": "application/json", "Content-Type": "application/json" };

const tbody = document.getElementById("tableLivres");
const form = document.getElementById("livreForm");
const alerte = document.getElementById("alerte");

function afficherMessage(texte, type = "success") {
  alerte.innerHTML = `<div class="alert alert-${type} alert-dismissible">${texte}
    <button class="btn-close" data-bs-dismiss="alert"></button></div>`;
  setTimeout(() => (alerte.innerHTML = ""), 5000);
}

function formaterErreurs(data) {
  if (data.errors) return Object.values(data.errors).flat().join("<br>");
  return data.message || "Erreur inconnue";
}

async function chargerLivres() {
  try {
    const res = await fetch(API, { headers: HEADERS });
    const json = await res.json();
    tbody.innerHTML = "";
    json.data.forEach(l => {
      tbody.innerHTML += `
        <tr>
          <td>${l.id}</td><td>${l.titre}</td><td>${l.auteur}</td>
          <td>${l.prix.toFixed(2)}</td><td>${l.quantite}</td>
          <td>
            <button class="btn btn-sm btn-warning" onclick="editerLivre(${l.id})">Modifier</button>
            <button class="btn btn-sm btn-danger" onclick="supprimerLivre(${l.id})">Supprimer</button>
          </td>
        </tr>`;
    });
  } catch (e) {
    afficherMessage("Impossible de contacter l'API.", "danger");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("livreId").value;
  const body = {
    titre: document.getElementById("titre").value,
    auteur: document.getElementById("auteur").value,
    prix: document.getElementById("prix").value,
    quantite: document.getElementById("quantite").value,
  };

  const res = await fetch(id ? `${API}/${id}` : API, {
    method: id ? "PUT" : "POST",
    headers: HEADERS,
    body: JSON.stringify(body),
  });
  const data = await res.json();

  if (res.ok) {
    afficherMessage(id ? "Livre modifié avec succès." : "Livre ajouté avec succès.");
    reinitialiserFormulaire();
    chargerLivres();
  } else {
    afficherMessage(formaterErreurs(data), "danger");
  }
});

async function editerLivre(id) {
  const res = await fetch(`${API}/${id}`, { headers: HEADERS });
  const l = (await res.json()).data;
  document.getElementById("livreId").value = l.id;
  document.getElementById("titre").value = l.titre;
  document.getElementById("auteur").value = l.auteur;
  document.getElementById("prix").value = l.prix;
  document.getElementById("quantite").value = l.quantite;
  document.getElementById("formTitre").textContent = "Modifier le livre #" + l.id;
}

async function supprimerLivre(id) {
  if (!confirm("Voulez-vous vraiment supprimer ce livre ?")) return;
  const res = await fetch(`${API}/${id}`, { method: "DELETE", headers: HEADERS });
  const data = await res.json();
  if (res.ok) {
    afficherMessage(data.message);
    chargerLivres();
  } else {
    afficherMessage(data.message, "danger");
  }
}

function reinitialiserFormulaire() {
  form.reset();
  document.getElementById("livreId").value = "";
  document.getElementById("formTitre").textContent = "Ajouter un livre";
}
document.getElementById("annuler").addEventListener("click", reinitialiserFormulaire);

chargerLivres();