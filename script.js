// =========================================
// NivaraHealth - script.js
// =========================================

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// =========================================
// Fade In Animation
// =========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(".dashboard-card, .report-card, .health-score, .small-card").forEach(card => {

    card.classList.add("hidden");

    observer.observe(card);

});

// =========================================
// Counter Animation
// =========================================

const counters = document.querySelectorAll(".stat-card h3");

counters.forEach(counter => {

    const target = counter.innerText;

    const number = parseInt(target.replace(/\D/g, ""));

    if (isNaN(number)) return;

    let count = 0;

    const speed = Math.max(10, Math.floor(number / 120));

    const update = () => {

        if (count < number) {

            count += speed;

            if (count > number) count = number;

            counter.innerText = count + target.replace(/[0-9]/g, "");

            requestAnimationFrame(update);

        } else {

            counter.innerText = target;

        }

    };

    update();

});

// =========================================
// Login Form Validation
// =========================================

const loginForm = document.querySelector(".login-card");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = loginForm.querySelectorAll("input[required]");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                valid = false;

                input.style.border = "2px solid red";

            } else {

                input.style.border = "2px solid #10B981";

            }

        });

        if (valid) {

            alert("Login Successful!");

            window.location.href = "dashboard.html";

        }

    });

}

// =========================================
// Contact Form
// =========================================

const contactForm = document.querySelector("form");

if (contactForm && window.location.pathname.includes("contact")) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been sent.");

        contactForm.reset();

    });

}

// =========================================
// Report Search
// =========================================

const searchInput = document.querySelector(".search-box input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".report-card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// =========================================
// Back To Top Button
// =========================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#2563EB";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 10px 25px rgba(0,0,0,.2)";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =========================================
// Button Click Animation
// =========================================

document.querySelectorAll(".primary-btn, .view-btn, .download-btn, .appointment-btn").forEach(btn => {

    btn.addEventListener("click", function () {

        this.style.transform = "scale(0.95)";

        setTimeout(() => {

            this.style.transform = "scale(1)";

        }, 150);

    });

});

// =========================================
// Console Message
// =========================================

console.log("NivaraHealth Loaded Successfully");