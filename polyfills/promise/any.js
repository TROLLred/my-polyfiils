function promiseAny(promises) {
	if (!promises.length)
		return Promise.reject(new AggregateError([], 'All promises were rejected'));
	const rejectedPromises = new Array(promises.length);
	let counter = 0;
	return new Promise((resolve, reject) => {
		promises.forEach((promise, i) => {
			Promise.resolve(promise)
				.then(resolve)
				.catch(err => {
					rejectedPromises[i] = err;
					counter++;
					if (counter === promises.length)
						reject(
							new AggregateError(
								rejectedPromises,
								'All promises were rejected',
							),
						);
				});
		});
	});
}
