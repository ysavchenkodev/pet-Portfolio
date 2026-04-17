// 1.
// Створи змінну userName і запиши в неї своє ім’я.
// Виведи в консоль рядок: "Привіт, {ім’я}!"
const userName = 'Yaroslav';
console.log(userName);


// 2.
// Створи змінну favoriteColor і запиши в неї свій улюблений колір.
// Виведи в консоль: "Мій улюблений колір — {колір}".
const favoriteColor = 'orange';
console.log(`Мій улюблений колір — ${favoriteColor}`);


// fef
// 3.
// Створи змінні num1 і num2.
// Знайди їх суму та запиши в змінну total.
// Виведи total в консоль.
const num1 = 45;
const num2 = 55;
const total = num1 + num2;
console.log(total);


// 4.
// Створи змінні width і height.
// Обчисли площу прямокутника.
// Запиши результат у змінну area і виведи її в консоль.
const width = 15;
const height = 15;
const area = width * height;
console.log(area);



// 5.
// Створи змінну message і запиши в неї будь-який рядок.
// Виведи в консоль кількість символів у цьому рядку.
const message = 'Hello';
console.log(message.length);



// 6.
// Створи змінну word.
// Отримай перший символ цього рядка і запиши в змінну firstSymbol.
// Виведи firstSymbol в консоль.
const word = 'Hello';
const firstSybol = word[0];
console.log(firstSybol);


// 7.
// Створи змінну word.
// Отримай останній символ цього рядка і запиши в змінну lastSymbol.
// Виведи lastSymbol в консоль.
const word2 = 'Hello';
const lastSymbol = word2.length - 1;
console.log(word2[lastSymbol]);


// 8.
// Створи дві змінні city і country.
// Об’єднай їх у рядок такого формату:
// "Я живу в місті {city}, країна {country}".
// Виведи результат в консоль.
const city = 'Kyiv';
const country = 'Ukraine';
console.log(`Я живу в місті ${city}, країна ${country}`);


// 9.
// Створи змінну price і змінну quantity.
// Знайди загальну вартість товарів: price * quantity.
// Запиши у змінну totalPrice і виведи її.
const price = 1500;
const quantity = 5;
const totalPrice = price * quantity;
console.log(totalPrice);


// 10.
// Створи змінну age.
// Виведи рядок:
// "Через 5 років мені буде {число} років".
const age = 10;
console.log(`Через 5 років мені буде ${age + 5} років`);


// 11.
// Створи змінну text.
// Знайди довжину рядка.
// Потім виведи в консоль:
// "У рядку {довжина} символів".
const text = 'Hello';
const len = text.length;
console.log(`У рядку ${len} символів`);


// 12.
// Створи змінні firstName і lastName.
// Створи змінну initials, у якій будуть тільки перші літери імені та прізвища.
// Приклад: "YS".
const firstName = 'Yaroslav';
const lastName = 'Savchenko';
const initials = firstName[0] + lastName[0];
console.log(initials);


// 13.
// Створи змінну number.
// Знайди квадрат цього числа.
// Запиши результат у змінну square і виведи її.
const number = 15;
const square = number * number;
console.log(square);


// 14.
// Створи змінну number.
// Знайди куб цього числа.
// Запиши результат у змінну cube і виведи її.
const number2 = 18;
const cube = number2 ** 3;
console.log(cube);


// 15.
// Створи змінну radius.
// Використай формулу довжини кола: 2 * π * r.
// Візьми π = 3.14.
// Запиши результат у змінну circleLength і виведи її.
const radius = 12;
const circleLength = 2 * 3.14 * radius;
console.log(circleLength);


// 16.
// Створи дві змінні str1 і str2.
// Отримай з кожної змінної першу літеру.
// Об’єднай їх у новий рядок.
// Виведи результат у консоль.
const str1 = 'Hello';
const str2 = 'World';
const row = `${str1[0]}${str2[0]}`;
console.log(row);


// 17.
// Створи змінну productName і змінну productPrice.
// Виведи рядок:
// "Товар: {назва}, ціна: {ціна} грн".
const productName = 'iPhone';
const productPrice = 1500;
console.log(`Товар: ${productName}, ціна: ${productPrice} грн`);



// 18.
// Створи змінну userValue і запиши в неї будь-яке число.
// Знайди кількість цифр у цьому числі.
// Виведи в консоль цю кількість.
const userValue = 19454;
const count = String(userValue).length;
console.log(count);



// 19.
// Створи змінні apples, bananas, oranges.
// Знайди загальну кількість фруктів.
// Запиши результат у змінну fruitsTotal і виведи її.
const apples = 15;
const bananas = 10;
const oranges = 10;
const fruitsTotal = apples + bananas + oranges;
console.log(fruitsTotal);


// 20.
// Створи змінну sentence.
// Отримай передостанній символ рядка.
// Запиши його у змінну beforeLast.
// Виведи beforeLast в консоль.
const sentence = 'Hello World';
const beforeLast = sentence[sentence.length - 2];
console.log(beforeLast);
