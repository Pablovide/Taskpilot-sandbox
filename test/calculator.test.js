const { add, multiply, subtract, divide, power, sqrt } = require('../src/calculator');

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

describe('subtract', () => {
	test('subtracts positive numbers', () => {
		expect(subtract(5, 3)).toBe(2);
	});

	test('handles negative numbers and zero', () => {
		expect(subtract(-2, 0)).toBe(-2);
		expect(subtract(-2, -3)).toBe(1);
		expect(subtract(0, 4)).toBe(-4);
	});

	test('subtracts decimal numbers', () => {
		expect(subtract(3.5, 1.25)).toBe(2.25);
	});
});

describe('divide', () => {
	test('divides positive numbers', () => {
		expect(divide(6, 3)).toBe(2);
	});

	test('handles negative numbers and zero', () => {
		expect(divide(-6, 3)).toBe(-2);
		expect(divide(-6, -3)).toBe(2);
		expect(divide(0, 5)).toBe(0);
	});

	test('divides decimal numbers', () => {
		expect(divide(7.5, 2.5)).toBe(3);
	});

	test('returns NaN when dividing by zero', () => {
		expect(divide(5, 0)).toBeNaN();
	});
});

describe('power', () => {
	test('raises positive numbers', () => {
		expect(power(2, 3)).toBe(8);
	});

	test('handles negative numbers and zero', () => {
		expect(power(-2, 3)).toBe(-8);
		expect(power(5, 0)).toBe(1);
		expect(power(2, -1)).toBe(0.5);
	});

	test('handles decimal numbers', () => {
		expect(power(4, 0.5)).toBe(2);
		expect(power(1.5, 2)).toBe(2.25);
	});
});

describe('sqrt', () => {
	test('computes square root of positive numbers', () => {
		expect(sqrt(9)).toBe(3);
	});

	test('handles zero', () => {
		expect(sqrt(0)).toBe(0);
	});

	test('computes square root of decimal numbers', () => {
		expect(sqrt(2.25)).toBe(1.5);
	});

	test('returns NaN for negative numbers', () => {
		expect(sqrt(-4)).toBeNaN();
	});
});
