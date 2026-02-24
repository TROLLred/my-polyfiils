function delay(ms, value) {
	return new Promise(resolve =>
		setTimeout(() => {
			resolve(value);
		}, ms),
	);
}
