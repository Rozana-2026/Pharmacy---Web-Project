const searchInput = document.getElementById("product-search");
const productCards = document.querySelectorAll(".catalog-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase().trim();

        productCards.forEach(function (card) {
            const productName = card.querySelector("h3").textContent.toLowerCase();
            const productDescription = card.querySelector(".catalog-info p").textContent.toLowerCase();

            if (productName.includes(searchText) || productDescription.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}