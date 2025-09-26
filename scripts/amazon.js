import { products } from "../data/product.js"
import {cart}  from "../data/cart.js"

let productsHtml = "";

products.forEach((product) =>{
//      console.log(product);
// })
 productsHtml += `
<div class="product-container">

    <div class="product-images-container">
        <img class="product-images" src="${product.image}">   
    </div>
    <div class="products-name limit-text-to-2-line" >
        ${product.name}
    </div>


    


<div class="product-rating-container">
        <img class="product-rating-stars"
        src="images/ratings/rating-${product.rating.stars * 10}.png">
        <div class="product-count link-primary">
        ${product.rating.count}
        </div>
    </div>

    <div class="product-price">$${product.priceCents/100.}</div>

    <div class="product-quantity-container">
        <select>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
        </select>
    </div>
        <div class="product-spacer" ></div>
        <div class="add-to-cart-button button-primary">
            <button class="cart-add-button"
            data-product-id = "${product.id}">
            Add To Cart</button>
        </div>
</div> `

});

 document.getElementById('js-product-grid-id').innerHTML = productsHtml;



document.querySelectorAll('.cart-add-button').forEach((button) => {
      
    button.addEventListener('click' , () =>{
        const productId = button.dataset.productId
        addToCart(productId);
        updateQuantity()
        
    });
})

function  addToCart(productId){
      
    
}

function updateQuantity(){
    console.log("Quantity is updated");
    const cartQuantity = document.querySelector('.cart-quantity')
    cartQuantity.innerHTML = 2
    console.log(cartQuantity);
    
}













 