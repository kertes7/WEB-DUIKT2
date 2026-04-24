"use strict";

const STORAGE_KEY = "lab-resume-builder";

const resumeForm = document.getElementById("resumeForm");
const fillDemoButton = document.getElementById("fillDemo");
const saveResumeButton = document.getElementById("saveResume");
const restoreResumeButton = document.getElementById("restoreResume");
const clearFormButton = document.getElementById("clearForm");
const resumePreview = document.getElementById("resumePreview");

const createRequired = (fieldName) => (value) => {
  if (!value || !value.trim()) {
    throw new Error(`Поле "${fieldName}" є обов'язковим.`);
  }

  return value.trim();
};

const createPositiveNumberParser = (fieldName, minimum = 0) => (value) => {
  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < minimum) {
    throw new Error(`Поле "${fieldName}" повинно містити число не менше ${minimum}.`);
  }

  return parsed;
};

function toLines(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

class PersonalInfo {
  constructor(name, age, contacts, city, summary) {
    this.name = createRequired("Ім'я")(name);
    this.age = createPositiveNumberParser("Вік", 1)(age);
    this.contacts = createRequired("Контакти")(contacts);
    this.city = createRequired("Місто")(city);
    this.summary = summary.trim();
  }

  toJSON() {
    return {
      name: this.name,
      age: this.age,
      contacts: this.contacts,
      city: this.city,
      summary: this.summary,
    };
  }
}

class ResumeSection {
  constructor(title) {
    this.title = title;
  }

  createBlockTitle() {
    const title = document.createElement("h3");
    title.textContent = this.title;
    return title;
  }
}

class Experience extends ResumeSection {
  constructor(role, company, years, details) {
    super("Досвід");
    this.role = createRequired("Посада / роль")(role);
    this.company = createRequired("Компанія / проєкт")(company);
    this.years = createPositiveNumberParser("Досвід у роках", 0)(years);
    this.details = details;
  }

  render() {
    const section = document.createElement("section");
    section.className = "resume-section";
    section.append(this.createBlockTitle());

    const info = document.createElement("p");
    info.textContent = `${this.role} — ${this.company} (${this.years} р.)`;

    const list = document.createElement("ul");
    this.details.forEach((detail) => {
      const item = document.createElement("li");
      item.textContent = detail;
      list.appendChild(item);
    });

    section.append(info);
    if (this.details.length) {
      section.appendChild(list);
    }
    return section;
  }

  toJSON() {
    return {
      role: this.role,
      company: this.company,
      years: this.years,
      details: this.details,
    };
  }
}

class Education extends ResumeSection {
  constructor(institution, degree, year, details) {
    super("Освіта");
    this.institution = createRequired("Навчальний заклад")(institution);
    this.degree = createRequired("Освітній ступінь")(degree);
    this.year = createPositiveNumberParser("Рік завершення", 2000)(year);
    this.details = details;
  }

  render() {
    const section = document.createElement("section");
    section.className = "resume-section";
    section.append(this.createBlockTitle());

    const info = document.createElement("p");
    info.textContent = `${this.institution}, ${this.degree} (${this.year})`;
    section.appendChild(info);

    if (this.details.length) {
      const list = document.createElement("ul");
      this.details.forEach((detail) => {
        const item = document.createElement("li");
        item.textContent = detail;
        list.appendChild(item);
      });
      section.appendChild(list);
    }

    return section;
  }

  toJSON() {
    return {
      institution: this.institution,
      degree: this.degree,
      year: this.year,
      details: this.details,
    };
  }
}

class Skills extends ResumeSection {
  constructor(skillItems) {
    super("Навички");
    this.skillItems = skillItems.filter(Boolean);
  }

  render() {
    const section = document.createElement("section");
    section.className = "resume-section";
    section.append(this.createBlockTitle());

    const list = document.createElement("ul");
    this.skillItems.forEach((skill) => {
      const item = document.createElement("li");
      item.textContent = skill;
      list.appendChild(item);
    });

    section.appendChild(list);
    return section;
  }

  toJSON() {
    return {
      skillItems: this.skillItems,
    };
  }
}

class Resume {
  constructor(personalInfo, experience, education, skills) {
    this.personalInfo = personalInfo;
    this.experience = experience;
    this.education = education;
    this.skills = skills;
  }

  render(container) {
    container.innerHTML = "";

    const card = document.createElement("article");
    card.className = "resume-card";

    const header = document.createElement("div");
    header.className = "resume-header";

    const title = document.createElement("h2");
    title.textContent = this.personalInfo.name;

    const meta = document.createElement("div");
    meta.className = "resume-meta";
    meta.innerHTML = `
      <span>${this.personalInfo.age} років</span>
      <span>${this.personalInfo.city}</span>
      <span>${this.personalInfo.contacts}</span>
    `;

    const summary = document.createElement("p");
    summary.textContent = this.personalInfo.summary || "Короткий опис поки що не заповнено.";

    header.append(title, meta, summary);
    card.append(
      header,
      this.experience.render(),
      this.education.render(),
      this.skills.render(),
    );

    container.appendChild(card);
  }

  toJSON() {
    return {
      personalInfo: this.personalInfo.toJSON(),
      experience: this.experience.toJSON(),
      education: this.education.toJSON(),
      skills: this.skills.toJSON(),
    };
  }

  static fromJSON(data) {
    return new Resume(
      new PersonalInfo(
        data.personalInfo.name,
        data.personalInfo.age,
        data.personalInfo.contacts,
        data.personalInfo.city,
        data.personalInfo.summary,
      ),
      new Experience(
        data.experience.role,
        data.experience.company,
        data.experience.years,
        data.experience.details,
      ),
      new Education(
        data.education.institution,
        data.education.degree,
        data.education.year,
        data.education.details,
      ),
      new Skills(data.skills.skillItems),
    );
  }
}

function getFormData() {
  return {
    name: document.getElementById("fullName").value,
    age: document.getElementById("age").value,
    contacts: document.getElementById("contacts").value,
    city: document.getElementById("city").value,
    summary: document.getElementById("summary").value,
    experienceRole: document.getElementById("experienceRole").value,
    experienceCompany: document.getElementById("experienceCompany").value,
    experienceYears: document.getElementById("experienceYears").value,
    experienceDetails: document.getElementById("experienceDetails").value,
    educationInstitution: document.getElementById("educationInstitution").value,
    educationDegree: document.getElementById("educationDegree").value,
    educationYear: document.getElementById("educationYear").value,
    educationDetails: document.getElementById("educationDetails").value,
    skills: document.getElementById("skills").value,
  };
}

function buildResume() {
  const data = getFormData();

  const resume = new Resume(
    new PersonalInfo(data.name, data.age, data.contacts, data.city, data.summary),
    new Experience(
      data.experienceRole,
      data.experienceCompany,
      data.experienceYears,
      toLines(data.experienceDetails),
    ),
    new Education(
      data.educationInstitution,
      data.educationDegree,
      data.educationYear,
      toLines(data.educationDetails),
    ),
    new Skills(toLines(data.skills)),
  );

  console.log("Resume instance:", resume);
  return resume;
}

function renderResumeFromForm(event) {
  event.preventDefault();

  try {
    const resume = buildResume();
    resume.render(resumePreview);
  } catch (error) {
    alert(error.message);
  }
}

function fillDemo() {
  document.getElementById("fullName").value = "Анастасія Коваль";
  document.getElementById("age").value = "21";
  document.getElementById("contacts").value = "anastasiia@email.com, +380991234567, @anastasiia";
  document.getElementById("city").value = "Київ";
  document.getElementById("summary").value = "Студентка, яка поєднує навчальні проєкти з frontend-практикою та любить чистий інтерфейс.";
  document.getElementById("experienceRole").value = "Junior Frontend Developer";
  document.getElementById("experienceCompany").value = "Навчальні та pet-проєкти";
  document.getElementById("experienceYears").value = "1";
  document.getElementById("experienceDetails").value = "Верстка адаптивних сторінок\nРобота з DOM та localStorage\nРозробка невеликих SPA на React";
  document.getElementById("educationInstitution").value = "Державний університет інформаційних технологій";
  document.getElementById("educationDegree").value = "Бакалавр комп'ютерних наук";
  document.getElementById("educationYear").value = "2027";
  document.getElementById("educationDetails").value = "Курс з JavaScript\nПрактика з веброзробки\nУчасть у студентських проєктах";
  document.getElementById("skills").value = "JavaScript\nHTML/CSS\nReact\nGit\nUI Design Basics";
}

function saveResume() {
  try {
    const resume = buildResume();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resume.toJSON()));
    alert("Резюме збережено в localStorage.");
  } catch (error) {
    alert(error.message);
  }
}

function restoreResume() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    alert("У localStorage немає збереженого резюме.");
    return;
  }

  try {
    const resume = Resume.fromJSON(JSON.parse(stored));
    resume.render(resumePreview);

    document.getElementById("fullName").value = resume.personalInfo.name;
    document.getElementById("age").value = String(resume.personalInfo.age);
    document.getElementById("contacts").value = resume.personalInfo.contacts;
    document.getElementById("city").value = resume.personalInfo.city;
    document.getElementById("summary").value = resume.personalInfo.summary;
    document.getElementById("experienceRole").value = resume.experience.role;
    document.getElementById("experienceCompany").value = resume.experience.company;
    document.getElementById("experienceYears").value = String(resume.experience.years);
    document.getElementById("experienceDetails").value = resume.experience.details.join("\n");
    document.getElementById("educationInstitution").value = resume.education.institution;
    document.getElementById("educationDegree").value = resume.education.degree;
    document.getElementById("educationYear").value = String(resume.education.year);
    document.getElementById("educationDetails").value = resume.education.details.join("\n");
    document.getElementById("skills").value = resume.skills.skillItems.join("\n");
  } catch (error) {
    alert(`Помилка відновлення резюме: ${error.message}`);
  }
}

resumeForm.addEventListener("submit", renderResumeFromForm);
fillDemoButton.addEventListener("click", fillDemo);
saveResumeButton.addEventListener("click", saveResume);
restoreResumeButton.addEventListener("click", restoreResume);
clearFormButton.addEventListener("click", () => {
  resumeForm.reset();
  resumePreview.innerHTML = '<p class="placeholder">Форму очищено. Заповніть нові дані.</p>';
});
