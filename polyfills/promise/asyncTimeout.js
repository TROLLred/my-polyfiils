function asyncTimeout(fn, delay) {
	return function (...args) {
		const ctx = this;
		return Promise.race([
			fn.apply(ctx, args),
			new Promise((_, reject) => {
				setTimeout(() => {
					reject(new Error('Timeout exceeded'));
				}, delay);
			}),
		]);
	};
}
