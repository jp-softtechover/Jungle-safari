const menuToggle = document.getElementById("menu-toggle");
const navRight = document.querySelector(".nav-right");

if (menuToggle && navRight) {
    menuToggle.addEventListener("click", () => {
        navRight.classList.toggle("active");
    });
}