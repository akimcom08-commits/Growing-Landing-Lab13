// ЛР №11. Задания 2–5: переключатель темы.
const themeButton = document.querySelector(".theme-toggle");
console.log("ЛР №11 — кнопка темы:", themeButton);

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  themeButton.setAttribute("aria-pressed", String(isDark));
}

// Один обработчик переключает тему и сохраняет выбор.
applyTheme(localStorage.getItem("theme") === "dark");
themeButton.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Задания 6–10: одновременно открыт максимум один ответ.
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("ЛР №11 — вопросов в FAQ:", faqQuestions.length);

function setFaqState(button, isOpen) {
  const item = button.closest(".faq-item");
  const answer = document.getElementById(button.getAttribute("aria-controls"));

  item.classList.toggle("active", isOpen);
  answer.hidden = !isOpen;
  button.setAttribute("aria-expanded", String(isOpen));
  button.querySelector(".faq-icon").textContent = isOpen ? "−" : "+";
}

for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const shouldOpen = !button.closest(".faq-item").classList.contains("active");

    for (const question of faqQuestions) {
      setFaqState(question, question === button && shouldOpen);
    }
  });
}

// Задания 11–15: учебные отзывы и циклическая навигация.
const reviews = [
  {
    text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
    author: "Алина М.",
    rating: 5,
  },
  {
    text: "На телефоне удобно читать страницу. Понравилось, что ответы в FAQ раскрываются по одному.",
    author: "Даниил К.",
    rating: 4,
  },
  {
    text: "Быстро нашла портфолио и контакты. Вечером было удобно перейти на тёмную тему.",
    author: "Мария Р.",
    rating: 5,
  },
];

let currentIndex = 0;
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewAvatar = document.querySelector(".review-avatar");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];
  reviewText.textContent = `«${review.text}»`;
  reviewAuthor.textContent = review.author;
  reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStars.setAttribute("aria-label", `Оценка ${review.rating} из 5`);
  reviewAvatar.textContent = review.author.split(" ").map((word) => word[0]).join("");

  const position = String(currentIndex + 1).padStart(2, "0");
  const total = String(reviews.length).padStart(2, "0");
  reviewCounter.textContent = `${position} / ${total}`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

document.querySelector(".slider-prev").addEventListener("click", prevSlide);
document.querySelector(".slider-next").addEventListener("click", nextSlide);
renderSlide();

// Храним ID интервала, чтобы при повторном наведении не запустить второй таймер.
const reviewsSection = document.querySelector("#reviews");
let sliderIntervalId = null;
function startSlider() {
  if (sliderIntervalId === null) sliderIntervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
  clearInterval(sliderIntervalId);
  sliderIntervalId = null;
}
reviewsSection.addEventListener("mouseenter", stopSlider);
reviewsSection.addEventListener("mouseleave", startSlider);
startSlider();
