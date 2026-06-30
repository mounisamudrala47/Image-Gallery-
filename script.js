const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-buttons button");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;
let visibleImages = Array.from(galleryItems);

galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
        currentIndex = visibleImages.indexOf(item);
        showImage();
        lightbox.classList.add("show");
    });
});

function showImage() {
    const img = visibleImages[currentIndex].querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
}

closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    showImage();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    showImage();
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        visibleImages = [];

        galleryItems.forEach((item) => {
            const category = item.getAttribute("data-category");

            if (filterValue === "all" || filterValue === category) {
                item.classList.remove("hide");
                visibleImages.push(item);
            } else {
                item.classList.add("hide");
            }
        });
    });
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

    if (event.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % visibleImages.length;
        showImage();
    }

    if (event.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        showImage();
    }
});