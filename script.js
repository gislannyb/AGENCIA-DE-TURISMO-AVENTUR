// ===== Scroll suave =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ===== Modo Escuro =====
document.getElementById("toggleDark").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ===== Botão "Voltar ao Topo" =====
const topBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  topBtn.style.display = (window.scrollY > 300) ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Animação ao rolar =====
const elementos = document.querySelectorAll('.animar');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visivel');
  });
}, { threshold: 0.2 });

elementos.forEach(el => observer.observe(el));
// ===== Botão Libras =====
document.getElementById("btnLibras").addEventListener("click", () => {
  alert("Botão de Libras clicado! Aqui você pode integrar um plugin de intérprete.");
});
document.getElementById("btnLibras").addEventListener("click", () => {
  document.querySelector("[vw-access-button]").click(); // Simula clique no botão oficial VLibras
});

