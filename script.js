// Base URL de l'API backend
const apiBaseUrl = "http://localhost:3000";

// État global pour suivre les chargements et sélections
const state = {
  isLoading: false,
  currentProvinceId: null,
  currentCommuneId: null,
  currentZoneId: null,
  lastSelection: null, // Pour stocker la dernière sélection complète
};

// Fonction pour charger les provinces depuis l'API
async function loadProvinces() {
  const select = document.getElementById("provinceSelect");
  if (state.isLoading) return;
  state.isLoading = true;
  try {
    const response = await fetch(`${apiBaseUrl}/provinces`);
    if (!response.ok)
      throw new Error("Échec de la connexion au serveur des provinces");
    const provinces = await response.json();
    select.innerHTML =
      '<option value="">-- Sélectionnez une province --</option>';
    if (provinces.length === 0) {
      select.innerHTML +=
        '<option value="" disabled>Aucune province disponible</option>';
    } else {
      provinces.forEach((prov) => {
        const option = document.createElement("option");
        option.value = prov.id_province;
        option.textContent = prov.nom_province;
        select.appendChild(option);
      });
    }
  } catch (error) {
    console.error("Erreur lors du chargement des provinces:", error);
    select.innerHTML =
      '<option value="" disabled>Erreur: Impossible de charger les provinces</option>';
  } finally {
    state.isLoading = false;
  }
}

// Fonction pour afficher ou cacher un groupe de sélection
function toggleGroup(groupId, show) {
  const group = document.getElementById(groupId);
  if (group) group.style.display = show ? "block" : "none";
}

// Fonction pour réinitialiser l'interface
function resetInterface(displayResult = false) {
  const groups = ["communeGroup", "zoneGroup", "collineGroup"];
  groups.forEach((groupId) => toggleGroup(groupId, false));
  document.getElementById("communeSelect").innerHTML =
    '<option value="">-- Sélectionnez une commune --</option>';
  document.getElementById("zoneSelect").innerHTML =
    '<option value="">-- Sélectionnez une zone --</option>';
  document.getElementById("collineSelect").innerHTML =
    '<option value="">-- Sélectionnez une colline --</option>';
  if (!displayResult) {
    document.getElementById("result").innerHTML = "";
    state.lastSelection = null;
  }
  state.currentCommuneId = null;
  state.currentZoneId = null;
  // Réinitialise la province à l'option par défaut uniquement si displayResult est true
  if (displayResult) {
    document.getElementById("provinceSelect").value = "";
  }
}

// Écouteur pour le changement de province
document
  .getElementById("provinceSelect")
  .addEventListener("change", async (event) => {
    const provinceId = event.target.value;
    if (state.isLoading) return;
    state.isLoading = true;
    state.currentProvinceId = provinceId;
    resetInterface(); // Réinitialise sans effacer la phrase initialement
    toggleGroup("communeGroup", !!provinceId);

    if (provinceId) {
      try {
        const response = await fetch(`${apiBaseUrl}/communes/${provinceId}`);
        if (!response.ok)
          throw new Error("Échec de la connexion au serveur des communes");
        const communes = await response.json();
        const select = document.getElementById("communeSelect");
        select.innerHTML =
          '<option value="">-- Sélectionnez une commune --</option>';
        if (communes.length === 0) {
          select.innerHTML +=
            '<option value="" disabled>Aucune commune disponible</option>';
        } else {
          communes.forEach((commune) => {
            const option = document.createElement("option");
            option.value = commune.id_commune;
            option.textContent = commune.nom_commune;
            select.appendChild(option);
          });
        }
      } catch (error) {
        console.error("Erreur lors du chargement des communes:", error);
        document.getElementById("communeSelect").innerHTML =
          '<option value="" disabled>Erreur: Impossible de charger les communes</option>';
      }
    }
    state.isLoading = false;
  });

// Écouteur pour le changement de commune
document
  .getElementById("communeSelect")
  .addEventListener("change", async (event) => {
    const communeId = event.target.value;
    if (state.isLoading) return;
    state.isLoading = true;
    state.currentCommuneId = communeId;
    toggleGroup("zoneGroup", !!communeId);
    document.getElementById("collineSelect").innerHTML =
      '<option value="">-- Sélectionnez une colline --</option>';
    toggleGroup("collineGroup", false);
    document.getElementById("result").innerHTML = "";
    if (communeId) {
      try {
        const response = await fetch(`${apiBaseUrl}/zones/${communeId}`);
        if (!response.ok)
          throw new Error("Échec de la connexion au serveur des zones");
        const zones = await response.json();
        const select = document.getElementById("zoneSelect");
        select.innerHTML =
          '<option value="">-- Sélectionnez une zone --</option>';
        if (zones.length === 0) {
          select.innerHTML +=
            '<option value="" disabled>Aucune zone disponible</option>';
        } else {
          zones.forEach((zone) => {
            const option = document.createElement("option");
            option.value = zone.id_zone;
            option.textContent = zone.nom_zone;
            select.appendChild(option);
          });
        }
      } catch (error) {
        console.error("Erreur lors du chargement des zones:", error);
        document.getElementById("zoneSelect").innerHTML =
          '<option value="" disabled>Erreur: Impossible de charger les zones</option>';
      }
    }
    state.isLoading = false;
  });

// Écouteur pour le changement de zone
document
  .getElementById("zoneSelect")
  .addEventListener("change", async (event) => {
    const zoneId = event.target.value;
    if (state.isLoading) return;
    state.isLoading = true;
    state.currentZoneId = zoneId;
    toggleGroup("collineGroup", !!zoneId);
    document.getElementById("result").innerHTML = "";
    if (zoneId) {
      try {
        const response = await fetch(`${apiBaseUrl}/collines/${zoneId}`);
        if (!response.ok)
          throw new Error("Échec de la connexion au serveur des collines");
        const collines = await response.json();
        const select = document.getElementById("collineSelect");
        select.innerHTML =
          '<option value="">-- Sélectionnez une colline --</option>';
        if (collines.length === 0) {
          select.innerHTML +=
            '<option value="" disabled>Aucune colline disponible</option>';
        } else {
          collines.forEach((colline) => {
            const option = document.createElement("option");
            option.value = colline.id_colline;
            option.textContent = colline.nom_colline;
            select.appendChild(option);
          });
        }
      } catch (error) {
        console.error("Erreur lors du chargement des collines:", error);
        document.getElementById("collineSelect").innerHTML =
          '<option value="" disabled>Erreur: Impossible de charger les collines</option>';
      }
    }
    state.isLoading = false;
  });

// Écouteur pour le changement de colline
document.getElementById("collineSelect").addEventListener("change", (event) => {
  const collineName = event.target.options[event.target.selectedIndex].text;
  const zoneName =
    document.getElementById("zoneSelect").options[
      document.getElementById("zoneSelect").selectedIndex
    ].text;
  const communeName =
    document.getElementById("communeSelect").options[
      document.getElementById("communeSelect").selectedIndex
    ].text;
  const provinceName =
    document.getElementById("provinceSelect").options[
      document.getElementById("provinceSelect").selectedIndex
    ].text;

  if (collineName && zoneName && communeName && provinceName) {
    state.lastSelection = {
      province: provinceName,
      commune: communeName,
      colline: collineName,
      zone: zoneName,
    };
    // Ne pas afficher la phrase immédiatement
    setTimeout(() => {
      resetInterface(true); // Retourne à l'état initial avec la phrase
      if (state.lastSelection) {
        document.getElementById(
          "result"
        ).innerHTML = `Vous avez choisi la province <strong>${state.lastSelection.province}</strong>, la commune <strong>${state.lastSelection.commune}</strong>, la colline <strong>${state.lastSelection.colline}</strong> de la zone <strong>${state.lastSelection.zone}</strong>.`;
      }
    }, 1000);
  }
});

// Chargement initial des provinces au démarrage de la page
document.addEventListener("DOMContentLoaded", loadProvinces);
