const favButtons = document.querySelectorAll(".favBtn");
const cartButtons = document.querySelectorAll(".cartBtn");
const favCount = document.getElementById("favCount");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

let favorite = 0;
let cart = [];
favButtons.forEach((button) => {
    button.addEventListener("click", function () {
        if (button.classList.contains("liked")) {
            button.classList.remove("liked");
            button.innerHTML = "❤️ Favorite";
            favorite--;
        } else {
            button.classList.add("liked");
            button.innerHTML = "💖 Liked";
            favorite++;
        }

        favCount.innerText = favorite;

    });

});
cartButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const book = button.parentElement.parentElement;
        const title = book.querySelector("h3").innerText;
        const price = Number(book.querySelector("p").innerText.replace("$",""));
        const image = book.querySelector("img").src;

        cart.push({
            title,
            price,
            image
        });

        displayCart();

    });

});

function displayCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <img src="${item.image}">

            <div class="cart-info">

                <h4>${item.title}</h4>

                <p>$${item.price}</p>

            </div>

            <button class="removeBtn">
                Remove
            </button>
        `;
        const removeBtn = div.querySelector(".removeBtn");
        removeBtn.addEventListener("click",function(){
          cart.splice(index,1);
         displayCart();
        });
        cartItems.appendChild(div);
    });

    cartCount.innerText = cart.length;

    totalPrice.innerText = "Total : ₹" + total;

}