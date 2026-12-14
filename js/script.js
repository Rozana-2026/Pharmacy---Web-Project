const searchInput = document.getElementByld("product-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".catalog-card");
const noProducts = document.getElementByld("no-products");


let selectedCategory = "all";

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    let visibleProducts = 0;

     productCards.forEach(function(card) {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        const productCategory = card.dataset.category;
        const productDescription = card.querySelector(".catalog-info p").textContent.toLowerCase();

        const matchesSearch =
            productName.includes(searchText) ||
            productDescription.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }
    });

     noProducts.hidden = visibleProducts > 0;
    

}

searchInput.addEventListener("input", filterProducts);

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });
        
        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();
    });
}); 


