# Tax Calculator

A simple web-based Tax Calculator application. Users enter their annual
income and any capital gains, and the app calculates income tax (progressive
brackets) and capital gains tax (short-term vs. long-term rates), then shows
the total tax owed.

## Project Structure

```
tax-calculator/
├── index.html
├── package.json
├── Dockerfile
├── js/
│   ├── incomeTax.js
│   ├── capitalGainsTax.js
│   └── app.js
└── spec/
    ├── incomeTaxSpec.js
    ├── capitalGainsTaxSpec.js
    └── support/
        └── jasmine.json
```

## Running Locally

```bash
npm install
npm start
```
Then open http://localhost:8080

## Running Unit Tests

```bash
npm install
npm test
```

## Running in Docker

```bash
docker build -t tax-calculator .
docker run -p 8080:8080 tax-calculator
```
Then open http://localhost:8080
