// Завдання 1–3. Показуємо відповідь і в діалоговому вікні, і на сторінці.
function answer(value) {
  log(value);
  alert(value);
}
function task1() {
  const hour = prompt("Час ГГ:ХХ");
  console.log("Час: " + hour);
  if (!hour || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hour)) return answer("Некоректний час");
  const minute = Number(hour.split(":")[1]);
  answer("Чверть години: " + (Math.floor(minute / 15) + 1));
}
function task2() {
  const day = prompt("День 1–7");
  let finish;
  switch (day) {
    case "1": finish = "Понеділок"; break;
    case "2": finish = "Вівторок"; break;
    case "3": finish = "Середа"; break;
    case "4": finish = "Четвер"; break;
    case "5": finish = "П’ятниця"; break;
    case "6": finish = "Субота"; break;
    case "7": finish = "Неділя"; break;
    default: finish = "Помилка";
  }
  answer(finish);
}
function task3() {
  const users = { User1: "book123", User2: "pass222", User3: "pass333" };
  let name = prompt("Логін User1–User3");
  if (!name) name = prompt("Повторіть логін");
  if (!name) return answer("Cancelled");
  if (!Object.hasOwn(users, name)) return answer("I don't know you");
  const password = prompt("Пароль");
  answer(password === users[name] ? "Hello, " + name : "Incorrect password");
}

// Завдання 4–6. Функції повертають результат, виведення виконує bench.js.
function getShippingMessage(country, price, deliveryFee) {
  return "Shipping to " + country + " will cost " + (price + deliveryFee) + " credits";
}
function makeTransaction(quantity, pricePerDroid, customerCredits) {
  const totalPrice = quantity * pricePerDroid;
  if (totalPrice > customerCredits) return "Insufficient funds!";
  return "You ordered " + quantity + " droids worth " + totalPrice + " credits!";
}
function makeArray(firstArray, secondArray, maxLength) {
  return firstArray.concat(secondArray).slice(0, maxLength);
}

// Завдання 7. Варіант 2.
function analyzeArray(a) {
  const evenValues = a.filter((_, i) => i % 2 === 0);
  const max = Math.max(...a);
  const minOdd = Math.min(...a.filter((_, i) => i % 2 === 1));
  return {
    sum: evenValues.reduce((sum, n) => sum + n, 0),
    max, maxIndex: a.indexOf(max),
    minOdd, minOddIndex: a.findIndex((n, i) => i % 2 === 1 && n === minOdd),
    sorted: [...a].sort((x, y) => x - y)
  };
}
const randomNumber = () => Math.floor(Math.random() * 41) - 20;
function task7() {
  const n = Number(prompt("Кількість елементів (2–100)", "6"));
  if (!Number.isInteger(n) || n < 2 || n > 100) return log("Некоректна кількість");
  const input = Array.from({ length: n }, randomNumber);
  log({ input, ...analyzeArray(input) });
}

// Завдання 8. Вставлення 25 після другого елемента матриці.
function task8() {
  const matrix = Array.from({ length: 2 }, () => Array.from({ length: 4 }, randomNumber));
  const result = matrix.flat();
  const first = result[0];
  const last = result.at(-1);
  result.splice(2, 0, 25);
  log({ matrix, first, last, result });
}

// Завдання 9. Два меню формуються з одного масиву.
const menu = [
  { title: "Каталог", items: [["Книги", "../appWEB/index.html"], ["Про клуб", "../appWEB/about.html"]] },
  { title: "Роботи", items: [["Звіт", "../appRECORD/index.html"], ["Резюме", "../INDEPENDENT/index.html"]] }
];
function renderMenus() {
  for (const target of document.querySelectorAll("[data-menu]")) {
    target.replaceChildren();
    for (const item of menu) {
      const group = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = item.title;
      group.append(summary);
      for (const [label, url] of item.items) {
        const a = document.createElement("a");
        a.textContent = label;
        a.href = url;
        group.append(a);
      }
      target.append(group);
    }
  }
}
// Завдання 10. Форма входу в appWEB/index.html, обробник у appWEB/js/catalog.js.
