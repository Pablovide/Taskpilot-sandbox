const ops = require('../src/calculator');
const { createState, inputDigit, inputDot, clear, equals, chooseOp } = require('../ui/state');

function run(steps) {
  return steps.reduce((s, f) => f(s), createState());
}

const d = (x) => (s) => inputDigit(s, x);
const op = (name) => (s) => chooseOp(s, name, ops);
const eq = (s) => equals(s, ops);

describe('state', () => {
  test('enters numbers with a decimal point', () => {
    const s = run([d('1'), inputDot, d('5'), inputDot]);
    expect(s.current).toBe('1.5');
  });

  test('adds two numbers and records history', () => {
    const s = run([d('2'), op('add'), d('3'), eq]);
    expect(s.current).toBe('5');
    expect(s.history).toEqual(['2 + 3 = 5']);
  });

  test('power and sqrt', () => {
    expect(run([d('2'), op('power'), d('3'), eq]).current).toBe('8');
    const s = run([d('9'), op('sqrt')]);
    expect(s.current).toBe('3');
    expect(s.history).toEqual(['√9 = 3']);
  });

  test('shows NaN for division by zero and sqrt of a negative', () => {
    expect(run([d('5'), op('divide'), d('0'), eq]).current).toBe('NaN');
    const neg = run([d('4'), op('subtract'), d('8'), eq, op('sqrt')]);
    expect(neg.current).toBe('NaN');
  });

  test('chains operations and clears', () => {
    const s = run([d('1'), op('add'), d('2'), op('multiply'), d('4'), eq]);
    expect(s.current).toBe('12');
    expect(clear().history).toEqual([]);
  });
});
