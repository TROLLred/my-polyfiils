import { describe, expect, it } from 'vitest';
import { globalIsFinite, numberIsFinite } from './isFinite';

const cases = [
	{
		label: 'string',
		value: 'string',
	},
	{
		label: 'empty string',
		value: '',
	},
	{
		label: 'number',
		value: 1,
	},
	{
		label: 'NaN',
		value: NaN,
	},
	{
		label: 'string divided by number',
		value: 'a' / 2,
	},
	{
		label: 'Infinity',
		value: Infinity,
	},
	{
		label: '-Infinity',
		value: -Infinity,
	},
	{
		label: 'zero',
		value: 0,
	},
	{
		label: 'zero divide by zero',
		value: 0 / 0,
	},
	{
		label: 'object',
		value: {},
	},
	{
		label: 'array',
		value: [],
	},
	{
		label: 'function',
		value: () => {},
	},
	{
		label: 'undefined',
		value: undefined,
	},
	{
		label: 'null',
		value: null,
	},
];

describe('Number.isFinite tests', () => {
	cases.forEach(({ label, value }) =>
		it(label, () => {
			expect(numberIsFinite(value)).toBe(Number.isFinite(value));
		}),
	);
});

describe('global isFinite tests', () => {
	cases.forEach(({ label, value }) =>
		it(label, () => {
			expect(globalIsFinite(value)).toBe(isFinite(value));
		}),
	);
});
