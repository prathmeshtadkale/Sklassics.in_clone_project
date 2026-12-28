const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => nav.classList.toggle('open'));
}
document.querySelectorAll('.subscribe').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    alert('Thanks for subscribing! This demo form is not connected to a server yet.');
    form.reset();
  });
});
