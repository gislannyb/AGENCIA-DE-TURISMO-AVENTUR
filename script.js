window.addEventListener("load", () => {
  document.querySelectorAll(".card").forEach((card, i) => {
    setTimeout(() => card.classList.add("show"), i * 150);
  });
});
// ===== Scroll suave =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ===== Modo Escuro =====dir
document.getElementById("toggleDark").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function searchCards() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".grid .card");

  let found = false; // para saber se achou algo

  cards.forEach(card => {
    let title = card.querySelector("h3").textContent.toLowerCase();
    let description = card.querySelector("p").textContent.toLowerCase();

    if (title.includes(input) || description.includes(input)) {
      card.style.display = "block";
      found = true;
    } else {
      card.style.display = "none";
    }
  });

  // Se nenhum card for encontrado, mostra mensagem
  let noResults = document.getElementById("noResults");
  if (!found) {
    if (!noResults) {
      noResults = document.createElement("p");
      noResults.id = "noResults";
      noResults.style.textAlign = "center";
      noResults.style.marginTop = "20px";
      noResults.style.fontWeight = "bold";
      noResults.textContent = "Nenhum destino encontrado.";
      document.querySelector(".grid").appendChild(noResults);
    }
  } else if (noResults) {
    noResults.remove();
  }
}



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

