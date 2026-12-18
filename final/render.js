const escaped = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => escaped[c]);
const image = book => "../assets/" + book.id + "-small.webp";

export function cover(book) {
  return '<span class="paper" style="--tint:' + book.tint + '">' +
    '<span class="cover"><small>' + escapeHTML(book.author) + '</small>' +
    '<b>' + escapeHTML(book.title) + '</b><img src="' + image(book) +
    '" alt="' + escapeHTML(book.art) + '"></span></span>';
}

export function addButton(book, n) {
  return '<button data-add="' + book.id + '"' + (n >= book.copies ?
      ' disabled>У кошику' : '>+ У кошик') + '</button>';
}

export function card(book, n, saved) {
  const name = escapeHTML(book.title);
  const action = saved ? "Вилучити з обраного" : "Додати в обране";
  return '<article class="volume" data-id="' + book.id + '">' +
    '<button class="bookLink" aria-haspopup="dialog" aria-label="Опис книги «' + name + '»">' +
      cover(book) + '<span class="title">' + name + '</span><span class="author">' +
      escapeHTML(book.author) + '</span></button>' +
    '<button class="pin" aria-label="' + action + ' «' + name + '»" title="' + action +
       '" aria-pressed="' + saved + '"><svg width="19" height="19" viewBox="0 0 24 24" ' +
       'stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true">' +
       '<path d="M6 3h12v18l-6-4-6 4Z" stroke-linejoin="round"/></svg></button>' +
    '<div class="action"><span class="dim ' + (n === book.copies ? 'full' : '') + '">' +
      'Доступно · ' + (book.copies - n) + ' з ' + book.copies + '</span>' +
      addButton(book,n) + '</div></article>';
}

export function artCard(book, index) {
  return '<button class="art-card" data-art="' + index + '" aria-haspopup="dialog">' +
    '<img src="' + image(book) + '" alt="' + escapeHTML(book.art) + '">' +
    '<span><small>' + String(index + 1).padStart(2,"0") + '</small>' +
    escapeHTML(book.title) + '</span></button>';
}

export function lineItem(book, n) {
  const name = escapeHTML(book.title);
  return '<li data-id="' + book.id + '"><img alt="" src="' + image(book) +
    '"><b>' + name + '</b><button class="ghost" data-delta="-1" aria-label="Менше «' +
    name + '»">−</button><span>' + n + ' з ' + book.copies +
    '</span><button class="ghost" data-delta="1" aria-label="Більше «' + name + '»"' +
    (n >= book.copies ? ' disabled' : '') + '>+</button>' +
    '<button class="ghost" data-delta="-' + n + '" aria-label="Вилучити «' + name + '»">Вилучити</button></li>';
}

export function pages(count, page) {
  return '<button class="ghost" aria-label="Попередня" data-page="' + (page-1) +
    '"' + (page === 1 ? ' disabled' : '') + '>←</button>' +
    Array.from({length:count},(_,i) => '<button data-page="' + (i+1) + '" ' +
      (i+1 === page ? 'aria-current="page"' : 'class="ghost"') + '>' + (i+1) +
      '</button>').join("") +
    '<button class="ghost" aria-label="Наступна" data-page="' + (page+1) +
    '"' + (page >= count ? ' disabled' : '') + '>→</button>';
}
