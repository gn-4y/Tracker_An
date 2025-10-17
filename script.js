let mangas = [];

function sauvegarder() {
  localStorage.setItem("mangas", JSON.stringify(mangas));
}

function charger() {
  const data = localStorage.getItem("mangas");
  if (data) mangas = JSON.parse(data);
  afficher();
}

function ajouterManga() {
  const titre = document.getElementById("titre").value.trim();
  const chapitre = document.getElementById("chapitre").value;
  const termine = document.getElementById("termine").checked;

  if (titre === "" || chapitre === "") return alert("Remplis tous les champs !");

  mangas.push({ titre, chapitre, termine });
  sauvegarder();
  afficher();
  document.getElementById("titre").value = "";
  document.getElementById("chapitre").value = "";
  document.getElementById("termine").checked = false;
}

function supprimerManga(index) {
  mangas.splice(index, 1);
  sauvegarder();
  afficher();
}

function modifierManga(index) {
  const manga = mangas[index];
  const nouveauChapitre = prompt("New chapter watch :", manga.chapitre);
  const estTermine = confirm("Is this manga finished ?");
  if (nouveauChapitre !== null) {
    mangas[index].chapitre = nouveauChapitre;
    mangas[index].termine = estTermine;
    sauvegarder();
    afficher();
  }
}

function afficher() {
  const tbody = document.getElementById("liste-mangas");
  tbody.innerHTML = "";

  mangas.forEach((manga, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${manga.titre}</td>
      <td>${manga.chapitre}</td>
      <td>${manga.termine ? "✅" : "❌"}</td>
      <td class="actions">
        <button class="edit" onclick="modifierManga(${index})">Modify</button>
        <button onclick="supprimerManga(${index})">Delete</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

charger();

