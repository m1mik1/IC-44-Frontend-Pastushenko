// 1. Визначити чверть години за введеним часом.
function task1(){const hour=prompt("Час HH:MM");console.log(`Час: ${hour}`);if(!hour||!/^([01]\d|2[0-3]):[0-5]\d$/.test(hour))return alert("Некоректний час");const minute=Number(hour.split(":")[1]);alert(`Чверть години: ${Math.min(4,Math.max(1,Math.ceil(minute/15)))}`);}
// 2. День тижня за числом через switch.
function task2(){const day=prompt("День 1–7");let finish;switch(day){case "1":finish="Понеділок";break;case "2":finish="Вівторок";break;case "3":finish="Середа";break;case "4":finish="Четвер";break;case "5":finish="П’ятниця";break;case "6":finish="Субота";break;case "7":finish="Неділя";break;default:finish="Помилка";}log(finish);alert(finish);}
// 3. Перевірка логіна User1–User3 і пароля.
function task3(){const users={User1:"book123",User2:"pass222",User3:"pass333"};let name=prompt("Логін User1–User3");if(!name)name=prompt("Повторіть логін");console.log(`Логін: ${name}`);if(!name)return alert("Cancelled");if(!Object.hasOwn(users,name))return alert("I don't know you");const password=prompt("Пароль");alert(password===users[name]?`Hello, ${name}`:"Incorrect password");}
// 4. Повідомлення про доставку.
function getShippingMessage(country,price,deliveryFee){return `Shipping to ${country} will cost ${price+deliveryFee} credits`;}
// 5. Перевірити достатність кредитів для купівлі дроїдів.
function makeTransaction(quantity,pricePerDroid,customerCredits){const totalPrice=quantity*pricePerDroid;return totalPrice>customerCredits?"Insufficient funds!":`You ordered ${quantity} droids worth ${totalPrice} credits!`;}
// 6. Об’єднати масиви й обмежити довжину.
function makeArray(firstArray,secondArray,maxLength){return firstArray.concat(secondArray).slice(0,maxLength);}
// 7. Варіант 2. Сума за парними індексами, максимум та мінімум за непарними індексами; сортування.
function analyzeArray(a){return {sum:a.filter((_,i)=>i%2===0).reduce((s,n)=>s+n,0),max:Math.max(...a),maxIndex:a.indexOf(Math.max(...a)),minOdd:Math.min(...a.filter((_,i)=>i%2===1)),minOddIndex:a.reduce((best,n,i)=>i%2===1&&(best===-1||n<a[best])?i:best,-1),sorted:[...a].sort((x,y)=>x-y)};}
function task7(){const raw=prompt("Кількість елементів (2–100)","6");const n=Number(raw);if(!Number.isInteger(n)||n<2||n>100)return log("Некоректна кількість");const a=Array.from({length:n},()=>Math.floor(Math.random()*41)-20);log({input:a,...analyzeArray(a)});}
// 8. Двовимірний масив: перший і останній елементи; вставити 25 після другого.
function task8(){const matrix=Array.from({length:2},()=>Array.from({length:4},()=>Math.floor(Math.random()*41)-20));const a=matrix.flat();const first=a[0],last=a.at(-1);a.splice(2,0,25);log({matrix,first,last,result:a});}
// 9. Динамічне горизонтальне та вертикальне меню зі статичного масиву.
const menu=[{title:"Каталог",items:[["Книги","../appWEB/index.html"],["Про клуб","../appWEB/about.html"]]},{title:"Роботи",items:[["Звіт","../appRECORD/index.html"],["Резюме","../INDEPENDENT/index.html"]]}];
function renderMenus(){for(const target of document.querySelectorAll("[data-menu]")){target.innerHTML=menu.map(item=>`<details><summary>${item.title}</summary>${item.items.map(([label,url])=>`<a href="${url}">${label}</a>`).join(" · ")}</details>`).join("");}}
// 10. Валідація авторизації реалізована у appWEB/index.html.
