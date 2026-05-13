// Set watch hands to current time on load
(function () {
  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();

  const hourDeg   = h * 30 + m * 0.5;
  const minuteDeg = m * 6 + s * 0.1;
  const secondDeg = s * 6;

  const hour   = document.querySelector('.hand.hour');
  const minute = document.querySelector('.hand.minute');
  const second = document.querySelector('.hand.second');

  if (hour)   hour.style.transform   = `rotate(${hourDeg}deg)`;
  if (minute) minute.style.transform = `rotate(${minuteDeg}deg)`;
  if (second) second.style.transform = `rotate(${secondDeg}deg)`;

  // Override animation start to sync with real time
  if (hour)   hour.style.animationDelay   = `-${(h * 3600 + m * 60 + s) * (43200 / 43200)}s`;
  if (minute) minute.style.animationDelay = `-${(m * 60 + s)}s`;
  if (second) second.style.animationDelay = `-${s}s`;
})();

// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = e.target.classList.contains('featured')
        ? 'translateY(-12px)'
        : 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .stat, .about-text, .about-visual').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});
