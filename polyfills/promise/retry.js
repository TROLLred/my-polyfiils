async function retryPromise(fn, retries) {
	return fn().catch(err => {
		if (!retries) {
			return Promise.reject(err);
		}
		return retryPromise(fn, retries - 1);
	});
}
// решение через await
// async function retryPromise(fn, retries) {
//   let lastError;
//   for (let attempt = 0; attempt <= retries; attempt++) {
//     try {
//       return await fn();
//     } catch (error) {
//       lastError = error;
//       if (attempt === retries) {
//         throw lastError;
//       }
//     }
//   }
// }
