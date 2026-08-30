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
// ================================
// ROUTINE PAGE JAVASCRIPT
// ================================


// ================================
// LEARN MORE BUTTONS
// ================================

const learnButtons = document.querySelectorAll(".learn-btn");

learnButtons.forEach(button => {

    button.addEventListener("click", () => {

        const step = button.getAttribute("data-step");

        alert(
            step +
            " is an important part of a simple skincare routine."
        );

    });

});


// ================================
// ROUTINE QUIZ
// ================================

const startQuiz = document.getElementById("startQuiz");
const quizMessage = document.getElementById("quizMessage");

if (startQuiz) {

    startQuiz.addEventListener("click", () => {

        const skinType = prompt(
            "What best describes your skin? (Dry / Oily / Combination / Normal)"
        );

        if (skinType === null || skinType.trim() === "") {
            return;
        }

        quizMessage.textContent =
            "Thanks! A simple routine with gentle cleansing, hydration and sun protection is a great place to start.";

    });

}