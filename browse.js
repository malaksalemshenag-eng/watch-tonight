function filterMovies(type) {

    const cards = document.querySelectorAll(".movie-card");

    cards.forEach(function(card) {

        if (type === "all" || card.dataset.type === type) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}