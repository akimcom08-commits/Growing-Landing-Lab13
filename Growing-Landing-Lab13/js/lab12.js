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
  const categoryButtons = document.querySelectorAll("#projects .category");
  const techSelect = document.querySelector("#tech");
  const sortSelect = document.querySelector("#sort");
  const counter = document.querySelector("#count");
  const emptyState = document.querySelector("#empty-state");
  const showMoreButton = document.querySelector("#show-more");
  const searchInput = document.querySelector("#project-search");
  const clearButton = document.querySelector("#clear-search");

  // pageSize — размер одной порции, limit — сколько карточек можно показать сейчас.
  const pageSize = 4;
  // all означает «любая категория или технология». default сохраняет исходный порядок.
  let category = "all";
  let technology = "all";
  let sortBy = "default";
  let limit = 4;
  let query = "";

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
  function searchProjects(projects, query = "") {
    query = query.trim().toLowerCase();
    return projects.filter(project =>
      project.title.toLowerCase().includes(query) || 
      project.description.toLowerCase().includes(query) ||
      project.technologies.some(teach =>teach.toLowerCase().includes(query))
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
    // Сначала фильтруем по категории, затем по технологии и сортируем получившийся список.
    const searched = searchProjects(projects, query);
    const byCategory = filterProjects(searched, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTechnology, sortBy);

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
      categoryButtons.forEach((categoryButton) => {
        // Только выбранная кнопка получает класс active и aria-pressed="true".
        const isActive = categoryButton === button;
        categoryButton.classList.toggle("active", isActive);
        categoryButton.setAttribute("aria-pressed", String(isActive));
      });
      resetLimitAndUpdate();
    });
  });

  // change срабатывает при выборе пункта. value хранит значение выбранного option.
  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    resetLimitAndUpdate();
  });

  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    resetLimitAndUpdate();
  });

  // Передаём showMore без скобок. Браузер сам вызовет функцию при клике.
  showMoreButton.addEventListener("click", showMore);
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
  });

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects()
  });
  // Первый вызов после подключения обработчиков рисует начальное состояние.
  updateProjects();
};
const contactForm = document.querySelector("#contact-form");
const contactName = document.querySelector("#contact-name");
const contactEmail = document.querySelector("#contact-email");
const contactPhone = document.querySelector("#contact-phone");
const contactMessage = document.querySelector("#contact-message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const messageError = document.querySelector("#message-error");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  messageError.textContent = "";
  formFeedback.textContent = "";

  let isValid = true;

  const name = contactName.value.trim();
  if (name.length < 2) {
    nameError.textContent = "Имя должно быть от 2 букв";
    isValid = false;
  }

  const email = contactEmail.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.textContent = "Введите корректный email";
    isValid = false;
  }

  const phone = contactPhone.value.replace(/\s/g, "");
  if (!/^\+996\d{9}$/.test(phone)) {
    phoneError.textContent = "Формат: +996700123456";
    isValid = false;
  }

  const message = contactMessage.value.trim();
  if (message.length < 10) {
    messageError.textContent = "Сообщение от 10 символов";
    isValid = false;
  }

  if (!isValid) return;

  formFeedback.textContent = "Спасибо! Сообщение отправлено.";
  contactForm.reset();
});