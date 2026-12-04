const weddingImagesPool = [
    "images/wed1.jpeg",
    "images/wed2.jpeg",
    "images/wed3.jpeg",
    "images/wed4.jpeg",
    "images/wed5.jpeg",
    "images/wed6.jpeg",
    "images/wed7.jpeg",
    "images/wed8.jpeg",
    "images/wed9.jpeg",
    "images/wed10.jpeg"
];

const functionsImagesPool = [
    "images/fun1.jpeg",
    "images/func1.jpg.jpeg",
    "images/func2.jpg.jpeg",
    "images/func3.jpeg",
    "images/func4.jpeg",
    "images/func5.jpeg",
    "images/func6.jpeg",
    "images/func7.jpeg",
    "images/func8.jpeg",
    "images/func9.jpeg",
    "images/func11.jpeg",
    "images/func12.jpeg"
];

const ledWallsImagesPool = [
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80"
];

const flexImagesPool = [
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80"
];

const galleryData = {
    wedding: {
        title: "Wedding & Pre-Wedding Gallery",
        desc: "Tap any photo below to enlarge, zoom, or slide through the album.",
        specs: "Includes: Traditional + Candid Photography, 4K Video & Custom Designer Album.",
        images: weddingImagesPool
    },
    functions: {
        title: "Half-Saree & Family Functions",
        desc: "Tap any photo below to enlarge, zoom, or slide through the album.",
        specs: "Includes: Full Event Photo Coverage, Edited Digital Copy & Printed Album.",
        images: functionsImagesPool
    },
    ledwalls: {
        title: "LED Wall Screens & Jimmy Jib Crane",
        desc: "Indoor & outdoor stage LED screens with live video mixing and crane setups.",
        specs: "Gear: P3/P4 LED Panels, Live Switcher & Crane Operator.",
        images: ledWallsImagesPool
    },
    flex: {
        title: "Flex Banners & Vinyl Printing",
        desc: "Star flex, welcome boards, shop glow signs, and large outdoor hoardings.",
        specs: "Options: Normal Flex, Star Flex, Vinyl Sticker & Sunboard.",
        images: flexImagesPool
    }
};

let currentAlbum = [];
let currentIndex = 0;

function toggleMobileMenu() {
    const nav = document.getElementById("mainNav");
    const icon = document.getElementById("menuIcon");
    nav.classList.toggle("open");

    if (nav.classList.contains("open")) {
        icon.classList.replace("fa-bars", "fa-times");
    } else {
        icon.classList.replace("fa-times", "fa-bars");
    }
}

function closeMobileMenu() {
    const nav = document.getElementById("mainNav");
    const icon = document.getElementById("menuIcon");
    nav.classList.remove("open");
    icon.classList.replace("fa-times", "fa-bars");
}

function openModal(category) {
    const data = galleryData[category];
    if (!data) return;

    currentAlbum = data.images;

    document.getElementById("modalTitle").innerText = data.title;
    document.getElementById("modalDesc").innerText = data.desc;
    document.getElementById("modalSpecs").innerText = data.specs;

    const grid = document.getElementById("modalGalleryGrid");
    grid.innerHTML = "";

    data.images.forEach((path, idx) => {
        const img = document.createElement("img");
        img.src = path;
        img.alt = data.title;
        img.onclick = () => openLightbox(idx);
        grid.appendChild(img);
    });

    const msg = encodeURIComponent(`Hello Sri Tirumala Studio, I checked your ${data.title} and want to ask about availability.`);
    document.getElementById("modalBookBtn").href = `https://wa.me/919502455300?text=${msg}`;

    document.getElementById("galleryModal").style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("galleryModal").style.display = "none";
    document.body.style.overflow = "auto";
}

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    document.getElementById("lightboxModal").classList.add("open");
}

function closeLightbox() {
    document.getElementById("lightboxModal").classList.remove("open");
    resetZoom();
}

function updateLightbox() {
    const imgEl = document.getElementById("lightboxImg");
    imgEl.src = currentAlbum[currentIndex];
    document.getElementById("lbCounter").innerText = `${currentIndex + 1} / ${currentAlbum.length}`;
    resetZoom();
}

function changePhoto(step) {
    currentIndex = (currentIndex + step + currentAlbum.length) % currentAlbum.length;
    updateLightbox();
}

function toggleZoom() {
    const imgEl = document.getElementById("lightboxImg");
    const icon = document.getElementById("zoomIcon");
    imgEl.classList.toggle("zoomed");

    if (imgEl.classList.contains("zoomed")) {
        icon.classList.replace("fa-search-plus", "fa-search-minus");
    } else {
        icon.classList.replace("fa-search-minus", "fa-search-plus");
    }
}

function resetZoom() {
    const imgEl = document.getElementById("lightboxImg");
    const icon = document.getElementById("zoomIcon");
    imgEl.classList.remove("zoomed");
    icon.classList.replace("fa-search-minus", "fa-search-plus");
}

// Mobile Touch Swipe Support for Lightbox
let touchStartX = 0;
let touchEndX = 0;

const touchArea = document.getElementById("lbTouchArea");
if (touchArea) {
    touchArea.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    touchArea.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
        if (diff > 0) {
            changePhoto(1);
        } else {
            changePhoto(-1);
        }
    }
}

document.addEventListener("keydown", function (e) {
    const lb = document.getElementById("lightboxModal");
    if (!lb.classList.contains("open")) return;

    if (e.key === "ArrowRight") changePhoto(1);
    if (e.key === "ArrowLeft") changePhoto(-1);
    if (e.key === "Escape") closeLightbox();
});

window.onclick = function (e) {
    const modal = document.getElementById("galleryModal");
    const lb = document.getElementById("lightboxModal");
    if (e.target === modal) {
        closeModal();
    }
    if (e.target === lb) {
        closeLightbox();
    }
};

function switchTab(tabId, btn) {
    document.querySelectorAll(".tab-content").forEach((el) => el.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach((el) => el.classList.remove("active"));

    document.getElementById(tabId).classList.add("active");
    btn.classList.add("active");
}

function bookEventWhatsApp() {
    const type = document.getElementById("eventType").value;
    const date = document.getElementById("eventDate").value || "Not decided";
    const place = document.getElementById("eventLocation").value || "Tekkali area";
    const name = document.getElementById("clientName").value || "Customer";

    const text = `Hello Sri Tirumala Studio,%0A*Name:* ${name}%0A*Event:* ${type}%0A*Date:* ${date}%0A*Venue:* ${place}%0APlease share package details.`;
    window.open(`https://wa.me/919502455300?text=${text}`, "_blank");
}

function calcSqFt() {
    const w = parseFloat(document.getElementById("flexWidth").value) || 0;
    const h = parseFloat(document.getElementById("flexHeight").value) || 0;
    document.getElementById("totalSqFt").innerText = Math.round(w * h);
}

function bookFlexWhatsApp() {
    const w = document.getElementById("flexWidth").value || 0;
    const h = document.getElementById("flexHeight").value || 0;
    const sqft = document.getElementById("totalSqFt").innerText;

    const text = `Hello Sri Tirumala Studio, I need a Flex Print quote for ${w}ft x ${h}ft (${sqft} Sq.Ft).`;
    window.open(`https://wa.me/919502455300?text=${text}`, "_blank");
}