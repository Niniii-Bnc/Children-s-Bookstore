document.addEventListener("DOMContentLoaded", function () {

    /* BURGER MENU */

    const menuButton = document.querySelector(".menu-toggle1");
    const navigation = document.querySelector(".nav1");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("is-open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuButton.classList.toggle("is-active", isOpen);

        });


        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("is-open");
                menuButton.classList.remove("is-active");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

            });

        });


        window.addEventListener("resize", function () {

            if (window.innerWidth > 767) {

                navigation.classList.remove("is-open");
                menuButton.classList.remove("is-active");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

            }

        });

    }


    /* SCROLL ANIMATIONS */

    const revealTargets = document.querySelectorAll(
        ".quest1, .treasures1, .bestsellers1, .benefits1, .newsletter1, " +
        ".footer1, .card1, .card2, .card3, .book1, .book2, .book3, .book4"
    );

    revealTargets.forEach(function (element) {
        element.classList.add("reveal1");
    });


    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -45px 0px"
            }
        );


        revealTargets.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealTargets.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }


    /* HERO IMAGE GROWS WHILE SCROLLING */

    const heroImage = document.querySelector(".hero-image1 img");
    const heroSection = document.querySelector(".hero1");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (heroImage && heroSection && !reduceMotion) {

        let ticking = false;


        function updateHeroScale() {

            const rect = heroSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            const progress = Math.min(
                1,
                Math.max(
                    0,
                    (viewportHeight - rect.top) /
                    (viewportHeight + rect.height)
                )
            );

            const scale = 1 + progress * 0.22;

            heroImage.style.transform =
                "scale(" + scale.toFixed(3) + ")";

            ticking = false;

        }


        function requestHeroUpdate() {

            if (!ticking) {

                window.requestAnimationFrame(updateHeroScale);

                ticking = true;

            }

        }


        window.addEventListener(
            "scroll",
            requestHeroUpdate,
            { passive: true }
        );

        window.addEventListener("resize", requestHeroUpdate);

        updateHeroScale();

    }

});