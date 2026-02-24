// Нестрогий режим по умолчанию, это важно
function log(a, b, c, d) {
	console.log(a, b, c, d); // 1 2 3 undefined

	// В нестрогом режиме arguments и параметры связаны
	arguments[0] = 'hack';
	arguments[3] = 'frontend'; // Меняет arguments[3]. Параметра 'd' не было передано, поэтому 'd' не связан и остается undefined.

	console.log(a, b, c, d); // hack 2 3 undefined
}

log(1, 2, 3);
