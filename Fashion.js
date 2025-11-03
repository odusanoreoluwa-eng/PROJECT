document.querySelector("#show-login").addEventListener("click", function () {
  document.querySelector(".Overlay").classList.add("active");
});

document.querySelector(".Popup .close-btn").addEventListener("click", function () {
  document.querySelector(".Overlay").classList.remove("active");
});

// Optional: close overlay when clicking outside popup
document.querySelector(".Overlay").addEventListener("click", function (e) {
  if (e.target === this) {
    this.classList.remove("active");
  }
});
