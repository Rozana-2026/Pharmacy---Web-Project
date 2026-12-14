const searchInput = document.querySelector(".search-box input");
const productCards = document.querySelectorAll(".product-card");
const noProducts = document.getElementById("no-products");




function searchProducts() {


    const searchText = searchInput.value.toLowerCase().trim();


    let visibleProducts = 0;


    productCards.forEach(function(card) {


        const productName = card.querySelector("h3")
            .textContent.toLowerCase();


        const productCategory = card.querySelector(".product-category")
            .textContent.toLowerCase();


        const productDescription = card.querySelector("p")
            .textContent.toLowerCase();




        const matchesSearch =
            productName.includes(searchText) ||
            productCategory.includes(searchText) ||
            productDescription.includes(searchText);



        if (matchesSearch) {


            card.style.display = "";
            visibleProducts++;


        } else {


            card.style.display = "none";


        }


    });

    if (noProducts) {


        if (visibleProducts === 0) {
            noProducts.style.display = "block";
        } else {
            noProducts.style.display = "none";
        }


    }


}



searchInput.addEventListener("input", searchProducts);
