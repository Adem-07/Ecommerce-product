const fullImg = document.getElementById("productImage");
const productBtn = document.querySelectorAll(".thumbnail img");

productBtn.forEach((button) => {
  button.addEventListener('click', () => {
    let value = button.getAttribute("data-img")
    // Change image
    fullImg.src = `./images/image-product-${value}.jpg`

    // Remove slect class from all buttons
    productBtn.forEach(btn => btn.classList.remove("slect"));

    // Add active class to the clicked button
    button.classList.add('slect')
  })
})


fullImg.addEventListener('click', () => {
  const img = document.createElement('img')
  img.src = './images/image-product-1-thumbnail.jpg'
  img.className = 'proudctFullimg'
})



/*----------quantity-------------*/
const quantityDisplay = document.querySelector('.quantity span');
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');

let quantity = 0;

function updateQuantity(change) {
  quantity += change;

  // Prevent going below zero
  if (quantity < 0) quantity = 0;

  quantityDisplay.textContent = quantity;
}

minusBtn.addEventListener('click', () => updateQuantity(-1));
plusBtn.addEventListener('click', () => updateQuantity(1));


const itemQuantity = document.querySelector('.item-quantity')
const totalPrice = document.querySelector('.total-price')

function display(){
  let total = quantity * 125

  itemQuantity.innerHTML = `x ${quantity}`
  totalPrice.textContent = `$${total.toFixed(2)}`
}




/*-----------remove and add to the cart------*/
const orderBtn = document.querySelector('.order-btn')
const cartFilled = document.querySelector('.filled-cart')
const cartEmpty = document.querySelector('.empty-cart')
const deleteBtn = document.getElementById('delete-btn')
const cartQuantity = document.querySelector('.cart-quantity')


orderBtn.addEventListener('click', () => {
  cartFilled.style.display = 'block';
  cartEmpty.style.display = 'none';
  display()
  if (quantity >= 0){
    cartQuantity.style.display = 'block'
    cartQuantity.textContent = quantity
  }

})
deleteBtn.addEventListener('click', () => {
  cartFilled.style.display = 'none';
  cartEmpty.style.display = 'flex'
  cartQuantity.textContent = 0

})



/*----------show and hide the cart-------*/
const cartBtn = document.getElementById('cart-btn')
const cart = document.querySelector('.container')

cartBtn.addEventListener('click', () => {
  cart.classList.toggle('show')
})



