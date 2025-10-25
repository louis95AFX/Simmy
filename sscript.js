document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart from localStorage or empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // DOM elements
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartCountEl = document.getElementById('cart-count');
    const cartBadgeEl = document.getElementById('cart-badge');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    // Toggle cart visibility
    function toggleCart() {
        cartSidebar.classList.toggle('translate-x-full');
        cartOverlay.classList.toggle('opacity-0');
        cartOverlay.classList.toggle('pointer-events-none');
    }
    
    openCartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);
    
    // Update cart count in badge
    function updateCartCount() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCountEl.textContent = totalItems;
        cartBadgeEl.textContent = totalItems;
    }
    
    // Calculate cart subtotal
    function calculateSubtotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    // Update cart display
    function updateCartDisplay() {
        // Clear current items
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartSubtotalEl.textContent = 'R0.00';
        } else {
            emptyCartMessage.style.display = 'none';
            
            cart.forEach((item, index) => {
                const cartItemEl = document.createElement('div');
                cartItemEl.className = 'cart-item';
                cartItemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4 class="font-medium">${item.name}</h4>
                        <p class="text-gray-600 text-sm mb-2">${item.collection || 'Simmy Collection'}</p>
                        <div class="flex justify-between items-center">
                            <div class="quantity-control">
                                <button class="decrease-quantity" data-index="${index}">-</button>
                                <input type="number" value="${item.quantity}" min="1" class="item-quantity" data-index="${index}">
                                <button class="increase-quantity" data-index="${index}">+</button>
                            </div>
                            <p class="text-black font-medium">R${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    </div>
                    <button class="remove-item text-gray-500 hover:text-red-500" data-index="${index}">
                        <i data-feather="trash-2"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(cartItemEl);
            });
            
            // Format subtotal with 2 decimal places
            const subtotal = calculateSubtotal();
            cartSubtotalEl.textContent = `R${subtotal.toFixed(2)}`;
        }
        
        // Replace feather icons in new elements
        feather.replace();
        
        // Add event listeners to new buttons
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                    saveCart();
                }
            });
        });
        
        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                cart[index].quantity += 1;
                saveCart();
            });
        });
        
        document.querySelectorAll('.item-quantity').forEach(input => {
            input.addEventListener('change', function() {
                const index = parseInt(this.dataset.index);
                const newQuantity = parseInt(this.value) || 1;
                if (newQuantity > 0) {
                    cart[index].quantity = newQuantity;
                    saveCart();
                } else {
                    this.value = cart[index].quantity;
                }
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                cart.splice(index, 1);
                saveCart();
            });
        });
    }
    
    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    }
    
    // Add to cart functionality
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = parseFloat(this.dataset.price);
            const image = this.dataset.image;
            
            // Check if item already in cart
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }
            
            saveCart();
            
            // Open cart sidebar
            if (cartSidebar.classList.contains('translate-x-full')) {
                toggleCart();
            }
            
            // Show added notification
            const notification = document.createElement('div');
            notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg animate-bounce';
            notification.textContent = 'Added to cart!';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('opacity-0', 'transition-opacity', 'duration-300');
                setTimeout(() => notification.remove(), 300);
            }, 2000);
        });
    });
    
    // Initialize cart display
    updateCartCount();
    updateCartDisplay();
});