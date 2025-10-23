function removeActiveClass() {
    const activeBtn = document.getElementsByClassName('active')
    for (const btn of activeBtn) {
        btn.classList.remove('active')
    }
}

function loadCategories() {
    fetch('categories.json')
        .then(res => res.json())
        .then(data => displayCategoriy(data))
}

function productsContainer() {
    removeActiveClass()
    const clickBtn = document.getElementById("btn-all")
    console.log(clickBtn)
    clickBtn.classList.add('active')
    fetch('products.json')
        .then(res => res.json())
        .then(data => displayProducts(data))
}

function loadCategoryWise(category) {
    removeActiveClass()
    const clickBtn = document.getElementById(`btn-${category}`)
    clickBtn.classList.add('active')
    fetch('products.json')
        .then(res => res.json())
        .then(data => {
            console.log(data)
            const filted = data.filter(product => product.category === category)
            displayProducts(filted)
        })
}


// add to cart 
let count = 0;
let carts = []
function addToCart(id) {
     count++
    const cartTotal = document.getElementById('cart')
    cartTotal.innerText = count;
    carts.push(id)
  
}

const modalClose = document.getElementById('close-modal')
const modelOpen = document.getElementById("cart-details")
modelOpen.addEventListener("click",function (){
      const modal = document.getElementById('cart-modal')
      modal.style.display = "block"
})

modalClose.addEventListener("click", function(){
   const modal = document.getElementById('cart-modal');
   modal.style.display = "none"
})


function displayProducts(produscts) {
    const productsContainer = document.getElementById('products-container')
    productsContainer.innerHTML = ""
    const product = produscts.forEach(product => {
        const div = document.createElement('div')
        div.innerHTML = `
              <div class="card">
                <div class="card-img">
                    <img class="img" src=${product.image} alt="">
                </div>
                <div class="cart-text">
                    <h3 class="card-title">${product.title}</h3>
                    <p class="card-description">${product.description}</p>
                    <p class="Card-price">${product.price} BDT</p>
                </div>
                <div>
                    <button onclick="addToCart(${product.id})"">Add to Card</button>
                </div>
            </div>
         `

        productsContainer.append(div)
    })

}
productsContainer()

function displayCategoriy(categories) {
    const reverseCategories = categories.reverse()
    const categoryContainer = document.getElementById('category-container')
    for (const category of reverseCategories) {
        console.log(category)
        const div = document.createElement('div')
        div.innerHTML = `
          <button id="btn-${category.name}"  onclick="loadCategoryWise('${category.name}')" class="btn-category">${category.name}</button>
        `
        categoryContainer.append(div)
    }
}




loadCategories()