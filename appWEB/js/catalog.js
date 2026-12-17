const catalog = document.querySelector("#catalog");
const bookDialog = document.querySelector("#bookDialog");
const pages = document.querySelector("#pages");
const search = document.querySelector("#search");
const perPage = 3;
let page = 1;

function cover(book) {
  return `<span class="paper" style="--tint:${book.tint}">
    <span class="cover">
      <small>${book.author}</small>
      <b>${book.title}</b>
      <img src="${book.image}" alt="${book.art}">
    </span>
  </span>`;
}

function addButton(book) {
  const full = (cart.get(book.id) ?? 0) >= book.copies;
  return `<button data-add="${book.id}" ${full ? "disabled" : ""}>
    ${full ? "У кошику" : "+ У кошик"}
  </button>`;
}

// ЛР 7. Спочатку фільтруємо книги, потім вибираємо одну сторінку.
function renderCatalog() {
  const query = search.value.trim().toLocaleLowerCase("uk");
  const matches = books.filter(book => book.matches(query));
  const count = Math.ceil(matches.length / perPage);
  page = Math.max(1, Math.min(page, count));
  const start = (page - 1) * perPage;
  const selection = matches.slice(start, start + perPage);
  catalog.innerHTML = selection.map(book => `
    <article class="volume" data-id="${book.id}">
      <button class="bookLink" aria-haspopup="dialog" aria-label="Опис книги «${book.title}»">
        ${cover(book)}
        <span class="title">${book.title}</span>
        <span class="author">${book.author}</span>
      </button>
      <div class="action">
        <span class="dim">Примірників · ${book.copies}</span>
        ${addButton(book)}
      </div>
    </article>`).join("");

  document.querySelector("#empty").hidden = matches.length > 0;
  document.querySelector("#range").textContent = matches.length
    ? `Видання ${start + 1}–${start + selection.length} з ${matches.length}`
    : "Збігів немає";
  pages.hidden = count < 2;
  pages.innerHTML = `
    <button class="ghost" data-page="${page - 1}" aria-label="Попередня" ${page === 1 ? "disabled" : ""}>←</button>
    ${Array.from({ length: count }, (_, i) =>
      `<button data-page="${i+1}" ${i+1 === page ? 'aria-current="page"' : 'class="ghost"'}>${i+1}</button>`
    ).join("")}
    <button class="ghost" data-page="${page + 1}" aria-label="Наступна" ${page >= count ? "disabled" : ""}>→</button>`;
}

// ЛР 6. Обробник залишається на контейнері після зміни сторінки.
catalog.addEventListener("click", event => {
  const card = event.target.closest(".volume");
  if (!card || !catalog.contains(card)) return;
  const book = books.find(b => b.id === card.dataset.id);
  if (event.target.closest("[data-add]")) {
    addBook(book);
    return;
  }
  if (!event.target.closest(".bookLink")) return;
  showBook(book);
});

function showBook(book) {
  document.querySelector("#bookInfo").innerHTML = `
    ${cover(book)}
    <div class="description">
      <p class="eyebrow">${book.genre}</p>
      <h2 id="bookName">${book.title}</h2>
      <p class="dim">${book.author}</p>
      <p>${book.description}</p>
      ${addButton(book)}
    </div>`;
  bookDialog.showModal();
}

bookDialog.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  bookDialog.close();
  addBook(books.find(book => book.id === button.dataset.add));
});

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => {
    const box = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right ||
        e.clientY < box.top || e.clientY > box.bottom)) dialog.close();
  });
}

pages.addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (!button) return;
  page = Number(button.dataset.page);
  renderCatalog();
  pages.querySelector('[aria-current="page"]').focus({ preventScroll: true });
  if (catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView();
});

search.addEventListener("input", () => {
  page = 1;
  renderCatalog();
});

renderCatalog();

// Збережено форму входу початкової версії клубу (ЛР №4).
document.querySelector("#login").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const ok = data.get("user").trim() === "User1" && data.get("password") === "book123";
  const status = document.querySelector("#status");
  status.dataset.ok = String(ok);
  status.textContent = ok ? "Вхід успішний (демо)" : "Невірні дані";
  event.currentTarget.elements.password.value = "";
});

// Перехід з ілюстрації на головній сторінці або з таблиці.
const selectedId = new URLSearchParams(location.search).get("title");
const selectedIndex = books.findIndex(book => book.id === selectedId);
if (selectedIndex !== -1) {
  page = Math.floor(selectedIndex / perPage) + 1;
  renderCatalog();
  showBook(books[selectedIndex]);
  if (location.protocol !== "file:") history.replaceState(null, "", location.pathname + location.hash);
}
