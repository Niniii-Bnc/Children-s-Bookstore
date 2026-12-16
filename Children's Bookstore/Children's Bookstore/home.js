
document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-toggle1");
    const navigation = document.querySelector(".nav1");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("is-open");
            menuButton.classList.toggle("is-active");
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("is-open");
                menuButton.classList.remove("is-active");
            });
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 767) {
                navigation.classList.remove("is-open");
                menuButton.classList.remove("is-active");
            }
        });

    }


    const revealElements = document.querySelectorAll(
        ".quest1, .treasures1, .bestsellers1, .newsletter1, .footer1, .card1, .card2, .card3, .book1, .book2, .book3, .book4, .book5, .book6, .benefits-heading1, .benefit1, .benefit2, .benefit3"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal1");
    });

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    const books = document.querySelectorAll(
        ".book1, .book2, .book3, .book4, .book5, .book6"
    );

    const nextButton = document.querySelector(".books-next1");
    const prevButton = document.querySelector(".books-prev1");

    let currentIndex = 0;

    function showBooks() {

        const booksPerPage = window.innerWidth <= 767 ? 2 : 4;

        books.forEach(function (book, index) {

            book.classList.remove("is-active");
            book.classList.remove("is-visible");

            if (index >= currentIndex && index < currentIndex + booksPerPage) {
                book.classList.add("is-active");
                book.classList.add("is-visible");
            }

        });

        if (prevButton && nextButton) {

            prevButton.style.display = currentIndex === 0 ? "none" : "flex";

            nextButton.style.display =
                currentIndex + booksPerPage >= books.length ? "none" : "flex";

        }

    }

    if (nextButton && prevButton) {

        nextButton.addEventListener("click", function () {

            const booksPerPage = window.innerWidth <= 767 ? 2 : 4;

            if (currentIndex + booksPerPage < books.length) {
                currentIndex++;
                showBooks();
            }

        });

        prevButton.addEventListener("click", function () {

            if (currentIndex > 0) {
                currentIndex--;
                showBooks();
            }

        });

        window.addEventListener("resize", function () {
            currentIndex = 0;
            showBooks();
        });

        showBooks();

    }


    const heroImage = document.querySelector(".hero-image1 img");
    const heroSection = document.querySelector(".hero1");

    function zoomHeroImage() {

        if (heroImage && heroSection) {

            const sectionPosition = heroSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            const progress = Math.max(
                0,
                Math.min(1, (windowHeight - sectionPosition.top) / (windowHeight + sectionPosition.height))
            );

            const scale = 1 + progress * 0.18;

            heroImage.style.transform = "scale(" + scale + ")";

        }

    }

    window.addEventListener("scroll", zoomHeroImage);
    window.addEventListener("resize", zoomHeroImage);

    zoomHeroImage();

});
