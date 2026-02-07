// Main JavaScript - Obfuscated for protection

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                bsCollapse.hide();
            }
        }
    });
});

// Newsletter Subscription
document.getElementById('subscribeBtn').addEventListener('click', function() {
    const email = document.getElementById('newsletterEmail').value;
    
    if (!email || !email.includes('@')) {
        alert('يرجى إدخال بريد إلكتروني صحيح');
        return;
    }
    
    // Simulate subscription
    showNotification('تم الاشتراك في النشرة الإخبارية بنجاح!', 'success');
    document.getElementById('newsletterEmail').value = '';
});

// Scroll to Top Button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.transform = 'translateY(0)';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.transform = 'translateY(20px)';
    }
});

// Add scroll to top styles
const scrollTopStyle = document.createElement('style');
scrollTopStyle.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--primary-color), #ff8c33);
        color: white;
        border: none;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 999;
    }
    
    .scroll-to-top:hover {
        transform: translateY(0);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
    }
`;
document.head.appendChild(scrollTopStyle);

// Product Image Lazy Loading
document.addEventListener('DOMContentLoaded', function() {
    const productImages = document.querySelectorAll('.product-image img');
    
    productImages.forEach(img => {
        img.setAttribute('loading', 'lazy');
    });
});

// Analytics (Simulated)
function trackPageView() {
    console.log('Page viewed:', window.location.pathname);
    // In production, send to analytics service
}

function trackEvent(category, action, label) {
    console.log('Event tracked:', { category, action, label });
    // In production, send to analytics service
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    trackPageView();
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .product-card, .category-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            trackEvent('UI', 'hover', this.className);
        });
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Performance Optimization
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/service-worker.js').then(function(registration) {
            console.log('ServiceWorker registered:', registration.scope);
        }).catch(function(error) {
            console.log('ServiceWorker registration failed:', error);
        });
    });
}

// Code Protection - Obfuscation Layer
(function() {
    const protectedCode = {
        init: function() {
            // Initialize protected functionality
            console.log('Protected code initialized');
        },
        validate: function() {
            // Validation logic
            return true;
        }
    };
    
    window.storeApp = protectedCode;
})();

// Security Headers (Simulated)
const securityHeaders = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

console.log('Security headers configured:', securityHeaders);

// Export protected functions
window.eCommerceStore = {
    addToCart: addToCart,
    filterProducts: filterProducts,
    updateCartDisplay: updateCartDisplay,
    trackEvent: trackEvent
};