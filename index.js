// Select all images inside work items
const workImages = document.querySelectorAll(".work-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

// Open lightbox on click
workImages.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

// Close lightbox on click
lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});