const output = document.querySelector("#output");
const list = document.querySelector(".task-list");
const articles = [...document.querySelectorAll("[data-work]")];
const headings = articles.filter(item => item.dataset.work === "5")
  .map(item => item.querySelector("h2").textContent);
const report = document.querySelector("#to-report");
const runAll = document.querySelector("#run-all");
let lesson;
let currentItem;

function log(value) {
  console.log(value);
  let text = typeof value === "string" ? value : JSON.stringify(value);
  if (text.length > 72 && typeof value === "object") text = JSON.stringify(value, null, 2);
  output.textContent += text + "\n";
  output.scrollTop = output.scrollHeight;
}
function clearLog() {
  clearTimeout(pendingMessage);
  output.textContent = "";
}
function choose(number) {
  clearLog();
  currentItem = number;
  for (const article of articles) {
    article.hidden = Number(article.dataset.work) !== lesson || Number(article.dataset.item) !== number;
  }
  for (const button of list.children) {
    button.setAttribute("aria-pressed", String(Number(button.dataset.index) === number));
  }
  runAll.hidden = lesson !== 5;
}
function switchLesson() {
  lesson = location.hash === "#lab5" ? 5 : 4;
  for (const tab of document.querySelectorAll(".tabs a")) {
    if (tab.dataset.tab === "lab" + lesson) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  report.href = "../appRECORD/index.html#lab" + lesson;
  report.textContent = "До звіту №" + lesson + " →";
  list.replaceChildren();
  for (const item of articles.filter(a => a.dataset.work === String(lesson))) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.index = item.dataset.item;
    const label = item.querySelector("h2").textContent;
    button.innerHTML = "<span>" + item.dataset.item.padStart(2, "0") + "</span>" + label;
    button.addEventListener("click", () => choose(Number(item.dataset.item)));
    list.append(button);
  }
  choose(1);
  window.scrollTo(0,0);
}

for (const button of document.querySelectorAll("[data-run]")) {
  button.addEventListener("click", () => {
    clearLog();
    if (lesson === 5) return exercises[currentItem - 1]();
    const operations = { 1:task1, 2:task2, 3:task3, 7:task7, 8:task8, 9:renderMenus };
    operations[currentItem]();
    if (currentItem === 9) log("Побудовано два меню. Групи — Каталог, Роботи.");
  });
}
function toArray(raw) {
  const values = raw.split(",").map(value => value.trim());
  if (values.some(value => value === "" || !Number.isFinite(Number(value)))) return null;
  return values.map(Number);
}
for (const form of document.querySelectorAll(".inputs")) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    clearLog();
    const x = Object.fromEntries(new FormData(form));
    if (form.id === "registration") {
      submitForm(x, user => log("Зареєстровано: " + user.name.trim()), message => log(message));
      return;
    }
    if (currentItem === 4) {
      if (!x.country.trim()) return log("Вкажіть країну");
      log(getShippingMessage(x.country.trim(), +x.price, +x.fee));
    } else if (currentItem === 5) {
      log(makeTransaction(+x.amount, +x.unit, +x.balance));
    } else {
      const a = toArray(x.first);
      const b = toArray(x.second);
      if (!a || !b) return log("Перевірте числа та коми між ними");
      log(makeArray(a, b, +x.limit));
    }
  });
}
runAll.addEventListener("click", () => { clearLog(); lesson5(); });
document.querySelector("#empty-log").addEventListener("click", clearLog);
window.addEventListener("hashchange", switchLesson);
renderMenus();
switchLesson();
