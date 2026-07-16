const calculateCapitalGainsTax = require('../js/capitalGainsTax.js');

describe('calculateCapitalGainsTax', function () {
  it('applies 25% rate for short-term gains', function () {
    expect(calculateCapitalGainsTax(1000, false)).toEqual(250);
  });

  it('applies 15% rate for long-term gains', function () {
    expect(calculateCapitalGainsTax(1000, true)).toEqual(150);
  });

  it('returns 0 for 0 gain', function () {
    expect(calculateCapitalGainsTax(0, true)).toEqual(0);
  });

  it('throws an error for negative gain', function () {
    expect(function () {
      calculateCapitalGainsTax(-500, true);
    }).toThrowError('Gain must be a non-negative number');
  });
});
