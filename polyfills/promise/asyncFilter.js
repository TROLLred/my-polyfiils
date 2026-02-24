async function asyncFilter(array, asyncPredicate) {
	const booleans = await Promise.all(array.map(asyncPredicate));
	return array.filter((_, i) => booleans[i]);
}

// async function asyncFilter(array, asyncPredicate) {
//   const res = [];
//   const promises = await Promise.all(array.map(asyncPredicate));
//   promises.forEach((item, i) => {
//     if (item) res.push(array[i])
//   });
//   return res;
// }
