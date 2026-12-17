let projectsCount = 6;   
let experience = 11;      
let age = 18;            

let level;               
let ageStatus;           
let juniorStatus;        
let levelError = false;  

if (projectsCount < 0) {
  level = "Некорректное количество проектов!";
  levelError = true;
} else if (projectsCount === 0) {
  level = "Нет проектов";
} else if (projectsCount <= 2) {
  level = "Новичок";
} else if (projectsCount <= 5) {
  level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
  level = "Продвинутый разработчик";
} else {
  level = "Опытный разработчик";
}

if (age >= 18) {
  ageStatus = "Совершеннолетний";
} else {
  ageStatus = "Несовершеннолетний";
}

if (levelError) {
  juniorStatus = "Невозможно определить (ошибка данных)";
} else if (age >= 18 && experience >= 6 && projectsCount >= 3) {
  juniorStatus = "Может претендовать на Junior";
} else {
  juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#projectsCountOut").textContent = projectsCount;
document.querySelector("#experienceOut").textContent = experience;
document.querySelector("#ageOut").textContent = age;
document.querySelector("#level").textContent = level;
document.querySelector("#ageStatus").textContent = ageStatus;
document.querySelector("#juniorStatus").textContent = juniorStatus;

if (levelError) {
  document.querySelector("#level").style.color = "#dc2626";
  document.querySelector("#juniorStatus").style.color = "#dc2626";
} else {
  document.querySelector("#level").style.color = "#2563eb";
  if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    document.querySelector("#juniorStatus").style.color = "#16a34a";
  } else {
    document.querySelector("#juniorStatus").style.color = "#b45309";
  }
}

let userRole = "student";   
let isRegistered = true;    
let basePrice = 15000;      

let hasAccess = false;      
let accessMessage;          
let discountPercent = 0;    
let discountSum = 0;        
let finalPrice = 0;         
let priceError = false;     

if (isRegistered && age >= 18 && (userRole === "student" || userRole === "teacher")) {
  hasAccess = true;
  accessMessage = "Доступ к проектам разрешён";
} else if (!isRegistered) {
  accessMessage = "Доступ запрещён (сначала зарегистрируйтесь!)";
} else if (age < 18) {
  accessMessage = "Доступ запрещён (только с 18 лет!)";
} else {
  accessMessage = "Доступ запрещён (нужен статус student или teacher)";
}

if (userRole === "student") {
  discountPercent = 40;
} else if (userRole === "teacher") {
  discountPercent = 20;
} else {
  discountPercent = 0; 
}

let basePriceText;
let discountPercentText;
let discountSumText;
let finalPriceText;

if (basePrice < 0) {
  priceError = true;
  basePriceText = "Некорректная стоимость!";
  discountPercentText = "—";
  discountSumText = "—";
  finalPriceText = "Некорректная стоимость!";
} else {
  discountSum = basePrice * discountPercent / 100;
  finalPrice = basePrice - discountSum;
  basePriceText = basePrice.toLocaleString("ru-RU") + " сом";
  discountPercentText = discountPercent + "%";
  discountSumText = discountSum.toLocaleString("ru-RU") + " сом";
  finalPriceText = finalPrice.toLocaleString("ru-RU") + " сом";
}

document.querySelector("#userRoleOut").textContent = userRole;
document.querySelector("#isRegisteredOut").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#accessMessage").textContent = accessMessage;
document.querySelector("#basePriceOut").textContent = basePriceText;
document.querySelector("#discountPercentOut").textContent = discountPercentText;
document.querySelector("#discountSumOut").textContent = discountSumText;
document.querySelector("#finalPriceOut").textContent = finalPriceText;

if (hasAccess) {
  document.querySelector("#accessMessage").style.color = "#16a34a";
} else {
  document.querySelector("#accessMessage").style.color = "#dc2626";
}

if (priceError) {
  document.querySelector("#basePriceOut").style.color = "#dc2626";
  document.querySelector("#finalPriceOut").style.color = "#dc2626";
} else {
  document.querySelector("#finalPriceOut").style.color = "#b45309";
}

let projectType = document.querySelector("#projectType").value;

let categoryName;
let categoryDescription;
let categoryExample;

switch (projectType) {
  case "web":
    categoryName = "Веб-сайт";
    categoryDescription = "Создание сайтов и веб-приложений для бизнеса и портфолио.";
    categoryExample = "Интернет-магазин";
    break;
  case "mobile":
    categoryName = "Мобильное приложение";
    categoryDescription = "Приложения для смартфонов с удобным интерфейсом.";
    categoryExample = "Приложение доставки";
    break;
  case "game":
    categoryName = "Игра";
    categoryDescription = "Разработка компьютерных игр.";
    categoryExample = "2D-платформер";
    break;
  case "design":
    categoryName = "UX/UI дизайн";
    categoryDescription = "Дизайн интерфейсов сайтов и приложений.";
    categoryExample = "Макет в Figma";
    break;
  case "other":
    categoryName = "Другое";
    categoryDescription = "Другие цифровые проекты.";
    categoryExample = "Собственный проект";
    break;
  default:
    categoryName = "Категория не найдена";
    categoryDescription = "—";
    categoryExample = "—";
}

document.querySelector("#categoryName").textContent = categoryName;
document.querySelector("#categoryDescription").textContent = categoryDescription;
document.querySelector("#categoryExample").textContent = categoryExample;


const developerName = "Акимбек";

const projectStatus = projectsCount >= 5 ? "Завершён" : "В разработке";

const dataError = levelError || priceError;

document.querySelector("#cardName").textContent = developerName;
document.querySelector("#cardAge").textContent = age + " лет (" + ageStatus.toLowerCase() + ")";
document.querySelector("#cardProjects").textContent = projectsCount;
document.querySelector("#cardExperience").textContent = experience + " мес.";
document.querySelector("#cardLevel").textContent = level;
document.querySelector("#cardJunior").textContent = juniorStatus;
document.querySelector("#cardCategory").textContent = categoryName;
document.querySelector("#cardDescription").textContent = categoryDescription;
document.querySelector("#cardExample").textContent = categoryExample;
document.querySelector("#cardAccess").textContent = hasAccess ? "Разрешён" : "Запрещён";
document.querySelector("#cardBasePrice").textContent = basePriceText;
document.querySelector("#cardDiscount").textContent = priceError ? "—" : discountPercentText + " (" + discountSumText + ")";
document.querySelector("#cardFinalPrice").textContent = finalPriceText;
document.querySelector("#cardProjectStatus").textContent = projectStatus;

document.querySelector("#cardAccess").style.color = hasAccess ? "#16a34a" : "#dc2626";
document.querySelector("#cardProjectStatus").style.color = projectStatus === "Завершён" ? "#16a34a" : "#b45309";
document.querySelector("#cardFinalPrice").style.color = priceError ? "#dc2626" : "#b45309";
document.querySelector("#cardLevel").style.color = levelError ? "#dc2626" : "#2563eb";

if (dataError) {
  document.querySelector("#cardDataCheck").textContent = "⚠ Обнаружены ошибочные данные: проверьте количество проектов и стоимость.";
  document.querySelector("#cardDataCheck").style.backgroundColor = "#fee2e2";
  document.querySelector("#cardDataCheck").style.color = "#b91c1c";
} else {
  document.querySelector("#cardDataCheck").textContent = "Я создаю веб-сайты, изучаю новые технологии и стремлюсь стать профессиональным разработчиком.";
}
