# Полиця читача

Веборієнтовані технології. Frontend розробка · КПІ ім. Ігоря Сікорського · ІС-44  
Ростислав Пастушенко · Варіант 2

[Відкрити проєкт](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/) · [Книжковий клуб](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appWEB/index.html) · [Звіти](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/index.html)

## Індивідуальний заліковий проєкт · HTML + CSS + JavaScript

[Жива сторінка](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/final/) · [Код та інструкція](final/)

У каталозі можна знайти твір за назвою або автором, відкласти книжки, скласти план читання на 1–14 днів і завантажити його разом зі списком для читальної зали.

## Лабораторні роботи

| № | Звіт | Практична частина |
|---|---|---|
| 1 | [Структура HTML-документа](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/index.html#lab1) | [Таблиця й форма](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appWEB/index.html#availability) |
| 2 | [Каскадні таблиці стилів](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/index.html#lab2) | [Резюме](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/INDEPENDENT/index.html) |
| 3 | [Верстка та адаптивність](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/index.html#lab3) | [Макети](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/layout.html) |
| 4 | [Основи JavaScript](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/index.html#lab4) | [Завдання №4](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/LR/index.html#lab4) |
| 5 | [Об’єкти й функції](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/index.html#lab5) | [Завдання №5](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/LR/index.html#lab5) |
| 6 | [DOM і делегування подій](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/lab6.html) | [Вправи з DOM](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/lab6.html#task2) |
| 7 | [Кошик, галерея та форма](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/appRECORD/lab7.html) | [Галерея](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/LR7/index.html) |

## Запуск

Відкрийте кореневий файл index.html у браузері. Для перевірки локального сховища між сторінками запустіть Live Server у кореневому каталозі або виконайте команду `python3 -m http.server 8000` й відкрийте [локальну сторінку](http://localhost:8000/). Збирання та встановлення залежностей не потрібні.

## Структура

- [appWEB](appWEB/) містить каталог, правила, вхід і попередній перегляд запиту. У клубі дев’ять видань, по три на сторінку. Кошик зберігається під ключем `book-club-cart`.
- [appRECORD](appRECORD/) містить сім звітів, демонстраційні макети, листинги та посилання на завдання.
- [INDEPENDENT](INDEPENDENT/) містить резюме й вибрані роботи.
- [LR](LR/) містить практикум JavaScript і скрипти для вправ із DOM.
- [LR7](LR7/) містить [галерею](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/LR7/index.html) та [форму](https://m1mik1.github.io/IC-44-Frontend-Pastushenko/LR7/2-form.html). Чернетка форми зберігається під ключем `feedback-form-state`.
- [assets](assets/) містить ілюстрації, знімки екрана, спільні сценарії, макети [галереї](assets/gallery.svg) і [форми](assets/feedback.svg), шрифти Lora та Manrope й резервну копію basicLightbox з ліцензіями.

Усі форми навчальні. Запит на книжку залишається в браузері. Для перевірки входу використовуйте лише демонстраційні значення User1 і book123.

Окремий [репозиторій ЛР №7](https://github.com/m1mik1/IC-44-Frontend-Lab7) збережено відповідно до методичних указівок. Каталог, галерея, форма і звіти доступні в цьому проєкті.
