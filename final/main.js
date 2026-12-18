import { makePlan, makeRequest } from "./plan.js";
import { loadBooks, filterBooks, slicePage, readShelf, persist, updateQuantity } from "./library.js";
import { cover, addButton, card, artCard, lineItem, pages, escapeHTML as esc } from "./render.js";

const $ = selector => document.querySelector(selector);
const catalog = $("#catalog");
const search = $("#search");
const genre = $("#genre");
const basket = $("#cartDialog");
const art = $("#artDialog");
let timer;

function announce(text) {
  clearTimeout(timer);
  $("#message").textContent = text;
  timer = setTimeout(() => { $("#message").textContent = ""; }, 2300);
}

async function start() {
  $("#loading").hidden = false;
  $("#failure").hidden = true;
  catalog.setAttribute("aria-busy", "true");
  let books;
  try {
    books = await loadBooks();
  } catch (error) {
    console.warn("Помилка завантаження", error);
    $("#failure").hidden = false;
    $("#retry").focus();
    return;
  } finally {
    $("#loading").hidden = true;
    catalog.setAttribute("aria-busy", "false");
  }
  search.disabled = genre.disabled = $("#openCart").disabled = false;
  $(".pager").hidden = false;
  const { cart, saved, days } = readShelf(books);
  const duration = $("#days");
  for (let i = 1; i <= 14; i++) {
    const unit = i === 1 ? "день" : i < 5 ? "дні" : "днів";
    duration.add(new Option(i + " " + unit, i));
  }
  duration.value = days;
  const byId = id => books.find(book => book.id === id);
  const total = () => [...cart.values()].reduce((sum, n) => sum + n, 0);
  let view, currentPage = 1, matched = [], slide = 0;
  const titles = { books: "Книжкова полиця", saved: "Обрані книжки", art: "Літературні краєвиди" };
  for (const value of new Set(books.map(b => b.genre))) genre.add(new Option(value, value));

  function render() {
    matched = filterBooks(books, search.value, genre.value, view === "saved" ? saved : null);
    const result = slicePage(matched, currentPage, view === "art" ? 9 : 3);
    currentPage = result.page;
    catalog.innerHTML = result.visible.map((book, i) => view === "art"
      ? artCard(book, result.start + i)
      : card(book, cart.get(book.id) || 0, saved.has(book.id))).join("");
    $("#counter").textContent = total();
    $("#savedCount").textContent = saved.size || "";
    $("#pages").hidden = result.count < 2;
    $("#pages").innerHTML = pages(result.count, result.page);
    $("#range").textContent = matched.length
      ? "Показано " + (result.start + 1) + "–" + (result.start + result.visible.length) + " із " + matched.length
      : "Збігів немає";
    $("#empty").hidden = matched.length > 0;
    const emptySaved = view === "saved" && !saved.size;
    $("#empty h2").textContent = emptySaved ? "Тут будуть ваші книжки" : "Нічого не знайдено";
    $("#empty p").textContent = emptySaved ? "Натисніть на закладку біля обкладинки в каталозі." : "Спробуйте іншу назву або жанр.";
    $("#reset").textContent = emptySaved ? "Відкрити каталог" : "Скинути фільтри";
  }

  function route() {
    const key = location.hash.slice(1);
    view = Object.hasOwn(titles, key) ? key : "books";
    $("#heading").textContent = titles[view];
    document.title = titles[view] + " · Полиця читача";
    for (const link of document.querySelectorAll(".top nav a")) {
      if (link.hash === "#" + view) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
    for (const d of document.querySelectorAll("dialog[open]")) d.close();
    search.value = genre.value = "";
    currentPage = 1;
    render();
    window.scrollTo(0, 0);
  }

  function showPlan() {
    $("#planner").hidden = !cart.size;
    if (!cart.size) return;
    const plan = makePlan(books, cart, Number(duration.value));
    $("#pace").textContent = plan.total + " стор. загалом · " + plan.pace + " стор. на день";
    $("#schedule").replaceChildren(...plan.schedule.map(text => {
      const row = document.createElement("li");
      row.textContent = text;
      return row;
    }));
  }

  function showCart() {
    showPlan();
    $("#cartList").innerHTML = books.filter(b => cart.has(b.id))
      .map(b => lineItem(b, cart.get(b.id))).join("");
    $("#cartSummary").textContent = !cart.size ? "Виберіть книжки в каталозі." :
      "Видань у кошику — " + cart.size + ". Примірників — " + total() + ".";
    $("#clearCart").disabled = $("#saveRequest").disabled = !cart.size;
    $("#request").hidden = true;
  }

  function commit(message) {
    const ok = persist(cart, saved, Number(duration.value));
    render();
    if (basket.open) showCart();
    if (!ok) announce("Зміни доступні лише до перезавантаження сторінки.");
    else if (message) announce(message);
  }
  function add(book) {
    if (updateQuantity(cart, book, 1)) {
      commit("У кошику «" + book.title + "» · " + cart.get(book.id) + " шт.");
      const row = $('.volume[data-id="' + book.id + '"]');
      (row.querySelector("[data-add]:enabled") || row.querySelector(".bookLink")).focus({preventScroll:true});
    }
  }
  function showArt(index) {
    slide = (index + matched.length) % matched.length;
    const book = matched[slide];
    $("#large").src = "../assets/" + book.id + ".webp";
    $("#large").alt = book.art;
    $("#artName").textContent = "«" + book.title + "» · " + (slide + 1) + " / " + matched.length;
    $("#next").disabled = $("#previous").disabled = matched.length < 2;
    if (!art.open) art.showModal();
  }
  function showBook(book) {
    $("#bookInfo").innerHTML = cover(book) + '<div class="description"><p class="eyebrow">' +
      esc(book.genre) + '</p><h2 id="bookName">' + esc(book.title) +
      '</h2><p class="dim">' + esc(book.author) + ' · ' + book.pages + ' стор.</p><p>' + esc(book.description) +
      '</p>' + addButton(book, cart.get(book.id) || 0) + '</div>';
    $("#bookDialog").showModal();
  }

  // Делегування працює також після зміни сторінки й фільтрації.
  catalog.addEventListener("click", event => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.hasAttribute("data-art")) return showArt(Number(target.dataset.art));
    const book = byId(target.closest(".volume").dataset.id);
    if (target.matches("[data-add]")) return add(book);
    if (target.matches(".bookLink")) return showBook(book);
    if (target.matches(".pin")) {
      if (saved.has(book.id)) saved.delete(book.id);
      else saved.add(book.id);
      commit(saved.has(book.id) ? "Додано в обране" : "Вилучено з обраного");
      $('[data-id="' + book.id + '"] .pin')?.focus({preventScroll:true});
    }
  });

  $("#bookDialog").addEventListener("click", event => {
    const btn = event.target.closest("[data-add]");
    if (btn) {
      $("#bookDialog").close();
      add(byId(btn.dataset.add));
    }
  });
  $("#pages").addEventListener("click", event => {
    const btn = event.target.closest("button[data-page]");
    if (!btn) return;
    currentPage = Number(btn.dataset.page);
    render();
    $('#pages [aria-current="page"]').focus({preventScroll:true});
    if (catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView();
  });
  search.addEventListener("input", () => { currentPage = 1; render(); });
  genre.addEventListener("change", () => { currentPage = 1; render(); });
  $("#reset").addEventListener("click", () => {
    if (view === "saved" && !saved.size) location.hash = "#books";
    else route();
  });
  $("#openCart").addEventListener("click", () => {
    $("#dayPlan").open = false;
    showCart();
    basket.showModal();
    basket.scrollTop = 0;
  });
  duration.addEventListener("change", () => {
    showPlan();
    if (!persist(cart, saved, Number(duration.value))) {
      $("#cartSummary").textContent = "Зміни зберігаються лише до перезавантаження сторінки.";
    }
  });
  $("#cartList").addEventListener("click", event => {
    const btn = event.target.closest("button[data-delta]");
    if (!btn) return;
    const book = byId(btn.closest("li").dataset.id);
    if (updateQuantity(cart, book, Number(btn.dataset.delta))) {
      const key = btn.dataset.delta;
      commit();
      const row = $('#cartList [data-id="' + book.id + '"]');
      const focus = row?.querySelector('[data-delta="' + key + '"]:enabled') ||
        row?.querySelector("button") || $("#cartList button") || $("#cartDialog .dismiss");
      focus.focus({preventScroll:true});
    }
  });
  $("#clearCart").addEventListener("click", () => { cart.clear(); commit(); });
  $("#saveRequest").addEventListener("click", () => {
    $("#items").textContent = books.filter(b => cart.has(b.id))
      .map(b => "«" + b.title + "» · " + b.author + " × " + cart.get(b.id)).join("\n");
    $("#request").hidden = false;
    $("#request").scrollIntoView({block:"nearest"});
  });
  $("#download").addEventListener("click", () => {
    const file = new Blob(["\uFEFF", makeRequest(books, cart, Number(duration.value))],
      {type:"text/plain;charset=utf-8"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Zapyt_na_knyhy.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  });
  $("#previous").onclick = () => showArt(slide - 1);
  $("#next").onclick = () => showArt(slide + 1);
  art.onkeydown = e => {
    if (e.key === "ArrowLeft") showArt(slide - 1);
    if (e.key === "ArrowRight") showArt(slide + 1);
  };
  for (const dialog of document.querySelectorAll("dialog")) {
    dialog.querySelector("[data-close]").onclick = () => dialog.close();
    dialog.addEventListener("click", event => {
      const box = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
    });
  }
  window.addEventListener("hashchange", route);
  route();
}
$("#retry").addEventListener("click", start);
start();
