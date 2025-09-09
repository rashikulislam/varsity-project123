// Menu toggle
document.getElementById('menuToggle').addEventListener('click', function () {
  const menu = document.getElementById('popupMenu');
  menu.classList.toggle('hidden');
});

// Datetime
function updateDateTime() {
  const now = new Date();
  document.getElementById("datetime").textContent = now.toLocaleString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Image Slider
const sliderImages = [
  "images/slider1.jpg",
 
  "images/slider3.jpg",
  "images/slider4.jpg",
  "images/slider5.jpg"
];
let currentSlide = 0;

function showNextSlide() {
  currentSlide = (currentSlide + 1) % sliderImages.length;
  document.getElementById("sliderImage").src = sliderImages[currentSlide];
}
setInterval(showNextSlide, 4000);

// Fake SMS sender
document.getElementById("smsForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("smsStatus").textContent = "Your message has been sent (demo only)";
});
