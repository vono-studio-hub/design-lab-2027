
// ===================================
// NEXO — INTERACTION SYSTEM
// ===================================

const header = document.getElementById("header");
const nav = document.getElementById("nav");
const menuToggle = document.querySelector(".menu-toggle");
const topButton = document.getElementById("topButton");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);


// ===================================
// 01. MOBILE MENU
// ===================================

function closeMenu() {
    nav.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
}

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});

nav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        const wasOpen = nav.classList.contains("open");

        closeMenu();

        if (wasOpen) {
            menuToggle.focus();
        }

    }

});

document.addEventListener("click", (event) => {

    if (
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 767) {
        closeMenu();
    }

});


// ===================================
// 02. SCROLL HEADER / TOP BUTTON
// ===================================

function updateScrollUI() {

    const scrollY = window.scrollY;

    header.classList.toggle(
        "scrolled",
        scrollY > 20
    );

    topButton.classList.toggle(
        "show",
        scrollY > 600
    );

}

window.addEventListener(
    "scroll",
    updateScrollUI,
    { passive: true }
);

updateScrollUI();

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches
            ? "auto"
            : "smooth"
    });

});


// ===================================
// 03. SCROLL REVEAL
// ===================================

const revealElements = document.querySelectorAll(
    ".reveal"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    document.documentElement.classList.add("js");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -20px 0px"
        }
    );

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}


// ===================================
// 04. SCULPTURE INTERACTION
// ===================================

const heroVisual = document.querySelector(
    ".hero-visual"
);

const sculptureTilt = document.querySelector(
    ".sculpture-tilt"
);

if (heroVisual && sculptureTilt) {

    heroVisual.addEventListener(
        "pointermove",
        (event) => {

            if (
                reducedMotion.matches ||
                !finePointer.matches ||
                event.pointerType === "touch"
            ) {
                return;
            }

            const rect =
                heroVisual.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) /
                rect.width - 0.5;

            const y =
                (event.clientY - rect.top) /
                rect.height - 0.5;

            sculptureTilt.style.setProperty(
                "--tilt-x",
                `${-y * 22}deg`
            );

            sculptureTilt.style.setProperty(
                "--tilt-y",
                `${x * 28}deg`
            );

        }
    );

    heroVisual.addEventListener(
        "pointerleave",
        () => {

            sculptureTilt.style.setProperty(
                "--tilt-x",
                "0deg"
            );

            sculptureTilt.style.setProperty(
                "--tilt-y",
                "0deg"
            );

        }
    );

}


// ===================================
// 05. ACTIVE NAVIGATION
// ===================================

const navLinks = document.querySelectorAll(
    ".nav a"
);

const sections = document.querySelectorAll(
    "#about, #discover, #experience"
);

if ("IntersectionObserver" in window) {

    const navObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                const id = entry.target.id;

                navLinks.forEach((link) => {

                    const active =
                        link.getAttribute("href") ===
                        `#${id}`;

                    link.classList.toggle(
                        "active",
                        active
                    );

                    if (active) {
                        link.setAttribute(
                            "aria-current",
                            "location"
                        );
                    } else {
                        link.removeAttribute(
                            "aria-current"
                        );
                    }

                });

            });

        },
        {
            rootMargin: "-20% 0px -55% 0px"
        }
    );

    sections.forEach((section) => {

        navObserver.observe(section);

    });

}

window.addEventListener("scroll", () => {

    if (window.scrollY < 200) {

        navLinks.forEach((link) => {

            link.classList.remove("active");
            link.removeAttribute("aria-current");

        });

    }

}, { passive: true });


// ===================================
// 06. MOTION PREFERENCE
// ===================================

reducedMotion.addEventListener("change", () => {

    if (reducedMotion.matches) {

        revealElements.forEach((element) => {

            element.classList.add("visible");

        });

        if (sculptureTilt) {

            sculptureTilt.style.setProperty(
                "--tilt-x",
                "0deg"
            );

            sculptureTilt.style.setProperty(
                "--tilt-y",
                "0deg"
            );

        }

    }

});
