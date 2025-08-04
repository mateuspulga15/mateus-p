function mostrarResposta(card) {
    const resposta = card.querySelector(".resposta");
    const estaVisivel = resposta.style.display === "block";
  
    // Esconde todas as outras respostas
    document.querySelectorAll(".resposta").forEach(r => r.style.display = "none");
  
    // Alterna a visibilidade da resposta clicada
    if (!estaVisivel) {
      resposta.style.display = "block";
    }
  }
  