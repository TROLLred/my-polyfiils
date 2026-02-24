export function isInteger(value) {
	return Number.isFinite(value) && Math.trunc(value) === value;
}

export function isSafeInteger(value) {
	return (
		Number.isFinite(value) &&
		Math.trunc(value) === value &&
		value >= Number.MIN_SAFE_INTEGER &&
		value <= Number.MAX_SAFE_INTEGER
	);
}
