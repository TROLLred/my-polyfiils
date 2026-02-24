console.log(1); // Синхронно #1

Promise.resolve().then(() => console.log(2)); // Микрозадача #1

setTimeout(() => console.log(3)); // Макрозадача #1

Promise.resolve().then(() => console.log(4)); // Микрозадача #2

console.log(5); // Синхронно #2

setTimeout(() => {
	// Макрозадача #2
	Promise.resolve().then(() => console.log(6)); // Микрозадача #3 (внутри Макро #2)
	console.log(7); // Синхронно (внутри Макро #2)
	Promise.resolve().then(() => console.log(8)); // Микрозадача #4 (внутри Макро #2)
}, 0);

setTimeout(() => console.log(9)); // Макрозадача #3

// Фактический вывод:
// 1  (Синх #1)
// 5  (Синх #2)
// 2  (Микро #1)
// 4  (Микро #2)
// 3  (Макро #1)
// 7  (Синх из Макро #2)
// 6  (Микро #3 из Макро #2)
// 8  (Микро #4 из Макро #2)
// 9  (Макро #3)
