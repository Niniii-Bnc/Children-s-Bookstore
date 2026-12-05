document.addEventListener("DOMContentLoaded", function () {


    /* BURGER MENU */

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


    /* MOBILE FILTER BUTTON */

    const filterButton = document.querySelector(".filter-toggle1");
    const sidebar = document.querySelector(".sidebar1");

    if (filterButton && sidebar) {

        filterButton.addEventListener("click", function () {

            sidebar.classList.toggle("filters-open1");

        });

    }


    /* COLLAPSE FILTER SECTIONS */

    const collapseButtons = document.querySelectorAll(".filter-collapse1");

    collapseButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.getAttribute("data-target");
            const target = document.getElementById(targetId);

            target.classList.toggle("is-collapsed1");

            if (target.classList.contains("is-collapsed1")) {
                button.textContent = "+";
            } else {
                button.textContent = "−";
            }

        });

    });


    /* PRODUCT FILTERS */

    const productGrid = document.querySelector(".product-grid1");
    const products = Array.from(document.querySelectorAll(".product-card1"));

    const categoryButtons = document.querySelectorAll(".category-button1");
    const formatCheckboxes = document.querySelectorAll(".format-filter1");

    const minPriceSlider = document.getElementById("min-price1");
    const maxPriceSlider = document.getElementById("max-price1");

    const minPriceText = document.getElementById("min-price-text1");
    const maxPriceText = document.getElementById("max-price-text1");

    const productCount = document.getElementById("product-count1");
    const noProductsMessage = document.querySelector(".no-products1");

    const sortSelect = document.getElementById("sort-select1");

    let selectedCategory = "all";
    let minimumPrice = 12;
    let maximumPrice = 16;


    /* SHOW PRODUCTS */

    function updateProducts() {

        let visibleProducts = 0;

        const selectedFormats = [];

        formatCheckboxes.forEach(function (checkbox) {

            if (checkbox.checked) {
                selectedFormats.push(checkbox.value);
            }

        });


        products.forEach(function (product) {

            const productPrice = Number(product.dataset.price);
            const productCategory = product.dataset.category;
            const productFormat = product.dataset.format;

            const correctCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            const correctPrice =
                productPrice >= minimumPrice &&
                productPrice <= maximumPrice;

            const correctFormat =
                selectedFormats.length === 0 ||
                selectedFormats.includes(productFormat);


            if (correctCategory && correctPrice && correctFormat) {

                product.style.display = "flex";
                visibleProducts++;

            } else {

                product.style.display = "none";

            }

        });


        productCount.textContent = visibleProducts;

        if (visibleProducts === 0) {
            noProductsMessage.classList.add("show-message1");
        } else {
            noProductsMessage.classList.remove("show-message1");
        }

    }


    /* CATEGORY BUTTONS */

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (categoryButton) {
                categoryButton.classList.remove("active-category1");
            });

            button.classList.add("active-category1");

            selectedCategory = button.dataset.category;

            updateProducts();

        });

    });


    /* PRICE SLIDERS */

    function updatePriceFilter() {

        minimumPrice = Number(minPriceSlider.value);
        maximumPrice = Number(maxPriceSlider.value);


        if (minimumPrice > maximumPrice) {

            if (document.activeElement === minPriceSlider) {
                minimumPrice = maximumPrice;
                minPriceSlider.value = minimumPrice;
            } else {
                maximumPrice = minimumPrice;
                maxPriceSlider.value = maximumPrice;
            }

        }


        minPriceText.textContent = "$" + minimumPrice;
        maxPriceText.textContent = "$" + maximumPrice;

        updateProducts();

    }


    minPriceSlider.addEventListener("input", updatePriceFilter);
    maxPriceSlider.addEventListener("input", updatePriceFilter);


    /* FORMAT CHECKBOXES */

    formatCheckboxes.forEach(function (checkbox) {

        checkbox.addEventListener("change", updateProducts);

    });


    /* SORT PRODUCTS */

    sortSelect.addEventListener("change", function () {

        const sortValue = sortSelect.value;

        let sortedProducts = [...products];


        if (sortValue === "newest") {

            sortedProducts.sort(function (a, b) {
                return new Date(b.dataset.date) - new Date(a.dataset.date);
            });

        }


        if (sortValue === "price-low") {

            sortedProducts.sort(function (a, b) {
                return Number(a.dataset.price) - Number(b.dataset.price);
            });

        }


        if (sortValue === "price-high") {

            sortedProducts.sort(function (a, b) {
                return Number(b.dataset.price) - Number(a.dataset.price);
            });

        }


        if (sortValue === "name-az") {

            sortedProducts.sort(function (a, b) {
                return a.dataset.name.localeCompare(b.dataset.name);
            });

        }


        if (sortValue === "name-za") {

            sortedProducts.sort(function (a, b) {
                return b.dataset.name.localeCompare(a.dataset.name);
            });

        }


        if (sortValue === "recommended") {
            sortedProducts = [...products];
        }


        sortedProducts.forEach(function (product) {
            productGrid.appendChild(product);
        });


        updateProducts();

    });


    /* CLEAR FILTERS */

    const clearButton = document.querySelector(".clear-filters1");

    clearButton.addEventListener("click", function () {

        selectedCategory = "all";

        minimumPrice = 12;
        maximumPrice = 16;

        minPriceSlider.value = 12;
        maxPriceSlider.value = 16;

        minPriceText.textContent = "$12";
        maxPriceText.textContent = "$16";


        categoryButtons.forEach(function (button) {

            button.classList.remove("active-category1");

            if (button.dataset.category === "all") {
                button.classList.add("active-category1");
            }

        });


        formatCheckboxes.forEach(function (checkbox) {
            checkbox.checked = false;
        });


        sortSelect.value = "recommended";

        products.forEach(function (product) {
            productGrid.appendChild(product);
        });


        updateProducts();

    });


    /* ADD TO BAG */

    let bagCount = 0;

    const bagCountText = document.querySelector(".bag-count1");
    const cartMessage = document.querySelector(".cart-message1");
    const addButtons = document.querySelectorAll(".add-to-bag1");

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const product = button.closest(".product-card1");
            const productName = product.dataset.name;

            bagCount++;

            bagCountText.textContent = bagCount;

            cartMessage.textContent =
                productName + " was added to your bag. Your bag has " +
                bagCount + " item(s).";

            button.textContent = "Added!";

            setTimeout(function () {
                button.textContent = "Add to bag";
            }, 1200);

        });

    });


    /* FIRST PAGE LOAD */

    updateProducts();

});