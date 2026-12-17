// Читаем JSON из LocalStorage. Повреждённые данные заменяем значением по умолчанию.
function readLab14Json(key, fallback) {
  try {
    // getItem получает строку по ключу. JSON.parse превращает её обратно в объект или массив.
    // Если ключа нет, результат будет null, и оператор ?? вернёт fallback.
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    // Сюда попадём, если, например, в хранилище записана строка с некорректным JSON.
    return fallback;
  }
}

// Каждый вызов отменяет предыдущий таймер и передаёт функции свежие аргументы.
function debounce(fn, delay = 300) {
  // timerId хранится между вызовами, поэтому мы можем отменить предыдущий таймер.
  let timerId;
  const delayed = (...args) => {
    // При новом вводе отменяем старый запуск и заново отсчитываем 300 мс.
    clearTimeout(timerId);
    // ...args собирает аргументы выше и передаёт их в fn здесь.
    timerId = setTimeout(() => fn(...args), delay);
  };
  // cancel отменяет ожидающее обновление, например при очистке поиска.
  delayed.cancel = () => clearTimeout(timerId);
  return delayed;
}

// Promise имитирует отправку. Данные формы остаются в браузере.
function sendForm(success = true) {
  // Promise возвращается сразу. Код формы ждёт его результат через await.
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Через 2 секунды resolve возвращает сообщение об успехе.
      // При success = false reject передаёт ошибку, которую обработает catch в форме.
      if (success) resolve("Заявка принята!");
      else reject(new Error("Не удалось отправить заявку. Попробуйте ещё раз."));
    }, 2000);
  });
}

// Находим элемент счётчика внизу страницы.
const visitCounter = document.querySelector("#visit-count");
// Читаем число загрузок этой вкладки. Если записи ещё нет, начинаем с 0 и прибавляем 1.
const visits = (Number(sessionStorage.getItem("visits")) || 0) + 1;
// Хранилище принимает строки. Следующая перезагрузка прочитает уже обновлённое число.
sessionStorage.setItem("visits", String(visits));
// Показываем число пользователю обычным текстом.
visitCounter.textContent = String(visits);
