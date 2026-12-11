
let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

const counter = document.getElementById("slideCounter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function showSlide(index) {

    // Keep slide number within limits
    if (index >= slides.length) {
        index = slides.length - 1;
    }

    if (index < 0) {
        index = 0;
    }

    currentSlide = index;

    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    // Show selected slide
    slides[currentSlide].classList.add("active");

    // Update slide counter
    counter.textContent =
        String(currentSlide + 1).padStart(2, "0") +
        " / " +
        String(slides.length).padStart(2, "0");

    // Disable buttons at beginning/end
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Keyboard navigation
document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
        changeSlide(1);
    }

    if (event.key === "ArrowLeft") {
        changeSlide(-1);
    }
});

// OPEN CV POPUP

function openCV() {

    const popup = document.getElementById("cvPopup");
    const viewer = document.getElementById("cvViewer");

    viewer.src = "documents/CV_Bibek (3).pdf";

    popup.style.display = "block";

    document.body.style.overflow = "hidden";
}

// CLOSE CV POPUP

function closeCV() {

    const popup = document.getElementById("cvPopup");
    const viewer = document.getElementById("cvViewer");

    popup.style.display = "none";

    viewer.src = "";

    document.body.style.overflow = "auto";
}


// Start presentation
showSlide(0);
