const productBtns = document.querySelectorAll('.wrapper__list-btn')
const basketOpen = document.querySelector('.wrapper__navbar-btn')
const basketClose = document.querySelector('.wrapper__navbar-close')
const basketModal = document.querySelector('.wrapper__navbar-basket')
const basketCount = document.querySelector('.warapper__navbar-count')
const basketCheckList = document.querySelector('.wrapper__navbar-checklist')
const basketTotalPrice = document.querySelector('.wrapper__navbar-totalprice')
const basketOrderBtn = document.querySelector('.wrapper__navbar-bottom')
const orderBody = document.querySelector('print__body')
const orderFooter = document.querySelector('.print__footer')

basketOpen.addEventListener('click', function () {
    basketModal.classList.add('active')
})
basketClose.addEventListener('click', function () {
    basketModal.classList.remove('active')
})

const products = {
    crazy: {
        name: "Crazy",
        price: 31000,
        img: "images/products/burger-1.png",
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    light: {
        name: "Light",
        price: 26000,
        img: "images/products/burger-2.png",
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    cheeseburger: {
        name: "CheeseBurger",
        price: 29000,
        img: "images/products/burger-3.png",
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
    dburger: {
        name: "dBurger",
        price: 24000,
        img: "images/products/burger-4.png",
        amount: 0,
        get totalSum() {
            return this.price * this.amount
        }
    },
}


productBtns.forEach((el) => {
    el.addEventListener('click', function () {
        plusMinus(this)
        basket()
    })
})

function plusMinus(btn) {
    let parent = btn.closest('.wrapper__list-card')
    let parentId = parent.getAttribute('id')
    products[parentId].amount++
}

function basket() {
    const basketProducts = []
    let totalCount = 0
    for (const key in products) {
        const product = products[key]
        const productCard = document.querySelector(`#${product.name.toLowerCase()}`)
        const productCount = productCard.querySelector('.wrapper__list-count')

        if (product.amount) {
            basketProducts.push(product)
            totalCount += product.amount
            productCount.classList.add('active')
            basketCount.classList.add('active')
            productCount.innerHTML = product.amount
        } else {
            productCount.classList.remove('active')
            productCount.innerHTML = 0
        }
        basketCount.innerHTML = totalCount
    }
    basketCheckList.innerHTML = ''
    for (let i = 0; i < basketProducts.length; i++) {
        basketCheckList.innerHTML += basketCard(basketProducts[i])

    }
    basketTotalPrice.innerHTML = totalPrice()
    let basketTotalCount = totalAmount()
    if (basketTotalCount) {
        basketCount.classList.add('active')
    } else {
        basketCount.classList.remove('active')
    }
}

function totalPrice() {
    let total = 0
    for (const key in products) {
        total += products[key].totalSum
    }
    return total.toLocaleString()
}
function totalAmount() {
    let total = 0
    for (const key in products) {
        total += products[key].amount
    }
    return total
}

function basketCard(productData) {
    const { img, name, price, amount } = productData
    return `<div class="wrapper__navbar-product">
                                <div class="wrapper__navbar-info">
                                    <img src="${img}" alt="burger" class="wrapper__navbar-productImage">
                                    <div class="wrapper__navbar-infoSub">
                                        <p class="wrapper__info-name">${name}</p>
                                        <p class="wrapper__navbar-infoPrice"><span>${price.toLocaleString()}</span> сум</p>
                                    </div>
                                </div>
                                <div class="wrapper__navbar-option" id="${name.toLowerCase()}_card">
                                    <button class="wrapper__navbar-symbol fa-minus" data-symbol="-">-</button>
                                    <output class="wrapper__navbar-count">${amount}</output>
                                    <button class="wrapper__navbar-symbol fa-plus" data-symbol="+">+</button>  
                                </div>
                            </div>`
}

window.addEventListener('click', (e) => {
    const btn = e.target
    if (btn.classList.contains('wrapper__navbar-symbol')) {
        const attr = btn.getAttribute('data-symbol')
        const parent = btn.closest('.wrapper__navbar-option')
        if (parent) {
            const parentId = parent.getAttribute('id').split('_')[0]
            if (attr == '+') {
                products[parentId].amount++
                console.log(products[parentId]);
            }
            else if (attr == '-') {
                products[parentId].amount--

            }
            basket()
        }
    }
})

basketOrderBtn.addEventListener('click', function () {
    orderBody.innerHTML = ''
    for (const key in products) {
        const { name, totalSum, amount } = products[key]
        if (amount) {
            orderBody.innerHTML += `<div class="print__body-item">
                <p class="print__body-item_name">
                    <span class="name">${name}</span>
                    <span class="count">${amount}</span>
                </p>
                <p class="print__body-item_summ">${totalSum}</p>
            </div>`
        }
    }
    orderFooter.innerHTML = totalPrice()
    window.print()
})

let level = 0;
let speed = 100; // boshlanish

const levelText = document.getElementById("level");

function changeColor(lvl) {
    if (lvl < 20) levelText.style.color = "white";
    else if (lvl < 40) levelText.style.color = "Orange";
    else if (lvl < 60) levelText.style.color = "cyan";
    else if (lvl < 80) levelText.style.color = "yellow";
    else levelText.style.color = "red";
}

function startCounter() {
    const interval = setTimeout(() => {
        level++;
        levelText.textContent = level + " LVL";

        changeColor(level);

        // 🔥 har 20 levelda 50ms ga kamayadi
        if (level % 20 === 0 && speed > 50) {
            speed -= 70;
        }

        // ⚡ oxirgi bosqichni 50ms dan pastga tushirmaymiz
        if (speed < 50) {
            speed = 50;
        }

        if (level < 100) {
            startCounter();
        }

    }, speed);
}

startCounter();