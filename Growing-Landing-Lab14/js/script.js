// ============================================================
// Growing Landing — js/script.js
// Подключается на index.html и about.html. Код для about.html выполняется
// только если на странице есть нужные элементы.
// ============================================================

// Проверка подключения (на любой странице)
console.log("Growing Landing: JavaScript подключён");

// Вспомогательная функция: найти элемент и записать в него текст
function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) {
    element.textContent = value;
  }
}

if (document.querySelector("#student-name")) {

  // ЗАДАНИЕ 1. Данные о себе (string, number, boolean)
  const studentName = "Акимбек";            // string
  const profession = "Веб-разработчик";    // string
  let city = "Бишкек";                         // string (let — город может смениться)
  let age = 18;                            // number (let — возраст растёт)
  const isStudent = true;                  // boolean
  const description = "Учусь делать современные сайты. Интересуюсь вёрсткой, дизайном и JavaScript.";

  console.log("Имя: " + studentName);
  console.log("Профессия: " + profession);
  console.log("Город: " + city);
  console.log("Возраст: " + age);
  console.log("Студент: " + isStudent);

  setText("#student-name", studentName);
  setText("#student-role", profession);
  setText("#student-city", city);
  setText("#student-age", age + " лет");
  setText("#student-status", isStudent ? "Студент" : "Не студент");
  setText("#student-desc", description);

  // ЗАДАНИЕ 2. Статистика и вычисления
  const completedProjects = 4;   // завершённые проекты
  const newProjects = 3;         // новые проекты
  const studyMonths = 6;         // месяцев обучения
  const projectGoal = 10;        // цель на год
  const hoursPerProject = 15;    // часов на один проект
  const groupSize = 3;           // размер команды для групповых проектов

  console.log("--- Арифметические операторы ---");

  // + сложение: сколько проектов всего
  const totalProjects = completedProjects + newProjects;
  console.log("Завершено проектов: " + completedProjects);
  console.log("Добавлено новых: " + newProjects);
  console.log("Всего проектов: " + totalProjects);              // 7

  // - вычитание: сколько проектов осталось до цели
  const leftToGoal = projectGoal - totalProjects;
  console.log("Осталось до цели: " + leftToGoal);               // 3

  // * умножение: сколько часов потрачено на все проекты
  const totalHours = totalProjects * hoursPerProject;
  console.log("Всего часов на проекты: " + totalHours);         // 105

  // / деление: среднее число завершённых проектов в месяц (дробное)
  const averagePerMonth = completedProjects / studyMonths;
  console.log("Среднее в месяц: " + averagePerMonth.toFixed(2)); // 0.67

  // % остаток: сколько проектов не хватит для полных команд
  const remainder = totalProjects % groupSize;
  console.log("Остаток при делении на группы: " + remainder);   // 1

  console.log("--- Операторы присваивания ---");
  let projectsCount = completedProjects;                  // =  -> 4
  console.log("Начальное значение (=): " + projectsCount);      // 4

  projectsCount += 2;                                     // += -> 6
  console.log("После += 2: " + projectsCount);                  // 6

  projectsCount -= 1;                                     // -= -> 5
  console.log("После -= 1: " + projectsCount);                  // 5

  projectsCount++;                                        // ++ -> 6
  console.log("После ++: " + projectsCount);                    // 6

  projectsCount--;                                        // -- -> 5
  console.log("После --: " + projectsCount);                    // 5

  console.log("--- Преобразование типов ---");
  const projectsText = "5";                       // строка
  const projectsFromText = Number(projectsText);  // строка -> число 5
  console.log('Строка "5" в число: ' + projectsFromText);       // 5
  console.log("Number('5') + 2: " + (projectsFromText + 2));    // 7

  const monthsAsText = String(studyMonths);       // число -> строка "6"
  console.log('Число ' + studyMonths + ' в строку: "' + monthsAsText + '"');
  console.log("typeof после String(): " + typeof monthsAsText); // string

  // Показатели на странице
  setText("#stat-total", totalProjects);
  setText("#stat-done", completedProjects);
  setText("#stat-avg", averagePerMonth.toFixed(1));
  setText("#stat-months", studyMonths);

  // Результат Number() / String() тоже выводим в HTML
  setText("#check-string-convert",
    'String(' + studyMonths + ') → "' + monthsAsText + '" (тип: ' + typeof monthsAsText + ')');

  // ЗАДАНИЕ 3. Строки и описание профиля
  const projectName = "Growing Landing";

  console.log("--- Строки ---");

  // .length — свойство (без скобок)
  const nameLength = studentName.length;
  console.log("Длина имени: " + nameLength);

  // Методы возвращают НОВУЮ строку — результат сохраняем в переменные
  const projectUpper = projectName.toUpperCase();
  const professionLower = profession.toLowerCase();
  console.log("Название проекта: " + projectUpper);
  console.log("Профессия: " + professionLower);

  // Предложение 1 — конкатенация через +
  const sentenceConcat = "Меня зовут " + studentName + ", я " + professionLower + ".";
  // Предложение 2 — шаблонная строка с ${}
  const sentenceTemplate = `Мне ${age} лет, я живу в городе ${city} и работаю над проектом ${projectUpper}.`;
  console.log("Конкатенация: " + sentenceConcat);
  console.log("Шаблонная строка: " + sentenceTemplate);

  const roleElement = document.querySelector("#info-profession");
  roleElement.textContent = "Профессия не указана";             // заглушка, чтобы было что читать
  const textBefore = roleElement.textContent;
  console.log("Текст до изменения: " + textBefore);
  roleElement.textContent = professionLower;                    // замена текста

  setText("#info-name", studentName);
  setText("#info-city", city);
  setText("#info-age", age + " лет");
  setText("#info-student", isStudent ? "Да" : "Нет");
  setText("#info-project", projectName);
  setText("#info-name-length", nameLength + " символов");
  setText("#sentence-concat", sentenceConcat);
  setText("#sentence-template", sentenceTemplate);

  // ЗАДАНИЕ 4. Проверка типов и диагностика
  console.log("--- typeof ---");
  console.log("Тип имени: " + typeof studentName);     // string
  console.log("Тип возраста: " + typeof age);          // number
  console.log("Тип студента: " + typeof isStudent);    // boolean

  // "5" + 2: оператор + при наличии строки склеивает (конкатенация) -> "52".
  // Number("5") + 2: сначала строка становится числом 5, затем обычное сложение -> 7.
  const concatResult = "5" + 2;
  const numberResult = Number("5") + 2;
  console.log("'5' + 2: " + concatResult);             // 52
  console.log("Number('5') + 2: " + numberResult);     // 7

  // NaN = "Not a Number": слово "Привет" невозможно превратить в число,
  // поэтому Number() возвращает NaN, а не ошибку.
  const nanResult = Number("Привет");
  console.log("Number('Привет'): " + nanResult);       // NaN

  setText("#check-types",
    "typeof: имя — " + typeof studentName + ", возраст — " + typeof age + ", студент — " + typeof isStudent);
  setText("#check-string-plus", '"5" + 2 = ' + concatResult + " (склейка строк)");
  setText("#check-number-plus", 'Number("5") + 2 = ' + numberResult + " (сложение чисел)");
  setText("#check-nan", 'Number("Привет") = ' + nanResult + " (преобразование не удалось)");
}

if (document.querySelector("#developer-name")) {

  // ---------- Задание 1 ----------
  // Блоки в index.html: .hero, #about, #statistics, #contact
  // Будущие свойства объекта developer:
  // 1) name  2) position  3) age  4) projectCount  5) monthsLearning  6) isAvailable

  // ---------- Задание 2 + 4 (contacts внутри объекта) ----------
  const developer = {
    name: "Акимбек",           // string
    position: "Web Developer", // string
    age: 18,                   // number
    projectCount: 2,           // number
    monthsLearning: 4,         // number
    isAvailable: true,         // boolean
    contacts: {
      email: "student@example.com",
      phone: "+996 555 000 000",
      city: "Бишкек"
    },
    // ЛР №9 Задание 2: массив навыков — 5 строк, а не 5 отдельных переменных
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    // ЛР №9 Задание 11: массив объектов услуг — пока 3, 4-я добавится через push() в Задании 14
    services: [
      { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
      { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
      { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
    ]
  };

  console.log("Имя:", developer.name);
  console.log("Профессия:", developer.position);

  // ---------- Задание 3 ----------
  console.log("typeof name:", typeof developer.name);
  console.log("typeof age:", typeof developer.age);
  console.log("typeof projectCount:", typeof developer.projectCount);
  console.log("typeof isAvailable:", typeof developer.isAvailable);
  // name — текст в кавычках, поэтому string; age и projectCount — числа без кавычек,
  // поэтому number; isAvailable — значение true/false, поэтому boolean.

  // ---------- Задание 4 (доступ через точку) ----------
  console.log("Email:", developer.contacts.email);
  console.log("Телефон:", developer.contacts.phone);
  console.log("Город:", developer.contacts.city);

  // ---------- Задание 5 (квадратные скобки) ----------
  console.log(developer["name"]);
  console.log(developer["contacts"]["city"]);
  // developer["name"] — ключ задан строкой "name", возвращается значение свойства name.
  // developer[name] — JS подставит значение переменной name (её нет -> ошибка)
  // или значение переменной как имя ключа (получится undefined).

  // ---------- Задание 6 ----------
  console.log("Прежняя профессия:", developer["position"]);
  developer["position"] = "JavaScript Developer";
  developer["projectCount"] = developer["projectCount"] + 1;
  developer["monthsLearning"] = developer["monthsLearning"] + 2;
  console.log("Новая профессия:", developer["position"]);
  console.log("Проектов:", developer["projectCount"]);
  console.log("Месяцев обучения:", developer["monthsLearning"]);

  // ---------- Задание 7 ----------
  developer.status = "Учусь и работаю";
  developer.contacts["telegram"] = "@student_demo";
  console.log("Статус:", developer.status);
  console.log("Telegram:", developer.contacts["telegram"]);

  // ---------- Задание 8 ----------
  console.log('"name" in developer:', "name" in developer);                 // true
  console.log('"portfolioUrl" in developer:', "portfolioUrl" in developer); // false
  console.log('"contacts" in developer:', "contacts" in developer);         // true
  console.log('"email" in developer.contacts:', "email" in developer.contacts); // true
  // email лежит не в самом developer, а во вложенном объекте contacts,
  // поэтому "email" in developer дал бы false, а "email" in developer.contacts — true.

  // ---------- Задание 9 ----------
  developer.middleName = undefined;
  developer.contacts.telegram = null;
  console.log('"middleName" in developer:', "middleName" in developer);                // true
  console.log("middleName === undefined:", developer.middleName === undefined);        // true
  console.log('"telegram" in developer.contacts:', "telegram" in developer.contacts);  // true
  console.log("telegram === null:", developer.contacts.telegram === null);             // true
  // Ключи существуют, хотя значения "пустые".

  // ---------- Задание 10 ----------
  developer.tempNote = "временная заметка";
  delete developer.tempNote;
  console.log('"tempNote" in developer:', "tempNote" in developer); // false
  console.log("developer.tempNote:", developer.tempNote);           // undefined
  // После delete ключа нет совсем. null — это ключ, который существует и хранит значение "пусто".

  // ---------- Задание 11: имя в .hero ----------
  const heroName = document.querySelector("#developer-name");
  heroName.textContent = "Привет! Я " + developer.name + " 👋";

  // ---------- Задание 12: профессия в .hero ----------
  const heroPosition = document.querySelector("#developer-position");
  heroPosition.textContent = developer.position;

  // ---------- Задание 13: город и email в #about ----------
  const cityElement = document.querySelector("#developer-city");
  const emailElement = document.querySelector("#developer-email");
  cityElement.textContent = "Город: " + developer.contacts.city;
  emailElement.textContent = "Email: " + developer.contacts.email;

  // ---------- Задание 14: статистика ----------
  const statProjects = document.querySelector("#stat-projects");
  const statExperience = document.querySelector("#stat-experience");
  statProjects.textContent = developer.projectCount;
  statExperience.textContent = developer.monthsLearning;
  // #stat-skills не трогаем и не удаляем.

  // ---------- Задание 15: статус (if/else) ----------
  const availabilityElement = document.querySelector("#developer-availability");
  if (developer.isAvailable === true) {
    availabilityElement.textContent = "Открыт к новым проектам";
  } else {
    availabilityElement.textContent = "Сейчас не принимаю проекты";
  }
  // Проверка двух состояний: поставьте isAvailable: false, обновите страницу — текст сменится.

  

  

  // ---------- Задание 2. Массив developer.skills уже добавлен в объект выше ----------
  console.log("--- ЛР №9: массив навыков ---");
  console.log("developer.skills:", developer.skills);
  console.log("typeof developer.skills:", typeof developer.skills); // object

  // ---------- Задание 3. Индексы массива ----------
  console.log("Первый навык [0]:", developer.skills[0]); // HTML
  console.log("Третий навык [2]:", developer.skills[2]); // JavaScript
  console.log("Последний навык [length - 1]:", developer.skills[developer.skills.length - 1]); // Figma
  // ---------- Задание 4. Изменяем элемент ----------
  const oldSkill = developer.skills[2]; // сохраняем старое значение "JavaScript"
  developer.skills[2] = "TypeScript"; // заменяем
  console.log("Было skills[2]:", oldSkill);
  console.log("Стало skills[2]:", developer.skills[2]);
  // Вопрос с подвохом: можно ли менять элементы массива, если developer через const?
  // Ответ: да, const защищает только саму переменную, а не содержимое массива/объекта.
  // Возвращаем "JavaScript" обратно, чтобы дальше работали задания 6-10.
  developer.skills[2] = "JavaScript";
  console.log("Вернули skills[2]:", developer.skills[2]);

  // ---------- Задание 5. length и статистика ----------
  const skillsCountElement = document.querySelector("#skills-count");
  if (skillsCountElement) {
    skillsCountElement.textContent = developer.skills.length; // 5
  }
  console.log("Количество навыков (length):", developer.skills.length);
  // Вопрос с подвохом: почему последний индекс равен length - 1, а не length?
  // Ответ: потому что счёт индексов идёт с 0. Если элементов 5, последний имеет индекс 4 = 5 - 1.

  // ---------- Задание 6. Метод push() ----------
  developer.skills.push("React");
  console.log("После push('React') длина:", developer.skills.length); // 6
  console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]); // React
  // Обновляем счётчик на странице, теперь там 6
  if (skillsCountElement) {
    skillsCountElement.textContent = developer.skills.length;
  }
  // Вопрос с подвохом: что возвращает push()?
  // Ответ: новую длину массива (6), а не добавленный элемент.

  // ---------- Задание 7. Метод pop() ----------
  const removedSkill = developer.skills.pop(); // удаляет последний "React" и возвращает его
  console.log("Удалённый навык (pop):", removedSkill); // React
  console.log("Длина после pop:", developer.skills.length); // снова 5
  // Обновляем счётчик после удаления — снова 5
  if (skillsCountElement) {
    skillsCountElement.textContent = developer.skills.length;
  }
  // Вопрос с подвохом: что вернёт pop() для пустого массива?
  // Ответ: undefined, массив останется пустым, ошибки не будет.

  // ---------- Задание 8. Цикл for ----------
  console.log("--- for: навыки по индексам ---");
  for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
  }
  // Вопрос с подвохом: что будет, если i <= developer.skills.length?
  // Ответ: на последней итерации i = 5, а skills[5] — undefined, выведется лишняя строка "5 undefined".

  // ---------- Задание 9. while и for...of ----------
  console.log("--- while: те же навыки ---");
  let j = 0;
  while (j < developer.skills.length) {
    console.log(j, developer.skills[j]);
    j++; // без этого будет бесконечный цикл
  }
  console.log("--- for...of: навыки без индекса ---");
  for (const skill of developer.skills) {
    console.log(skill);
  }
  // Вопрос с подвохом: что будет, если забыть i++ в while?
  // Ответ: j навсегда останется 0, условие всегда true — бесконечный цикл, страница зависнет.

  // ---------- Задание 10. Вывод навыков в DOM ----------
  // В index.html в #about уже есть <div id="skills-list"></div>
  // С ЛР №10 генерация бейджей вынесена в функции createSkillTag() и renderSkills() (см. ниже).
  // Дополнительно: показываем то же число в блоке статистики #statistics
  const statSkills = document.querySelector("#stat-skills");
  if (statSkills) {
    statSkills.textContent = developer.skills.length;
  }

  // ---------- Задание 11. Массив developer.services уже добавлен в объект выше ----------
  console.log("--- ЛР №9: массив услуг ---");
  console.log("Первая услуга:", developer.services[0].title); // Лендинги
  console.log("Всего услуг (до push):", developer.services.length); // 3
  
  // ---------- Задание 1. Function Declaration: sayHello() ----------
  console.log("--- ЛР №10, задание 1: sayHello ---");
  function sayHello() {
    console.log("Привет, Growing Landing!");
  }
  sayHello(); // первый вызов
  sayHello(); // второй вызов — два сообщения в Console
  // Объявление только создаёт функцию, а вызов (круглые скобки) запускает её код.

  // ---------- Задание 2. Параметр и аргумент: greet(name) ----------
  console.log("--- ЛР №10, задание 2: greet ---");
  function greet(name) { // name — параметр (имя в определении функции)
    console.log("Привет, " + name + "!");
  }
  greet("Айбек"); // "Айбек" — аргумент (значение при вызове)
  greet("Алина"); // "Алина" — другой аргумент, та же функция

  // ---------- Задание 3. Несколько параметров: calculateTotal() ----------
  console.log("--- ЛР №10, задание 3: calculateTotal ---");
  function calculateTotal(price, quantity) { // price и quantity — параметры
    return price * quantity;
  }
  const total = calculateTotal(500, 3); // 500 и 3 — аргументы, передаются по порядку
  console.log(total); // 1500
  console.log(calculateTotal(500, 3)); // 1500

  // ---------- Задание 4. Возврат значения: calculateDiscount() ----------
  console.log("--- ЛР №10, задание 4: calculateDiscount ---");
  function calculateDiscount(price, percent) {
    return price - price * percent / 100; // цена после скидки
  }
  const finalPrice = calculateDiscount(1000, 15);
  console.log(finalPrice); // 850

  // ---------- Задание 5. console.log() против return ----------
  console.log("--- ЛР №10, задание 5: console.log и return ---");
  function printNumber() {
    console.log(10); // только выводит, ничего не возвращает
  }
  function returnNumber() {
    return 10; // возвращает значение вызывающему коду
  }
  const a = printNumber(); // в консоль выведется 10, но a получит undefined
  const b = returnNumber(); // b === 10
  console.log(a); // undefined
  console.log(b); // 10
  // Функция без return всегда возвращает undefined.

  // ---------- Задание 6. Область видимости: getDeveloperInfo() ----------
  console.log("--- ЛР №10, задание 6: область видимости ---");
  function getDeveloperInfo() {
    // developer объявлен снаружи (внешняя область) — функция его видит.
    const info = "Разработчик: " + developer.name; // info — локальная переменная
    return info;
  }
  console.log(getDeveloperInfo());
  // console.log(info); // ReferenceError: info is not defined — локальная переменная недоступна снаружи

  // ---------- Задание 7. Function Expression: getProjectCount ----------
  console.log("--- ЛР №10, задание 7: Function Expression ---");
  const getProjectCount = function () {
    return developer.projectCount;
  };
  console.log(getProjectCount()); // вызов строго ПОСЛЕ объявления

  // ---------- Задание 8. Arrow Function: getExperience ----------
  console.log("--- ЛР №10, задание 8: Arrow Function ---");
  const getExperience = () => developer.monthsLearning; // неявный return
  console.log(getExperience());

  // ---------- Задание 9. Сравнение трёх способов ----------
  console.log("--- ЛР №10, задание 9: три способа ---");
  function first() {            // Function Declaration
    return "JavaScript";
  }
  const second = function () {  // Function Expression
    return "JavaScript";
  };
  const third = () => "JavaScript"; // Arrow Function (неявный return)
  console.log(first(), second(), third());
  // Почему Declaration можно вызвать до объявления, а функции в const — нет:
  // Function Declaration поднимается (hoisting): JS регистрирует её ещё до выполнения кода.
  // second и third — обычные константы: пока выполнение не дошло до строки с const,
  // переменная не инициализирована, и обращение к ней даёт ReferenceError.

  // ---------- Задание 10. showSkills(skills): массив как аргумент ----------
  console.log("--- ЛР №10, задание 10: showSkills ---");
  function showSkills(skills) { // skills — параметр-массив
    console.log("Навыки разработчика:");
    for (let i = 0; i < skills.length; i++) {
      console.log("- " + skills[i]);
    }
  }
  showSkills(developer.skills); // существующий массив передаём как аргумент

  // ---------- Задание 11. createSkillTag(skill): один DOM-элемент ----------
  // Только создаёт и возвращает span. На страницу НЕ добавляет — это делает renderSkills().
  function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-badge"); 
    tag.textContent = skill;
    return tag;
  }

  // ---------- Задание 12. renderSkills(skills): вывод навыков ----------
  function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    if (!container) {
      return; // на странице нет контейнера — нечего выводить
    }
    container.replaceChildren(); // очищаем, чтобы повторный вызов не дублировал бейджи
    for (let i = 0; i < skills.length; i++) {
      container.appendChild(createSkillTag(skills[i]));
    }
  }

  // ---------- Задание 13. createServiceCard(service, index) ----------
  // span.service-icon, span.card-number, h3, p, span.card-arrow
  function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0"); // 01, 02, 03, 04

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    return card; // готовый элемент; добавляет его на страницу renderServices()
  }

  // ---------- Задание 14. renderServices(services): список карточек ----------
  function renderServices(services) {
    const container = document.querySelector("#services-list");
    if (!container) {
      return;
    }
    container.replaceChildren(); // очищаем контейнер — без дубликатов при повторном вызове
    for (let i = 0; i < services.length; i++) {
      const card = createServiceCard(services[i], i);
      container.appendChild(card);
    }
  }

  // ---------- Задание 15. Добавляем услугу и проверяем проект ----------
  if (developer.services.length === 3) {
    developer.services.push({
      icon: "⚙",
      title: "Веб-приложения",
      description: "Разработка интерактивных веб-приложений."
    });
  }
  console.log("Услуг в массиве:", developer.services.length); // 4

  // 2) Выводим навыки и услуги
  renderSkills(developer.skills);
  renderServices(developer.services);

  // 3) Меняем title одной услуги и рисуем заново — карточки обновятся без дубликатов
  const oldTitle = developer.services[1].title;
  developer.services[1].title = "Адаптивные сайты";
  renderServices(developer.services);
  console.log("Карточек после обновления:", document.querySelector("#services-list").children.length); // 4
  console.log("Заголовок 2-й карточки:", document.querySelector("#services-list").children[1].querySelector("h3").textContent);

  // Возвращаем исходное название и перерисовываем, чтобы на странице остался оригинал
  developer.services[1].title = oldTitle;
  renderServices(developer.services);

}

 
