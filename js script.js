const photos = ["image copy.png","image.png"];
let current = 2
const img = document.getElementById("photo");

function show(index) {
  current = (index + photos.length) % photos.length;
  img.src = photos[current];
}

document.getElementById("nextBtn").addEventListener("click", () => show(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => show(current - 1));
img.addEventListener("click", () => show(current + 1));
