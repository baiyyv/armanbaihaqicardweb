Javascript


/*==================================
    CARDSKIN.ID
    main.js
==================================*/

document.addEventListener("DOMContentLoaded", () => {

    let cartCount = 0;

    const cartBadge = document.querySelector(".badge");

    const cartButtons = document.querySelectorAll(".bi-cart-plus");

    cartButtons.forEach(button => {

        button.addEventListener("click", () => {

            cartCount++;

            cartBadge.textContent = cartCount;

            alert("Produk berhasil ditambahkan ke keranjang.");

        });

    });

});


/*==================================
    CATEGORY FILTER
==================================*/

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card=>{

    card.addEventListener("click",()=>{

        categoryCards.forEach(c=>{

            c.classList.remove("active-category");

        });

        card.classList.add("active-category");

    });

});


/*==================================
    SCROLL NAVBAR
==================================*/

window.addEventListener("scroll",()=>{

    const navbar=document.querySelector(".navbar");

    if(window.scrollY>40){

        navbar.classList.add("shadow");

    }

    else{

        navbar.classList.remove("shadow");

    }

});


/*==================================
    HERO BUTTON
==================================*/

const heroButton=document.querySelector(".hero .btn");

if(heroButton){

heroButton.addEventListener("click",()=>{

document.getElementById("produk").scrollIntoView({

behavior:"smooth"

});

});

}


/*==================================
    PRODUCT HOVER
==================================*/

const cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transition=".3s";

});

});


/*==================================
    SIMPLE SEARCH
==================================*/

function searchProduct(){

let input=document.getElementById("search");

if(!input) return;

let filter=input.value.toUpperCase();

let product=document.querySelectorAll(".product-card");

product.forEach(card=>{

let title=card.querySelector("h5");

if(title.innerHTML.toUpperCase().indexOf(filter)>-1){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}


/*==================================
    LOADING
==================================*/

window.onload=()=>{

document.body.classList.add("fade-up");

};


/*==================================
    NOTIFICATION
==================================*/

function showNotification(message){

const notif=document.createElement("div");

notif.innerText=message;

notif.style.position="fixed";

notif.style.bottom="20px";

notif.style.right="20px";

notif.style.background="#2563eb";

notif.style.color="#fff";

notif.style.padding="12px 20px";

notif.style.borderRadius="10px";

notif.style.boxShadow="0 8px 20px rgba(0,0,0,.2)";

notif.style.zIndex="9999";

document.body.appendChild(notif);

setTimeout(()=>{

notif.remove();

},2500);

}


/*==================================
    CART BUTTON
==================================*/

const addButtons=document.querySelectorAll(".btn-primary");

addButtons.forEach(btn=>{

if(btn.innerHTML.includes("cart")){

btn.addEventListener("click",()=>{

showNotification("Produk berhasil dimasukkan ke keranjang");

});

}

});