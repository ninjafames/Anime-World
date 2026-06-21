document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const cards = document.querySelectorAll(".card");
  const noResultsMessage = document.getElementById("no-results-message");

  if (!searchInput) {
    return;
  }

  function filterCards() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCards = 0;

    cards.forEach(function (card) {
      const cardText = card.innerText.toLowerCase();

      if (cardText.includes(searchText)) {
        card.style.display = "";
        visibleCards++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResultsMessage) {
      if (visibleCards === 0) {
        noResultsMessage.style.display = "block";
      } else {
        noResultsMessage.style.display = "none";
      }
    }
  }

  searchInput.addEventListener("input", filterCards);
});