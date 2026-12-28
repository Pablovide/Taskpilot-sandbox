// Pure calculator UI logic. The operations (add, subtract, ...) are injected
// so this module can be tested without the browser or the copied calculator.

export const SYMBOLS = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
  power: '^',
  sqrt: '√',
};

export function createState() {
  return { current: '0', prev: null, op: null, fresh: false, history: [] };
}

export function inputDigit(s, d) {
  const current = s.fresh || s.current === '0' ? d : s.current + d;
  return { ...s, current, fresh: false };
}

export function inputDot(s) {
  if (s.fresh) return { ...s, current: '0.', fresh: false };
  if (s.current.includes('.')) return s;
  return { ...s, current: s.current + '.' };
}

export function clear() {
  return createState();
}

export function equals(s, ops) {
  if (!s.op) return s;
  const b = Number(s.current);
  const result = ops[s.op](s.prev, b);
  const entry = `${s.prev} ${SYMBOLS[s.op]} ${b} = ${result}`;
  return {
    ...s,
    current: String(result),
    prev: null,
    op: null,
    fresh: true,
    history: [...s.history, entry],
  };
}

export function chooseOp(s, op, ops) {
  if (op === 'sqrt') {
    const a = Number(s.current);
    const result = ops.sqrt(a);
    return {
      ...s,
      current: String(result),
      fresh: true,
      history: [...s.history, `${SYMBOLS.sqrt}${a} = ${result}`],
    };
  }
  let next = s;
  if (s.op && !s.fresh) next = equals(s, ops);
  return { ...next, prev: Number(next.current), op, fresh: true };
}
