
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const imageCounter = document.getElementById("imageCounter");

let visibleImages = [];
let currentIndex = 0;

// Update visible images
function updateVisibleImages() {
    visibleImages = Array.from(galleryItems).filter(
        item => !item.classList.contains("hide")
    );
}

// Category Filters
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.category;

        galleryItems.forEach(item => {
            if (category === "all" || item.dataset.category === category) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });

        updateVisibleImages();
    });
});

// Open Lightbox
galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        updateVisibleImages();

        currentIndex = visibleImages.indexOf(item);

        if (currentIndex !== -1) {
            showImage();
            lightbox.classList.add("show");
            document.body.style.overflow = "hidden";
        }
    });
});

// Display Image
function showImage() {
    const image = visibleImages[currentIndex].querySelector("img");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    imageCounter.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;
}

// Next Image
function nextImage() {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    showImage();
}

// Previous Image
function previousImage() {
    currentIndex =
        (currentIndex - 1 + visibleImages.length) % visibleImages.length;

    showImage();
}

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);

// Close Lightbox
function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeLightbox);

// Close when clicking outside image
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard Navigation
document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    } else if (event.key === "ArrowLeft") {
        previousImage();
    } else if (event.key === "Escape") {
        closeLightbox();
    }
});

// Initial Setup
updateVisibleImages();
