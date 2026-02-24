function promiseAll(promises) {
	if (promises.length === 0) return Promise.resolve([]);
	const result = new Array(promises.length);
	let counter = 0;
	return new Promise((resolve, reject) => {
		promises.forEach((promise, i) => {
			Promise.resolve(promise)
				.then(response => {
					result[i] = response;
					counter++;
					if (counter === promises.length) resolve(result);
				})
				.catch(err => reject(err));
		});
	});
}
