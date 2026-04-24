"use strict";

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const clearTasksButton = document.getElementById("clearTasks");
const loadDataButton = document.getElementById("loadData");
const simulateErrorButton = document.getElementById("simulateError");
const taskList = document.getElementById("taskList");
const output = document.getElementById("output");

const STORAGE_KEY = "practical-07-tasks";

function loadTasks() {
  try {
    const tasksJSON = localStorage.getItem(STORAGE_KEY);
    return tasksJSON ? JSON.parse(tasksJSON) : [];
  } catch (error) {
    console.error("Помилка читання з localStorage:", error);
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = loadTasks();
  taskList.innerHTML = "";

  if (!tasks.length) {
    taskList.innerHTML = '<li class="task-item">Список порожній. Додайте перше завдання.</li>';
    return;
  }

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";
    item.dataset.id = String(task.id);

    const text = document.createElement("span");
    text.textContent = task.text;

    const removeButton = document.createElement("button");
    removeButton.className = "task-item__remove";
    removeButton.type = "button";
    removeButton.dataset.action = "remove";
    removeButton.textContent = "×";

    item.append(text, removeButton);
    taskList.appendChild(item);
  });
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) {
    alert("Введіть текст завдання.");
    return;
  }

  const tasks = loadTasks();
  tasks.push({
    id: Date.now(),
    text: taskText,
  });

  saveTasks(tasks);
  renderTasks();
  taskInput.value = "";
  taskInput.focus();
}

function showExamples() {
  const jsonString = '{"name":"Іван","age":30}';
  const user = JSON.parse(jsonString);
  const formattedJson = JSON.stringify(user, null, 2);

  const numbers = [1, 2, 3, 4, 5];
  const squares = numbers.map((number) => number * number);
  const evenNumbers = numbers.filter((number) => number % 2 === 0);
  const sum = numbers.reduce((accumulator, number) => accumulator + number, 0);

  output.textContent = [
    "JSON.parse / JSON.stringify",
    `Розпарсені дані: ${JSON.stringify(user)}`,
    `Відформатований JSON:\n${formattedJson}`,
    "",
    "Методи масивів",
    `Квадрати чисел: ${JSON.stringify(squares)}`,
    `Парні числа: ${JSON.stringify(evenNumbers)}`,
    `Сума чисел: ${sum}`,
    "",
    "Поточний localStorage",
    localStorage.getItem(STORAGE_KEY) || "[]",
  ].join("\n");

  console.log("Практична робота №7 — приклади даних показано.");
}

function simulateJsonError() {
  try {
    JSON.parse("{ bad json }");
  } catch (error) {
    output.textContent = `Помилка парсингу JSON:\n${error.message}`;
    console.error("Помилка парсингу JSON:", error);
  }
}

addTaskButton.addEventListener("click", addTask);
loadDataButton.addEventListener("click", showExamples);
simulateErrorButton.addEventListener("click", simulateJsonError);
clearTasksButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderTasks();
  output.textContent = "localStorage очищено.";
});

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", (event) => {
  const removeButton = event.target.closest('[data-action="remove"]');
  if (!removeButton) {
    return;
  }

  const taskItem = removeButton.closest(".task-item");
  const taskId = Number(taskItem?.dataset.id);
  const tasks = loadTasks().filter((task) => task.id !== taskId);
  saveTasks(tasks);
  renderTasks();
  console.log("Завдання видалено");
});

renderTasks();
showExamples();
