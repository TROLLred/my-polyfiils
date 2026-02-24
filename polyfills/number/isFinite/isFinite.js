export function numberIsFinite(value) {
	return (
		typeof value === 'number' &&
		!Number.isNaN(value) &&
		Math.abs(value) !== Infinity
	);
}

export function globalIsFinite(value) {
	const num = Number(value);
	return !Number.isNaN(num) && Math.abs(num) !== Infinity;
}
