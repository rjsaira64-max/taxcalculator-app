// Simple progressive income tax calculator
function calculateIncomeTax(income) {
  if (typeof income !== 'number' || isNaN(income) || income < 0) {
    throw new Error('Income must be a non-negative number');
  }

  let tax = 0;

  if (income <= 10000) {
    tax = income * 0.10;
  } else if (income <= 40000) {
    tax = 10000 * 0.10 + (income - 10000) * 0.20;
  } else {
    tax = 10000 * 0.10 + 30000 * 0.20 + (income - 40000) * 0.30;
  }

  return Math.round(tax * 100) / 100;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculateIncomeTax;
}
