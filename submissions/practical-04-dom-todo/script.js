"use strict";

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const eventLog = document.getElementById("eventLog");

function log(message) {
  eventLog.textContent += `${message}\n`;
  console.log(message);
}

function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.className = "task-item";

  const label = document.createElement("span");
  label.textContent = taskText;

  const badge = document.createElement("span");
  badge.textContent = "Клік для видалення";

  li.append(label, badge);
  return li;
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) {
    alert("Введіть текст завдання.");
    log("Спроба додати порожнє завдання.");
    return;
  }

  const taskItem = createTaskElement(taskText);
  taskList.appendChild(taskItem);
  log(`Додано завдання: ${taskText}`);
  taskInput.value = "";
  taskInput.focus();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", (event) => {
  const clickedTask = event.target.closest(".task-item");
  if (clickedTask) {
    log(`Capture phase: клік по елементу "${clickedTask.firstChild.textContent}"`);
  }
}, true);

taskList.addEventListener("click", (event) => {
  const clickedTask = event.target.closest(".task-item");
  if (!clickedTask) {
    return;
  }

  log(`Bubble phase: видалено "${clickedTask.firstChild.textContent}"`);
  clickedTask.remove();
});

["Купити квіти", "Завершити макет", "Оплатити хостинг"].forEach((task) => {
  taskList.appendChild(createTaskElement(task));
});

log("Практична робота №4 ініціалізована.");
