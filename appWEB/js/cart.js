// ЛР 7. Дані кошика відокремлені від даних форми відгуку.
const cartKey = "book-club-cart";
const cartDialog = document.querySelector("#cartDialog");
const cartList = document.querySelector("#cartList");
const request = document.querySelector("#request");
const counter = document.querySelector("#counter");
const cart = new Map();

try {
  const saved = JSON.parse(localStorage.getItem(cartKey));
  for (const book of books) {
    const n = saved?.[book.id];
    if (Number.isInteger(n) && n > 0) cart.set(book.id, Math.min(n, book.copies));
  }
} catch {
  console.warn("Збережений кошик недоступний.");
}

function total() {
  return [...cart.values()].reduce((sum, n) => sum + n, 0);
}

let messageTimer;
function notify(text) {
  const target = document.querySelector("#message");
  clearTimeout(messageTimer);
  target.textContent = text;
  messageTimer = setTimeout(() => { target.textContent = ""; }, 2400);
}

function commitCart() {
  request.hidden = true;
  try {
    if (cart.size) localStorage.setItem(cartKey, JSON.stringify(Object.fromEntries(cart)));
    else localStorage.removeItem(cartKey);
  } catch {
    notify("Кошик доступний лише до перезавантаження");
  }
  counter.textContent = total();
  renderCatalog();
  if (cartDialog.open) renderCart();
}

function changeCount(book, delta) {
  const next = (cart.get(book.id) ?? 0) + delta;
  if (next > book.copies) return;
  if (next > 0) cart.set(book.id, next);
  else cart.delete(book.id);
  commitCart();
}

function addBook(book) {
  changeCount(book, 1);
  notify(`У кошику «${book.title}» · ${cart.get(book.id)} шт.`);
}

function renderCart() {
  cartList.innerHTML = books.filter(book => cart.has(book.id)).map(book => {
    const n = cart.get(book.id);
    return `<li data-id="${book.id}">
      <b>${book.title}</b>
      <button class="ghost" data-delta="-1" aria-label="Зменшити кількість «${book.title}»">−</button>
      <span>${n} з ${book.copies}</span>
      <button class="ghost" data-delta="1" aria-label="Збільшити кількість «${book.title}»"
        ${n >= book.copies ? "disabled" : ""}>+</button>
      <button class="ghost" data-delta="${-n}">Вилучити</button>
    </li>`;
  }).join("");
  document.querySelector("#cartSummary").textContent = cart.size
    ? `Видань у кошику — ${cart.size}. Усього примірників — ${total()}.`
    : "Кошик порожній. Виберіть видання в каталозі.";
  document.querySelector("#clearCart").disabled = !cart.size;
  document.querySelector("#saveRequest").disabled = !cart.size;
}

counter.textContent = total();
document.querySelector("#openCart").addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
});

cartList.addEventListener("click", event => {
  const button = event.target.closest("[data-delta]");
  if (!button) return;
  const book = books.find(b => b.id === button.closest("li").dataset.id);
  changeCount(book, Number(button.dataset.delta));
});

document.querySelector("#clearCart").addEventListener("click", () => {
  cart.clear();
  commitCart();
});

document.querySelector("#saveRequest").addEventListener("click", () => {
  const items = books.filter(b => cart.has(b.id)).map(b =>
    `«${b.title}» × ${cart.get(b.id)}`
  );
  request.textContent = "Чернетка на 14 днів. " + items.join(", ") +
    ". Покажіть список у читальній залі. Онлайн-бронювання не виконується.";
  request.hidden = false;
});
