// ЛР №12. Данные портфолио и единое обновление интерфейса.
// querySelector возвращает элемент или null. Этот блок запускается только на странице со списком
// проектов.
if (document.querySelector("#projects-list")) {
  // Задание 1. По четыре проекта в каждой категории.
  // Каждый объект описывает карточку. id уникальный, category хранит код категории, technologies —
  // массив тегов.
  const projects = [
    {
      id: 1,
      title: "Creative Studio",
      description: "Лендинг дизайн-студии с работами и услугами.",
      category: "landing",
      technologies: ["HTML", "CSS"],
      rating: 5,
      year: 2024,
      image: "images/projects/creative-studio.webp",
    },
    {
      id: 2,
      title: "Digital Space",
      description: "Лендинг веб-разработчика с примерами работ.",
      category: "landing",
      technologies: ["HTML", "CSS", "JavaScript"],
      rating: 4,
      year: 2025,
      image: "images/projects/digital-space.webp",
    },
    {
      id: 3,
      title: "Plant Corner",
      description: "Каталог комнатных растений с карточками товаров.",
      category: "shop",
      technologies: ["HTML", "CSS", "JavaScript"],
      rating: 4,
      year: 2024,
      image: "images/projects/plant-corner.webp",
    },
    {
      id: 4,
      title: "Task Flow",
      description: "Приложение для распределения задач по этапам.",
      category: "app",
      technologies: ["HTML", "CSS", "JavaScript", "React"],
      rating: 5,
      year: 2026,
      image: "images/projects/task-flow.webp",
    },
    {
      id: 5,
      title: "North Coffee",
      description: "Лендинг кофейни с меню и адресом.",
      category: "landing",
      technologies: ["HTML", "CSS"],
      rating: 4,
      year: 2023,
      image: "images/projects/north-coffee.webp",
    },
    {
      id: 6,
      title: "Paper Goods",
      description: "Интернет-магазин блокнотов и канцелярии.",
      category: "shop",
      technologies: ["HTML", "CSS"],
      rating: 3,
      year: 2023,
      image: "images/projects/paper-goods.webp",
    },
    {
      id: 7,
      title: "Focus Timer",
      description: "Таймер для рабочих интервалов и перерывов.",
      category: "app",
      technologies: ["HTML", "CSS", "JavaScript"],
      rating: 4,
      year: 2025,
      image: "images/projects/focus-timer.webp",
    },
    {
      id: 8,
      title: "Trail Guide",
      description: "Лендинг клуба с маршрутами и расписанием походов.",
      category: "landing",
      technologies: ["HTML", "CSS", "JavaScript"],
      rating: 5,
      year: 2026,
      image: "images/projects/trail-guide.webp",
    },
    {
      id: 9,
      title: "Forma Home",
      description: "Витрина мебели и предметов интерьера.",
      category: "shop",
      technologies: ["HTML", "CSS", "JavaScript"],
      rating: 5,
      year: 2025,
      image: "images/projects/forma-home.webp",
    },
    {
      id: 10,
      title: "Budget Board",
      description: "Приложение для учёта расходов по категориям.",
      category: "app",
      technologies: ["HTML", "CSS", "JavaScript", "React"],
      rating: 4,
      year: 2025,
      image: "images/projects/budget-board.webp",
    },
    {
      id: 11,
      title: "Sound Market",
      description: "Магазин наушников и портативной акустики.",
      category: "shop",
      technologies: ["HTML", "CSS", "JavaScript"],
      rating: 4,
      year: 2026,
      image: "images/projects/sound-market.webp",
    },
    {
      id: 12,
      title: "Weather Desk",
      description: "Панель прогноза погоды на неделю.",
      category: "app",
      technologies: ["HTML", "CSS", "JavaScript", "React"],
      rating: 5,
      year: 2024,
      image: "images/projects/weather-desk.webp",
    },
  ];

  // Задания 4–6. Упражнения с методами массивов в консоли.
  // map() берёт title из каждого объекта и возвращает новый массив названий.
  console.log("ЛР №12 — названия проектов:", projects.map((project) => project.title));
  console.log(projects.map((project) => project.category));

  // forEach() запускает блок дважды. Для ID 4 найдётся Task Flow, для 999 find() вернёт undefined.
  [4, 999].forEach((id) => {
    // item — текущий объект из projects, id — число, которое ищем. find() останавливается на первом
    // совпадении.
    const project = projects.find((item) => item.id === id);
    console.log(`ЛР №12 — проект с ID ${id}:`, project);
    // Проверяем результат перед обращением к project.title. Если вернулось undefined, блок
    // пропускается.
    if (project) {
      console.log("Название найденного проекта:", project.title);
    }
  });

  // includes() ищет технологию в одном проекте. some() проверяет, есть ли хотя бы один такой
  // проект.
  ["React", "Vue"].forEach((technology) => {
    const exists = projects.some((project) => project.technologies.includes(technology));
    console.log(`ЛР №12 — есть проект на ${technology}:`, exists);
  });

  // Сохраняем ссылки на элементы HTML. querySelector берёт первый подходящий, querySelectorAll —
  // все подходящие.
  const projectsList = document.querySelector("#projects-list");
  const categoryButtons = document.querySelectorAll("#projects [data-category]");
  const techSelect = document.querySelector("#tech");
  const sortSelect = document.querySelector("#sort");
  const counter = document.querySelector("#count");
  const emptyState = document.querySelector("#empty-state");
  const showMoreButton = document.querySelector("#show-more");
  // ЛР 13: поле поиска
  const searchInput = document.querySelector("#project-search");
  // ЛР 13: кнопка очистки поиска
  const clearButton = document.querySelector("#clear-search");

  // pageSize — размер одной порции, limit — сколько карточек можно показать сейчас.
  const pageSize = 4;
  // all означает «любая категория или технология». default сохраняет исходный порядок.
  let category = "all";
  let technology = "all";
  let sortBy = "default";
  let limit = 4;
  // ЛР 13: текст поиска, в начале пусто
  let query = "";

  // Берём допустимые значения из интерфейса, чтобы устаревшие настройки не ломали фильтры.
  const savedFilters = readLab14Json("filters", {});
  const favoritesButton = document.querySelector("#favorites-toggle");
  const favoritesCount = document.querySelector("#favorites-count");
  const savedIds = readLab14Json("favorites", []);
  let favorites = projects.filter(project => Array.isArray(savedIds) && savedIds.includes(project.id))
    .map(project => project.id);
  let onlyFavorites = false;
  if ([...categoryButtons].some(button => button.dataset.category === savedFilters.category)) {
    category = savedFilters.category;
  }
  if ([...techSelect.options].some(option => option.value === savedFilters.technology)) {
    technology = savedFilters.technology;
  }
  if ([...sortSelect.options].some(option => option.value === savedFilters.sortBy)) {
    sortBy = savedFilters.sortBy;
  }
  techSelect.value = technology;
  sortSelect.value = sortBy;

  const projectJson = JSON.stringify(projects);
  console.log("ЛР14 — JSON", typeof projectJson, "Проектов до и после", projects.length, JSON.parse(projectJson).length);

  function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
  }

  function syncCategoryButtons() {
    categoryButtons.forEach(button => {
      const active = button.dataset.category === category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  // Задание 7. Каждая карточка собирается из DOM-элементов.
  function createProjectCard(project) {
    // createElement() создаёт тег в памяти. classList.add() назначает ему CSS-класс.
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    // src указывает путь к файлу, alt описывает изображение.
    image.src = project.image;
    image.alt = `Макет интерфейса ${project.title}`;
    image.width = 720;
    image.height = 400;

    const content = document.createElement("div");
    content.classList.add("project-meta");

    const title = document.createElement("h3");
    // textContent записывает значение в элемент как обычный текст.
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("ul");
    tags.classList.add("project-tags");
    tags.setAttribute("aria-label", "Технологии");
    // Для каждой технологии создаём один li и добавляем его в список ul.
    project.technologies.forEach((technology) => {
      const tag = document.createElement("li");
      tag.textContent = technology;
      tags.appendChild(tag);
    });

    const details = document.createElement("p");
    details.classList.add("project-details");

    const rating = document.createElement("span");
    rating.textContent = `★ ${project.rating}/5`;
    rating.setAttribute("aria-label", `Рейтинг ${project.rating} из 5`);

    const year = document.createElement("time");
    year.dateTime = String(project.year);
    year.textContent = project.year;

    // appendChild() вкладывает один элемент в другой. Здесь собираем готовую карточку.
    details.appendChild(rating);
    details.appendChild(year);
    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(tags);
    content.appendChild(details);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "category favorite-heart";
    heart.setAttribute("aria-label", `Избранное: ${project.title}`);
    const updateHeart = () => {
      const selected = favorites.includes(project.id);
      heart.textContent = selected ? "♥" : "♡";
      heart.setAttribute("aria-pressed", String(selected));
    };
    updateHeart();
    heart.addEventListener("click", () => {
      if (favorites.includes(project.id)) favorites = favorites.filter(id => id !== project.id);
      else favorites.push(project.id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      if (onlyFavorites) {
        updateProjects();
        favoritesButton.focus();
      } else {
        updateHeart();
        favoritesCount.textContent = String(favorites.length);
      }
    });
    content.appendChild(heart);
    card.appendChild(image);
    card.appendChild(content);

    // Возвращаем карточку. На страницу её добавит renderProjects().
    return card;
  }

  // Задание 8. При каждом выводе карточки строятся заново.
  function renderProjects(projects, limit = 4) {
    // Очищаем контейнер, чтобы карточки не дублировались при повторном выводе.
    projectsList.textContent = "";
    // slice(0, limit) берёт элементы до индекса limit, исключая его. При двух совпадениях и лимите
    // 4 берём оба.
    projects.slice(0, limit).forEach((project) => {
      projectsList.appendChild(createProjectCard(project));
    });
  }
  // ЛР 13: функция поиска
  function searchProjects(projects, query = "") {
    // ЛР 13: пробелы по краям убрать, буквы сделать маленькими
    query = query.trim().toLowerCase();
    // ЛР 13: оставить только проекты, где есть совпадение
    return projects.filter(project =>
      project.title.toLowerCase().includes(query) || // названии
      project.description.toLowerCase().includes(query) || // описании
      project.technologies.some(teach =>teach.toLowerCase().includes(query)) || //  технологиях
      String(project.year).includes(query) // по году
    );
  }

  // Задания 9–11. Сортировка меняет только копию результата.
  function filterProjects(projects, category = "all") {
    if (category === "all") {
      return projects;
    }
    // filter() создаёт массив проектов нужной категории. В исходном массиве остаются все проекты.
    return projects.filter((project) => project.category === category);
  }

  function filterByTechnology(projects, technology = "all") {
    if (technology === "all") {
      return projects;
    }
    // Оставляем проекты, у которых среди технологий есть выбранное значение.
    return projects.filter((project) => project.technologies.includes(technology));
  }

  function sortProjects(projects, sortBy = "default") {
    // Spread создаёт поверхностную копию. sort() переставляет элементы копии, сохраняя исходный
    // порядок projects.
    const sortedProjects = [...projects];

    // Значение из select выбирает режим. localeCompare() сравнивает названия, b - a задаёт убывание
    // для чисел.
    switch (sortBy) {
      case "title-asc":
        return sortedProjects.sort((a, b) => a.title.localeCompare(b.title));
      case "title-desc":
        return sortedProjects.sort((a, b) => b.title.localeCompare(a.title));
      case "rating-desc":
        return sortedProjects.sort((a, b) => b.rating - a.rating);
      case "year-desc":
        return sortedProjects.sort((a, b) => b.year - a.year);
      default:
        return sortedProjects;
    }
  }

  // Задания 12–14. Счётчик, порции карточек и отсутствие совпадений.
  function updateCounter(count) {
    // count — сколько найдено, projects.length — сколько всего, visible — сколько карточек видно.
    const visible = Math.min(count, limit);
    counter.textContent = `Найдено: ${count} из ${projects.length} · Показано: ${visible}`;
  }

  function showMore() {
    // Клик увеличивает лимит на 4, после чего список и счётчик обновляются.
    limit += pageSize;
    updateProjects();
  }

  function updateEmptyState(projects) {
    // toggle добавляет hidden при true и снимает при false. Сообщение видно при нуле совпадений.
    emptyState.classList.toggle("hidden", projects.length > 0);
    // Кнопка скрывается, когда лимит достиг количества найденных проектов. При нуле она тоже
    // скрыта.
    showMoreButton.classList.toggle("hidden", limit >= projects.length);
  }

  // Задание 15. Все элементы интерфейса получают один результат фильтрации.
  function updateProjects() {
    delayedUpdate.cancel();
    // Сначала фильтруем по категории, затем по технологии и сортируем получившийся список.
    // ЛР 13: сначала поиск, потом остальное
    const searched = searchProjects(projects, query);
    const byCategory = filterProjects(searched, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const filtered = onlyFavorites ? byTechnology.filter(project => favorites.includes(project.id)) : byTechnology;
    const sorted = sortProjects(filtered, sortBy);
    favoritesCount.textContent = String(favorites.length);

    // Из одного результата строим карточки, обновляем счётчик и переключаем видимость кнопки и
    // сообщения.
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
  }

  function resetLimitAndUpdate() {
    // При смене фильтра или сортировки возвращаемся к показу первой порции.
    limit = pageSize;
    updateProjects();
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // dataset.category читает HTML-атрибут data-category у нажатой кнопки.
      category = button.dataset.category;
      syncCategoryButtons();
      saveFilters();
      resetLimitAndUpdate();
    });
  });

  // change срабатывает при выборе пункта. value хранит значение выбранного option.
  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    saveFilters();
    resetLimitAndUpdate();
  });

  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    saveFilters();
    resetLimitAndUpdate();
  });

  // Передаём showMore без скобок. Браузер сам вызовет функцию при клике.
  showMoreButton.addEventListener("click", showMore);
  favoritesButton.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    favoritesButton.classList.toggle("active", onlyFavorites);
    favoritesButton.setAttribute("aria-pressed", String(onlyFavorites));
    resetLimitAndUpdate();
  });
  // Обновляем запрос сразу, откладываем только отрисовку.
  const delayedUpdate = debounce(updateProjects, 300);
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = pageSize;
    if (query.trim()) delayedUpdate();
    else updateProjects();
  });

  // ЛР 13: при клике на крестик
  clearButton.addEventListener("click", () => {
    // ЛР 13: очистить поле на экране
    searchInput.value = "";
    // ЛР 13: очистить текст поиска
    query = "";
    // ЛР 13: сброс на первые 4 карточки
    limit = 4;
    // ЛР 13: перерисовать список
    updateProjects()
  });
  // Первый вызов после подключения обработчиков рисует начальное состояние.
  syncCategoryButtons();
  updateProjects();
};
// ЛР 13: форма обратной связи
const contactForm = document.querySelector("#contact-form");
// ЛР 13: поле имени
const contactName = document.querySelector("#contact-name");
// ЛР 13: поле email
const contactEmail = document.querySelector("#contact-email");
// ЛР 13: поле телефона
const contactPhone = document.querySelector("#contact-phone");
// ЛР 13: поле сообщения
const contactMessage = document.querySelector("#contact-message");
// ЛР 13: ошибка имени
const nameError = document.querySelector("#name-error");
// ЛР 13: ошибка email
const emailError = document.querySelector("#email-error");
// ЛР 13: ошибка телефона
const phoneError = document.querySelector("#phone-error");
// ЛР 13: ошибка сообщения
const messageError = document.querySelector("#message-error");
// ЛР 13: поле услуги
const contactService = document.querySelector("#contact-service");
// ЛР 13: галочка согласия
const contactConsent = document.querySelector("#contact-consent");
// ЛР 13: ошибка услуги
const serviceError = document.querySelector("#service-error");
// ЛР 13: ошибка согласия
const consentError = document.querySelector("#consent-error");
// ЛР 13: счётчик сообщения 0 / 500
const messageCounter = document.querySelector("#message-counter");
// ЛР 13: общее сообщение "Спасибо!"
const formFeedback = document.querySelector("#form-feedback");
const statusText = document.querySelector("#status-text");
const formSpinner = formFeedback.querySelector(".form-spinner");
const sendButton = contactForm.querySelector('button[type="submit"]');
let sending = false;

function setState(type, message = "") {
  formFeedback.hidden = !type;
  formFeedback.classList.remove("loading", "success", "error");
  if (type) formFeedback.classList.add(type);
  statusText.textContent = message;
  formSpinner.hidden = type !== "loading";
  sendButton.disabled = type === "loading";
}

function updateMessageCounter() {
  messageCounter.textContent = `${contactMessage.value.length} / 500`;
}

contactMessage.value = (localStorage.getItem("draft") ?? "").slice(0, 500);
updateMessageCounter();

// ЛР 13: отправка формы
contactForm.addEventListener("submit", async (event) => {
  // ЛР 13: без перезагрузки страницы
  event.preventDefault();
  if (sending) return;
  // ЛР 13: очистить старую ошибку имени
  nameError.textContent = "";
  // ЛР 13: очистить старую ошибку email
  emailError.textContent = "";
  // ЛР 13: очистить старую ошибку телефона
  phoneError.textContent = "";
  // ЛР 13: очистить старую ошибку сообщения
  messageError.textContent = "";
  // ЛР 13: очистить старую ошибку услуги
  serviceError.textContent = "";
  // ЛР 13: очистить старую ошибку согласия
  consentError.textContent = "";
  // ЛР 13: очистить старое сообщение "Спасибо!"
  setState("");

  // ЛР 13: флаг, всё хорошо - true
  let isValid = true;

  // ЛР 13: имя без пробелов по краям
  const name = contactName.value.trim();
  // ЛР 13: если имя короче 2 букв
  if (name.length < 2) {
    // ЛР 13: показать ошибку имени
    nameError.textContent = "Имя должно быть от 2 букв";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }

  // ЛР 13: email без пробелов по краям
  const email = contactEmail.value.trim();
  // ЛР 13: проверка email: что-то @ что-то . что-то
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    // ЛР 13: показать ошибку email
    emailError.textContent = "Введите корректный email";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }

  // ЛР 13: телефон без пробелов
  const phone = contactPhone.value.replace(/\s/g, "");
  // ЛР 13: проверка телефона: +996 + 9 цифр
  if (!/^\+996\d{9}$/.test(phone)) {
    // ЛР 13: показать ошибку телефона
    phoneError.textContent = "Формат: +996700123456";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }

  // ЛР 13: сообщение без пробелов по краям
  const message = contactMessage.value.trim();
  // ЛР 13: если сообщение короче 10 символов
  if (message.length < 10) {
    // ЛР 13: показать ошибку сообщения
    messageError.textContent = "Сообщение от 10 символов";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }
  // ЛР 13: если сообщение длиннее 500 символов
  if (contactMessage.value.length > 500) {
    // ЛР 13: показать ошибку сообщения
    messageError.textContent = "Сообщение до 500 символов";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }

  // ЛР 13: услуга - значение выбранного option
  const service = contactService.value;
  // ЛР 13: если услуга не выбрана, первый option пустой
  if (service === "") {
    // ЛР 13: показать ошибку услуги
    serviceError.textContent = "Выберите услугу";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }

  // ЛР 13: согласие - checked true, если галочка стоит
  if (!contactConsent.checked) {
    // ЛР 13: показать ошибку согласия
    consentError.textContent = "Нужно согласие на обработку данных";
    // ЛР 13: флаг - есть ошибка
    isValid = false;
  }

  // ЛР 13: если есть ошибка - стоп, не отправлять
  if (!isValid) {
    setState("error", "Проверьте заполнение формы.");
    return;
  }

  // Считываем поля до блокировки. Объект нужен только для локальной проверки.
  const formData = Object.fromEntries(new FormData(contactForm));
  const inputs = [contactName, contactEmail, contactPhone, contactService, contactMessage, contactConsent];
  sending = true;
  setState("loading", "Отправляем…");
  inputs.forEach(input => { input.disabled = true; });
  try {
    // Сценарий воспроизводим: для ошибки укажите demo-error@example.com.
    const result = await sendForm(formData.email.trim().toLowerCase() !== "demo-error@example.com");
    contactForm.reset();
    updateMessageCounter();
    localStorage.removeItem("draft");
    setState("success", result);
  } catch (error) {
    setState("error", error.message);
  } finally {
    sending = false;
    sendButton.disabled = false;
    inputs.forEach(input => { input.disabled = false; });
  }
});

// ЛР 13: счётчик сообщения
contactMessage.addEventListener("input", () => {
  updateMessageCounter();
  localStorage.setItem("draft", contactMessage.value);
});
