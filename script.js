document.addEventListener('DOMContentLoaded', () => {
  const triggers = document.querySelectorAll('.dropdown-trigger-mobile');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parentItem = trigger.closest('.has-dropdown');
      const isOpen = parentItem.classList.contains('open');

      // Close any other open accordion item first, so only one is open at a time
      document.querySelectorAll('.has-dropdown.open').forEach((item) => {
        if (item !== parentItem) item.classList.remove('open');
      });

      parentItem.classList.toggle('open', !isOpen);
    });
  });
});

window.calculateFees = function () {
  const amountInput = document.getElementById('calc-amount');
  if (!amountInput) return;

  const amount = parseFloat(amountInput.value) || 0;
  let fee = amount * 0.015;
  if (fee > 2000) fee = 2000;
  const youGet = amount - fee;

  document.getElementById('calc-fee').textContent = '₦' + fee.toFixed(2);
  document.getElementById('calc-total').textContent = '₦' + youGet.toFixed(2);
};