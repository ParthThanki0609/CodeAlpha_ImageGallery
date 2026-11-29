
const images = [
    {
        title: "Into the Wild",
        category: "nature",
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000"
    },
    {
        title: "Quiet Geometry",
        category: "architecture",
        src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000"
    },
    {
        title: "Coastal Escape",
        category: "travel",
        src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000"
    },
    {
        title: "Desert Tones",
        category: "nature",
        src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000"
    },
    {
        title: "Soft Simplicity",
        category: "minimal",
        src: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000"
    },
    {
        title: "City Stories",
        category: "architecture",
        src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000"
    },
    {
        title: "Mountain Air",
        category: "travel",
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
    },
    {
        title: "Botanical Mood",
        category: "nature",
        src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1000"
    },
    {
        title: "Golden Hour",
        category: "minimal",
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
    }
];

let filteredImages = [...images];
let currentIndex = 0;
let activeCategory = "all";

let favorites = new Set();

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");

// DISPLAY IMAGES

function displayImages() {

    const searchText = document
        .getElementById("search")
        .value.toLowerCase();

    filteredImages = images.filter(image => {

        const categoryMatch =
            activeCategory === "all" ||
            image.category === activeCategory;

        const searchMatch =
            image.title.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    gallery.innerHTML = "";

    if (filteredImages.length === 0) {
        gallery.innerHTML =
            '<div class="empty">No images found!</div>';
        return;
    }

    filteredImages.forEach((image, index) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${image.src}" alt="${image.title}" loading="lazy">

            <div class="card-info">
                <div>
                    <h3>${image.title}</h3>
                    <p>${image.category.toUpperCase()}</p>
                </div>

                <button class="heart ${
                    favorites.has(image.title) ? "liked" : ""
                }">
                    ${favorites.has(image.title) ? "♥" : "♡"}
                </button>
            </div>
        `;

        // OPEN LIGHTBOX

        card.querySelector("img").addEventListener("click", () => {
            openLightbox(index);
        });

        // FAVORITE BUTTON

        card.querySelector(".heart").addEventListener("click", () => {

            if (favorites.has(image.title)) {
                favorites.delete(image.title);
            } else {
                favorites.add(image.title);
            }

            displayImages();
        });

        gallery.appendChild(card);

    });
}

// FILTER BUTTONS

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter.active")
            .classList.remove("active");

        button.classList.add("active");

        activeCategory = button.dataset.category;

        displayImages();

    });

});

// SEARCH

document.getElementById("search")
    .addEventListener("input", displayImages);

// OPEN LIGHTBOX

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}

// UPDATE LIGHTBOX

function updateLightbox() {

    const image = filteredImages[currentIndex];

    document.getElementById("lightboxImage").src =
        image.src;

    document.getElementById("caption").textContent =
        image.title;

    document.getElementById("counter").textContent =
        `${currentIndex + 1} / ${filteredImages.length}`;
}

// NEXT / PREVIOUS IMAGE

function changeImage(direction) {

    if (filteredImages.length === 0) return;

    currentIndex += direction;

    if (currentIndex >= filteredImages.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = filteredImages.length - 1;
    }

    updateLightbox();
}

// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "auto";
}

// BUTTON EVENTS

document.getElementById("next").addEventListener("click", () => {
    changeImage(1);
});

document.getElementById("prev").addEventListener("click", () => {
    changeImage(-1);
});

document.getElementById("close").addEventListener("click", closeLightbox);

// CLICK OUTSIDE TO CLOSE

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// KEYBOARD NAVIGATION

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        changeImage(1);
    }

    if (event.key === "ArrowLeft") {
        changeImage(-1);
    }

});

// INITIAL LOAD

displayImages();
