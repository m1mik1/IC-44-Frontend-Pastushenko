// №2. За кожним натисканням міняти місцями поточні значення двох полів.
const left = document.querySelector("#left");
const right = document.querySelector("#right");
document.querySelector("#swap").addEventListener("click", () => {
  [left.value, right.value] = [right.value, left.value];
});

// №4. Зменшувати або збільшувати обидві сторони квадрата на 15 px.
const square = document.querySelector("#square");
const sizeText = document.querySelector("#size");
let side = 60;
document.querySelector("#resize").addEventListener("click", event => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  side = Math.max(15, side + Number(button.dataset.step));
  square.style.width = square.style.height = side + "px";
  sizeText.textContent = side + " × " + side + " px";
  document.querySelector('[data-step="-15"]').disabled = side === 15;
});

// №6. Подвоювати поточні числа в усіх елементах списку.
document.querySelector("#double").addEventListener("click", () => {
  document.querySelectorAll("#numbers li").forEach(item => {
    item.textContent = String(BigInt(item.textContent) * 2n);
  });
});

// №7. Порахувати категорії та їхні елементи засобами навігації DOM.
function inspectCategories() {
  const categories = document.querySelectorAll("#categories > li.item");
  const lines = ["Number of categories: " + categories.length];
  categories.forEach(item => {
    const title = item.firstElementChild;
    const items = title.nextElementSibling.children;
    lines.push("Category: " + title.textContent, "Elements: " + items.length);
  });
  lines.forEach(line => console.log(line));
  document.querySelector("#categoryLog").textContent = lines.join("\n");
}
inspectCategories();
document.querySelector("#inspect").addEventListener("click", inspectCategories);

// №8. Перевірити навчальну форму входу без перезавантаження.
const loginForm = document.querySelector(".login-form");
loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const { email, password } = form.elements;
  const data = {
    [email.name]: email.value.trim(),
    [password.name]: password.value.trim()
  };
  if (!data.email || !data.password) {
    alert("All form fields must be filled in");
    return;
  }
  // Тільки демонстраційні значення, без мережевого запиту.
  console.log(data);
  form.reset();
  document.querySelector("#loginStatus").textContent = "Об’єкт у консолі. Поля очищено.";
});

// №9. Призначити body випадковий колір і показати його HEX-код.
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`;
}
document.querySelector(".change-color").addEventListener("click", () => {
  const nextColor = getRandomHexColor();
  document.body.style.backgroundColor = nextColor;
  document.querySelector(".color").textContent = nextColor;
});
document.querySelector("#restore").addEventListener("click", () => {
  document.body.style.backgroundColor = "";
  document.querySelector(".color").textContent = "-";
});

// №10. Створити від 1 до 100 кольорових квадратів або видалити колекцію.
const boxes = document.querySelector("#boxes");
const amountInput = document.querySelector("#controls input");
const boxStatus = document.querySelector("#boxStatus");

function createBoxes(amount) {
  if (!Number.isInteger(amount) || amount < 1 || amount > 100) return;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < amount; i++) {
    const box = document.createElement("div");
    const size = 30 + 10 * i;
    box.style.width = box.style.height = size + "px";
    box.style.backgroundColor = getRandomHexColor();
    fragment.append(box);
  }
  boxes.replaceChildren(fragment);
  boxStatus.textContent = "Створено квадратів — " + amount;
}

function destroyBoxes() {
  boxes.replaceChildren();
  boxStatus.textContent = "Колекцію очищено";
}

document.querySelector("[data-create]").addEventListener("click", () => {
  const amount = amountInput.valueAsNumber;
  if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
    boxStatus.textContent = "Введіть ціле число від 1 до 100";
    amountInput.focus();
    return;
  }
  createBoxes(amount);
  amountInput.value = "";
});
document.querySelector("[data-destroy]").addEventListener("click", destroyBoxes);
