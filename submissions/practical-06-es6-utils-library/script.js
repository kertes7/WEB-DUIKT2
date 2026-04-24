"use strict";

import { greet, add, multiply, sumAll, createSummary } from "./utils.js";
import { user, baseNumbers, tools } from "./data.js";

const app = document.getElementById("app");
const rerenderButton = document.getElementById("rerender");

function renderCard(title, details) {
  const card = document.createElement("article");
  card.className = "result-card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const content = document.createElement("p");
  content.innerHTML = details;

  card.append(heading, content);
  return card;
}

function renderDemo() {
  app.innerHTML = "";

  console.clear();
  console.log("Модульний код підключено!");
  console.log(greet("Студент"));
  console.log("10 + 5 =", add(10, 5));
  console.log("10 * 5 =", multiply(10, 5));

  const { name, age, profession, city } = user;
  const profileInfo = `Користувач: <code>${name}</code>, вік: <code>${age}</code>, професія: <code>${profession}</code>, місто: <code>${city}</code>`;

  const mergedNumbers = [...baseNumbers, 8, 13];
  const total = sumAll(...mergedNumbers);
  const summary = createSummary("Бібліотека утиліт", `Використано ${tools.length} інструменти.`);
  const projectName = "Utility Hub";
  const projectMeta = { projectName, city, owner: name };

  const cards = [
    renderCard("Import / Export", `${greet(name)} <br> <code>add(10, 5)</code> = ${add(10, 5)} <br> <code>multiply(10, 5)</code> = ${multiply(10, 5)}`),
    renderCard("Деструктуризація", profileInfo),
    renderCard("Spread / Rest", `Новий масив: <code>[${mergedNumbers.join(", ")}]</code><br>Сума через rest: <code>${total}</code>`),
    renderCard("Template Strings", `Опис проєкту: <code>${summary.title}</code><br>${summary.details}<br>Створено о: <code>${summary.createdAt}</code>`),
    renderCard("Enhanced Object Literals", `Об'єкт створено коротким записом:<br><code>${JSON.stringify(projectMeta)}</code>`),
  ];

  cards.forEach((card) => app.appendChild(card));
}

rerenderButton.addEventListener("click", renderDemo);

renderDemo();
