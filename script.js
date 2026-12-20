const software = document.getElementById("software");
software.addEventListener("click", function() {
    window.location.href = "software.html";
})
const hardware = document.getElementById("hardware");
hardware.addEventListener("click", function() {
    window.location.href = "hardware.html";
})
const material = document.getElementById("material");
material.addEventListener("click", function() {
    window.location.href = "material.html";
})
const quiz = document.getElementById("quiz");
quiz.addEventListener("click", function() {
    window.location.href = "quiz.html";
})

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
})

document.getElementById("homeBtn").addEventListener("click", () => {
    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    })
});