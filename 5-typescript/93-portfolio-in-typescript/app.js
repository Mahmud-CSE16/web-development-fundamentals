function getElement(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(`Nothing on the page matches ${selector}`);
  }
  return element;
}

const themeToggle = getElement("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
});

const projects = [
  {
    title: "Recipe Box",
    text: "A page that collects family recipes, with a photo for every dish.",
    tag: "HTML",
    image: "images/project-recipes.jpg",
    alt: "Recipe Box on a laptop in a kitchen, showing six dishes",
  },
  {
    title: "Weather Now",
    text: "A forecast page that works on any screen, from phone to monitor.",
    tag: "CSS",
    image: "images/project-weather.jpg",
    alt: "Weather Now on a phone and a laptop, showing a sunny week",
  },
  {
    title: "Quick Notes",
    text: "A notes app that remembers what you typed, even after you close it.",
    tag: "JavaScript",
    image: "images/project-notes.jpg",
    alt: "Quick Notes on a laptop, showing six colorful sticky notes",
  },
];

const projectList = getElement(".projects");

function createCard(project) {
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.alt;
  image.width = 800;
  image.height = 500;

  const tag = document.createElement("p");
  tag.className = "tag";
  tag.textContent = project.tag;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const text = document.createElement("p");
  text.textContent = project.text;

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = "#";
  link.textContent = "View project →";

  const body = document.createElement("div");
  body.className = "card-body";
  body.append(tag, title, text, link);

  const card = document.createElement("article");
  card.className = "card";
  card.append(image, body);
  return card;
}

function renderProjects(tag) {
  const shown =
    tag === "All" ? projects : projects.filter((project) => project.tag === tag);
  projectList.replaceChildren(...shown.map(createCard));
}

renderProjects("All");

const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const active = getElement(".filters .active");
    active.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.tag ?? "All");
  });
});

const form = getElement("#contact-form");
const formStatus = getElement("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checks = {
  name: (text) => (text.length >= 2 ? "" : "Please enter your name."),
  email: (text) =>
    emailPattern.test(text) ? "" : "Please enter an email, like sam@example.com.",
  message: (text) =>
    text.length >= 10 ? "" : "Please write at least 10 characters.",
};

function validateField(field) {
  const message = checks[field.name](field.value.trim());
  getElement(`#${field.name}-error`).textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const results = fields.map(validateField);
  if (results.includes(false)) {
    formStatus.textContent = "";
    return;
  }
  formStatus.textContent = "Thanks. Your message is ready to send.";
  form.reset();
});
