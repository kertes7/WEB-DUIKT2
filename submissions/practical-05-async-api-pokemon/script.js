"use strict";

const loadUsersButton = document.getElementById("loadUsers");
const loadPokemonButton = document.getElementById("loadPokemon");
const usersOutput = document.getElementById("usersOutput");
const pokemonOutput = document.getElementById("pokemonOutput");
const usersStatus = document.getElementById("usersStatus");
const pokemonStatus = document.getElementById("pokemonStatus");

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }

  return response.json();
}

async function loadUsers() {
  usersStatus.textContent = "Завантаження...";

  try {
    const users = await fetchJson("https://jsonplaceholder.typicode.com/users");
    usersOutput.textContent = JSON.stringify(users, null, 2);
    usersStatus.textContent = `Отримано ${users.length} записів`;
    console.log("JSONPlaceholder users:", users);
  } catch (error) {
    usersOutput.textContent = `Помилка завантаження: ${error.message}`;
    usersStatus.textContent = "Помилка";
    console.error("Error while loading users:", error);
  }
}

function renderPokemon(pokemon) {
  const sprite = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;
  const types = pokemon.types.map((entry) => entry.type.name).join(", ");
  const stats = pokemon.stats.slice(0, 4);

  pokemonOutput.innerHTML = `
    <article class="pokemon-card">
      <img src="${sprite}" alt="${pokemon.name}">
      <div class="pokemon-meta">
        <h3>#${pokemon.id} ${pokemon.name.toUpperCase()}</h3>
        <p><strong>Типи:</strong> ${types}</p>
        <p><strong>Зріст:</strong> ${pokemon.height}</p>
        <p><strong>Вага:</strong> ${pokemon.weight}</p>
      </div>
      <div class="pokemon-stats">
        ${stats
          .map(
            (stat) => `
              <div class="stat-line">
                <span>${stat.stat.name}</span>
                <strong>${stat.base_stat}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
    </article>
  `;
}

async function loadPokemon() {
  const query = prompt("Введіть ім'я або ID покемона:");
  if (!query) {
    return;
  }

  pokemonStatus.textContent = "Пошук...";

  try {
    const pokemon = await fetchJson(`https://pokeapi.co/api/v2/pokemon/${query.trim().toLowerCase()}`);
    renderPokemon(pokemon);
    pokemonStatus.textContent = `Знайдено: ${pokemon.name}`;
    console.log("PokeAPI result:", pokemon);
  } catch (error) {
    pokemonOutput.innerHTML = `<p class="placeholder">Не вдалося знайти покемона. Деталі: ${error.message}</p>`;
    pokemonStatus.textContent = "Помилка";
    console.error("Error while loading pokemon:", error);
  }
}

loadUsersButton.addEventListener("click", loadUsers);
loadPokemonButton.addEventListener("click", loadPokemon);
