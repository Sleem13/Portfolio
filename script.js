// Goniometer: the arm swings to the chosen result
const arm = document.getElementById('arm');
const val = document.getElementById('val');
const txt = document.getElementById('txt');
const more = document.getElementById('more');

function measure(input) {
  arm.style.setProperty('--turn', `${input.value * 1.8}deg`);
  val.textContent = `${input.value}%`;
  txt.textContent = input.dataset.text;
  more.href = input.dataset.href;
}
const inputs = document.querySelectorAll('.gonio input');
inputs.forEach((i) => i.addEventListener('change', () => measure(i)));
const start = document.querySelector('.gonio input:checked') || inputs[0];
requestAnimationFrame(() => requestAnimationFrame(() => measure(start)));

const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  const address = document.querySelector('.contact a[href^="mailto:"]').textContent;
  try {
    await navigator.clipboard.writeText(address);
    copy.textContent = 'Email copied';
  } catch {
    copy.textContent = 'Select the address to copy it';
  }
  setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
});
