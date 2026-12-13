# Taskpilot Sandbox

A small JavaScript calculator module with a Jest test suite.

## Project structure

```
src/calculator.js        # add(), multiply(), subtract(), divide(), power() and sqrt(), written as ES modules
test/calculator.test.js  # Jest tests for the calculator
babel.config.js          # Lets Jest load the ES module source
```

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm test
```

## Usage

```js
import { add, multiply, subtract, divide, power, sqrt } from './src/calculator.js';

add(2, 3);      // 5
multiply(2, 3); // 6
subtract(5, 3); // 2
divide(6, 3);   // 2 (NaN when dividing by 0)
power(2, 3);    // 8
sqrt(9);        // 3 (NaN for negative numbers)
```

## CLI

```bash
npm run calc -- add 2 3     # 5
npm run calc -- sqrt 9      # 3
node src/cli.js power 2 3   # 8
```

Operations: `add`, `multiply`, `subtract`, `divide`, `power` (two numbers) and
`sqrt` (one number). Running it directly needs a Node.js version that detects
ES module syntax (20.19+ or 22.7+). On an unknown operation, a wrong number of
arguments or a non-numeric argument it prints `Error: ...` and a usage line to
stderr and exits with code 1. Results go to stdout with exit code 0.

## Testing

The tests use [Jest](https://jestjs.io/). The source uses ES module `export`
syntax and the tests use `require`, so Jest runs both through Babel
(`babel-jest` with `@babel/preset-env`, configured in `babel.config.js`).

Run the tests once:

```bash
npm test
```

Run them again on every file change:

```bash
npx jest --watch
```
