function replaceName() {
  let name = prompt(
    "Selamat datang! Masukkan nama Anda untuk pengalaman personal:",
    ""
  );
  if (name) {
    document.getElementById("welcome-text").innerHTML =
      "Hi " + name + ", Finding Your Dream Home";
  }
}

window.onload = function () {
  replaceName();
  initHamburgerMenu();
};

function initHamburgerMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
  }
}

const form = document.getElementById("message-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("input-name").value;
  const dob = document.getElementById("input-dob").value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const message = document.getElementById("input-message").value;
  const time = new Date().toLocaleString("id-ID");

  // Update Result Box
  document.getElementById("current-time").innerText = time;
  document.getElementById("res-name").innerText = name;
  document.getElementById("res-dob").innerText = dob;
  document.getElementById("res-gender").innerText = gender;
  document.getElementById("res-message").innerText = message;

  alert("Terima kasih, " + name + "! Agen kami akan segera menghubungi Anda.");
});
