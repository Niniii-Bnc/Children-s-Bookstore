
document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-toggle1");
    const navigation = document.querySelector(".nav1");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("is-open");

            menuButton.classList.toggle("is-active", isOpen);
            menuButton.setAttribute("aria-expanded", String(isOpen));

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("is-open");
                menuButton.classList.remove("is-active");
                menuButton.setAttribute("aria-expanded", "false");

            });

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 767) {
                navigation.classList.remove("is-open");
                menuButton.classList.remove("is-active");
                menuButton.setAttribute("aria-expanded", "false");
            }

        });

    }


    const fadeElements = document.querySelectorAll(".fade-text1");

    if ("IntersectionObserver" in window) {

        const fadeObserver = new IntersectionObserver(function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        fadeElements.forEach(function (element) {
            fadeObserver.observe(element);
        });

    } else {

        fadeElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }


    const heroImage = document.querySelector(".story-image1 img");
    const heroSection = document.querySelector(".story-hero1");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (heroImage && heroSection && !reduceMotion) {

        let ticking = false;

        function updateImageScale() {

            const rect = heroSection.getBoundingClientRect();

            const progress = Math.min(
                1,
                Math.max(
                    0,
                    (window.innerHeight - rect.top) /
                    (window.innerHeight + rect.height)
                )
            );

            const scale = 1 + progress * 0.22;

            heroImage.style.transform = "scale(" + scale.toFixed(3) + ")";

            ticking = false;
        }

        function requestImageUpdate() {

            if (!ticking) {
                window.requestAnimationFrame(updateImageScale);
                ticking = true;
            }

        }

        window.addEventListener("scroll", requestImageUpdate, {
            passive: true
        });

        window.addEventListener("resize", requestImageUpdate);

        updateImageScale();

    }


    const bookTrack = document.querySelector(".book-track1");
    const bookSlides = document.querySelectorAll(".book-slide1");
    const previousBook = document.querySelector(".book-prev1");
    const nextBook = document.querySelector(".book-next1");

    let currentBook = 0;

    if (bookTrack && bookSlides.length && previousBook && nextBook) {

        function updateBookButtons() {

            previousBook.style.display = currentBook === 0 ? "none" : "flex";

            nextBook.style.display =
                currentBook === bookSlides.length - 1 ? "none" : "flex";

        }

        function showBook(index) {

            currentBook = Math.max(
                0,
                Math.min(index, bookSlides.length - 1)
            );

            bookTrack.scrollTo({
                left: currentBook * bookTrack.clientWidth,
                behavior: reduceMotion ? "auto" : "smooth"
            });

            updateBookButtons();

        }

        previousBook.addEventListener("click", function () {

            if (currentBook > 0) {
                showBook(currentBook - 1);
            }

        });

        nextBook.addEventListener("click", function () {

            if (currentBook < bookSlides.length - 1) {
                showBook(currentBook + 1);
            }

        });

        bookTrack.addEventListener("scroll", function () {

            currentBook = Math.round(
                bookTrack.scrollLeft / bookTrack.clientWidth
            );

            updateBookButtons();

        }, {
            passive: true
        });

        window.addEventListener("resize", function () {
            showBook(currentBook);
        });

        showBook(0);

    }

});
