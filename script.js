// Mobile menu toggle
function toggleMenu() {
    const nav = document.getElementById("nav-links");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// Dynamic greeting button
function showGreeting() {
    document.getElementById("greeting").innerText =
        "Welcome! Let's create something amazing together 🎨";
}

// Dynamic year
document.getElementById("year").innerText = new Date().getFullYear();

// Form validation (Contact Page)
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("message").value.trim();
    let error = document.getElementById("formError");

    if (name === "" || email === "" || msg === "") {
        error.textContent = "Please fill out all fields!";
        return false;
    }

    error.textContent = "";
    alert("Message sent successfully!");
    return true;
}
