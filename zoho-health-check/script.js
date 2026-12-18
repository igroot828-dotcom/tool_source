const questions = [
  {
    question: "How would you describe your Zoho setup?",
    options: [
      ["Simple", "One or two apps with basic configuration"],
      ["Growing", "Several apps supporting multiple teams"],
      ["Complex", "Many apps, integrations, and workflows"],
      ["Not sure", "We inherited the setup or lack visibility"],
    ],
  },
  {
    question: "How much of your routine work is automated?",
    options: [
      ["Mostly manual", "Teams repeat many tasks by hand"],
      ["Partly automated", "Some workflows are in place"],
      ["Well automated", "Most routine steps run automatically"],
      ["Unsure", "Automation is difficult to track"],
    ],
  },
  {
    question: "How confident are you in your Zoho data quality?",
    options: [
      ["Low confidence", "Duplicates or missing fields are common"],
      ["Some concerns", "Data needs periodic cleanup"],
      ["Confident", "Data is consistent and well governed"],
      ["Not sure", "We haven’t reviewed it recently"],
    ],
  },
  {
    question: "How well is Zoho adopted across your team?",
    options: [
      ["Low adoption", "Most people work around the system"],
      ["Mixed adoption", "Usage varies across teams"],
      ["Strong adoption", "Zoho is part of everyday work"],
      ["Not sure", "We don’t measure adoption"],
    ],
  },
];

const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");
const screens = document.querySelectorAll(".quiz-screen");
const startButton = document.querySelector(".start-quiz");
const resetButtons = document.querySelectorAll(".reset-quiz");
const nextButton = document.querySelector(".next-question");
const questionNumber = document.querySelector("#question-number");
const questionTotal = document.querySelector("#question-total");
const questionTitle = document.querySelector("#question-title");
const questionOptions = document.querySelector("#question-options");
const progressBar = document.querySelector(".progress-bar");
const checkListItems = document.querySelectorAll(".check-list li");

let currentQuestion = 0;
let selectedOption = null;
let answers = [];

document.querySelector("#current-year").textContent = new Date().getFullYear();
questionTotal.textContent = questions.length;

menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("active");
  mobileNav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("active");
    mobileNav.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === name);
  });
}

function updateSidebar() {
  checkListItems.forEach((item, index) => {
    item.classList.toggle("active", index === currentQuestion);
    item.classList.toggle("complete", index < currentQuestion);
    const number = item.querySelector("span");
    number.textContent = index < currentQuestion ? "✓" : index + 1;
  });
}

function renderQuestion() {
  selectedOption = null;
  nextButton.disabled = true;
  questionNumber.textContent = currentQuestion + 1;
  questionTitle.textContent = questions[currentQuestion].question;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  nextButton.textContent =
    currentQuestion === questions.length - 1 ? "View results →" : "Continue →";
  questionOptions.innerHTML = "";

  questions[currentQuestion].options.forEach(([title, help], index) => {
    const option = document.createElement("label");
    option.className = "quiz-option";
    option.innerHTML = `
      <input type="radio" name="question-${currentQuestion}" value="${index}">
      <strong>${title}</strong>
      <small>${help}</small>
      <span class="option-dot" aria-hidden="true">✓</span>
    `;

    option.querySelector("input").addEventListener("change", () => {
      selectedOption = index;
      questionOptions
        .querySelectorAll(".quiz-option")
        .forEach((item) => item.classList.remove("selected"));
      option.classList.add("selected");
      nextButton.disabled = false;
    });

    questionOptions.appendChild(option);
  });

  updateSidebar();
}

function startQuiz() {
  currentQuestion = 0;
  selectedOption = null;
  answers = [];
  renderQuestion();
  showScreen("question");
}

function resetQuiz() {
  currentQuestion = 0;
  selectedOption = null;
  answers = [];
  showScreen("intro");
  checkListItems.forEach((item, index) => {
    item.classList.toggle("active", index === 0);
    item.classList.remove("complete");
    item.querySelector("span").textContent = index + 1;
  });
}

startButton.addEventListener("click", startQuiz);
resetButtons.forEach((button) => button.addEventListener("click", resetQuiz));

nextButton.addEventListener("click", () => {
  if (selectedOption === null) return;

  answers.push(selectedOption);
  if (currentQuestion === questions.length - 1) {
    checkListItems.forEach((item) => {
      item.classList.remove("active");
      item.classList.add("complete");
      item.querySelector("span").textContent = "✓";
    });
    showScreen("result");
    return;
  }

  currentQuestion += 1;
  renderQuestion();
});
