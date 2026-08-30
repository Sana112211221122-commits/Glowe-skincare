/* ================================
   GLOWÉ COMMON NAVBAR JAVASCRIPT
================================ */

// ACTIVE PAGE
const currentPage = window.location.pathname.split("/").pop();

const pageLinks = document.querySelectorAll(".nav-link");

pageLinks.forEach(link => {

    const linkPage = link.getAttribute("href");

    if (
        (currentPage === "" || currentPage === "index.html")
        && linkPage === "index.html"
    ) {
        link.classList.add("active");
    }

    else if (currentPage === linkPage) {
        link.classList.add("active");
    }

});


// SEARCH
const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        searchBox.classList.toggle("show");

        if (searchBox.classList.contains("show")) {
            searchInput.focus();
        }

    });

}


// CLOSE SEARCH
if (closeSearch) {

    closeSearch.addEventListener("click", () => {
        searchBox.classList.remove("show");
        searchInput.value = "";
    });

}


// ACCOUNT BUTTON
const accountBtn = document.getElementById("accountBtn");

if (accountBtn) {

    accountBtn.addEventListener("click", () => {
        window.location.href = "account.html";
    });

}


// CART BUTTON
const cartBtn = document.getElementById("cartBtn");

if (cartBtn) {

    cartBtn.addEventListener("click", () => {
        window.location.href = "cart.html";
    });

}


// SEARCH ENTER
if (searchInput) {

    searchInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            const searchValue = searchInput.value.trim();

            if (searchValue !== "") {
                alert("Searching for: " + searchValue);
            }

        }

    });

}


// ================= PRODUCTS =================

const products = document.querySelectorAll(".product");

const filters = document.querySelectorAll(".filter");

let selectedCategory = "all";


// ================= FILTER =================

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(item => {
            item.classList.remove("active");
        });

        filter.classList.add("active");

        selectedCategory =
            filter.getAttribute("data-category");

        filterProducts();

    });

});


function filterProducts() {

    const searchText =
        searchInput
        ? searchInput.value.toLowerCase()
        : "";

    let visible = 0;


    products.forEach(product => {

        const category =
            product.getAttribute("data-category");

        const name =
            product.getAttribute("data-name")
            .toLowerCase();


        const categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;


        const searchMatch =
            name.includes(searchText);


        if (categoryMatch && searchMatch) {

            product.classList.remove("hide");

            visible++;

        } else {

            product.classList.add("hide");

        }

    });


    const emptyMessage =
        document.getElementById("emptyMessage");


    if (visible === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}


// ================= SEARCH INPUT =================

if (searchInput) {

    searchInput.addEventListener("input", () => {

        filterProducts();

    });

}


// ================= SORT =================

const sortSelect =
    document.getElementById("sortSelect");

const productGrid =
    document.getElementById("productGrid");


sortSelect.addEventListener("change", () => {

    const value = sortSelect.value;

    const productArray =
        Array.from(products);


    if (value === "low") {

        productArray.sort((a, b) => {

            return Number(
                a.dataset.price
            ) -
            Number(
                b.dataset.price
            );

        });

    }


    if (value === "high") {

        productArray.sort((a, b) => {

            return Number(
                b.dataset.price
            ) -
            Number(
                a.dataset.price
            );

        });

    }


    productArray.forEach(product => {

        productGrid.appendChild(product);

    });

});


// ================= WISHLIST =================

const wishlistButtons =
    document.querySelectorAll(".wishlist");


wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("liked");

        const icon =
            button.querySelector("i");


        if (button.classList.contains("liked")) {

            icon.classList.remove("bi-heart");

            icon.classList.add("bi-heart-fill");

        } else {

            icon.classList.remove("bi-heart-fill");

            icon.classList.add("bi-heart");

        }

    });

});


// ================= CART =================

const addButtons =
    document.querySelectorAll(".add-button");

const bagCount =
    document.getElementById("bagCount");

const cartMessage =
    document.getElementById("cartMessage");


let cart = 0;


addButtons.forEach(button => {

    button.addEventListener("click", () => {

        cart++;

        bagCount.textContent = cart;

        cartMessage.classList.add("show");


        setTimeout(() => {

            cartMessage.classList.remove("show");

        }, 1800);

    });

});