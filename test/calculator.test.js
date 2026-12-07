const { add, multiply } = require('../src/calculator');

describe('add', () => {
	test('adds positive numbers', () => {
		expect(add(2, 3)).toBe(5);
	});

	test('handles negative numbers and zero', () => {
		expect(add(-2, 0)).toBe(-2);
		expect(add(-2, -3)).toBe(-5);
	});

	test('adds decimal numbers', () => {
		expect(add(1.5, 2.25)).toBe(3.75);
	});
});

describe('multiply', () => {
	test('multiplies positive numbers', () => {
		expect(multiply(2, 3)).toBe(6);
	});

	test('handles negative numbers and zero', () => {
		expect(multiply(-2, 3)).toBe(-6);
		expect(multiply(-2, -3)).toBe(6);
		expect(multiply(7, 0)).toBe(0);
	});

	test('multiplies decimal numbers', () => {
		expect(multiply(1.5, 2)).toBe(3);
	});
});
