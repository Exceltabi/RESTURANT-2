const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {

    navToggle.addEventListener('click', () => {

        const isOpen =
            mainNav.classList.toggle('open');

        navToggle.classList.toggle(
            'open',
            isOpen
        );

        navToggle.setAttribute(
            'aria-expanded',
            isOpen
        );

        navToggle.setAttribute(
            'aria-label',
            isOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
        );

    });


   

    mainNav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            mainNav.classList.remove('open');

            navToggle.classList.remove('open');

            navToggle.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    });


    // Close menu when clicking outside

    document.addEventListener('click', event => {

        if (
            !event.target.closest('header')
        ) {

            mainNav.classList.remove('open');

            navToggle.classList.remove('open');

            navToggle.setAttribute(
                'aria-expanded',
                'false'
            );

        }

    });


    // Reset mobile navigation on desktop

    window.addEventListener('resize', () => {

        if (window.innerWidth > 768) {

            mainNav.classList.remove('open');

            navToggle.classList.remove('open');

            navToggle.setAttribute(
                'aria-expanded',
                'false'
            );

        }

    });

}





let cart =
    JSON.parse(
        localStorage.getItem('restaurantCart')
    ) || [];




const cartButton =
    document.getElementById('cartButton');

const cartCount =
    document.getElementById('cartCount');

const cartTotal =
    document.getElementById('cartTotal');

const cartSection =
    document.getElementById('cart');

const cartItems =
    document.getElementById('cartItems');

const cartSectionTotal =
    document.getElementById('cartSectionTotal');

const emptyCartMessage =
    document.getElementById('emptyCartMessage');

const clearCartBtn =
    document.getElementById('clearCartBtn');

const checkoutBtn =
    document.getElementById('checkoutBtn');





if (cartButton) {

    cartButton.addEventListener('click', () => {

        // Close mobile navigation first

        if (mainNav && navToggle) {

            mainNav.classList.remove('open');

            navToggle.classList.remove('open');

            navToggle.setAttribute(
                'aria-expanded',
                'false'
            );

        }


        // Scroll to cart

        if (cartSection) {

            cartSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

}





const addCartButtons =
    document.querySelectorAll(
        '.add-cart-btn'
    );


addCartButtons.forEach(button => {

    button.addEventListener(
        'click',
        () => {

            const dish =
                button.dataset.dish;

            const price =
                Number(button.dataset.price);


            // Check if item already exists

            const existingItem =
                cart.find(
                    item =>
                        item.dish === dish
                );


            if (existingItem) {

                existingItem.quantity++;

            } else {

                cart.push({

                    dish: dish,

                    price: price,

                    quantity: 1

                });

            }


            updateCart();


            // Button feedback

            const originalText =
                button.textContent;

            button.textContent =
                'Added ✓';

            setTimeout(() => {

                button.textContent =
                    originalText;

            }, 700);

        }
    );

});





function updateCart() {

    let totalQuantity = 0;

    let totalPrice = 0;


    cart.forEach(item => {

        totalQuantity +=
            item.quantity;

        totalPrice +=
            item.price *
            item.quantity;

    });



    if (cartCount) {

        cartCount.textContent =
            totalQuantity;

    }


    // Header cart total

    if (cartTotal) {

        cartTotal.textContent =
            totalPrice.toLocaleString();

    }


    // Cart section total

    if (cartSectionTotal) {

        cartSectionTotal.textContent =
            totalPrice.toLocaleString();

    }


    // Save cart

    localStorage.setItem(
        'restaurantCart',
        JSON.stringify(cart)
    );


    // Display cart

    renderCart();

}



// =====================================================
// DISPLAY CART ITEMS
// =====================================================

function renderCart() {

    if (!cartItems) {
        return;
    }


    // Empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

        return;

    }


    // Clear previous items

    cartItems.innerHTML = '';


    cart.forEach((item, index) => {

        const itemTotal =
            item.price *
            item.quantity;


        const cartItem =
            document.createElement('div');

        cartItem.className =
            'cart-item';


        cartItem.innerHTML = `

            <div>

                <div class="cart-item-name">
                    ${item.dish}
                </div>

                <div class="cart-item-price">
                    ${item.price.toLocaleString()}
                    FCFA each
                </div>

            </div>


            <div class="quantity-controls">

                <button
                    class="quantity-btn decrease-btn"
                    data-index="${index}"
                    type="button">
                    −
                </button>

                <span class="quantity-number">
                    ${item.quantity}
                </span>

                <button
                    class="quantity-btn increase-btn"
                    data-index="${index}"
                    type="button">
                    +
                </button>

            </div>


            <div class="cart-item-total">

                ${itemTotal.toLocaleString()}
                FCFA

            </div>


            <button
                class="remove-cart-btn"
                data-index="${index}"
                type="button">

                Remove

            </button>

        `;


        cartItems.appendChild(
            cartItem
        );

    });


    // Quantity decrease

    document
        .querySelectorAll('.decrease-btn')
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    if (
                        cart[index].quantity > 1
                    ) {

                        cart[index].quantity--;

                    } else {

                        cart.splice(index, 1);

                    }


                    updateCart();

                }
            );

        });


    // Quantity increase

    document
        .querySelectorAll('.increase-btn')
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    cart[index].quantity++;

                    updateCart();

                }
            );

        });


    // Remove completely

    document
        .querySelectorAll('.remove-cart-btn')
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    cart.splice(index, 1);

                    updateCart();

                }
            );

        });

}



// =====================================================
// CLEAR CART
// =====================================================

if (clearCartBtn) {

    clearCartBtn.addEventListener(
        'click',
        () => {

            if (cart.length === 0) {

                return;

            }


            const confirmed =
                confirm(
                    'Are you sure you want to clear your cart?'
                );


            if (confirmed) {

                cart = [];

                updateCart();

            }

        }
    );

}



// =====================================================
// CHECKOUT
// =====================================================

if (checkoutBtn) {

    checkoutBtn.addEventListener(
        'click',
        () => {

            if (cart.length === 0) {

                alert(
                    'Your cart is empty.'
                );

                return;

            }


            let orderMessage =
                'Your Order:\\n\\n';


            cart.forEach(item => {

                orderMessage +=
                    `${item.dish} x${item.quantity}` +
                    ` = ${(item.price * item.quantity).toLocaleString()}` +
                    ` FCFA\\n`;

            });


            const total =
                cart.reduce(
                    (sum, item) =>
                        sum +
                        item.price *
                        item.quantity,
                    0
                );


            orderMessage +=
                `\\nTotal: ${total.toLocaleString()} FCFA`;


            alert(orderMessage);

        }
    );

}





updateCart();





const reservationForm =
    document.getElementById(
        'reservationForm'
    );

const formMessage =
    document.getElementById(
        'formMessage'
    );


if (
    reservationForm &&
    formMessage
) {

    reservationForm.addEventListener(
        'submit',
        event => {

            event.preventDefault();


            formMessage.textContent =
                'Thank you! Your reservation request has been received.';


            reservationForm.reset();

        }
    );

}