const selection = [
  [
    "assets/misto.webp",
    "Місто",
    "Валер’ян Підмогильний",
    "Вечірнє місто над Дніпром у променях сонця",
    "misto"
  ],
  [
    "assets/tyhrolovy.webp",
    "Тигролови",
    "Іван Багряний",
    "Тигр серед густих заростей тайги",
    "tyhrolovy"
  ],
  [
    "assets/lisova.webp",
    "Лісова пісня",
    "Леся Українка",
    "Місяць і вербові гілки над лісовим озером",
    "lisova"
  ],
  [
    "assets/more.webp",
    "На камені",
    "Михайло Коцюбинський",
    "Білий вітрильник на темно-синіх хвилях",
    "more"
  ],
  [
    "assets/intermezzo.webp",
    "Intermezzo",
    "Михайло Коцюбинський",
    "Сонце над хвилями золотого збіжжя",
    "intermezzo"
  ],
  [
    "assets/kaidashi.webp",
    "Кайдашева сім’я",
    "Іван Нечуй-Левицький",
    "Дозрілі груші на гілках саду",
    "kaidashi"
  ],
  [
    "assets/perehresni.webp",
    "Перехресні стежки",
    "Іван Франко",
    "Дві звивисті стежки крізь пагорби",
    "perehresni"
  ],
  [
    "assets/tini.webp",
    "Тіні забутих предків",
    "Михайло Коцюбинський",
    "Смереки на тлі туманних карпатських хребтів",
    "tini"
  ],
  [
    "assets/zemlia.webp",
    "Земля",
    "Ольга Кобилянська",
    "Зоране поле під великим червоним сонцем",
    "zemlia"
  ]
];
let current = 0;
const featured = document.querySelector("#featured-link");
function nextBook(step) {
  current = (current + step + selection.length) % selection.length;
  const [src, title, author, alt, id] = selection[current];
  const art = featured.querySelector("img");
  art.src = src;
  art.alt = alt;
  featured.href = "appWEB/index.html?title=" + encodeURIComponent(id);
  document.querySelector("#slide-num").textContent = String(current + 1).padStart(2, "0") + " / 09";
  document.querySelector("#slide-name").textContent = "«" + title + "» · " + author;
}
for (const button of document.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => nextBook(Number(button.dataset.step)));
}
document.querySelector(".featured").addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    nextBook(event.key === "ArrowLeft" ? -1 : 1);
  }
});
