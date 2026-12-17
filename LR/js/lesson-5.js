// ЛР №5. Кожну групу можна запустити окремо або виконати їх по черзі.
const sampleBook = {
  title: "Місто", author: "Підмогильний", year: 1928, genre: "роман", pages: 304
};
const calculate = (a, b, operation) => operation(a, b);
let pendingMessage;

const exercises = [
  function objects() {
    // Об’єкт. Вправи 2, 8.
    const book = { ...sampleBook };
    log([book.title, book.author]);
    const employee = { name: "Олена", position: "редактор", salary: 24000 };
    const propertyName = "salary";
    log(employee[propertyName]);
  },
  function objectMethods() {
    // Методи об’єкта. Вправи 2, 9.
    const product = { title: "Книга", category: "література", price: 300, quantity: 2 };
    log(Object.values(product));
    log(Object.fromEntries([["name", "Іван"], ["age", 20], ["city", "Київ"]]));
  },
  function updateStudents() {
    // Масив об’єктів. Вправи 2, 6.
    const students = [
      { id: 1, name: "Іван", age: 20, group: "ІС-44", grade: 90 },
      { id: 2, name: "Олена", age: 19, group: "ІС-44", grade: 75 },
      { id: 3, name: "Андрій", age: 20, group: "ІС-44", grade: 88 },
      { id: 4, name: "Марія", age: 19, group: "ІС-44", grade: 95 },
      { id: 5, name: "Олег", age: 20, group: "ІС-44", grade: 72 }
    ];
    for (const student of students) log([student.name, student.age, student.group].join(", "));
    for (const student of students) {
      if (student.id === 2) student.grade = 85;
    }
    log(students);
  },
  function destructuring() {
    // Деструктуризація. Вправи 2, 6, 9.
    const user = { name: "Олена", email: "demo@example.org", phone: "123" };
    const { name: userName, email: userEmail } = user;
    log([userName, userEmail]);
    const books = [
      sampleBook,
      { title: "Тигролови", author: "Багряний", year: 1944 },
      { title: "Лісова пісня", author: "Українка", year: 1911 }
    ];
    const [{ title: first, author }, { title: second }] = books;
    log([first, second, author]);
    const company = {
      name: "Клуб", director: { firstName: "Іван", lastName: "Лісовий", position: "керівник" }
    };
    const { name: companyName, director: { firstName: directorName } } = company;
    log([companyName, directorName]);
  },
  function callbacks() {
    // Callback. Вправи 2, 9.
    for (const operation of [(a,b) => a+b, (a,b) => a-b, (a,b) => a*b, (a,b) => a/b]) {
      log(calculate(8, 2, operation));
    }
    function processArray(array, callback) {
      for (const n of array) callback(n);
    }
    processArray([2, 3, 4], n => log(n*n));
  },
  function arrowFunctions() {
    // Стрілочні функції. Вправи 2, 7.
    const getSquare = n => n*n;
    log([getSquare(5), getSquare(8)]);
    const createGreeting = (name = "Гість") => "Вітаю, " + name + "!";
    log([createGreeting(), createGreeting("Іван")]);
  },
  function arrowCallbacks() {
    // Стрілочні callback. Вправи 2, 4, 10.
    for (const operation of [(a,b) => a+b, (a,b) => a-b, (a,b) => a*b]) {
      log(calculate(5, 3, operation));
    }
    pendingMessage = setTimeout(() => log("Навчання JavaScript продовжується!"), 2000);
  },
  function arrayMethods() {
    // Перебираючі методи. Вправи 2, 6, 9.
    const products = [
      { name: "Книга", price: 300, available: true },
      { name: "Зошит", price: 50, available: false }
    ];
    log(products);
    log(products.map(p => ({ ...p, price: p.price * 1.2 })));
    log(products.some(p => !p.available));
    log([{ name: "Іван", subjects: ["HTML", "CSS"] }, { name: "Олена", subjects: ["JS"] }]
      .flatMap(student => student.subjects));
  }
];

function lesson5() {
  exercises.forEach((exercise, index) => {
    log("— " + headings[index] + " —");
    exercise();
  });
}

function submitForm(user, onSuccess, onError) {
  if (!user.name.trim() || !user.email.trim()) return onError("Заповніть поля");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email.trim())) return onError("Перевірте адресу електронної пошти");
  onSuccess(user);
}
