const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const item = cart.find(product => product.name === name);

        if (item) {

            item.quantity++;

        } else {

            cart.push({

                name: name,
                price: price,
                quantity: 1

            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        document.dispatchEvent(new Event("cart:updated"));

        alert(name + " تمت إضافته إلى السلة ✅");

    });

});