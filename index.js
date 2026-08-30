addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        // ================= NAVBAR SCROLL =================

windownavbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});



// ================= CART =================

let cartCount = 0;

const cartCountElement = document.getElementById("bagCount");
const cartToast = document.getElementById("cartToast");

const quickAddButtons = document.querySelectorAll(".quick-add");

quickAddButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        cartCount++;

        cartCountElement.textContent = cartCount;

        showToast();

    });

});


function showToast() {

    cartToast.classList.add("show");

    setTimeout(function () {

        cartToast.classList.remove("show");

    }, 1800);

}


// ================= HEART BUTTON =================

const heartButtons = document.querySelectorAll(".heart-btn");

heartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const icon = button.querySelector("i");

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {

            icon.classList.remove("bi-heart");
            icon.classList.add("bi-heart-fill");

        } else {

            icon.classList.remove("bi-heart-fill");
            icon.classList.add("bi-heart");

        }

    });

});


// ================= NEWSLETTER =================

const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (emailInput.value.trim() === "") {

        formMessage.textContent = "Please enter your email.";

        return;

    }

    formMessage.textContent =
        "You're on the list! Welcome to the Glowé community ✨";

    emailInput.value = "";

});


// ================= NAVBAR SCROLL =================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ================= SEARCH ENTER =================

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        const value = searchInput.value.trim();

        if (value !== "") {

            alert("Searching for: " + value);

        }

    }

});