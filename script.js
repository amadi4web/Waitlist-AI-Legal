// UTM Parameter Capture
(function captureUtm() {
    const params = new URLSearchParams(window.location.search);
    const fields = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
    
    for (const name of fields) {
        const el = document.querySelector(`input[name="${name}"]`);
        if (el && params.get(name)) {
            el.value = params.get(name) || "";
        }
    }
})();

// Form Submission Handler
(function initWaitlistForm() {
    const form = document.getElementById('waitlist-form');
    const statusEl = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    
    if (!form || !statusEl || !submitBtn || !emailInput) {
        console.error('Waitlist form elements not found');
        return;
    }
    
    // Track page load time for basic spam protection
    if (!window.__loadTs) {
        window.__loadTs = Date.now();
    }
    
    // Email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Show error message
    function showError(message) {
        emailError.textContent = message;
        emailInput.setAttribute('aria-invalid', 'true');
        emailInput.classList.add('error');
    }
    
    // Clear error message
    function clearError() {
        emailError.textContent = '';
        emailInput.removeAttribute('aria-invalid');
        emailInput.classList.remove('error');
    }
    
    // Set form status message
    function setStatus(message, type = 'info') {
        statusEl.textContent = message;
        statusEl.setAttribute('data-type', type);
        
        // Clear status after 5 seconds for success/error messages
        if (type === 'success' || type === 'error') {
            setTimeout(() => {
                if (statusEl.getAttribute('data-type') === type) {
                    statusEl.textContent = '';
                    statusEl.removeAttribute('data-type');
                }
            }, 5000);
        }
    }
    
    // Real-time email validation
    emailInput.addEventListener('input', function() {
        if (this.value && !validateEmail(this.value)) {
            showError('Please enter a valid email address');
        } else {
            clearError();
        }
    });
    
    emailInput.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            showError('Please enter a valid email address');
        }
    });
    
    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearError();
        
        // Validate email
        const email = emailInput.value.trim();
        if (!email) {
            showError('Email is required');
            emailInput.focus();
            return;
        }
        
        if (!validateEmail(email)) {
            showError('Please enter a valid email address');
            emailInput.focus();
            return;
        }
        
        // Basic spam protection: require at least 2 seconds since page load
        const timeSinceLoad = Date.now() - window.__loadTs;
        if (timeSinceLoad < 2000) {
            setStatus('Please wait a moment before submitting.', 'error');
            return;
        }
        
        // Check honeypot field
        const honeypot = form.querySelector('input[name="_gotcha"]');
        if (honeypot && honeypot.value) {
            // Bot detected, silently fail
            return;
        }
        
        // Disable submit button
        submitBtn.disabled = true;
        setStatus('Submitting...', 'info');
        
        // Prepare form data
        const formData = new FormData(form);
        formData.append('load_ms', String(timeSinceLoad));
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            const data = await response.json().catch(() => ({}));
            
            if (response.ok) {
                // Success
                form.reset();
                clearError();
                setStatus('Thanks! You\'re on the waitlist. We\'ll notify you when Legal AI Advisor launches.', 'success');
            } else {
                // Error from Formspree
                const errorMessage = data.errors 
                    ? data.errors.map(err => err.message).join(', ')
                    : 'Something went wrong. Please try again.';
                
                setStatus(errorMessage, 'error');
                
                // Focus on email input for accessibility
                emailInput.focus();
            }
        } catch (error) {
            // Network error
            console.error('Form submission error:', error);
            setStatus('Network error. Please check your connection and try again.', 'error');
            emailInput.focus();
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
        }
    });
    
    // Handle form submission via standard POST (no-JS fallback)
    // This is handled by the form's action attribute, but we can enhance it
    form.addEventListener('submit', function(e) {
        // If fetch is not available, let the form submit normally
        if (typeof fetch === 'undefined') {
            return;
        }
        // Otherwise, prevent default and handle via AJAX (already handled above)
    });
})();

// Smooth scroll for anchor links
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            }
        });
    });
})();

// Accessibility: Keyboard navigation enhancement
(function initKeyboardNavigation() {
    // Add keyboard support for form status focus
    document.addEventListener('keydown', function(e) {
        // If focus is on submit button and Enter is pressed, ensure form submits
        if (e.key === 'Enter' && e.target === document.getElementById('submit-btn')) {
            // Form will handle submission via submit event
            return;
        }
    });
})();

// Performance: Lazy load images if added later
(function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    }
})();

