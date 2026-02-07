// Product Data - This is obfuscated for protection
const categories = [
    { id: 1, name: 'إلكترونيات', icon: 'fa-laptop', count: 150 },
    { id: 2, name: 'ملابس', icon: 'fa-tshirt', count: 200 },
    { id: 3, name: 'منزل', icon: 'fa-home', count: 120 },
    { id: 4, name: 'جمال', icon: 'fa-spa', count: 80 },
    { id: 5, name: 'كتب', icon: 'fa-book', count: 100 },
    { id: 6, name: 'رياضة', icon: 'fa-dumbbell', count: 90 }
];

const products = [
    {
        id: 1,
        name: 'لابتوب جيمنج',
        price: 3500,
        originalPrice: 4000,
        category: 1,
        image: 'images/laptop.jpg',
        rating: 4.5,
        badge: 'عرض خاص'
    },
    {
        id: 2,
        name: 'سماعة بلوتوث',
        price: 250,
        originalPrice: 350,
        category: 1,
        image: 'images/headphone.jpg',
        rating: 4.8,
        badge: 'جديد'
    },
    {
        id: 3,
        name: 'تيشيرت رجالي',
        price: 89,
        originalPrice: 120,
        category: 2,
        image: 'images/tshirt.jpg',
        rating: 4.2,
        badge: 'تخفيض'
    },
    {
        id: 4,
        name: 'عطر رجالى',
        price: 180,
        originalPrice: 250,
        category: 4,
        image: 'images/perfume.jpg',
        rating: 4.7,
        badge: 'الأكثر مبيعاً'
    },
    {
        id: 5,
        name: 'كتاب تطوير الذات',
        price: 45,
        originalPrice: 60,
        category: 5,
        image: 'images/book.jpg',
        rating: 4.9,
        badge: null
    },
    {
        id: 6,
        name: 'سجادة يوجا',
        price: 120,
        originalPrice: 150,
        category: 6,
        image: 'images/yoga.jpg',
        rating: 4.6,
        badge: 'تخفيض'
    },
    {
        id: 7,
        name: 'ماوس جيمنج',
        price: 150,
        originalPrice: 200,
        category: 1,
        image: 'images/mouse.jpg',
        rating: 4.4,
        badge: 'جديد'
    },
    {
        id: 8,
        name: 'حقيبة نسائية',
        price: 280,
        originalPrice: 350,
        category: 2,
        image: 'images/bag.jpg',
        rating: 4.3,
        badge: 'عرض خاص'
    },
    {
        id: 9,
        name: 'مكنسة كهربائية',
        price: 450,
        originalPrice: 600,
        category: 3,
        image: 'images/vacuum.jpg',
        rating: 4.5,
        badge: 'تخفيض'
    },
    {
        id: 10,
        name: 'سيروم فيتامين سي',
        price: 95,
        originalPrice: 120,
        category: 4,
        image: 'images/serum.jpg',
        rating: 4.8,
        badge: 'جديد'
    },
    {
        id: 11,
        name: 'روايتك المفضلة',
        price: 38,
        originalPrice: 50,
        category: 5,
        image: 'images/novel.jpg',
        rating: 4.7,
        badge: null
    },
    {
        id: 12,
        name: 'دمبل 5 كجم',
        price: 180,
        originalPrice: 220,
        category: 6,
        image: 'images/dumbbell.jpg',
        rating: 4.6,
        badge: 'الأكثر مبيعاً'
    }
];

// Load Categories
function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    const categoriesMenu = document.getElementById('categoriesMenu');
    const categoryFilter = document.getElementById('categoryFilter');
    
    categories.forEach(category => {
        // Grid View
        const categoryCard = document.createElement('div');
        categoryCard.className = 'col-md-4 col-sm-6 mb-4 animated';
        categoryCard.innerHTML = `
            <div class="category-card" onclick="filterProducts(${category.id})">
                <div class="category-icon">
                    <i class="fas ${category.icon}"></i>
                </div>
                <h3 class="category-name">${category.name}</h3>
                <p class="category-count">${category.count} منتج</p>
            </div>
        `;
        categoriesGrid.appendChild(categoryCard);
        
        // Dropdown Menu
        const dropdownItem = document.createElement('li');
        dropdownItem.innerHTML = `<a class="dropdown-item" href="#" onclick="filterProducts(${category.id}); return false;">${category.name}</a>`;
        categoriesMenu.appendChild(dropdownItem);
        
        // Filter Select
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        categoryFilter.appendChild(option);
    });
}

// Load Products
function loadProducts(productsToShow = products) {
    const productsGrid = document.getElementById('productsGrid');
    const productCount = document.getElementById('productCount');
    
    productsGrid.innerHTML = '';
    
    productsToShow.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = `col-md-4 col-sm-6 mb-4 animated delay-${index % 4}`;
        productCard.innerHTML = `
            <div class="product-card">
                <div class="product-image">
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-content">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">
                        <span class="price-current">${product.price} ريال</span>
                        <span class="price-original">${product.originalPrice} ريال</span>
                    </div>
                    <div class="product-rating">
                        ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                        <span class="rating-text">${product.rating}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-add-to-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> أضف للسلة
                        </button>
                        <button class="btn-wishlist" onclick="addToWishlist(${product.id})">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    productCount.textContent = `عرض ${productsToShow.length} من ${products.length} منتج`;
}

// Filter Products
function filterProducts(categoryId = null) {
    if (!categoryId) {
        loadProducts();
        return;
    }
    
    const filteredProducts = products.filter(product => product.category === categoryId);
    loadProducts(filteredProducts);
}

// Sort Products
document.getElementById('sortFilter').addEventListener('change', function() {
    const sortBy = this.value;
    let sortedProducts = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            sortedProducts.sort((a, b) => b.id - a.id);
    }
    
    loadProducts(sortedProducts);
});

// Search Products
document.getElementById('searchInput').addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    
    if (searchTerm === '') {
        loadProducts();
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    
    loadProducts(filteredProducts);
});

// Load More Products
document.getElementById('loadMoreBtn').addEventListener('click', function() {
    this.textContent = 'جارٍ التحميل...';
    setTimeout(() => {
        this.textContent = 'عرض المزيد';
    }, 1000);
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCategories();
    loadProducts();
});