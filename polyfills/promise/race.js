function promiseRace(promises) {
	if (!promises.length) return new Promise(() => {});
	return new Promise((resolve, reject) => {
		promises.forEach(promise => {
			Promise.resolve(promise).then(resolve).catch(reject);
		});
	});
}
