let menuBtn = document.querySelector(".menu-btn");

let navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

let themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});

let allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        let sectionId = link.getAttribute("href");
        let section = document.querySelector(sectionId);

        if (section) {
            event.preventDefault();

            section.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

let year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

let contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.querySelector("#name").value.trim();
        let email = document.querySelector("#email").value.trim();
        let subject = document.querySelector("#subject").value.trim();
        let message = document.querySelector("#message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            alert("Please fill all the fields!");
            return;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }

        alert("Thank you, " + name + "! Your message has been submitted.");

        contactForm.reset();
    });
}

let header = document.querySelector("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

document.addEventListener("click", function(event) {
    let clickedInsideMenu = navLinks.contains(event.target);
    let clickedMenuButton = menuBtn.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
        navLinks.classList.remove("active");
    }
});

window.addEventListener("resize", function() {
    if (window.innerWidth > 768) {
        navLinks.classList.remove("active");
    }
});
