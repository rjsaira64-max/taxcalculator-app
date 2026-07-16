// Capital gains tax calculator
// Short-term gains (held < 1 year) taxed at 25%, long-term (>= 1 year) at 15%
function calculateCapitalGainsTax(gain, isLongTerm) {
  if (typeof gain !== 'number' || isNaN(gain) || gain < 0) {
    throw new Error('Gain must be a non-negative number');
  }

  const rate = isLongTerm ? 0.15 : 0.25;
  const tax = gain * rate;

  return Math.round(tax * 100) / 100;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculateCapitalGainsTax;
}
