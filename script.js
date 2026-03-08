// DOM Elements
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
const orderButtons = document.querySelectorAll('.order-btn');
const packageButtons = document.querySelectorAll('.package-btn');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.querySelector('.close-cart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountElement = document.getElementById('cartCount');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Cart state
let cart = [];

// Harga item (harus sesuai dengan data-item di HTML)
const itemPrices = {
    'Nasi Goreng Special': 35000,
    'Sate Ayam': 25000,
    'Mie Goreng Special': 30000,
    'Es Teh Manis': 10000,
    'Jus Alpukat': 18000,
    'Pudding Coklat': 15000,
    'Paket Keluarga': 150000,
    'Paket Romantis': 250000,
    'Paket Hemat': 70000
};

// Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(angka);
}

// Update tampilan keranjang
function updateCartUI() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    cartCountElement.textContent = cartCount;
    cartTotalElement.textContent = formatRupiah(cartTotal);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang masih kosong</p>';
        return;
    }

    let cartHTML = '';
    cart.forEach((item, index) => {
        cartHTML += `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <div>
                    <button class="change-qty" data-index="${index}" data-action="decrease">-</button>
                    <button class="change-qty" data-index="${index}" data-action="increase">+</button>
                    <button class="remove-item" data-index="${index}">Hapus</button>
                </div>
                <span>${formatRupiah(item.price * item.quantity)}</span>
            </div>
        `;
    });
    cartItemsContainer.innerHTML = cartHTML;
}

// Tambah item ke keranjang
function addToCart(itemName) {
    const existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const price = itemPrices[itemName] || 0;
        cart.push({ name: itemName, price, quantity: 1 });
    }
    updateCartUI();
}

// Event: Filter kategori menu
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.dataset.category;

        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter items
        menuItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Event: Pesan item individu
orderButtons.forEach(button => {
    button.addEventListener('click', () => {
        const itemName = button.dataset.item;
        addToCart(itemName);
    });
});

// Event: Pesan paket
packageButtons.forEach(button => {
    button.addEventListener('click', () => {
        const packageName = button.dataset.package;
        addToCart(packageName);
    });
});

// Event: Tampilkan/sembunyikan keranjang
cartIcon.addEventListener('click', () => {
    cartModal.style.display = 'flex';
});

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// Tutup modal saat klik di luar konten
window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Event: Ubah kuantitas atau hapus dari keranjang
cartItemsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('change-qty')) {
        const index = parseInt(e.target.dataset.index);
        const action = e.target.dataset.action;

        if (action === 'increase') {
            cart[index].quantity += 1;
        } else if (action === 'decrease') {
            cart[index].quantity -= 1;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        }
        updateCartUI();
    }

    if (e.target.classList.contains('remove-item')) {
        const index = parseInt(e.target.dataset.index);
        cart.splice(index, 1);
        updateCartUI();
    }
});

// Event: Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang Anda masih kosong!');
        return;
    }

    const items = cart.map(item => `${item.name} (x${item.quantity})`).join(', ');
    alert(`Terima kasih sudah memesan!\n\nPesanan Anda:\n${items}\n\nTotal: ${cartTotalElement.textContent}`);
    
    // Opsional: Reset keranjang setelah checkout
    cart = [];
    updateCartUI();
    cartModal.style.display = 'none';
});

// Inisialisasi tampilan keranjang
updateCartUI();