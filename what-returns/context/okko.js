{
	var n = 1;
	function f(n) {
		n = 3; // меняем параметр, а не исходную переменную
	}
	f(n);
	console.log(n); // 1
}

{
	var obj = { a: 1 };
	function f(o) {
		o.a = 5; // Поскольку объект дал нам ссылку, поменяв один объект мы меняем все объекты по этой ссылке
	}
	f(obj);
	console.log(obj); // { a: 5 }
}

{
	var obj = { a: 1 };
	function f(o) {
		o = { hello: 1 }; // присваиваем новую ссылку параметру, а не исходному объекту
	}
	f(obj);
	console.log(obj); // { a: 1 }
}

{
	var obj = { a: 1 };
	function f(o) {
		o = { a: 5 }; // аналогично предыдущему заданию
	}
	f(obj);
	console.log(obj); // { a: 1 }
}

{
	const x = 20;
	function outer() {
		let x = 0; // По идее не должно вызвать ошибки, т.к. эта переменная в другом лексическом окружении

		return function inner() {
			x = x + 1; // Работаем с замкнутой переменной x

			return x;
		};
	}

	const innerFunc = outer(); // по сути здесь коллбек inner, который нам надо вызвать вручную
	innerFunc(); // +1
	innerFunc(); // +1
	console.log(innerFunc()); // 3
	console.log(x); // 20
}
