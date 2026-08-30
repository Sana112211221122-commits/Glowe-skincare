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



// ================= IMAGE REVEAL =================

const images =
    document.querySelectorAll(
        ".intro-image, .approach-image"
    );


const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


images.forEach(function (image) {

    observer.observe(image);

});


// ================= CTA CLICK =================

const storyButton =
    document.querySelector(".story-btn");


if (storyButton) {

    storyButton.addEventListener("click", function () {

        console.log(
            "Welcome to the Glowé collection ✨"
        );

    });

}