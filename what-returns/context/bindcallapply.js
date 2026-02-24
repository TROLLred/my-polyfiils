var a = {
	name: 'a',
	foo: function () {
		console.log(this.name);
	},
};

// 1. Метод объекта 'a', this === a
a.foo(); // Вывод: "a"

// 2. Обычная функция, this === window (undefined в strict)
var bar = a.foo;
bar(); // Вывод: undefined

// 3. Метод объекта 'b', this === b
var b = { name: 'b' };
b.foo = a.foo;
b.foo(); // Вывод: "b"

// 4. Вызов с явным 'this' через call
var c = { name: 'c' };
bar.call(c, 1, 2); // Вывод: "c"

// 5. Вызов с явным 'this' через apply
a.foo.apply(b, [1, 2]); // Вывод: "b"

// 6. bind(b) фиксирует 'this' на 'b'. call(c) не может это изменить.
a.foo.bind(b).call(c); // Вывод: "b"

// 7. bind(b) фиксирует 'this'. bind(c) не может изменить уже связанный 'this'.
a.foo.bind(b).bind(c)(); // Вывод: "b"

// Фактический вывод:
// "a"
// undefined
// "b"
// "c"
// "b"
// "b"
// "b"
