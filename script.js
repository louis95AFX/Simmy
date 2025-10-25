// Shared functionality across all pages
document.addEventListener('DOMContentLoaded', () => {
    // Initialize feather icons
    feather.replace();
    
    // Newsletter popup (shows after 5 seconds)
    setTimeout(() => {
        const popup = document.createElement('div');
        popup.className = 'fixed bottom-4 right-4 bg-white p-6 shadow-xl z-50 max-w-sm newsletter-popup hidden md:block';
        popup.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <h3 class="text-lg font-playfair">Join Our Exclusive Society</h3>
                <button class="text-gray-500 hover:text-black" onclick="this.parentElement.parentElement.remove()">
                    <i data-feather="x"></i>
                </button>
            </div>
            <p class="mb-4 text-sm">Be the first to access new collections and receive VIP styling advice.</p>
            <form class="flex flex-col gap-3">
                <input type="email" placeholder="Your email" class="px-3 py-2 border border-gray-300">
                <button type="submit" class="bg-black text-white px-4 py-2 hover:bg-gray-800">Subscribe</button>
            </form>
        `;
        document.body.appendChild(popup);
        feather.replace();
    }, 5000);
});

// Mobile menu toggle functionality
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Product filtering function (for shop page)
function filterProducts(category) {
    // This would be implemented on the shop page
    console.log(`Filtering by ${category}`);
}