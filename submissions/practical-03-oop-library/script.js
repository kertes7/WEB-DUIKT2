"use strict";

const memberForm = document.getElementById("memberForm");
const memberType = document.getElementById("memberType");
const memberName = document.getElementById("memberName");
const memberAge = document.getElementById("memberAge");
const memberProfession = document.getElementById("memberProfession");
const memberRole = document.getElementById("memberRole");
const roleField = document.getElementById("roleField");
const memberList = document.getElementById("memberList");
const logOutput = document.getElementById("logOutput");
const seedDataButton = document.getElementById("seedData");
const promptWizardButton = document.getElementById("promptWizard");
const cancelEditButton = document.getElementById("cancelEdit");

let editingIndex = null;
const members = [];

function log(message) {
  logOutput.textContent += `${message}\n`;
  console.log(message);
}

function runTheoryDemo() {
  const literalCar = {
    brand: "Toyota",
    year: 2020,
    displayInfo() {
      return `Автомобіль: ${this.brand}, рік: ${this.year}`;
    },
  };

  function LegacyPerson(name, age) {
    this.name = name;
    this.age = age;
  }

  LegacyPerson.prototype.greet = function () {
    return `Привіт, я ${this.name} і мені ${this.age} років.`;
  };

  const legacyUser = new LegacyPerson("Олена", 28);
  const detachedDisplay = literalCar.displayInfo;

  log(literalCar.displayInfo());
  log(legacyUser.greet());

  try {
    detachedDisplay();
  } catch (error) {
    log(`Втрата контексту this: ${error.message}`);
  }

  const safeDisplay = literalCar.displayInfo.bind(literalCar);
  log(`bind() виправляє контекст: ${safeDisplay()}`);
}

class User {
  constructor(name, age, profession) {
    this.name = name;
    this.age = age;
    this.profession = profession;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    if (!value || !value.trim()) {
      throw new Error("Ім'я не може бути порожнім.");
    }

    this._name = value.trim();
  }

  get age() {
    return this._age;
  }

  set age(value) {
    const parsed = Number(value);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      throw new Error("Вік повинен бути числом більше 0.");
    }

    this._age = parsed;
  }

  get profession() {
    return this._profession;
  }

  set profession(value) {
    if (!value || !value.trim()) {
      throw new Error("Професія не може бути порожньою.");
    }

    this._profession = value.trim();
  }

  display() {
    return `${this.name}, ${this.age} років, професія: ${this.profession}`;
  }
}

class Admin extends User {
  constructor(name, age, profession, role) {
    super(name, age, profession);
    this.role = role;
  }

  get role() {
    return this._role;
  }

  set role(value) {
    this._role = value && value.trim() ? value.trim() : "Administrator";
  }

  display() {
    return `${super.display()}, роль: ${this.role}`;
  }
}

function toggleRoleField() {
  roleField.hidden = memberType.value !== "admin";
}

function resetForm() {
  editingIndex = null;
  memberForm.reset();
  memberType.value = "user";
  toggleRoleField();
}

function fillForm(member, index) {
  editingIndex = index;
  memberType.value = member instanceof Admin ? "admin" : "user";
  memberName.value = member.name;
  memberAge.value = member.age;
  memberProfession.value = member.profession;
  memberRole.value = member instanceof Admin ? member.role : "";
  toggleRoleField();
}

function renderMembers() {
  memberList.innerHTML = "";

  if (!members.length) {
    memberList.innerHTML = '<div class="empty-state">Поки що список порожній. Додайте першого користувача.</div>';
    return;
  }

  members.forEach((member, index) => {
    const card = document.createElement("article");
    card.className = "member-card";

    const badge = document.createElement("span");
    badge.className = "member-card__badge";
    badge.textContent = member instanceof Admin ? "Admin" : "User";

    const title = document.createElement("h3");
    title.textContent = member.name;

    const description = document.createElement("p");
    description.textContent = member.display();

    const actions = document.createElement("div");
    actions.className = "member-card__actions";

    const editButton = document.createElement("button");
    editButton.className = "button button--ghost";
    editButton.type = "button";
    editButton.textContent = "Редагувати";
    editButton.addEventListener("click", () => fillForm(member, index));

    const deleteButton = document.createElement("button");
    deleteButton.className = "button button--danger";
    deleteButton.type = "button";
    deleteButton.textContent = "Видалити";
    deleteButton.addEventListener("click", () => {
      members.splice(index, 1);
      renderMembers();
      log(`Видалено запис №${index + 1}.`);
    });

    actions.append(editButton, deleteButton);
    card.append(badge, title, description, actions);
    memberList.appendChild(card);
  });
}

function createMemberFromForm() {
  const payload = {
    name: memberName.value,
    age: memberAge.value,
    profession: memberProfession.value,
    role: memberRole.value,
  };

  return memberType.value === "admin"
    ? new Admin(payload.name, payload.age, payload.profession, payload.role)
    : new User(payload.name, payload.age, payload.profession);
}

function saveMember(event) {
  event.preventDefault();

  try {
    const instance = createMemberFromForm();

    if (editingIndex === null) {
      members.push(instance);
      log(`Додано нового ${instance instanceof Admin ? "Admin" : "User"}: ${instance.display()}`);
    } else {
      members[editingIndex] = instance;
      log(`Оновлено запис №${editingIndex + 1}: ${instance.display()}`);
    }

    renderMembers();
    resetForm();
  } catch (error) {
    alert(error.message);
    log(`Помилка валідації: ${error.message}`);
  }
}

function seedMembers() {
  if (members.length) {
    members.length = 0;
  }

  members.push(
    new User("Марія", 21, "UI Designer"),
    new Admin("Андрій", 26, "Team Lead", "Content Manager"),
  );

  renderMembers();
  log("Додано приклади User та Admin.");
}

function addViaPrompt() {
  const type = prompt('Введіть тип: "user" або "admin"');
  if (!type) {
    return;
  }

  const name = prompt("Введіть ім'я:");
  const age = prompt("Введіть вік:");
  const profession = prompt("Введіть професію:");
  const role = type.trim().toLowerCase() === "admin" ? prompt("Введіть роль адміністратора:") : "";

  try {
    const member = type.trim().toLowerCase() === "admin"
      ? new Admin(name, age, profession, role)
      : new User(name, age, profession);

    members.push(member);
    renderMembers();
    log(`Створено через prompt(): ${member.display()}`);
    alert(member.display());
  } catch (error) {
    alert(error.message);
    log(`Помилка створення через prompt(): ${error.message}`);
  }
}

memberType.addEventListener("change", toggleRoleField);
memberForm.addEventListener("submit", saveMember);
seedDataButton.addEventListener("click", seedMembers);
promptWizardButton.addEventListener("click", addViaPrompt);
cancelEditButton.addEventListener("click", resetForm);

toggleRoleField();
runTheoryDemo();
renderMembers();
