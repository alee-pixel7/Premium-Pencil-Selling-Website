const preloader = document.getElementById('preloader');
const revealItems = document.querySelectorAll('.reveal');
const qtyButtons = document.querySelectorAll('.qty-btn');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
let qty = 1;
const basePrice = 34;
const shipping = 8;

window.addEventListener('load', () => {
  if (preloader) {
    preloader.classList.add('hidden');
    preloader.remove();
  }
});

const revealOnScroll = () => {
  revealItems.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) item.classList.add('show');
  });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

qtyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.action === 'plus') qty += 1;
    if (button.dataset.action === 'minus' && qty > 1) qty -= 1;

    const quantityEl = button.parentElement.querySelector('.qty-value');
    if (quantityEl) quantityEl.textContent = qty;

    const subtotal = basePrice * qty;
    const total = subtotal + shipping;
    if (subtotalEl) subtotalEl.textContent = `$${subtotal}`;
    if (totalEl) totalEl.textContent = `$${total}`;
  });
});

const forms = document.querySelectorAll('form');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (button) {
      const originalText = button.textContent;
      button.textContent = 'Submitted';
      setTimeout(() => { button.textContent = originalText; }, 1200);
    }
  });
});
