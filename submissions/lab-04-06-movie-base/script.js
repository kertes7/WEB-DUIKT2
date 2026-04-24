"use strict";

const API_URL = "https://api.tvmaze.com/shows";

const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const sortSelect = document.getElementById("sortSelect");
const reloadDataButton = document.getElementById("reloadData");
const moviesGrid = document.getElementById("moviesGrid");
const status = document.getElementById("status");

let allShows = [];

function sanitizeSummary(summary) {
  return (summary || "Опис відсутній.").replace(/<[^>]+>/g, "").trim();
}

function createFallbackPoster(name) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
      <rect width="300" height="400" rx="32" fill="#5a4ff3" />
      <circle cx="220" cy="90" r="46" fill="rgba(255,255,255,0.22)" />
      <text x="28" y="210" font-size="34" font-family="Verdana" font-weight="700" fill="white">${name.slice(0, 12)}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

async function loadShows() {
  status.textContent = "Завантаження...";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const shows = await response.json();
    allShows = shows.slice(0, 80);
    buildGenreOptions();
    renderShows();
    status.textContent = `Завантажено ${allShows.length} серіалів`;
    console.log("TV Maze data:", allShows);
  } catch (error) {
    status.textContent = "Помилка";
    moviesGrid.innerHTML = `<div class="empty-state">Не вдалося завантажити дані: ${error.message}</div>`;
    console.error("Помилка завантаження TV Maze:", error);
  }
}

function buildGenreOptions() {
  const genres = new Set();
  allShows.forEach((show) => {
    show.genres.forEach((genre) => genres.add(genre));
  });

  genreFilter.innerHTML = '<option value="all">Усі жанри</option>';
  Array.from(genres)
    .sort((first, second) => first.localeCompare(second, "uk"))
    .forEach((genre) => {
      const option = document.createElement("option");
      option.value = genre;
      option.textContent = genre;
      genreFilter.appendChild(option);
    });
}

function getFilteredShows() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreFilter.value;
  const sortMode = sortSelect.value;

  const filtered = allShows.filter((show) => {
    const matchesTitle = show.name.toLowerCase().includes(query);
    const matchesGenre = selectedGenre === "all" || show.genres.includes(selectedGenre);
    return matchesTitle && matchesGenre;
  });

  filtered.sort((first, second) => {
    if (sortMode === "rating") {
      return (second.rating.average || 0) - (first.rating.average || 0);
    }

    if (sortMode === "year") {
      return Number(second.premiered?.slice(0, 4) || 0) - Number(first.premiered?.slice(0, 4) || 0);
    }

    return first.name.localeCompare(second.name, "uk");
  });

  return filtered;
}

function renderShows() {
  const filteredShows = getFilteredShows();
  moviesGrid.innerHTML = "";

  if (!filteredShows.length) {
    moviesGrid.innerHTML = '<div class="empty-state">Нічого не знайдено. Спробуйте змінити параметри пошуку.</div>';
    status.textContent = "0 результатів";
    return;
  }

  filteredShows.forEach((show) => {
    const { name, genres, rating, premiered, summary, image } = show;

    const card = document.createElement("article");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${image?.medium || createFallbackPoster(name)}" alt="${name}">
      <h3>${name}</h3>
      <p><strong>Рейтинг:</strong> ${rating.average || "Немає даних"}</p>
      <p><strong>Прем'єра:</strong> ${premiered || "Невідомо"}</p>
      <p>${sanitizeSummary(summary).slice(0, 170)}...</p>
      <div class="chips">
        ${genres.map((genre) => `<span class="chip">${genre}</span>`).join("")}
      </div>
    `;
    moviesGrid.appendChild(card);
  });

  status.textContent = `${filteredShows.length} результатів`;
}

searchInput.addEventListener("input", renderShows);
genreFilter.addEventListener("change", renderShows);
sortSelect.addEventListener("change", renderShows);
reloadDataButton.addEventListener("click", loadShows);

loadShows();
