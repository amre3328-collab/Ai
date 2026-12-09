// Welcome Button
let welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function() {
    alert("أهلاً بك في موقعي! شكراً لزيارتك.");
});


// Dark Mode Button
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});


// Back To Top Button
let topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});