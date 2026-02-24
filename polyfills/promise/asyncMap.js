async function asyncMap(array, asyncFn) {
	return Promise.all(array.map(asyncFn));
}
