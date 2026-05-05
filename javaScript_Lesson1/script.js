// 1
let num = prompt("Введите число: ");
alert(num ** 2);

// 2
let num1 = Number(prompt("Первое число: "));
let num2 = Number(prompt("Второе число: "));
alert((num1 + num2) / 2);

// 3
let c = prompt("Введите длину стороны квадрата: ");
alert("Площадь: " + c * c);

// 4
const miles = 0.621371;
let km = Number(prompt("Введите км: "));
alert(km * miles + "миль");

// 5
let num3 = Number(prompt("Первое число: "));
let num4 = Number(prompt("Второе число: "));

alert("Сумма чисел: " + (num3 + num4)) + "\n";
alert("Разность чисел: " + (num3 - num4)) + "\n";
alert("Произведение чисел: " + (num3 * num4)) + "\n";
alert("Частное чисел: " + (num3 / num4));

// 6
let a = Number(prompt("Первое число: "));
let b = Number(prompt("Второе число: "));

// a * x + b = 0
let x = -b / a;
alert("x = " + x);

// 7
let hours = Number(prompt("Часы: "));  // Number - превращ. строку в число, а prompt возвращ. строку
let minutes = Number(prompt("Минуты: "));

let remainingHours = 23 - hours; // сколько до конца дня, не общее кол-во
let remainingMinutes = 60 - minutes;

if (remainingMinutes === 60) {
    remainingMinutes = 0;     // если минут будет 0, то 60 - 0 = 60, а это 1 час
}
else {
    remainingHours--;
}

alert("Осталось: " + remainingHours + "часа(-ов)" + remainingMinutes + "минут");


// 8
let number = prompt("Введите трёхзначное число: ");

if (number.length != 3) {
    alert("Это не трёхзначное число!");
}
else {
    let secondNum = (number % 100 - number % 10) / 10;
    alert("Вторая цифра числа: " + secondNum);
}


// 9
let _number = prompt("Введите пятизначное число: ");

if (_number.length != 5) {
    alert("Это не пятизначное число!");
}
else {
    let last = _number % 10; // последняя 5-ая цифра
    let rest = (_number - last) / 10; // оставляю первые 4 разряда
    let result = last * 10000 + rest;  // 5-ю последнюю цифру перевожу в разряд тысяч и добавляю первые 4 разряда

    alert("Результат: " + result);
}


// 10
let sales = Number(prompt("Введите общую сумму продаж за месяц: "));
let percent = sales * 10 / 100;
alert("Зарплата: " + (250 + percent));








