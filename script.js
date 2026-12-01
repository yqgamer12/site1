document.querySelectorAll('.flip').forEach(c => c.addEventListener('click', () => c.classList.toggle('on')));
document.querySelectorAll('.yr').forEach(e => e.textContent = new Date().getFullYear());
