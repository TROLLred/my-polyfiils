setTimeout(() => console.log(a, b, c), 0);
const promise = new Promise(resolve => {
	// Внутри executor происходит попытка инкрементировать 'a'.
	// На данный момент 'a' объявлена через 'const' ниже, но еще не инициализирована (TDZ).
	// Это вызывает ReferenceError, и промис немедленно переходит в состояние rejected.
	a++;
	resolve();
});
const a = 1; // Инициализация 'a' происходит после ошибки в промисе.
promise
	.then(() => console.log(a)) // Пропускается из-за rejected промиса
	.catch(() => console.log(b--)) // Выполняется, т.к. промис rejected. Выводит текущее 'b' (2), затем декрементирует 'b' до 1.
	.catch(() => console.log(0)); // Пропускается, т.к. ошибка обработана первым catch.
let b = 2; // 'b' инициализируется значением 2.
console.log(c); // 'c' объявлена через 'var', поэтому hoisted со значением 'undefined'. Выводится 'undefined'.
var c = 3; // 'c' присваивается значение 3.

/**
 Порядок вывода:
 1) undefined   ← синхронный console.log(c), c = undefined из-за hoisting
 2) 2           ← микротаск .catch срабатывает, выводит b (2), затем b становится 1
 3) 1 1 3       ← макротаск setTimeout: a=1, b=1 (после декремента), c=3
*/
