document.addEventListener("DOMContentLoaded", () => {
  const workImages = document.querySelectorAll(".work-item img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector("img");

  workImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";   // show lightbox
      lightboxImg.src = img.src;         // set clicked image
    });
  });

  // Click anywhere on overlay to close
  lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
});