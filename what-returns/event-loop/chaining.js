Promise.resolve(1)
	.then(x => x + 1) // Promise resolved с 2
	.then(x => {
		throw x;
	}) // Promise rejected с причиной 2
	.then(x => console.log(x)) // Пропускается (rejected)
	.catch(err => console.log(err)) // Ловит ошибку, выводит 2. Возвращает resolved Promise (с undefined)
	.then(x => Promise.resolve(1)) // Выполняется, возвращает новый Promise, resolved с 1
	.catch(err => console.log(err)) // Пропускается (resolved)
	.then(x => console.log(x)); // Выполняется после разрешения Promise из предыдущего then. Выводит 1

// Фактический вывод:
// 2
// 1
