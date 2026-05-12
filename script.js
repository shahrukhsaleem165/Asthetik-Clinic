(() => {
    const closeNavbar = (navbar, toggle) => {
        navbar.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
    };

    const openNavbar = (navbar, toggle) => {
        navbar.classList.add("nav-open");
        toggle.setAttribute("aria-expanded", "true");
    };

    const initNavbar = (navbar) => {
        const toggle = navbar.querySelector(".nav-toggle");
        const navLinks = navbar.querySelector(".nav-links");
        if (!toggle || !navLinks) return;

        toggle.addEventListener("click", () => {
            const isOpen = navbar.classList.contains("nav-open");
            if (isOpen) closeNavbar(navbar, toggle);
            else openNavbar(navbar, toggle);
        });

        navLinks.addEventListener("click", (e) => {
            const target = e.target;
            if (!(target instanceof Element)) return;
            if (target.closest("a")) closeNavbar(navbar, toggle);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            closeNavbar(navbar, toggle);
        });

        document.addEventListener("click", (e) => {
            const target = e.target;
            if (!(target instanceof Element)) return;
            if (navbar.contains(target)) return;
            closeNavbar(navbar, toggle);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 840) closeNavbar(navbar, toggle);
        });
    };

    const initScrollReveal = () => {
        const items = Array.from(document.querySelectorAll(".animate-fade-up"));
        if (!items.length) return;

        if (!("IntersectionObserver" in window)) {
            items.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                });
            },
            { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
        );

        items.forEach((el) => observer.observe(el));
    };

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll(".navbar").forEach((navbar) => {
            if (!(navbar instanceof HTMLElement)) return;
            initNavbar(navbar);
        });
        initScrollReveal();
    });
})();
