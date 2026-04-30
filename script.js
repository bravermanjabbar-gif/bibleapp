const vocabulary = [
  { english: "hello", persian: "سلام" },
  { english: "book", persian: "کتاب" },
  { english: "water", persian: "آب" },
  { english: "friend", persian: "دوست" },
  { english: "school", persian: "مدرسه" }
];

let index = 0;
let persianVisible = true;
let quizWord = vocabulary[1];

const englishWordEl = document.getElementById("englishWord");
const persianWordEl = document.getElementById("persianWord");
const showBtn = document.getElementById("showBtn");
const nextBtn = document.getElementById("nextBtn");
const quizEnglishEl = document.getElementById("quizEnglish");
const quizInput = document.getElementById("quizInput");
const checkBtn = document.getElementById("checkBtn");
const feedback = document.getElementById("feedback");

function renderCard() {
  const current = vocabulary[index];
  englishWordEl.textContent = capitalize(current.english);
  persianWordEl.textContent = current.persian;
  persianWordEl.style.visibility = persianVisible ? "visible" : "hidden";
  showBtn.textContent = persianVisible ? "Hide Persian" : "Show Persian";
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

showBtn.addEventListener("click", () => {
  persianVisible = !persianVisible;
  renderCard();
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % vocabulary.length;
  renderCard();
});

function loadQuizWord() {
  const randomIndex = Math.floor(Math.random() * vocabulary.length);
  quizWord = vocabulary[randomIndex];
  quizEnglishEl.textContent = quizWord.english;
  quizInput.value = "";
  feedback.textContent = "";
}

checkBtn.addEventListener("click", () => {
  const userAnswer = quizInput.value.trim();
  if (userAnswer === quizWord.persian) {
    feedback.textContent = "Great job! ✅";
    feedback.style.color = "#15803d";
    loadQuizWord();
  } else {
    feedback.textContent = `Not quite. Correct answer: ${quizWord.persian}`;
    feedback.style.color = "#b91c1c";
  }
});

renderCard();
loadQuizWord();
