// Запуск із кореня репозиторію: node --test final/checks.mjs (Node.js 22+).
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validCatalog, filterBooks, slicePage, updateQuantity } from "./library.js";
import { makePlan, makeRequest } from "./plan.js";
import { escapeHTML } from "./render.js";

const books = JSON.parse(await readFile(new URL("./books.json", import.meta.url), "utf8"));
const [city, tiger, forest] = books;

test("У каталозі дев'ять різних книжок із коректними даними", () => {
  assert.equal(books.length, 9);
  assert.ok(validCatalog(books));
  assert.ok(!validCatalog([city, city]));
  assert.ok(!validCatalog([{...city, pages: -1}]));
  assert.ok(!validCatalog([{...city, id: "../"}]));
});
test("Пошук за прізвищем, апострофом і жанром", () => {
  assert.deepEqual(filterBooks(books,"ВАЛЕР'ЯН","Роман"),[city]);
  assert.deepEqual(filterBooks(books," леся ",""),[forest]);
  assert.equal(filterBooks(books,"Коцюбинський","Новела").length, 2);
  assert.deepEqual(filterBooks(books,"","",new Set([tiger.id])),[tiger]);
});
test("Пагінація не показує порожньої останньої сторінки", () => {
  assert.equal(slicePage(books,1).count,3);
  assert.equal(slicePage(books,3).start,6);
  assert.equal(slicePage([city],3).page,1);
  assert.deepEqual(slicePage([],2).visible,[]);
});
test("Кількість обмежено фондом, нуль видаляє позицію", () => {
  const cart = new Map();
  assert.ok(updateQuantity(cart,tiger,2));
  assert.ok(!updateQuantity(cart,tiger,1));
  assert.equal(cart.get(tiger.id),2);
  assert.ok(updateQuantity(cart,tiger,-2));
  assert.equal(cart.size,0);
  assert.ok(!updateQuantity(cart,tiger,-1));
});
test("У плані повторний примірник не додає сторінок", () => {
  const cart = new Map([[city.id,1],[tiger.id,2]]);
  const plan = makePlan(books, cart, 14);
  assert.equal(plan.total,576);
  assert.equal(plan.pace,"41–42");
  assert.equal(plan.schedule.length,14);
  assert.equal(plan.schedule[7],"День 8 · «Місто», с. 290–320 / «Тигролови», с. 1–10");
  assert.ok(makeRequest(books,cart,14).includes("Іван Багряний × 2"));
  assert.throws(() => makePlan(books,cart,15),RangeError);
});
test("Розподіл на 1–14 днів покриває кожну сторінку рівно один раз", () => {
  const cart = new Map(books.map(b => [b.id,b.copies]));
  const total = books.reduce((n,b) => n + b.pages,0);
  for (let days = 1; days <= 14; days++) {
    const plan = makePlan(books, cart, days);
    assert.equal(plan.schedule.length,days);
    let offset = 0, index = 0, previous = 0;
    for (const row of plan.schedule) {
      let amount = 0;
      for (const part of row.matchAll(/«([^»]+)», с\. (\d+)(?:–(\d+))?/gu)) {
        const first = Number(part[2]), last = Number(part[3] || part[2]);
        assert.equal(books[index].title,part[1]);
        assert.equal(first,previous + 1);
        assert.ok(last >= first && last <= books[index].pages);
        amount += last - first + 1;
        previous = last;
        if (previous === books[index].pages) { previous = 0; index++; }
      }
      assert.ok(Math.abs(total / days - amount) < 1);
      offset += amount;
    }
    assert.equal(offset,total);
    assert.equal(index,books.length);
  }
});
test("Текст із JSON екранується перед вставленням у розмітку", () => {
  assert.equal(escapeHTML("<a> &"),"&lt;a&gt; &amp;");
});
