let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount(){
    const count = document.getElementById("cart-count");
    if(count){
        count.innerText = cart.length;
    }
}

function addToCart(name, price){
    cart.push({name, price});
    saveCart();
    alert("Producto agregado 🛒");
}

function removeFromCart(index){
    cart.splice(index,1);
    saveCart();
    displayCart();
}

function displayCart(){
    const table = document.getElementById("cart-table");
    const totalEl = document.getElementById("total");
    if(!table) return;

    table.innerHTML = "";
    let total = 0;

    cart.forEach((item,index)=>{
        total += item.price;
        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>$${item.price}</td>
                <td><button onclick="removeFromCart(${index})">Eliminar</button></td>
            </tr>
        `;
    });

    totalEl.innerText = "Total: $" + total;
}

function checkout(){
    if(cart.length === 0){
        alert("El carrito está vacío");
        return;
    }

    localStorage.removeItem("cart");
    cart = [];
    alert("Pago realizado con éxito 💳✨");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded",()=>{
    updateCartCount();
    displayCart();
});

