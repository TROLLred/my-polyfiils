function promiseAllSettled(promises) {
	if (!promises.length) return Promise.resolve([]);
	const result = new Array(promises.length);
	let count = 0;
	return new Promise((resolve, reject) => {
		promises.forEach((promise, i) => {
			Promise.resolve(promise)
				.then(value => {
					result[i] = { status: 'fulfilled', value };
				})
				.catch(reason => {
					result[i] = { status: 'rejected', reason };
				})
				.finally(() => {
					count++;
					if (count === promises.length) resolve(result);
				});
		});
	});
}
