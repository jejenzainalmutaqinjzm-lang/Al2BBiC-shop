// Data Produk (Bisa kamu tambah atau edit sendiri)
const products = [
    {
        id: 1,
        name: "Rok rumbay",
        category: "bawahan",
        price: 95000,
        image: "image/Rok-rumbay.jpg"
    },
    {
        id: 2,
        name: "oneset",
        category: "oneset",
        price: 220000,
        image: "image/oneset-1.jpg"
    },
    {
        id: 3,
        name: "oneset cutbray",
        category: "oneset",
        price: 220000,
        image: "image/oneset-cutbray.jpg"
    },
    {
        id: 4,
        name: "gamis",
        category: "gamis",
        price: 250000,
        image: "image/gamis-1.jpg"
    }
];

let cart = [];

// Menampilkan Produk ke Halaman
function displayProducts(filter = 'all') {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">Rp ${product.price.toLocaleString('id-ID')}</p>
                    <select id="size-${product.id}" class="size-select">
                        <option value="S">Ukuran: S</option>
                        <option value="M" selected>Ukuran: M</option>
                        <option value="L">Ukuran: L</option>
                        <option value="XL">Ukuran: XL</option>
                    </select>
                    <button class="btn-add" onclick="addToCart(${product.id})">+ Tambah ke Keranjang</button>
                </div>
            </div>
        `;
    });
}

// Filter Kategori
function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    displayProducts(category);
}

// Tambah ke Keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const size = document.getElementById(`size-${productId}`).value;
    
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, size, qty: 1 });
    }
    
    updateCartUI();
    alert(`${product.name} (Ukuran ${size}) ditambahkan ke keranjang!`);
}

// Update Tampilan Keranjang
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalQty;

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong> (${item.size})<br>
                    <small>Rp ${item.price.toLocaleString('id-ID')} x ${item.qty}</small>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${index})">Hapus</button>
            </div>
        `;
    });

    totalPrice.innerText = total.toLocaleString('id-ID');
}

// Hapus Item dari Keranjang
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Buka/Tutup Modal Keranjang
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Checkout ke WhatsApp
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    const name = document.getElementById('buyer-name').value;
    const address = document.getElementById('buyer-address').value;

    if (!name || !address) {
        alert("Harap isi nama dan alamat pengiriman!");
        return;
    }

    // GANTI NOMOR WHATSAPP DI BAWAH INI DENGAN NOMOR KAMU (Gunakan kode negara 62)
    const phoneNumber = "6281958086210"; 

    let message = `Halo UrbanWear, saya ingin memesan:\n\n`;
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        message += `- ${item.name} (Size: ${item.size}) x${item.qty} = Rp ${subtotal.toLocaleString('id-ID')}\n`;
    });

    message += `\n*Total: Rp ${total.toLocaleString('id-ID')}*\n\n`;
    message += `Data Pembeli:\nNama: ${name}\nAlamat: ${address}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Jalankan saat halaman pertama kali dibuka
displayProducts();
