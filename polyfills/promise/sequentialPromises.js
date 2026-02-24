async function sequentialPromises(items, asyncFn) {
	const results = [];
	for (let i = 0; i < items.length; i++) {
		results.push(await asyncFn(items[i]));
	}
	return results;
}
