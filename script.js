// Notification system
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notificationText.textContent = message;
    
    // Update notification style based on type
    if (type === 'success') {
        notification.style.background = '#10b981';
        notification.querySelector('i').className = 'fas fa-check-circle';
    } else if (type === 'error') {
        notification.style.background = '#ef4444';
        notification.querySelector('i').className = 'fas fa-exclamation-circle';
    }
    
    notification.classList.add('show');
    
    // Hide notification after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// Form handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const inquirySelect = document.getElementById('inquiry');
    const messageGroup = document.getElementById('messageGroup');
    const messageTextarea = document.getElementById('message');

    // Show/hide message textarea based on inquiry selection
    inquirySelect.addEventListener('change', function() {
        if (this.value === 'other') {
            messageGroup.style.display = 'block';
            messageTextarea.required = true;
            messageGroup.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            messageGroup.style.display = 'none';
            messageTextarea.required = false;
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitButton = form.querySelector('.btn-submit');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoading = submitButton.querySelector('.btn-loading');
        const successMessage = document.getElementById('successMessage');
        
        // Show loading state
        submitButton.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-block';
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Reset button state
            submitButton.disabled = false;
            btnText.style.display = 'inline-block';
            btnLoading.style.display = 'none';
            
            // Show success message with animation
            successMessage.style.display = 'flex';
            successMessage.classList.add('animate__animated', 'animate__fadeInDown');
            
            // Show notification
            showNotification('Votre demande a été envoyée avec succès ! Nous vous contacterons sous 24h.', 'success');
            
            // Reset form
            form.reset();
            messageGroup.style.display = 'none';
            messageTextarea.required = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('animate__fadeInDown');
                successMessage.classList.add('animate__fadeOutUp');
                setTimeout(() => {
                    successMessage.style.display = 'none';
                    successMessage.classList.remove('animate__animated', 'animate__fadeOutUp');
                }, 500);
            }, 5000);
            
            // Scroll to top of page
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
        }, 2000); // Simulate 2 second delay
    });

    // Real form validation with better UX
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    function validateField(field) {
        const isValid = field.checkValidity();
        
        if (!isValid) {
            field.style.borderColor = '#ef4444';
            field.classList.add('error');
            
            // Add error message if doesn't exist
            let errorMsg = field.parentNode.querySelector('.error-message');
            if (!errorMsg) {
                errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.style.cssText = 'color: #ef4444; font-size: 14px; margin-top: 5px;';
                field.parentNode.appendChild(errorMsg);
            }
            
            // Set appropriate error message
            if (field.type === 'email') {
                errorMsg.textContent = 'Veuillez entrer une adresse email valide';
            } else if (field.type === 'tel') {
                errorMsg.textContent = 'Veuillez entrer un numéro de téléphone valide';
            } else {
                errorMsg.textContent = 'Ce champ est obligatoire';
            }
        } else {
            field.style.borderColor = '#10b981';
            field.classList.remove('error');
            
            // Remove error message
            const errorMsg = field.parentNode.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        }
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Phone number formatting
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    // French phone number formatting
    if (value.startsWith('33')) {
        // International format
        value = value.replace(/^33/, '+33 ');
        value = value.replace(/(\+33 \d)(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
    } else if (value.startsWith('0')) {
        // Domestic format
        value = value.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
    }
    
    e.target.value = value;
});

// Enhanced Intersection Observer for Animate.css animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Remove initial opacity style before animation
            element.style.opacity = '';
            
            // Add animate.css classes based on element type or data attribute
            if (element.classList.contains('animate-on-scroll')) {
                // Different animations for different elements
                if (element.classList.contains('detail-card')) {
                    element.classList.add('animate__animated', 'animate__fadeInUp');
                } else if (element.classList.contains('apartment-card')) {
                    element.classList.add('animate__animated', 'animate__zoomIn');
                    // Ensure apartment content remains visible
                    const content = element.querySelector('.apartment-content');
                    if (content) {
                        content.style.opacity = '1';
                    }
                } else if (element.classList.contains('trust-item')) {
                    element.classList.add('animate__animated', 'animate__bounceInUp');
                } else if (element.classList.contains('section-header')) {
                    element.classList.add('animate__animated', 'animate__fadeInDown');
                } else if (element.classList.contains('gallery-item')) {
                    element.classList.add('animate__animated', 'animate__fadeInUp');
                } else if (element.classList.contains('contact-left')) {
                    element.classList.add('animate__animated', 'animate__fadeInLeft');
                } else if (element.classList.contains('contact-right')) {
                    element.classList.add('animate__animated', 'animate__fadeInRight');
                } else {
                    element.classList.add('animate__animated', 'animate__fadeInUp');
                }
                
                // Add staggered delay for grid items within the same section
                if (element.classList.contains('detail-card')) {
                    const allDetailCards = document.querySelectorAll('.detail-card');
                    const index = Array.from(allDetailCards).indexOf(element);
                    element.style.animationDelay = `${index * 0.1}s`;
                } else if (element.classList.contains('apartment-card')) {
                    const allApartmentCards = document.querySelectorAll('.apartment-card');
                    const index = Array.from(allApartmentCards).indexOf(element);
                    element.style.animationDelay = `${index * 0.2}s`;
                } else if (element.classList.contains('gallery-item')) {
                    const allGalleryItems = document.querySelectorAll('.gallery-item');
                    const index = Array.from(allGalleryItems).indexOf(element);
                    element.style.animationDelay = `${index * 0.15}s`;
                } else if (element.classList.contains('trust-item')) {
                    const allTrustItems = document.querySelectorAll('.trust-item');
                    const index = Array.from(allTrustItems).indexOf(element);
                    element.style.animationDelay = `${index * 0.1}s`;
                }
            }
            
            animationObserver.unobserve(element);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    // First, observe elements that already have animate-on-scroll class in HTML
    const existingAnimateElements = document.querySelectorAll('.animate-on-scroll');
    existingAnimateElements.forEach(el => {
        // Don't hide apartment cards initially to prevent content disappearing
        if (!el.classList.contains('apartment-card')) {
            el.style.opacity = '0';
        }
        animationObserver.observe(el);
    });
    
    // Then add animate-on-scroll class to other elements and observe them
    document.querySelectorAll('.detail-card, .apartment-card, .trust-item, .section-header').forEach(el => {
        if (!el.classList.contains('animate-on-scroll')) {
            el.classList.add('animate-on-scroll');
            // Don't hide apartment cards initially
            if (!el.classList.contains('apartment-card')) {
                el.style.opacity = '0';
            }
            animationObserver.observe(el);
        }
    });
});

// Add loading state to CTA buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    if (btn.getAttribute('href') && btn.getAttribute('href').startsWith('#')) {
        btn.addEventListener('click', function() {
            // Add a subtle loading effect for anchor links
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    }
});

// Enhanced form experience with progress indication
function updateFormProgress() {
    const form = document.getElementById('contactForm');
    const requiredFields = form.querySelectorAll('input[required], select[required]');
    const filledFields = Array.from(requiredFields).filter(field => {
        if (field.type === 'checkbox') {
            return field.checked;
        }
        return field.value.trim() !== '';
    });
    
    const progress = (filledFields.length / requiredFields.length) * 100;
    
    // You can use this progress value to show a progress bar if needed
    // console.log(`Form completion: ${progress}%`);
}

// Add form progress tracking
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const requiredFields = form.querySelectorAll('input[required], select[required]');
    
    requiredFields.forEach(field => {
        field.addEventListener('input', updateFormProgress);
        field.addEventListener('change', updateFormProgress);
    });
});

// Handle consent checkbox with better UX
document.getElementById('consent').addEventListener('change', function() {
    const submitButton = document.querySelector('.btn-submit');
    if (this.checked) {
        submitButton.style.opacity = '1';
    } else {
        submitButton.style.opacity = '0.7';
    }
});

// Add keyboard navigation improvements
document.addEventListener('keydown', function(e) {
    // Close notification with Escape key
    if (e.key === 'Escape') {
        const notification = document.getElementById('notification');
        if (notification.classList.contains('show')) {
            notification.classList.remove('show');
        }
    }
});

// Add focus management for better accessibility
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('focus', function() {
        this.style.outline = '2px solid #f59e0b';
        this.style.outlineOffset = '2px';
    });
    
    btn.addEventListener('blur', function() {
        this.style.outline = '';
        this.style.outlineOffset = '';
    });
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy loading for future image implementation
const lazyLoadImages = debounce(() => {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    });
}, 100);

window.addEventListener('scroll', lazyLoadImages);

// Add error handling for form submission
window.addEventListener('unhandledrejection', function(event) {
    console.error('Form submission error:', event.reason);
    showNotification('Une erreur est survenue. Veuillez réessayer ou nous contacter directement.', 'error');
});

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Add a subtle entrance animation to the hero section
    setTimeout(() => {
        document.querySelector('.hero-content').style.opacity = '1';
        document.querySelector('.hero-content').style.transform = 'translateY(0)';
    }, 100);
    
    console.log('✅ Landing page initialized successfully');
});

// Gallery lightbox functionality (optional enhancement)
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    galleryItems.forEach(img => {
        img.addEventListener('click', function() {
            // Create lightbox overlay
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox animate__animated animate__fadeIn';
            lightbox.innerHTML = `
                <div class="lightbox-content animate__animated animate__zoomIn">
                    <img src="${this.src}" alt="${this.alt}">
                    <button class="lightbox-close">&times;</button>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Close lightbox
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                    lightbox.classList.add('animate__fadeOut');
                    setTimeout(() => {
                        document.body.removeChild(lightbox);
                        document.body.style.overflow = '';
                    }, 300);
                }
            });
        });
    });
});
