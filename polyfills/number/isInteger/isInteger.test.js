import { describe, expect, it } from 'vitest';
import { isInteger, isSafeInteger } from './isInteger';

const cases = [
	{
		label: 'zero',
		value: 0,
	},
	{
		label: 'number',
		value: 1,
	},
	{
		label: 'float',
		value: Math.PI,
	},
	{
		label: 'NaN',
		value: NaN,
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
		label: 'MAX_VALUE',
		value: Number.MAX_VALUE,
	},
	{
		label: 'MAX_SAFE_INTEGER',
		value: Number.MAX_SAFE_INTEGER,
	},
	{
		label: '-MAX_SAFE_INTEGER',
		value: -Number.MAX_SAFE_INTEGER,
	},
	{
		label: 'Unsafe integer',
		value: Number.MAX_SAFE_INTEGER + 1,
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

describe('isInteger tests', () => {
	cases.forEach(({ label, value }) =>
		it(label, () => {
			expect(isInteger(value)).toBe(Number.isInteger(value));
		}),
	);
});

describe('isSafeInteger tests', () => {
	cases.forEach(({ label, value }) =>
		it(label, () => {
			expect(isSafeInteger(value)).toBe(Number.isSafeInteger(value));
		}),
	);
});
