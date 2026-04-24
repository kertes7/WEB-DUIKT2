"use strict";

const runSurveyButton = document.getElementById("runSurvey");
const showExamplesButton = document.getElementById("showExamples");
const surveyResult = document.getElementById("surveyResult");
const typeExamples = document.getElementById("typeExamples");

const typeSamples = [
  { label: "number", value: 42 },
  { label: "string", value: "JavaScript" },
  { label: "boolean", value: true },
  { label: "null", value: null },
  { label: "undefined", value: undefined },
  { label: "object", value: { topic: "types" } },
  { label: "symbol", value: Symbol("id") },
  { label: "bigint", value: 9007199254740993n },
];

function formatValue(value) {
  if (typeof value === "string") {
    return `"${value}"`;
  }

  if (typeof value === "symbol") {
    return value.toString();
  }

  if (typeof value === "bigint") {
    return value.toString();
  }

  if (value === undefined) {
    return "undefined";
  }

  if (value === null) {
    return "null";
  }

  return JSON.stringify(value);
}

function renderTypeExamples() {
  typeExamples.innerHTML = "";

  typeSamples.forEach((sample) => {
    const card = document.createElement("article");
    card.className = "type-card";

    card.innerHTML = `
      <span class="type-card__label">${sample.label}</span>
      <p><strong>Значення:</strong> <code>${formatValue(sample.value)}</code></p>
      <p><strong>typeof:</strong> <code>${typeof sample.value}</code></p>
    `;

    typeExamples.appendChild(card);
  });
}

function askValue(message) {
  const value = prompt(message);
  return value === null ? null : value.trim();
}

function renderSurvey(data) {
  surveyResult.className = "state-card";
  surveyResult.innerHTML = `
    <div class="survey-grid">
      <div class="survey-item"><strong>Ім'я</strong><span>${data.name}</span></div>
      <div class="survey-item"><strong>Вік</strong><span>${data.age} (<code>${typeof data.age}</code>)</span></div>
      <div class="survey-item"><strong>Місто</strong><span>${data.city}</span></div>
      <div class="survey-item"><strong>Улюблений колір</strong><span>${data.favoriteColor}</span></div>
      <div class="survey-item"><strong>Працює</strong><span>${data.isWorking ? "Так" : "Ні"} (<code>${typeof data.isWorking}</code>)</span></div>
      <div class="survey-item"><strong>Повнолітній</strong><span>${data.isAdult ? "Так" : "Ні"}</span></div>
    </div>
  `;
}

function runSurvey() {
  const name = askValue("Введіть ваше ім'я:");
  if (!name) {
    return;
  }

  const ageInput = askValue("Введіть ваш вік:");
  if (ageInput === null) {
    return;
  }

  const age = Number(ageInput);
  const city = askValue("Введіть ваше місто:");
  if (!city) {
    return;
  }

  const favoriteColor = askValue("Ваш улюблений колір:");
  if (!favoriteColor) {
    return;
  }

  const isWorking = confirm("Ви зараз працюєте?");
  const isAdult = Number.isFinite(age) && age >= 18;

  const surveyData = {
    name,
    age,
    city,
    favoriteColor,
    isWorking,
    isAdult,
  };

  console.log("Практична робота №1 — результат анкети:", surveyData);
  renderSurvey(surveyData);

  const message = `
Ім'я: ${name}
Вік: ${age}
Місто: ${city}
Улюблений колір: ${favoriteColor}
Повнолітній: ${isAdult ? "Так" : "Ні"}
  `.trim();

  alert(message);
}

runSurveyButton.addEventListener("click", runSurvey);
showExamplesButton.addEventListener("click", renderTypeExamples);

renderTypeExamples();
