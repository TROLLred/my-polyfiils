function promiseFinally(promise, onFinally) {
	return promise.then(
		res => Promise.resolve(onFinally()).then(() => res),
		err =>
			Promise.resolve(onFinally()).catch(() => {
				throw err;
			}),
	);
}
