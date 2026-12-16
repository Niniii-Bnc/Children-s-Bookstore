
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

    }


    const animatedElements = document.querySelectorAll(
        ".fade-text1, .contact-card1"
    );

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });


    animatedElements.forEach(function (element, index) {

        element.style.transitionDelay = (index * 0.15) + "s";

        observer.observe(element);

    });


});
