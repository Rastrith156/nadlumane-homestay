// Nadlumane Homestay Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Navigation Elements
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');
    const header = document.getElementById('header');

    // Gallery Elements
    const galleryItems = document.querySelectorAll('.gallery__item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox__img');
    const lightboxClose = document.querySelector('.lightbox__close');

    // Contact Form
    const contactForm = document.getElementById('contact-form');

    // Chatbot Elements
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotSuggestions = document.querySelectorAll('.chatbot__suggestion');

    // ===========================================
    // NAVIGATION FUNCTIONALITY
    // ===========================================

    // Show/Hide Mobile Menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    // Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active Link on Scroll
    function updateActiveLink() {
        const sections = document.querySelectorAll('.section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                navLinks.forEach(link => link.classList.remove('active-link'));
                if (navLink) {
                    navLink.classList.add('active-link');
                }
            }
        });
    }

    // Sticky Header
    function handleHeaderScroll() {
        if (window.scrollY >= 50) {
            header.style.backgroundColor = 'rgba(var(--color-surface-rgb, 255, 255, 253), 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--color-surface)';
            header.style.backdropFilter = 'blur(10px)';
        }
    }

    // ===========================================
    // GALLERY FUNCTIONALITY
    // ===========================================

    // Gallery Lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.getAttribute('data-img');
            const imgAlt = this.querySelector('img').getAttribute('alt');
            
            if (imgSrc) {
                lightboxImg.setAttribute('src', imgSrc);
                lightboxImg.setAttribute('alt', imgAlt || 'Gallery Image');
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close Lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close lightbox when clicking outside the image
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ===========================================
    // CONTACT FORM FUNCTIONALITY
    // ===========================================

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || !email) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }

            // Show success message
            showNotification('Thank you for your message! We will contact you soon.', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show notification function
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        if (type === 'success') {
            notification.style.backgroundColor = 'var(--color-success)';
        } else {
            notification.style.backgroundColor = 'var(--color-error)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // ===========================================
    // CHATBOT FUNCTIONALITY
    // ===========================================

    // Chatbot Responses Database
    const chatbotResponses = {
        booking: "Thank you for your interest! You can book by calling +91 94495 00688 or +91 94498 97205. We offer comfortable rooms with garden views starting from reasonable rates. What dates are you looking for?",
        location: "We're located in Tripura village, Mudigere taluk, Chikmagalur district. The nearest airport is Mangalore (120km), railway station is Sakleshpur (30km), and bus stand is Mudigere (14km).",
        amenities: "We offer coffee plantation tours, spacious rooms with garden views, home-cooked traditional meals, trekking arrangements, parking, 24/7 service, nature walks, and bird watching in a peaceful environment.",
        attractions: "Nearby attractions include Ballalarayana Durga for trekking, Shankara Falls, Bettada Byraweshwara Temple, and extensive coffee plantation tours. The Western Ghats offer excellent trekking trails!",
        weather: "The best time to visit is September to February when the weather is pleasant. The coffee plantation looks beautiful year-round, but post-monsoon offers the most lush green scenery.",
        food: "We serve authentic Karnataka cuisine with home-cooked traditional meals. Our specialty includes local dishes made with fresh ingredients from our garden and nearby markets.",
        contact: "You can reach us at +91 94495 00688 or +91 94498 97205. Email us at nadlumanehomestay@gmail.com or follow us on Instagram @nadlu_mane_homestay.",
        rates: "Our rates vary by season and room type. Please call us at +91 94495 00688 for current pricing and availability. We offer competitive rates for a comfortable stay in the Western Ghats.",
        transport: "From Bangalore: 250km (5-6 hours). From Mangalore: 120km (3 hours). Nearest bus stand: Mudigere (14km). We can help arrange transportation if needed."
    };

    // Chatbot keyword mapping
    const keywordMap = {
        'book': 'booking',
        'booking': 'booking',
        'reserve': 'booking',
        'availability': 'booking',
        'room': 'booking',
        'location': 'location',
        'where': 'location',
        'address': 'location',
        'direction': 'location',
        'airport': 'location',
        'railway': 'location',
        'bus': 'location',
        'amenities': 'amenities',
        'facilities': 'amenities',
        'services': 'amenities',
        'attraction': 'attractions',
        'places': 'attractions',
        'visit': 'attractions',
        'nearby': 'attractions',
        'sightseeing': 'attractions',
        'weather': 'weather',
        'climate': 'weather',
        'season': 'weather',
        'temperature': 'weather',
        'food': 'food',
        'meal': 'food',
        'dining': 'food',
        'breakfast': 'food',
        'lunch': 'food',
        'dinner': 'food',
        'contact': 'contact',
        'phone': 'contact',
        'email': 'contact',
        'call': 'contact',
        'rate': 'rates',
        'price': 'rates',
        'cost': 'rates',
        'charge': 'rates',
        'transport': 'transport',
        'travel': 'transport',
        'reach': 'transport',
        'distance': 'transport'
    };

    // Toggle Chatbot
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', function() {
            chatbotContainer.classList.toggle('hidden');
        });
    }

    // Close Chatbot
    if (chatbotClose) {
        chatbotClose.addEventListener('click', function() {
            chatbotContainer.classList.add('hidden');
        });
    }

    // Send Message
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatbotInput.value = '';

        // Generate bot response
        setTimeout(() => {
            const response = generateResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }

    // Add message to chat
    function addMessage(message, sender) {
        if (!chatbotMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot__message chatbot__message--${sender}`;
        messageDiv.innerHTML = `<p>${message}</p>`;
        
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Generate bot response
    function generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Check for keywords
        for (const keyword in keywordMap) {
            if (lowerMessage.includes(keyword)) {
                const responseKey = keywordMap[keyword];
                return chatbotResponses[responseKey];
            }
        }

        // Greeting responses
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return "Hello! Welcome to Nadlumane Homestay. How can I help you today? You can ask about booking, location, amenities, or nearby attractions.";
        }

        if (lowerMessage.includes('thank')) {
            return "You're welcome! Is there anything else you'd like to know about Nadlumane Homestay?";
        }

        // Default response
        return "Thank you for your message! For specific queries, you can ask about booking, location, amenities, attractions, food, weather, or contact information. You can also call us directly at +91 94495 00688.";
    }

    // Chat input event listeners
    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendMessage);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Suggestion buttons - FIXED to prevent duplication
    chatbotSuggestions.forEach(suggestion => {
        suggestion.addEventListener('click', function() {
            const messageType = this.getAttribute('data-message');
            if (chatbotResponses[messageType]) {
                // Add the suggestion as a user message first
                addMessage(this.textContent, 'user');
                
                // Then add the bot response after a delay
                setTimeout(() => {
                    addMessage(chatbotResponses[messageType], 'bot');
                }, 500);
            }
        });
    });

    // ===========================================
    // SCROLL EVENTS
    // ===========================================

    window.addEventListener('scroll', function() {
        updateActiveLink();
        handleHeaderScroll();
    });

    // ===========================================
    // PAGE LOAD ANIMATIONS
    // ===========================================

    // Fade in animations on scroll
    function animateOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll(
            '.amenities__item, .transport__card, .attraction__card, .gallery__item, .about__data, .about__img'
        );

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Initialize animations
    animateOnScroll();

    // ===========================================
    // DATE INPUT VALIDATION
    // ===========================================

    // Set minimum date to today
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        const today = new Date().toISOString().split('T')[0];
        checkinInput.setAttribute('min', today);
        
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const minCheckout = new Date(checkinDate);
            minCheckout.setDate(minCheckout.getDate() + 1);
            
            if (checkoutInput) {
                checkoutInput.setAttribute('min', minCheckout.toISOString().split('T')[0]);
                
                // Clear checkout if it's before new checkin
                if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
                    checkoutInput.value = '';
                }
            }
        });
    }

    // ===========================================
    // UTILITY FUNCTIONS
    // ===========================================

    // Smooth scroll to top function
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Add scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 24px;
        width: 50px;
        height: 50px;
        background-color: var(--color-primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        font-size: 16px;
        box-shadow: var(--shadow-md);
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    scrollTopBtn.addEventListener('click', scrollToTop);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });

    // ===========================================
    // LOADING OPTIMIZATION
    // ===========================================

    // Lazy load images
    const lazyImages = document.querySelectorAll('img[data-src]');
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ===========================================
    // ACCESSIBILITY IMPROVEMENTS
    // ===========================================

    // Handle focus for keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Close modals with Escape key
        if (e.key === 'Escape') {
            if (chatbotContainer && !chatbotContainer.classList.contains('hidden')) {
                chatbotContainer.classList.add('hidden');
            }
            if (lightbox && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        }
        
        // Handle Enter key for interactive elements
        if (e.key === 'Enter') {
            const focused = document.activeElement;
            if (focused && focused.classList.contains('gallery__item')) {
                focused.click();
            }
        }
    });

    // Add keyboard accessibility to gallery items
    galleryItems.forEach(item => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', 'Open image in lightbox');
        
        // Add keyboard event listener
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ===========================================
    // MOBILE MENU CLOSE ON OUTSIDE CLICK
    // ===========================================

    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('show-menu')) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('show-menu');
            }
        }
    });

    // ===========================================
    // LOADING STATES AND ERROR HANDLING
    // ===========================================

    // Handle image loading errors
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            console.log('Image failed to load:', this.src);
            // You could add a placeholder image here if needed
        });
    });

    // Initialize page
    console.log('Nadlumane Homestay website loaded successfully!');
    
    // Log any errors for debugging
    window.addEventListener('error', function(e) {
        console.error('JavaScript error:', e.error);
    });
});

// ===========================================
// EXTERNAL API INTEGRATIONS (Optional)
// ===========================================

// Weather widget (if needed in future)
function fetchWeatherData() {
    // This can be implemented later with weather API
    console.log('Weather data functionality ready for implementation');
}

// Map enhancements (if needed)
function initializeMapFeatures() {
    // Additional map functionality can be added here
    console.log('Map features ready for enhancement');
}

// Performance monitoring
function logPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

logPerformance();