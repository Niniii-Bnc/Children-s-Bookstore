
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


    const bookPage = document.querySelector(".book-page1");

    if (!bookPage) {
        return;
    }

    const bookName = bookPage.dataset.name;
    const bookPrice = Number(bookPage.dataset.price);
    const bookAuthor = bookPage.dataset.author;
    const bookImage = bookPage.dataset.image;

    document.title = bookName + " | Story Cartographer";

    const title = document.querySelector(".book-title1");
    const price = document.querySelector(".book-price1");
    const author = document.querySelector(".book-author1");
    const cover = document.querySelector(".book-cover1");

    if (title) {
        title.textContent = bookName;
    }

    if (price) {
        price.textContent = "$" + bookPrice.toFixed(2);
    }

    if (author) {
        author.textContent = bookAuthor;
    }

    if (cover) {
        cover.src = bookImage;
        cover.alt = bookName + " book cover";
    }


    const minusButton = document.querySelector(".quantity-minus1");
    const plusButton = document.querySelector(".quantity-plus1");
    const quantityText = document.querySelector(".quantity-number1");

    let quantity = 1;

    function updateQuantity() {

        quantityText.textContent = quantity;

        minusButton.disabled = quantity <= 1;

    }

    if (minusButton && plusButton && quantityText) {

        minusButton.addEventListener("click", function () {

            if (quantity > 1) {
                quantity--;
                updateQuantity();
            }

        });

        plusButton.addEventListener("click", function () {

            if (quantity < 99) {
                quantity++;
                updateQuantity();
            }

        });

        updateQuantity();

    }


    const cartKey = "storyCartographerCart";

    function getCart() {

        try {
            return JSON.parse(localStorage.getItem(cartKey)) || [];
        } catch (error) {
            return [];
        }

    }

    function saveCart(cart) {

        localStorage.setItem(cartKey, JSON.stringify(cart));

    }

    function updateBagCount() {

        const cart = getCart();

        let total = 0;

        cart.forEach(function (item) {
            total += item.quantity;
        });

        document.querySelectorAll(".bag-count1").forEach(function (count) {
            count.textContent = total;
        });

    }

    function addToCart() {

        const cart = getCart();

        const existingBook = cart.find(function (item) {
            return item.name === bookName;
        });

        if (existingBook) {

            existingBook.quantity += quantity;

        } else {

            cart.push({
                name: bookName,
                price: bookPrice,
                image: bookImage,
                quantity: quantity
            });

        }

        saveCart(cart);
        updateBagCount();

        return true;

    }

    updateBagCount();


    const message = document.querySelector(".book-message1");

    function showMessage(text) {

        if (message) {
            message.textContent = text;
        }

    }



    const addButton = document.querySelector(".add-cart-button1");

    if (addButton) {

        addButton.addEventListener("click", function () {

            addToCart();

            showMessage(
                quantity + " × " + bookName + " added to your bag."
            );

            const originalText = "Add to Cart";

            addButton.textContent = "Added!";

            setTimeout(function () {
                addButton.textContent = originalText;
            }, 1500);

        });

    }

    const buyButton = document.querySelector(".buy-now-button1");

    if (buyButton) {

        buyButton.addEventListener("click", function () {

            addToCart();

            showMessage(
                "Your item has been added to your bag. Checkout can be connected when your store is ready."
            );

        });

    }

    const accordionButtons = document.querySelectorAll(".accordion-button1");

    accordionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const accordion = button.closest(".book-accordion1");
            const isOpen = accordion.classList.toggle("is-open1");

            button.setAttribute("aria-expanded", String(isOpen));

            const symbol = button.querySelector(".accordion-symbol1");

            symbol.textContent = isOpen ? "−" : "+";

        });

    });

});
