// Pobieramy potrzebne elementy ze strony
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li a");

// Kliknięcie w hamburgera wysuwa lub chowa menu
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Kliknięcie w jakikolwiek link zamyka menu (bardzo przydatne na telefonie!)
links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});