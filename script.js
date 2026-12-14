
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

    viewer.src = "Short_CV.pdf";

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



// =================================
// IMAGE LIGHTBOX WITH ZOOM
// =================================

let currentZoom = 1;

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");

// Make all slide images clickable
document.querySelectorAll(".content img").forEach(img => {

    img.style.cursor = "zoom-in";

    img.addEventListener("click", function () {

        lightboxImage.src = this.currentSrc || this.src;

        currentZoom = 1;
        lightboxImage.style.transform = "scale(1)";

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";
    });

});

// Zoom in and out
window.zoomImage = function(factor) {

    currentZoom = Math.min(5, Math.max(0.5,
        currentZoom * factor
    ));

    lightboxImage.style.transform =
        `scale(${currentZoom})`;
};

// Reset zoom
window.resetZoom = function() {

    currentZoom = 1;

    lightboxImage.style.transform = "scale(1)";
};

// Close image
window.closeLightbox = function() {

    lightbox.classList.remove("active");

    lightboxImage.src = "";

    document.body.style.overflow = "";
};

// Click outside image to close
lightbox.addEventListener("click", function(e) {

    if (e.target === lightbox) {
        closeLightbox();
    }

});

// Mouse wheel zoom
lightbox.addEventListener("wheel", function(e) {

    e.preventDefault();

    zoomImage(e.deltaY < 0 ? 1.1 : 0.9);

}, { passive: false });

// Escape key to close
document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {
        closeLightbox();
    }

});
