function initApp() {
  const form = document.getElementById('tax-form');
  const resultEl = document.getElementById('result');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const income = parseFloat(document.getElementById('income').value) || 0;
    const gain = parseFloat(document.getElementById('gain').value) || 0;
    const isLongTerm = document.getElementById('longterm').checked;

    const incomeTax = calculateIncomeTax(income);
    const gainsTax = calculateCapitalGainsTax(gain, isLongTerm);
    const total = Math.round((incomeTax + gainsTax) * 100) / 100;

    resultEl.innerHTML =
      '<p>Income Tax: $' + incomeTax + '</p>' +
      '<p>Capital Gains Tax: $' + gainsTax + '</p>' +
      '<p><strong>Total Tax Owed: $' + total + '</strong></p>';
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', initApp);
}
