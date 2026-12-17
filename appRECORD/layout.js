const slider = document.querySelector("#width");
function resizeContainer() {
  const size = slider.value + "%";
  document.querySelector(".lab-layout").style.setProperty("--size", size);
  document.querySelector("#width-value").value = size;
}
slider.addEventListener("input", resizeContainer);
document.querySelector("#reset").addEventListener("click", () => {
  slider.value = 100;
  resizeContainer();
});
