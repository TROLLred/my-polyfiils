var a = {
	firstName: 'Bill',
	lastName: 'Ivanov', // Не используется стрелочной функцией из-за this
	sayName: function () {
		// Обычная функция, 'this' определяется вызовом
		console.log(this.firstName);
	},
	sayLastName: () => {
		// Стрелочная функция, 'this' лексический (глобальный)
		// В браузере this === window, window.lastName === undefined (обычно)
		console.log(this.lastName);
	},
};

// 1. Вызов как метод 'a'. this === a
a.sayName(); // Вывод: "Bill"

// 2. Вызов как обычная функция (this === window или undefined в strict mode)
var b = a.sayName;
b(); // Вывод: undefined (т.к. window.firstName не определено)

// 3. Вызов с привязанным 'this' через bind
a.sayName.bind({ firstName: 'Boris' })(); // Вывод: "Boris"

// 4. Снова вызов как метод 'a'. this === a
a.sayName(); // Вывод: "Bill"

// 5. Вызов стрелочной функции (this === window)
a.sayLastName(); // Вывод: undefined (т.к. window.lastName не определено)

// 6. bind().bind() - второе связывание игнорируется
a.sayName.bind({ firstName: 'Boris' }).bind({ firstName: 'Tom' })(); // Вывод: "Boris" (первый bind сработал)

// 7. bind() для стрелочной функции - игнорируется
a.sayLastName.bind({ lastName: 'Petrov' })(); // Вывод: undefined (this остался window)

// Фактический вывод:
// "Bill"
// undefined
// "Boris"
// "Bill"
// undefined
// "Boris"
// undefined
