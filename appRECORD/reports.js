const subject = document.title;
function displayReport() {
  const match = /^#lab([1-7])$/.exec(location.hash);
  const number = match ? Number(match[1]) : 1;
  if (number > 5) {
    location.replace("lab" + number + ".html");
    return;
  }
  document.querySelectorAll("#parts article").forEach(article => {
    article.hidden = Number(article.dataset.lab) !== number;
    if (!article.hidden) document.title = "ЛР №" + number + " · " + article.querySelector("h1").textContent;
  });
  document.querySelectorAll(".labnav a").forEach(link => {
    if (link.hash === "#lab" + number) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo(0,0);
}
window.addEventListener("hashchange", displayReport);
displayReport();
