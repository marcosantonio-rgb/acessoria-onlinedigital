document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const nome=document.getElementById('nome').value.trim();
  const email=document.getElementById('email').value.trim();
  const mensagem=document.getElementById('mensagem').value.trim();
  const subject=encodeURIComponent('Contato pelo site - Graphics');
  const body=encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`);
  window.location.href=`mailto:marcosantonio@rmfernandes.com?subject=${subject}&body=${body}`;
});