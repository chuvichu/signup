document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusMsg = document.getElementById('formStatus');

    // Validation Rules
    const rules = {
        fullName: {
            validate: (val) => val.trim().length >= 2,
            message: "Please enter your full name."
        },
        email: {
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            message: "Please enter a valid email address."
        },
        subject: {
            validate: (val) => val !== "",
            message: "Please select a subject."
        },
        message: {
            validate: (val) => val.trim().length >= 10,
            message: "Message must be at least 10 characters."
        }
    };

    // Show/Hide Error Methods
    const showError = (fieldId, message) => {
        const group = document.getElementById(fieldId).closest('.input-group');
        const errorEl = document.getElementById(`${fieldId}Error`);
        group.classList.add('has-error');
        errorEl.textContent = message;
    };

    const clearError = (fieldId) => {
        const group = document.getElementById(fieldId).closest('.input-group');
        const errorEl = document.getElementById(`${fieldId}Error`);
        group.classList.remove('has-error');
        errorEl.textContent = '';
    };

    // Clear Status Message
    const clearStatus = () => {
        statusMsg.className = 'status-message';
        statusMsg.textContent = '';
    };

    // Live Validation on Blur/Input
    Object.keys(rules).forEach(fieldId => {
        const el = document.getElementById(fieldId);
        
        el.addEventListener('blur', () => {
            if (!rules[fieldId].validate(el.value)) {
                showError(fieldId, rules[fieldId].message);
            } else {
                clearError(fieldId);
            }
        });

        el.addEventListener('input', () => {
            if (el.closest('.input-group').classList.contains('has-error')) {
                if (rules[fieldId].validate(el.value)) {
                    clearError(fieldId);
                }
            }
        });
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearStatus();
        let isValid = true;

        // Validate all fields
        Object.keys(rules).forEach(fieldId => {
            const el = document.getElementById(fieldId);
            if (!rules[fieldId].validate(el.value)) {
                showError(fieldId, rules[fieldId].message);
                isValid = false;
            }
        });

        if (!isValid) return;

        // Simulate API Request
        submitBtn.classList.add('loading');
        submitBtn.querySelector('span').textContent = 'Sending...';

        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.querySelector('span').textContent = 'Send Message';
            
            // Show Success
            statusMsg.textContent = 'Thank you! Your message has been sent successfully.';
            statusMsg.classList.add('show', 'status-success');
            
            // Reset Form Manually to keep the 'Select a topic' default
            form.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                statusMsg.classList.remove('show');
            }, 5000);
            
        }, 1500);
    });
});
