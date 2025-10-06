document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMEN DOM ---
    const productGrid = document.getElementById('product-grid');
    const cartCount = document.getElementById('cart-count');
    const cartIcon = document.getElementById('cart-icon');
    
    // Elemen Modal Produk
    const modal = document.getElementById('productModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalImage = document.getElementById('modal-image');
    const modalCategory = document.getElementById('modal-category');
    const modalProductName = document.getElementById('modal-product-name');
    const modalPrice = document.getElementById('modal-price');
    const modalDescription = document.getElementById('modal-description');
    const modalAddToCartBtn = document.getElementById('modal-add-to-cart');
    
    // Elemen Modal Keranjang
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    const toastContainer = document.getElementById('toast-container');

    // --- STATE ---
    let products = [
        {
            id: 1,
            title: "Laptop Pro 15 inci",
            price: 1500.00,
            description: "Laptop high-end dengan prosesor generasi terbaru, RAM 32GB, dan SSD 1TB. Sangat cocok untuk profesional kreatif dan pengembang.",
            category: "elektronik",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Laptop"
        },
        {
            id: 2,
            title: "Kamera Mirrorless X100",
            price: 1200.50,
            description: "Kamera mirrorless ringan dengan sensor APS-C dan kemampuan merekam video 4K. Hasil foto yang tajam dan warna yang akurat.",
            category: "elektronik",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Kamera"
        },
        {
            id: 3,
            title: "Sepatu Lari UltraBoost",
            price: 180.00,
            description: "Sepatu lari dengan teknologi bantalan terbaik, memberikan kenyamanan maksimal untuk jarak jauh.",
            category: "fashion",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Sepatu"
        },
        {
            id: 4,
            title: "Tas Ransel Explorer 30L",
            price: 85.75,
            description: "Tas ransel yang tahan air dengan banyak kompartemen, sempurna untuk traveling atau kegiatan sehari-hari.",
            category: "fashion",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Tas"
        },
        {
            id: 5,
            title: "Smartwatch Fusion",
            price: 299.99,
            description: "Jam tangan pintar dengan monitor detak jantung, GPS, dan notifikasi smartphone. Tahan air hingga 50 meter.",
            category: "aksesoris",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Smartwatch"
        },
        {
            id: 6,
            title: "Headphone Wireless NC",
            price: 350.00,
            description: "Headphone over-ear dengan peredam kebisingan aktif, suara bass yang dalam, dan daya tahan baterai 30 jam.",
            category: "elektronik",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Headphone"
        },
        {
            id: 7,
            title: "Set Alat Tulis Premium",
            price: 45.50,
            description: "Set pulpen, pensil mekanik, dan penggaris dengan desain elegan. Cocok untuk hadiah atau penggunaan pribadi.",
            category: "aksesoris",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Alat+Tulis"
        },
        {
            id: 8,
            title: "Buku Panduan Memasak",
            price: 25.00,
            description: "Buku resep dari chef terkenal dengan langkah-langkah mudah dan foto yang menggugah selera.",
            category: "buku",
            image: "https://placehold.co/400x400/EFEFEF/333333?text=Buku"
        }
    ];
    let cart = [];

    // === GANTI DENGAN NOMOR WHATSAPP ANDA ===
    const ownerPhoneNumber = '6281217471492'; 

    // --- FUNGSI-FUNGSI ---
    function displayProducts(productsToDisplay) {
        productGrid.innerHTML = '';
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg shadow-sm overflow-hidden flex flex-col cursor-pointer';
            productCard.dataset.productId = product.id;

            productCard.innerHTML = `
                <div class="p-4 bg-white h-48 flex items-center justify-center">
                    <img src="${product.image}" alt="${product.title}" class="max-h-full max-w-full object-contain">
                </div>
                <div class="p-4 border-t border-gray-200 flex flex-col flex-grow">
                    <span class="text-xs text-gray-500 capitalize">${product.category}</span>
                    <h3 class="text-md font-semibold text-gray-800 mt-1 flex-grow">${product.title.substring(0, 40)}...</h3>
                    <div class="mt-4 flex justify-between items-center">
                        <p class="text-lg font-bold text-blue-600">Rp ${Math.round(product.price * 15000).toLocaleString('id-ID')}</p>
                        <button class="add-to-cart-btn bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-full w-9 h-9 flex items-center justify-center transition-colors" data-product-id="${product.id}">
                            <i class="fas fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }
   
    function showProductDetail(productId) {
        const product = products.find(p => p.id == productId);
        if (!product) return;

        modalImage.src = product.image;
        modalCategory.textContent = product.category;
        modalProductName.textContent = product.title;
        modalPrice.textContent = `Rp ${Math.round(product.price * 15000).toLocaleString('id-ID')}`;
        modalDescription.textContent = product.description;
        modalAddToCartBtn.dataset.productId = product.id;
       
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function hideModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    function showCart() {
        renderCartItems();
        cartModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function hideCart() {
        cartModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    function addToCart(productId) {
        const product = products.find(p => p.id == productId);
        if (product) {
            cart.push(product);
            updateCartCounter();
            showToast(`${product.title.substring(0, 20)}... ditambahkan ke keranjang!`);
        }
    }

    function removeFromCart(productId) {
        const productIndex = cart.findIndex(item => item.id == productId);
        if (productIndex > -1) {
            const removedProduct = cart[productIndex];
            cart.splice(productIndex, 1);
            updateCartCounter();
            renderCartItems();
            showToast(`${removedProduct.title.substring(0, 20)}... dihapus dari keranjang.`);
        }
    }

    function updateCartCounter() {
        cartCount.textContent = cart.length;
    }
   
    function renderCartItems() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-center text-gray-500">Keranjang Anda kosong.</p>';
            cartTotalPrice.textContent = 'Rp 0';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;

        cart.forEach(item => {
            const itemPriceRupiah = Math.round(item.price * 15000);
            totalPrice += itemPriceRupiah;

            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-details">
                    <p class="cart-item-title">${item.title}</p>
                    <p class="cart-item-price">Rp ${itemPriceRupiah.toLocaleString('id-ID')}</p>
                </div>
                <button class="remove-from-cart-btn" data-product-id="${item.id}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;
            cartItemsContainer.appendChild(cartItemElement);
        });

        cartTotalPrice.textContent = `Rp ${totalPrice.toLocaleString('id-ID')}`;
    }
   
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg';
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    function handleCheckout() {
        if (cart.length === 0) {
            showToast('Keranjang Anda kosong!');
            return;
        }

        let orderMessage = "Halo, saya ingin memesan produk berikut:%0A%0A";
        let totalPrice = 0;

        cart.forEach(item => {
            const itemPriceRupiah = Math.round(item.price * 15000);
            totalPrice += itemPriceRupiah;
            orderMessage += `- ${item.title} (1x) - Rp ${itemPriceRupiah.toLocaleString('id-ID')}%0A`;
        });

        orderMessage += "%0A------------------------%0A";
        orderMessage += `Total: Rp ${totalPrice.toLocaleString('id-ID')}`;
        orderMessage += "%0A%0AApakah barangnya masih tersedia?";

        const whatsappUrl = `https://wa.me/${ownerPhoneNumber}?text=${encodeURIComponent(orderMessage)}`;
        window.open(whatsappUrl, '_blank');
    }

    // --- EVENT LISTENERS ---
    productGrid.addEventListener('click', (e) => {
        const addToCartBtn = e.target.closest('.add-to-cart-btn');
        if (addToCartBtn) {
            const productId = addToCartBtn.dataset.productId;
            addToCart(productId);
            return;
        }
        const card = e.target.closest('.product-card');
        if (card) {
            const productId = card.dataset.productId;
            showProductDetail(productId);
        }
    });
   
    modalAddToCartBtn.addEventListener('click', () => {
         const productId = modalAddToCartBtn.dataset.productId;
         addToCart(productId);
         hideModal();
    });

    closeModalBtn.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hideModal();
    });

    cartIcon.addEventListener('click', showCart);
    closeCartBtn.addEventListener('click', hideCart);
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) hideCart();
    });

    cartItemsContainer.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.remove-from-cart-btn');
        if (removeBtn) {
            const productId = removeBtn.dataset.productId;
            removeFromCart(productId);
        }
    });
    
    checkoutBtn.addEventListener('click', handleCheckout);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!modal.classList.contains('hidden')) hideModal();
            if (!cartModal.classList.contains('hidden')) hideCart();
        }
    });

    // --- PEMUATAN AWAL ---
    displayProducts(products);
});