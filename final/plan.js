// Для плану одну назву враховуємо раз, навіть якщо запитано кілька примірників.
export function makePlan(books, cart, days) {
  if (!Number.isInteger(days) || days < 1 || days > 14) {
    throw new RangeError("Виберіть від 1 до 14 днів.");
  }
  const chosen = books.filter(book => cart.has(book.id));
  const total = chosen.reduce((sum, book) => sum + book.pages, 0);
  const base = Math.floor(total / days);
  const extra = total % days;
  const schedule = [];
  let index = 0, page = 1;

  for (let day = 1; day <= days && index < chosen.length; day++) {
    // Надлишок розподіляємо по одній сторінці між першими днями.
    let left = base + (day <= extra ? 1 : 0);
    const parts = [];
    while (left > 0) {
      const book = chosen[index];
      const read = Math.min(left, book.pages - page + 1);
      const last = page + read - 1;
      parts.push("«" + book.title + "», с. " + page + (page === last ? "" : "–" + last));
      page = last + 1;
      left -= read;
      if (page > book.pages) {
        index++;
        page = 1;
      }
    }
    schedule.push("День " + day + " · " + parts.join(" / "));
  }
  const pace = base + (extra ? "–" + (base + 1) : "");
  return { total, pace, schedule };
}

export function makeRequest(books, cart, days) {
  const titles = books.filter(b => cart.has(b.id)).map(b =>
    "«" + b.title + "» · " + b.author + " × " + cart.get(b.id));
  return ["Полиця читача · Список для читальної зали", ...titles, "",
    "План читання", ...makePlan(books, cart, days).schedule, "",
    "Навчальний приклад. Список не є підтвердженням бронювання."].join("\n");
}
