const products = [
    {
        id: 1,
        name: "Coconut Milk",
        image: "https://raw.githubusercontent.com/mohansesetti29/EverGreenDairy-Images/refs/heads/main/EverGreen%20Images/Coconut%20Milk.jpg",
        variants: [
            { size: "small", price: 120 },
            { size: "medium", price: 250 }
        ]
    },
    {
        id: 2,
        name: "Yogurt",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/IMG_20250924_225528.jpg?raw=true",
        variants: [
            { size: "small", price: 500 },
            { size: "large", price: 900 }
        ]
    },
    {
        id: 3,
        name: "Pot Curd",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Pot_Curd.jpg?raw=true",
        variants: [
            { size: "500ml", price: 55 },
            { size: "1L", price: 110 }
        ]
    },
    {
        id: 4,
        name: "Paneer",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Paneer.jpg?raw=true",
        variants: [
            { size: "100g", price: 70 },
            { size: "250g", price: 100 },
            { size: "500g", price: 180 },
            { size: "1kg", price: 300 }
        ]
    },
    {
        id: 5,
        name: "Junnu",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Junnu.jpg?raw=true",
        variants: [
            { size: "250g", price: 150 },
            { size: "500g", price: 250 }
        ]
    },
    {
        id: 6,
        name: "Ghee",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Ghee.jpg?raw=true",
        variants: [
            { size: "100g", price: 100 },
            { size: "250g", price: 200 },
            { size: "500g", price: 400 },
            { size: "1kg", price: 800 }
        ]
    },
    {
        id: 7,
        name: "Kova",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Kova.jpg?raw=true",
        variants: [
            { size: "100g", price: 100 },
            { size: "250g", price: 220 },
            { size: "500g", price: 450 },
            { size: "1kg", price: 850 }
        ]
    },
    {
        id: 8,
        name: "Curd Rice",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Curd%20Rice.jpg?raw=true",
        variants: [
            { size: "250g", price: 40 },
            { size: "500g", price: 70 },
            { size: "1kg", price: 120 }
        ]
    },
    {
        id: 9,
        name: "Lassi",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/Lassi.jpg?raw=true",
        variants: [
            { size: "small", price: 20 },
            { size: "medium", price: 30 }
        ]
    },
    {
        id: 10,
        name: "Butter Milk",
        image: "https://github.com/mohansesetti29/EverGreenDairy-Images/blob/main/EverGreen%20Images/IMG_20250924_225430.jpg?raw=true",
        variants: [
            { size: "500ml", price: 15 },
            { size: "1L", price: 20 }
        ]
    }
];

// Cart functionality
let cart = [];
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeModal = document.getElementById('closeModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const productsGrid = document.getElementById('productsGrid');

// Policy links
const privacyLink = document.getElementById('privacyLink');
const refundLink = document.getElementById('refundLink');
const shippingLink = document.getElementById('shippingLink');
const termsLink = document.getElementById('termsLink');

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      // Remove #hash from URL (optional)
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
  });
});


// Display products
function displayProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">Starting from ₹${product.variants[0].price} <span>(per ${product.variants[0].size})</span></p>
                <button class="btn" onclick="openProductModal(${product.id})">Buy Now</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Open product modal for variant selection
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2 class="modal-title">${product.name}</h2>
            <img src="${product.image}" alt="${product.name}">
            <div id="variantSelection">
                <h3 style="margin-bottom: 15px;">Select Quantity</h3>
                ${product.variants.map(variant => `
                    <div class="variant">
                        <span>${variant.size}</span>
                        <span>₹${variant.price}</span>
                        <button class="btn" onclick="addToCart(${productId}, '${variant.size}', ${variant.price})">Add to Cart</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Add to cart
function addToCart(productId, size, price) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            size: size,
            price: price,
            quantity: 1
        });
    }
    
    updateCart();
    // Close the product modal
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (modal !== cartModal) {
            modal.remove();
        }
    });
}

// Update cart display
function updateCart() {
    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>${item.size} - ₹${item.price}</p>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
            </div>
            <div class="item-price">₹${itemTotal}</div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `₹${total}`;
}

// Update item quantity
function updateQuantity(productId, size, change) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => !(i.id === productId && i.size === size));
            // openCartModal();
        }
        updateCart();
        openCartModal();
    }
}

// Event listeners
cartIcon.addEventListener('click', openCartModal);
function openCartModal() {
    if (cart.length === 0) {
        ta = 'center';
        pd = '20px 20px 0';
        cartItems.innerHTML = '<i class="fa-solid fa-cart-shopping" style="color: #ccc;font-size:100px;"></i><br><span>Empty</span>';
        dis = 'none';
        dis2 = "none";
    }
    else{
        ta = 'unset';
        pd = '0';
        dis = 'flex';
        dis2 = "unset";
    }
    cartItems.style.textAlign = ta;
    cartItems.style.padding = pd;
    document.querySelector('.cart-total').style.display = dis;
    checkoutBtn.style.display = dis2;
    cartModal.style.display = 'flex';
}

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Proceeding to checkout with Razorpay integration. This would connect to Razorpay in a live environment.');
    // In a real implementation, this would integrate with Razorpay API
});

// Policy page navigation
// privacyLink.addEventListener('click', (e) => {
//     e.preventDefault();
//     showPolicyPage('privacyPolicy');
// });

// refundLink.addEventListener('click', (e) => {
//     e.preventDefault();
//     showPolicyPage('refundPolicy');
// });

// shippingLink.addEventListener('click', (e) => {
//     e.preventDefault();
//     showPolicyPage('shippingPolicy');
// });

// termsLink.addEventListener('click', (e) => {
//     e.preventDefault();
//     showPolicyPage('termsOfService');
// });

// function showPolicyPage(pageId) {
//     // Hide all content
//     document.querySelector('header').style.display = 'none';
//     document.querySelector('.hero').style.display = 'none';
//     document.querySelector('#products').style.display = 'none';
//     document.querySelector('footer').style.display = 'none';
    
//     // Show policy pages container and the specific policy
//     const policyPages = document.getElementById('policyPages');
//     policyPages.style.display = 'block';
    
//     // Hide all policy pages and show the selected one
//     const allPolicies = policyPages.querySelectorAll('.policy-content');
//     allPolicies.forEach(policy => policy.style.display = 'none');
//     document.getElementById(pageId).style.display = 'block';
    
//     // Add back button
//     if (!document.getElementById('backButton')) {
//         const backButton = document.createElement('button');
//         backButton.id = 'backButton';
//         backButton.className = 'btn';
//         backButton.textContent = 'Back to Home';
//         backButton.style.margin = '20px 20px 0';
//         backButton.onclick = () => {
//             policyPages.style.display = 'none';
//             document.querySelector('header').style.display = 'block';
//             document.querySelector('.hero').style.display = 'block';
//             document.querySelector('#products').style.display = 'block';
//             document.querySelector('footer').style.display = 'block';
//             backButton.remove();
//         };
//         policyPages.insertBefore(backButton, policyPages.firstChild);
//     }
// }

// Initialize the page
displayProducts();