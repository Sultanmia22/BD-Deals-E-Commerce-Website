
function getElement(id){
    const element = document.getElementById(id).innerText
    return element;
}

//! Delegation way : 

document.getElementById('product_box').addEventListener('click',function(e){
   if(e.target.className.includes('cart_btn')){
    const cartBtn = e.target
     const productImg = cartBtn.parentNode.parentNode.parentNode.children[0].children[0].src;
        
        const productTitle = cartBtn.parentNode.parentNode.children[1].innerText;
      
        const productPrice = cartBtn.parentNode.parentNode.children[2].children[0].innerText;
        
        const totalPrice = getElement('total_price');

        const curretPrice = Number(productPrice) + Number(totalPrice)

        document.getElementById('total_price').innerText = curretPrice

        const cardContainer = document.getElementById('cart_container')

        const newCart = document.createElement('div');
        newCart.innerHTML = `
         <div class="m5 bg-gray-200 flex items-center justify-between p-4 rounded-xl">
                        <img class="w-10" src="${productImg}" alt="">
                        <div>
                            <h2 class="font-bold text-gray-900">${productTitle}</h2>
                            <h2 class="text-gray-700">${productPrice} TK</h2>
                        </div>
                    </div>
        `
        cardContainer.appendChild(newCart)
   }
})


//! Traversing way :
/* const cartButton = document.getElementsByClassName('cart_btn')
for(const cartBtn of cartButton){
    cartBtn.addEventListener('click',function(){
        const productImg = cartBtn.parentNode.parentNode.parentNode.children[0].children[0].src;
        
        const productTitle = cartBtn.parentNode.parentNode.children[1].innerText;
      
        const productPrice = cartBtn.parentNode.parentNode.children[2].children[0].innerText;
        
        const totalPrice = getElement('total_price');

        const curretPrice = Number(productPrice) + Number(totalPrice)

        document.getElementById('total_price').innerText = curretPrice

        const cardContainer = document.getElementById('cart_container')

        const newCart = document.createElement('div');
        newCart.innerHTML = `
         <div class="m5 bg-gray-200 flex items-center justify-between p-4 rounded-xl">
                        <img class="w-10" src="${productImg}" alt="">
                        <div>
                            <h2 class="font-bold text-gray-900">${productTitle}</h2>
                            <h2 class="text-gray-700">${productPrice} TK</h2>
                        </div>
                    </div>
        `
        cardContainer.appendChild(newCart)
    })

    
} */

//! Traditional way : 
/* document.getElementById('cart_btn_1').addEventListener('click',function(){
    const title = getElement('card_title_1');
    const price = getElement('card_price_1');
    console.log(price)
    
    const totalPrice = getElement('total_price')

    const currentTotal = Number(price) + Number(totalPrice)

    document.getElementById('total_price').innerText = currentTotal;

    const cardContainer =document.getElementById('cart_container')

    const newCart = document.createElement('div');

    newCart.innerHTML = `
    
    <div class="m5 bg-gray-200 flex items-center justify-between p-4 rounded-xl">
                        <img class="w-10" src="./assets/kitchen-1.png" alt="">
                        <div>
                            <h2 class="font-bold text-gray-900">${title}</h2>
                            <h2 class="text-gray-700">${price} TK</h2>
                        </div>
                    </div>

    `

    cardContainer.appendChild(newCart)
}) */