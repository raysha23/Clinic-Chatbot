document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".fade-up");

  cards.forEach((card, index) => {
    // delay each card based on its order (domino effect)
    setTimeout(() => {
      card.classList.add("show");
    }, index * 200); // 200ms between each card
  });
});
