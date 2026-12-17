const menuButton = document.querySelector(".burger");
const siteLinks = document.querySelector("#menu");
function toggleMenu(show) {
  siteLinks.classList.toggle("open", show);
  menuButton.setAttribute("aria-expanded", String(show));
}
document.documentElement.classList.add("js");
menuButton.addEventListener("click", () => toggleMenu(!siteLinks.classList.contains("open")));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && siteLinks.classList.contains("open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) toggleMenu(false);
});
