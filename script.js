// Initialize theme based on user preference
function initTheme() {
    const theme = localStorage.getItem('theme') || 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
}

// Toggle between light and dark theme
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark');
    html.classList.toggle('dark', !isDark);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    // Setup theme toggle button if it exists
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Handle mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Initialize tooltips
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.addEventListener('mouseenter', () => {
            // Tooltip is handled by CSS
        });
    });

    // Sample function to add to cart
    window.addToCart = (productId) => {
        console.log(`Added product ${productId} to cart`);
        // In a real app, this would call your API
        alert('Item added to cart!');
    };
});

// API fetch example
async function fetchFeaturedListings() {
    try {
        const response = await fetch('/api/listings/featured');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching listings:', error);
        return [];
    }
}

// Form validation example
function validateRegisterForm(form) {
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    
    if (!email.includes('@')) {
        alert('Please enter a valid email address');
        return false;
    }
    
    if (password.length < 8) {
        alert('Password must be at least 8 characters');
        return false;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return false;
    }
    
    return true;
}

// Initialize analytics
function initAnalytics() {
    // Google Analytics or other tracking
    if (window.gtag) {
        gtag('config', 'GA_MEASUREMENT_ID');
    }
}