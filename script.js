
function showMessage() {
    alert("به فروشگاه زعفران ایرانی خوش آمدید!");
}

function sendWhatsApp(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const message = document.getElementById("customerMessage").value;

    const text =
        "سلام، برای سفارش زعفران پیام دارم.\n\n" +
        "نام: " + name + "\n" +
        "شماره تماس: " + phone + "\n" +
        "پیام: " + message;

    const whatsappURL =
        "https://wa.me/989033240946?text=" +
        encodeURIComponent(text);

    window.open(whatsappURL, "_blank");
}

function orderProduct(productName, weight) {

    const message =
        "سلام، قصد سفارش محصول زیر را دارم:\n\n" +
        "نام محصول: " + productName + "\n" +
        "وزن: " + weight + "\n\n" +
        "لطفاً اطلاعات قیمت و نحوه سفارش را ارسال کنید.";

    const whatsappURL =
        "https://wa.me/989033240946?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

// سبد خرید
let cart = [];

function addToCart(productName, weight) {
    const existingProduct = cart.find(
        item => item.name === productName
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            weight: weight,
            quantity: 1
        });
    }

    renderCart();

    
}

// نمایش محصولات سبد خرید
function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let totalCount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>سبد خرید شما خالی است.</p>";
    }

    cart.forEach((item, index) => {
        totalCount += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>وزن: ${item.weight}</p>
                <p>تعداد: ${item.quantity}</p>

                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>

                <button onclick="removeFromCart(${index})">
                    حذف محصول
                </button>
            </div>
        `;
    });

    cartCount.textContent = totalCount;
}


// حذف محصول
function removeFromCart(index) {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}

// ثبت سفارش نهایی در واتساپ
function checkoutCart() {
    if (cart.length === 0) {
        alert("سبد خرید شما خالی است.");
        return;
    }

    let message = "سلام، سفارش جدید دارم:\n\n";

    cart.forEach(item => {
        message +=
            "محصول: " + item.name + "\n" +
            "وزن: " + item.weight + "\n" +
            "تعداد: " + item.quantity + "\n\n";
    });

    message += "لطفاً قیمت روز، هزینه ارسال و شرایط ثبت سفارش را اعلام کنید.";
    const url =
        "https://wa.me/989033240946?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}
