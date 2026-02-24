console.log('orange'); // Синхронно #1

setTimeout(() => console.log('apple'), 0); // Макрозадача #1

Promise.resolve().then(value => console.log('banana')); // Микрозадача #1

new Promise(function (resolve, reject) {
	console.log('lime'); // Синхронно #2 (внутри executor)
	resolve('onion');
});

console.log('pineapple'); // Синхронно #3

// Порядок вывода:
// "orange"    ← Синхронно #1
// "lime"      ← Синхронно #2
// "pineapple" ← Синхронно #3
// "banana"    ← Микрозадача #1
// "apple"     ← Макрозадача #1
