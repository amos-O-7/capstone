/**
 * AutoHub Kenya - Main JavaScript
 * Handles general functionality, mobile navigation, and cookie management
 */

// ============================================
// COOKIE MANAGEMENT (Kenya Data Protection Act Compliant)
// ============================================

/**
 * Set a cookie with optional expiry days
 * @param {string} name - Cookie name
 * @param {string} value - Cookie value
 * @param {number} days - Days until expiry (default: 365)
 */
function setCookie(name, value, days = 365) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/;SameSite=Lax";
    console.log(`Cookie set: ${name} = ${value}`);
}

/**
 * Get a cookie value by name
 * @param {string} name - Cookie name
 * @returns {string} Cookie value or empty string
 */
function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return "";
}

/**
 * Delete a cookie
 * @param {string} name - Cookie name
 */
function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

/**
 * Generate a unique user session ID
 * @returns {string} Unique session ID
 */
function generateSessionId() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Initialize or retrieve user session
 */
function initializeUserSession() {
    let userId = getCookie('autohub_user_id');

    if (!userId) {
        userId = generateSessionId();
        setCookie('autohub_user_id', userId, 365);
        console.log('New user session created:', userId);
    } else {
        console.log('Existing user session found:', userId);
    }

    // Track visit timestamp
    const lastVisit = getCookie('autohub_last_visit');
    const currentVisit = new Date().toISOString();

    if (lastVisit) {
        console.log('Last visit:', lastVisit);
    }

    setCookie('autohub_last_visit', currentVisit, 30);

    return userId;
}

/**
 * Handle cookie consent acceptance
 */
function acceptCookies() {
    setCookie('autohub_cookie_consent', 'accepted', 365);
    const banner = document.getElementById('cookieConsent');
    if (banner) {
        banner.classList.add('hidden');
    }
    console.log('Cookie consent accepted');
}

/**
 * Check and show cookie consent banner if needed
 */
function checkCookieConsent() {
    const consent = getCookie('autohub_cookie_consent');
    const banner = document.getElementById('cookieConsent');

    if (!consent && banner) {
        banner.classList.remove('hidden');
    } else if (consent && banner) {
        banner.classList.add('hidden');
    }
}

// ============================================
// MOBILE NAVIGATION
// ============================================

/**
 * Toggle mobile navigation menu
 */
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');

    if (navMenu && hamburger) {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';

        // Toggle hamburger animation
        hamburger.classList.toggle('active');
    }
}

/**
 * Setup mobile navigation
 */
function setupMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const navbar = document.querySelector('.navbar');
        if (navMenu && !navbar.contains(event.target)) {
            navMenu.style.display = '';
        }
    });

    // Adjust nav menu display on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768 && navMenu) {
            navMenu.style.display = '';
        }
    });
}

// ============================================
// USER PREFERENCES
// ============================================

/**
 * Save user preference to cookie
 * @param {string} key - Preference key
 * @param {string} value - Preference value
 */
function saveUserPreference(key, value) {
    setCookie('autohub_pref_' + key, value, 365);
}

/**
 * Get user preference from cookie
 * @param {string} key - Preference key
 * @returns {string} Preference value
 */
function getUserPreference(key) {
    return getCookie('autohub_pref_' + key);
}

// ============================================
// ANALYTICS & TRACKING (Privacy-Compliant)
// ============================================

/**
 * Track page view (privacy-compliant)
 */
function trackPageView() {
    const userId = getCookie('autohub_user_id');
    const page = window.location.pathname;
    const timestamp = new Date().toISOString();

    // In a production environment, this would send data to your analytics backend
    // For now, we just log it (respecting Kenya's Data Protection Act)
    console.log('Page View:', {
        userId: userId,
        page: page,
        timestamp: timestamp,
        referrer: document.referrer
    });
}

/**
 * Track user interaction
 * @param {string} action - Action name
 * @param {object} data - Additional data
 */
function trackInteraction(action, data = {}) {
    const userId = getCookie('autohub_user_id');

    console.log('User Interaction:', {
        userId: userId,
        action: action,
        data: data,
        timestamp: new Date().toISOString()
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format number as Kenyan Shilling
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
function formatKES(amount) {
    return 'KSh ' + amount.toLocaleString('en-KE');
}

/**
 * Show notification message
 * @param {string} message - Message to display
 * @param {string} type - Notification type (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

/**
 * Smooth scroll to element
 * @param {string} elementId - Element ID to scroll to
 */
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('AutoHub Kenya initialized');

    // Initialize user session and cookie management
    initializeUserSession();
    checkCookieConsent();

    // Setup mobile navigation
    setupMobileNav();

    // Track page view
    trackPageView();

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }

        @media (max-width: 767px) {
            .nav-menu {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background-color: white;
                flex-direction: column;
                padding: 1rem;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }
        }
    `;
    document.head.appendChild(style);

    // Log user's browser and device info (for debugging)
    console.log('Browser Info:', {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`
    });
});

// ============================================
// EXPOSE FUNCTIONS TO GLOBAL SCOPE
// ============================================
window.setCookie = setCookie;
window.getCookie = getCookie;
window.acceptCookies = acceptCookies;
window.showNotification = showNotification;
window.trackInteraction = trackInteraction;
window.formatKES = formatKES;
