function debounceAsync(fn, delay) {
	let timerId = null;
	let lastResolve = null;
	let lastReject = null;
	let promise = null;

	return function (...args) {
		if (timerId) clearTimeout(timerId);
		const context = this;
		if (!promise) {
			promise = new Promise((res, rej) => {
				lastResolve = res;
				lastReject = rej;
			});
		}
		timerId = setTimeout(() => {
			Promise.resolve(fn.apply(context, args))
				.then(lastResolve)
				.catch(lastReject)
				.finally(() => (promise = null));
		}, delay);
		return promise;
	};
}
