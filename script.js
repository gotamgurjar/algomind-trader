// script.js
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const status = document.getElementById('status');

  if(!name){ status.textContent = 'Naam likho.'; status.style.color='red'; return; }
  status.textContent = 'Message bhej diya (demo). Shukriya, ' + name + '!';
  status.style.color = 'green';
  this.reset();
});
