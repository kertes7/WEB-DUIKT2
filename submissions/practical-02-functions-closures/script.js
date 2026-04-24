"use strict";

const runDemoButton = document.getElementById("runDemo");
const runSurveyButton = document.getElementById("runSurvey");
const runConverterButton = document.getElementById("runConverter");
const incrementCounterButton = document.getElementById("incrementCounter");
const counterValue = document.getElementById("counterValue");
const logOutput = document.getElementById("logOutput");

function log(message) {
  logOutput.textContent += `${message}\n`;
  console.log(message);
}

function clearLog() {
  logOutput.textContent = "";
}

function greet() {
  log("greet(): Привіт, світ!");
}

const multiply = function (a, b) {
  return a * b;
};

const divide = (a, b) => a / b;

function square(x) {
  return x * x;
}

function createCounter() {
  let count = 0;

  return function () {
    count += 1;
    return count;
  };
}

const counter = createCounter();

const person = {
  name: "Олена",
  sayHello() {
    return `Привіт, мене звуть ${this.name}`;
  },
};

function add(a) {
  return function (b) {
    return a + b;
  };
}

const addTen = add(10);

function createLinearConverter(multiplier) {
  return function (offset) {
    return function (value) {
      return value * multiplier + offset;
    };
  };
}

const convertCtoF = createLinearConverter(9 / 5)(32);
const convertFtoC = createLinearConverter(5 / 9)((-32 * 5) / 9);

function updateCounter() {
  const value = counter();
  counterValue.textContent = value;
  log(`createCounter(): поточне значення лічильника = ${value}`);
}

function runMainDemo() {
  clearLog();
  greet();
  greet();
  log(`multiply(4, 5) = ${multiply(4, 5)}`);
  log(`divide(20, 4) = ${divide(20, 4)}`);
  log(`square(6) = ${square(6)}`);

  if (true) {
    const localVar = "Я існую лише всередині блоку";
    log(`Блочна область видимості: ${localVar}`);
  }

  try {
    localVar;
  } catch (error) {
    log(`Помилка області видимості: ${error.message}`);
  }

  log(person.sayHello());
  const detachedHello = person.sayHello;

  try {
    detachedHello();
  } catch (error) {
    log(`Втрачено контекст this: ${error.message}`);
  }

  const fixedHello = person.sayHello.bind(person);
  log(`bind(): ${fixedHello()}`);
  log(`Каррінг add(10)(5) = ${addTen(5)}`);
}

function createSurvey() {
  const name = prompt("Введіть ім'я:");
  if (name === null) {
    return null;
  }

  const ageInput = prompt("Введіть вік:");
  if (ageInput === null) {
    return null;
  }

  const city = prompt("Введіть місто:");
  if (city === null) {
    return null;
  }

  const age = Number(ageInput);
  return {
    name: name.trim(),
    age,
    city: city.trim(),
    isAdult: Number.isFinite(age) && age >= 18,
  };
}

function displaySurvey(surveyData) {
  if (!surveyData) {
    return;
  }

  const message = `
Ім'я: ${surveyData.name}
Вік: ${surveyData.age}
Місто: ${surveyData.city}
Повнолітній: ${surveyData.isAdult ? "Так" : "Ні"}
  `.trim();

  log(`Результат анкети:\n${message}`);
  alert(message);
}

function runTemperatureConverter() {
  const valueInput = prompt("Введіть температуру:");
  if (valueInput === null) {
    return;
  }

  const direction = prompt('Введіть напрямок: "C to F" або "F to C"');
  if (direction === null) {
    return;
  }

  const numericValue = Number(valueInput);
  if (!Number.isFinite(numericValue)) {
    alert("Температура повинна бути числом.");
    log("Помилка: введено нечислове значення температури.");
    return;
  }

  const normalizedDirection = direction.trim().toLowerCase();
  let result;
  let unit;

  if (normalizedDirection === "c to f") {
    result = convertCtoF(numericValue);
    unit = "°F";
  } else if (normalizedDirection === "f to c") {
    result = convertFtoC(numericValue);
    unit = "°C";
  } else {
    alert('Потрібно ввести тільки "C to F" або "F to C".');
    log("Помилка: невірно вказаний напрямок конвертації.");
    return;
  }

  const message = `Результат конвертації: ${result.toFixed(2)} ${unit}`;
  log(message);
  alert(message);
}

runDemoButton.addEventListener("click", runMainDemo);
runSurveyButton.addEventListener("click", () => displaySurvey(createSurvey()));
runConverterButton.addEventListener("click", runTemperatureConverter);
incrementCounterButton.addEventListener("click", updateCounter);

runMainDemo();
