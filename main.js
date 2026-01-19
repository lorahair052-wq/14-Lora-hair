// Animação suave ao rolar
const secoes = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visivel");
    }
  });
}, { threshold: 0.2 });

secoes.forEach(secao => observer.observe(secao));

// Clique em qualquer card leva ao WhatsApp
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    window.location.href = "#agendar";
  });
});
