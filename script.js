document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. DARK MODE LOGIC ---
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = document.getElementById('darkModeIcon');
    const htmlElement = document.documentElement;

    const currentTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-bs-theme', currentTheme);
    if (darkModeIcon) updateIcon(currentTheme);

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            htmlElement.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });
    }

    function updateIcon(theme) {
        if (!darkModeIcon) return;
        darkModeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }

    // --- 2. PASSWORD TOGGLE LOGIC ---
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');

    if (togglePasswordBtn && passwordInput && eyeIcon) {
        togglePasswordBtn.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            if (type === 'text') {
                eyeIcon.classList.remove('bi-eye-fill');
                eyeIcon.classList.add('bi-eye-slash-fill'); 
            } else {
                eyeIcon.classList.remove('bi-eye-slash-fill');
                eyeIcon.classList.add('bi-eye-fill');
            }
        });
    }

    // --- 3. CHARTS (Dashboard Only) ---
    const ctxVisits = document.getElementById('visitsChart');
    if (ctxVisits) {
        new Chart(ctxVisits, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Site Visits',
                    data: [12, 19, 3, 5, 2, 30, 45],
                    borderColor: '#e63946',
                    tension: 0.1
                }]
            }
        });
    }

    const ctxBookings = document.getElementById('bookingsChart');
    if (ctxBookings) {
        new Chart(ctxBookings, {
            type: 'bar',
            data: {
                labels: ['Canon EOS', 'Sony Alpha', 'Nikon Z6', 'Fujifilm'],
                datasets: [{
                    label: 'Units Rented This Week',
                    data: [15, 22, 10, 8],
                    backgroundColor: ['#457b9d', '#1d3557', '#a8dadc', '#f1faee']
                }]
            }
        });
    }

    // --- 4. CHECKOUT LOGIC ---
    const checkoutTable = document.getElementById('checkoutTable');
    if (checkoutTable) {
        const cam = localStorage.getItem('selectedCamera') || "Canon EOS R5";
        const price = localStorage.getItem('selectedPrice') || "150";
        
        const cNameEl = document.getElementById('c-name');
        const cPriceEl = document.getElementById('c-price');
        const cTotalEl = document.getElementById('c-total');

        if(cNameEl) cNameEl.innerText = cam;
        if(cPriceEl) cPriceEl.innerText = "RM " + price;
        if(cTotalEl) cTotalEl.innerText = "RM " + price;
    }

    // --- 5. BACK TO TOP LOGIC ---
    const backToTopBtn = document.getElementById("btn-back-to-top");
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            backToTopBtn.style.display = window.scrollY > 100 ? "flex" : "none";
        });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// ==========================================
// GLOBAL FUNCTIONS (Accessible by HTML)
// ==========================================
window.handleLogin = function(event) {
    if(event) event.preventDefault(); 
    window.location.href = 'dashboard.html';
}

window.handleLogout = function() {
    const logoutPopup = new bootstrap.Modal(document.getElementById('logoutModal'));
    logoutPopup.show();
    setTimeout(() => { window.location.href = "index.html"; }, 1800);
}
// ==========================================
// CAMERA DETAILS DATABASE & LOGIC
// ==========================================
const cameraDatabase = {
    'canon': {
        name: "Canon EOS R5",
        price: "150",
        img: "img/canon.jpeg", 
        desc: "The Canon EOS R5 is the ultimate hybrid camera...",
        specs: {
            resolution: "45 Megapixels",
            dimensions: "138.5 x 97.5 x 88 mm",
            weight: "738g",
            sensor: "Full-Frame CMOS"
        },
        samples: ["img/canonsample.jpg","img/canonsample2.jpg","img/canonsample3.jpg"]
    },
    'sony': {
        name: "Sony Alpha a7 III",
        price: "120",
        img: "img/sony.jpg",
        desc: "Known as the 'low light king'...",
        specs: {
            resolution: "24.2 Megapixels",
            dimensions: "126.9 x 95.6 x 73.7 mm",
            weight: "650g",
            sensor: "Full-Frame Exmor R CMOS"
        },
        samples: ["img/sonysample.jpg","img/sonysample2.jpg","img/sonysample3.jpg"]
    },
    'nikon': {
        name: "Nikon Z6 II",
        price: "130",
        img: "img/nikon.jpg",
        desc: "A versatile multimedia powerhouse...",
        specs: {
            resolution: "24.5 Megapixels",
            dimensions: "134 x 100.5 x 69.5 mm",
            weight: "705g",
            sensor: "BSI CMOS Format FX"
        },
        samples: ["img/nikonsample.jpg","img/nikonsample2.jpg","img/nikonsample3.jpg"]
    },
    'fujifilm': {
        name: "Fujifilm X-T4",
        price: "110",
        img: "img/fujifilm.jpg",
        desc: "Photography with soul...",
        specs: {
            resolution: "26.1 Megapixels",
            dimensions: "134.6 x 92.8 x 63.8 mm",
            weight: "607g",
            sensor: "APS-C X-Trans CMOS 4"
        },
        samples: ["img/fujifilmsample.jpg","img/fujifilmsample2.jpg","img/fujifilmsample3.jpg"]
    }
};

window.loadCameraDetails = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const cameraId = urlParams.get('id');
    const camera = cameraDatabase[cameraId];

    if(camera) {
        if(document.getElementById('detail-name')) document.getElementById('detail-name').innerText = camera.name;
        if(document.getElementById('gallery-title')) document.getElementById('gallery-title').innerText = camera.name;
        if(document.getElementById('detail-price')) document.getElementById('detail-price').innerText = `RM ${camera.price} / day`;
        if(document.getElementById('detail-desc')) document.getElementById('detail-desc').innerText = camera.desc;
        if(document.getElementById('detail-img')) document.getElementById('detail-img').src = camera.img;

        // Specs
        if(document.getElementById('spec-resolution')) document.getElementById('spec-resolution').innerText = camera.specs.resolution;
        if(document.getElementById('spec-dimensions')) document.getElementById('spec-dimensions').innerText = camera.specs.dimensions;
        if(document.getElementById('spec-weight')) document.getElementById('spec-weight').innerText = camera.specs.weight;
        if(document.getElementById('spec-sensor')) document.getElementById('spec-sensor').innerText = camera.specs.sensor;

        // Book Button
        const bookBtn = document.getElementById('detail-book-btn');
        if(bookBtn) {
            bookBtn.onclick = function() { addToCart(camera.name, camera.price); };
        }

        // Sample Gallery
        const galleryContainer = document.getElementById('sample-gallery');
        if(galleryContainer) {
            galleryContainer.innerHTML = "";
            camera.samples.forEach(imgUrl => {
                const col = document.createElement('div');
                col.className = 'col-md-4';
                col.innerHTML = `
                    <div class="card border-0 shadow-sm h-100">
                        <img src="${imgUrl}" class="img-fluid rounded h-100" style="object-fit: cover; min-height: 200px;" alt="Sample Shot">
                    </div>
                `;
                galleryContainer.appendChild(col);
            });
        }

    } else {
        if(window.location.pathname.includes('details.html')) {
            const container = document.querySelector('.container.mt-5');
            if(container) {
                container.innerHTML = `
                    <h2 class='text-center text-danger'>No Camera Selected. Please go back to Catalog.</h2>
                    <div class='text-center'>
                        <a href='catalog.html' class='btn btn-primary'>Go to Catalog</a>
                    </div>
                `;
            }
        }
    }
}
