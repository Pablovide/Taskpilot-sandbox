// calculator.js is copied from src/ by `npm run prepare:ui`.
import * as ops from './calculator.js';
import {
  SYMBOLS,
  createState,
  inputDigit,
  inputDot,
  clear,
  equals,
  chooseOp,
} from './state.js';

let state = createState();

const displayEl = document.getElementById('display');
const pendingEl = document.getElementById('pending');
const historyEl = document.getElementById('history');

function render() {
  displayEl.textContent = state.current;
  pendingEl.textContent = state.op ? `${state.prev} ${SYMBOLS[state.op]}` : '';
  historyEl.replaceChildren(
    ...state.history.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    })
  );
}

function update(next) {
  state = next;
  render();
}

document.querySelector('.keypad').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.digit !== undefined) update(inputDigit(state, b.dataset.digit));
  else if (b.dataset.op) update(chooseOp(state, b.dataset.op, ops));
  else if (b.dataset.action === 'dot') update(inputDot(state));
  else if (b.dataset.action === 'equals') update(equals(state, ops));
  else if (b.dataset.action === 'clear') update(clear());
});

const KEY_OPS = { '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide', '^': 'power', r: 'sqrt' };

document.addEventListener('keydown', (e) => {
  if (/^[0-9]$/.test(e.key)) update(inputDigit(state, e.key));
  else if (e.key === '.') update(inputDot(state));
  else if (KEY_OPS[e.key]) update(chooseOp(state, KEY_OPS[e.key], ops));
  else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    update(equals(state, ops));
  } else if (e.key === 'Escape') update(clear());
});

render();
