// Scroll ke form
function scrollToForm() {
    document.getElementById("form").scrollIntoView({ behavior: "smooth" });
}

// Form validation
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Harap isi semua data!");
    } else {
        alert("Pendaftaran berhasil 🎉\nNama: " + name);
    }
});

// Dark mode
document.getElementById("toggleMode").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});