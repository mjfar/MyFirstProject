/* ===========================
   Mobile Navigation Toggle
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu on hamburger click
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        navToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInside = navToggle.contains(event.target) || navMenu.contains(event.target);
        if (!isClickInside && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

/* ===========================
   Form Handling
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            // Simulate form submission
            const submitButton = contactForm.querySelector('.submit-button');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            setTimeout(() => {
                // Simulate successful submission
                showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
});

/* ===========================
   Email Validation
   =========================== */

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ===========================
   Notifications
   =========================== */

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.setAttribute('role', 'alert');
    notification.textContent = message;

    // Add to DOM
    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

/* ===========================
   Add Notification Styles Dynamically
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: -100px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 4px;
            font-weight: 500;
            z-index: 2000;
            transition: all 0.3s ease;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .notification.show {
            bottom: 20px;
        }

        .notification--success {
            background-color: #4caf50;
            color: white;
        }

        .notification--error {
            background-color: #f44336;
            color: white;
        }

        .notification--info {
            background-color: #2196f3;
            color: white;
        }

        @media (max-width: 480px) {
            .notification {
                right: 10px;
                left: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
});

/* ===========================
   Smooth Scroll for CTA Buttons
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('a[href^="#"]');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const targetElement = document.querySelector(href);

            if (targetElement) {
                e.preventDefault();

                // Get header height for offset
                const headerHeight = document.querySelector('.header').offsetHeight;

                // Calculate scroll position
                const targetPosition = targetElement.offsetTop - headerHeight;

                // Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

/* ===========================
   Lazy Load Images
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    // Check if browser supports Intersection Observer
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // Image is already visible, observer can stop
                    observer.unobserve(img);
                }
            });
        });

        // Observe all images
        const images = document.querySelectorAll('img');
        images.forEach(img => imageObserver.observe(img));
    }
});

/* ===========================
   Analytics & Tracking
   =========================== */

// Simple event tracking for user interactions
function trackEvent(eventName, eventData = {}) {
    // This is where you'd send data to your analytics service
    // Example: Google Analytics, Mixpanel, etc.
    console.log(`Event: ${eventName}`, eventData);
}

document.addEventListener('DOMContentLoaded', function() {
    // Track CTA clicks
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('cta_click', {
                buttonText: this.textContent,
                section: this.closest('section')?.id || 'unknown'
            });
        });
    });

    // Track form submissions
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function() {
            trackEvent('form_submit', {
                formName: 'contact_form'
            });
        });
    }

    // Track collection card clicks
    const collectionCards = document.querySelectorAll('.card-link');
    collectionCards.forEach(card => {
        card.addEventListener('click', function() {
            trackEvent('collection_click', {
                collectionName: this.closest('.collection-card').querySelector('h3').textContent
            });
        });
    });
});

/* ===========================
   Performance Monitoring
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    // Log page load performance
    if (window.performance && window.performance.timing) {
        window.addEventListener('load', function() {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

            console.log(`Page Load Time: ${pageLoadTime}ms`);

            trackEvent('page_load', {
                loadTime: pageLoadTime
            });
        });
    }
});

/* ===========================
   Accessibility Enhancements
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation support for dropdown menus (if needed in future)
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link, index) => {
        link.addEventListener('keydown', function(e) {
            // Allow arrow keys for navigation in future enhancement
            if (e.key === 'ArrowRight' && index < navLinks.length - 1) {
                navLinks[index + 1].focus();
            } else if (e.key === 'ArrowLeft' && index > 0) {
                navLinks[index - 1].focus();
            }
        });
    });

    // Skip to main content link for keyboard users
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #d4af37;
        color: #1a1a1a;
        padding: 8px;
        text-decoration: none;
        z-index: 100;
        font-weight: bold;
    `;

    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });

    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);
});

/* ===========================
   Scroll Progress Indicator (Optional)
   =========================== */

document.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;

    // You can use this value to update a progress bar if needed
    // updateProgressBar(scrolled);
});

/* ===========================
   Dark Mode Toggle (Optional Enhancement)
   =========================== */

function initDarkModeToggle() {
    // Check for saved preference or default to light mode
    const currentMode = localStorage.getItem('theme-mode') || 'light';

    if (currentMode === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // Listen for system preference changes
    if (window.matchMedia) {
        const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

        darkModeQuery.addEventListener('change', (e) => {
            if (e.matches) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme-mode', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme-mode', 'light');
            }
        });
    }
}

// Uncomment to enable dark mode feature
// document.addEventListener('DOMContentLoaded', initDarkModeToggle);

console.log('ELEGANCE Landing Page - Script loaded successfully');
