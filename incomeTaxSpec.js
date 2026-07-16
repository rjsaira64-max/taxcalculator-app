const calculateIncomeTax = require('../js/incomeTax.js');

describe('calculateIncomeTax', function () {
  it('taxes income at 10% for the first bracket', function () {
    expect(calculateIncomeTax(5000)).toEqual(500);
  });

  it('applies the 20% rate to the second bracket', function () {
    // 10000*0.10 + 10000*0.20 = 1000 + 2000 = 3000
    expect(calculateIncomeTax(20000)).toEqual(3000);
  });

  it('applies the 30% rate to income above 40000', function () {
    // 1000 + 6000 + (50000-40000)*0.30 = 1000+6000+3000 = 10000
    expect(calculateIncomeTax(50000)).toEqual(10000);
  });

  it('returns 0 for 0 income', function () {
    expect(calculateIncomeTax(0)).toEqual(0);
  });

  it('throws an error for negative income', function () {
    expect(function () {
      calculateIncomeTax(-100);
    }).toThrowError('Income must be a non-negative number');
  });
});
