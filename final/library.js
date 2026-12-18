export function validCatalog(entries) {
  const labels = ["title", "author", "genre", "description", "art"];
  return Array.isArray(entries) && entries.length > 0 &&
    entries.every(b => b && typeof b.id === "string" && /^[a-z]+$/.test(b.id) &&
      Number.isSafeInteger(b.copies) && b.copies > 0 &&
      Number.isSafeInteger(b.pages) && b.pages > 0 &&
      typeof b.tint === "string" && /^#[0-9a-f]{6}$/i.test(b.tint) &&
      labels.every(k => typeof b[k] === "string" && b[k].trim())) &&
    new Set(entries.map(b => b.id)).size === entries.length;
}

export async function loadBooks() {
  const response = await fetch("./books.json");
  if (!response.ok) throw new Error("HTTP " + response.status);
  const entries = await response.json();
  if (!validCatalog(entries)) throw new Error("Некоректна структура каталогу");
  return entries;
}

export const normalize = text => text.toLocaleLowerCase("uk").replace(/[’‘ʼ']/g,"").trim();
export function filterBooks(books, query, genre, allowed) {
  const term = normalize(query);
  return books.filter(b => (!allowed || allowed.has(b.id)) &&
    (!genre || b.genre === genre) && normalize(b.title + " " + b.author).includes(term));
}

export function slicePage(books, requested, perPage = 3) {
  const count = Math.ceil(books.length / perPage);
  const page = Math.max(1, Math.min(requested, count));
  const start = (page - 1) * perPage;
  return { count, page, start, visible: books.slice(start, start + perPage) };
}

export function readShelf(books) {
  const cart = new Map(), saved = new Set();
  let days = 14;
  try {
    const stored = JSON.parse(localStorage.getItem("polycya.final.v1"));
    if (Number.isInteger(stored?.days) && stored.days >= 1 && stored.days <= 14) days = stored.days;
    for (const book of books) {
      const n = stored?.cart?.[book.id];
      if (Number.isInteger(n) && n > 0) cart.set(book.id, Math.min(n, book.copies));
      if (Array.isArray(stored?.saved) && stored.saved.includes(book.id)) saved.add(book.id);
    }
  } catch {
    console.warn("Сховище недоступне або містить пошкоджені дані.");
  }
  return {cart, saved, days};
}

export function persist(cart, saved, days) {
  try {
    if (!cart.size && !saved.size && days === 14) localStorage.removeItem("polycya.final.v1");
    else localStorage.setItem("polycya.final.v1", JSON.stringify({
      cart: Object.fromEntries(cart), saved: [...saved], days
    }));
    return true;
  } catch { return false; }
}

export function updateQuantity(cart, book, delta) {
  const n = (cart.get(book.id) || 0) + delta;
  if (!Number.isInteger(n) || n > book.copies || n < 0) return false;
  if (n === 0) cart.delete(book.id);
  else cart.set(book.id, n);
  return true;
}
