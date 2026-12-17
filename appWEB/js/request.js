// Параметр book звіряється з джерелом даних каталогу.
const title = new URLSearchParams(location.search).get("book");
const chosen = books.find(item => item.title === title);
if (chosen) {
  const image = document.querySelector("#request-image");
  image.src = chosen.image;
  image.alt = chosen.art;
  document.querySelector("#selection").textContent = chosen.title;
  document.querySelector("#request-author").textContent = chosen.author + " · " + chosen.genre;
  document.querySelector("#request-desc").textContent = chosen.description;
  document.querySelector("#pickup").hidden = false;
}
