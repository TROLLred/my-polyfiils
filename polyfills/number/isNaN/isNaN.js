// Ахуеть, NaN никогда не равен себе, я блядь пол часа мозг себе проебал из-за этой особенности нахуй. Горите в аду, пидарасы, которые создали JS.

export function globalIsNaN(value) {
	const newValue = Number(value);
	return newValue !== newValue;
}

export function numberIsNaN(value) {
	return typeof value === 'number' && value !== value;
}
