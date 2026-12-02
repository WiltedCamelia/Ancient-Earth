
let cart = [];

function addToCart(productName) {
    cart.push(productName);

    document.getElementById("cart-count").textContent = cart.length;

    alert(productName + " has been added to your cart!");
}

function showCart() {
    if (cart.length === 0) {
        alert("Your cart is currently empty!");
        return;
    }

    let cartContents = "YOUR ANCIENT EARTH CART:\n\n";

    cart.forEach((item, index) => {
        cartContents += (index + 1) + ". " + item + "\n";
    });

    cartContents += "\nTotal items: " + cart.length;

    alert(cartContents);
}
