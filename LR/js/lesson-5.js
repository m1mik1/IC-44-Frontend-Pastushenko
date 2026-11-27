function lesson5(){
// Об’єкт 2, 8: Книга та динамічний доступ.
const book={title:"Місто",author:"Підмогильний",year:1928,genre:"роман",pages:304};log([book.title,book.author]);
const employee={name:"Олена",position:"редактор",salary:24000};const propertyName="salary";log(employee[propertyName]);
// Методи об’єкта 2, 9: values та fromEntries.
const product={title:"Книга",category:"література",price:300,quantity:2};log(Object.values(product));log(Object.fromEntries([["name","Іван"],["age",20],["city","Київ"]]));
// Масив об’єктів 2, 6: виведення та оновлення оцінки.
const students=[{id:1,name:"Іван",age:20,group:"ІС-44",grade:90},{id:2,name:"Олена",age:19,group:"ІС-44",grade:75},{id:3,name:"Андрій",age:20,group:"ІС-44",grade:88},{id:4,name:"Марія",age:19,group:"ІС-44",grade:95},{id:5,name:"Олег",age:20,group:"ІС-44",grade:72}];
for(const s of students)log(`${s.name}, ${s.age}, ${s.group}`);for(const s of students)if(s.id===2)s.grade=85;log(students);
// Деструктуризація 2, 6, 9.
const user={name:"Олена",email:"demo@example.org",phone:"123"};const {name:userName,email:userEmail}=user;log([userName,userEmail]);
const books=[book,{title:"Тигролови",author:"Багряний",year:1944},{title:"Лісова пісня",author:"Українка",year:1911}];const [{title:first,author},{title:second}]=books;log([first,second,author]);
const company={name:"Клуб",director:{firstName:"Іван",lastName:"Лісовий",position:"керівник"}};const {name:companyName,director:{firstName:directorName}}=company;log([companyName,directorName]);
// Callback 2, 9: калькулятор і квадрати масиву.
function calculate(a,b,operation){return operation(a,b);}for(const operation of [(a,b)=>a+b,(a,b)=>a-b,(a,b)=>a*b,(a,b)=>a/b])log(calculate(8,2,operation));
function processArray(a,callback){for(const n of a)callback(n);}processArray([2,3,4],n=>log(n*n));
// Стрілочні функції 2, 7.
const getSquare=n=>n*n;log([getSquare(5),getSquare(8)]);const createGreeting=(name="Гість")=>`Вітаю, ${name}!`;log([createGreeting(),createGreeting("Іван")]);
// Стрілочні callback 2, 4, 10.
for(const operation of [(a,b)=>a+b,(a,b)=>a-b,(a,b)=>a*b])log(calculate(5,3,operation));setTimeout(()=>log("Навчання JavaScript продовжується!"),2000);
// Перебираючі методи 2, 6, 9.
const products=[{name:"Книга",price:300,available:true},{name:"Зошит",price:50,available:false}];log(products);log(products.map(p=>({...p,price:p.price*1.2})));log(products.some(p=>!p.available));log([{name:"Іван",subjects:["HTML","CSS"]},{name:"Олена",subjects:["JS"]}].flatMap(s=>s.subjects));
}
// Стрілочний callback 10: обробка реєстрації.
function submitForm(user,onSuccess,onError){if(user.name.trim()&&user.email.trim())onSuccess(user);else onError("Заповніть поля");}
