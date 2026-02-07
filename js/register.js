/**
 * AutoHub Kenya - Registration Form JavaScript
 * Handles form validation and submission
 */

// ============================================
// VALIDATION FUNCTIONS
// ============================================

/**
 * Validate full name (at least 2 words)
 * @param {string} name - Full name
 * @returns {object} Validation result
 */
function validateFullName(name) {
    const trimmedName = name.trim();
    const words = trimmedName.split(/\s+/);

    if (trimmedName.length === 0) {
        return { valid: false, message: 'Full name is required' };
    }

    if (words.length < 2) {
        return { valid: false, message: 'Please enter your full name (first and last name)' };
    }

    if (trimmedName.length < 3) {
        return { valid: false, message: 'Name must be at least 3 characters long' };
    }

    if (!/^[a-zA-Z\s'-]+$/.test(trimmedName)) {
        return { valid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
    }

    return { valid: true, message: '' };
}

/**
 * Validate email address
 * @param {string} email - Email address
 * @returns {object} Validation result
 */
function validateEmail(email) {
    const trimmedEmail = email.trim();

    if (trimmedEmail.length === 0) {
        return { valid: false, message: 'Email address is required' };
    }

    // RFC 5322 compliant email regex (simplified)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(trimmedEmail)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }

    return { valid: true, message: '' };
}

/**
 * Validate Kenyan phone number
 * @param {string} phone - Phone number
 * @returns {object} Validation result
 */
function validatePhone(phone) {
    const trimmedPhone = phone.trim();

    if (trimmedPhone.length === 0) {
        return { valid: false, message: 'Phone number is required' };
    }

    // Kenyan phone number formats: +254XXXXXXXXX or 07XXXXXXXX or 01XXXXXXXX
    const phoneRegex = /^(\+254|0)(7|1)\d{8}$/;

    if (!phoneRegex.test(trimmedPhone.replace(/\s/g, ''))) {
        return { valid: false, message: 'Please enter a valid Kenyan phone number (e.g., +254 700 000 000 or 0700 000 000)' };
    }

    return { valid: true, message: '' };
}

/**
 * Validate location selection
 * @param {string} location - Selected location
 * @returns {object} Validation result
 */
function validateLocation(location) {
    if (!location || location === '') {
        return { valid: false, message: 'Please select your location' };
    }

    return { valid: true, message: '' };
}

/**
 * Calculate password strength and validate
 * @param {string} password - Password
 * @returns {object} Validation result with strength
 */
function validatePassword(password) {
    if (password.length === 0) {
        return { valid: false, message: 'Password is required', strength: 'none' };
    }

    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long', strength: 'weak' };
    }

    let strength = 0;
    let strengthText = 'weak';

    // Check for lowercase
    if (/[a-z]/.test(password)) strength++;

    // Check for uppercase
    if (/[A-Z]/.test(password)) strength++;

    // Check for numbers
    if (/\d/.test(password)) strength++;

    // Check for special characters
    if (/[@$!%*?&#^()_\-+={}[\]|:;"'<>,.?/~`]/.test(password)) strength++;

    // Check length bonus
    if (password.length >= 12) strength++;

    // Determine strength text
    if (strength <= 2) {
        strengthText = 'weak';
    } else if (strength === 3) {
        strengthText = 'medium';
    } else {
        strengthText = 'strong';
    }

    // Require minimum strength for validity
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[@$!%*?&#^()_\-+={}[\]|:;"'<>,.?/~`]/.test(password);

    if (!hasLower || !hasUpper || !hasNumber || !hasSpecial) {
        return {
            valid: false,
            message: 'Password must contain uppercase, lowercase, number, and special character',
            strength: strengthText
        };
    }

    return { valid: true, message: '', strength: strengthText };
}

/**
 * Validate password confirmation
 * @param {string} password - Original password
 * @param {string} confirmPassword - Confirmation password
 * @returns {object} Validation result
 */
function validateConfirmPassword(password, confirmPassword) {
    if (confirmPassword.length === 0) {
        return { valid: false, message: 'Please confirm your password' };
    }

    if (password !== confirmPassword) {
        return { valid: false, message: 'Passwords do not match' };
    }

    return { valid: true, message: '' };
}

/**
 * Validate account type selection
 * @returns {object} Validation result
 */
function validateAccountType() {
    const accountType = document.querySelector('input[name="accountType"]:checked');

    if (!accountType) {
        return { valid: false, message: 'Please select an account type' };
    }

    return { valid: true, message: '' };
}

/**
 * Validate checkbox consent
 * @param {string} checkboxId - Checkbox element ID
 * @param {string} errorMessage - Error message
 * @returns {object} Validation result
 */
function validateCheckbox(checkboxId, errorMessage) {
    const checkbox = document.getElementById(checkboxId);

    if (!checkbox || !checkbox.checked) {
        return { valid: false, message: errorMessage };
    }

    return { valid: true, message: '' };
}

// ============================================
// UI UPDATE FUNCTIONS
// ============================================

/**
 * Show error message for a field
 * @param {string} fieldId - Field ID
 * @param {string} message - Error message
 */
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');

    if (field) {
        field.classList.add('error');
    }

    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Clear error message for a field
 * @param {string} fieldId - Field ID
 */
function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');

    if (field) {
        field.classList.remove('error');
    }

    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

/**
 * Update password strength indicator
 * @param {string} strength - Strength level (weak, medium, strong)
 */
function updatePasswordStrength(strength) {
    const strengthFill = document.getElementById('strengthIndicator');
    const strengthText = document.getElementById('strengthText');

    if (strengthFill) {
        strengthFill.className = 'strength-fill';
        if (strength && strength !== 'none') {
            strengthFill.classList.add(strength);
        }
    }

    if (strengthText) {
        strengthText.className = 'strength-text';
        if (strength && strength !== 'none') {
            strengthText.classList.add(strength);
            strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
        } else {
            strengthText.textContent = '';
        }
    }
}

// ============================================
// FIELD VALIDATION HANDLERS
// ============================================

/**
 * Setup real-time validation for a field
 * @param {string} fieldId - Field ID
 * @param {function} validator - Validation function
 */
function setupFieldValidation(fieldId, validator) {
    const field = document.getElementById(fieldId);

    if (field) {
        field.addEventListener('blur', function() {
            const result = validator(this.value);
            if (!result.valid) {
                showError(fieldId, result.message);
            } else {
                clearError(fieldId);
            }
        });

        field.addEventListener('input', function() {
            // Clear error on input
            if (field.classList.contains('error')) {
                clearError(fieldId);
            }
        });
    }
}

/**
 * Setup password strength indicator
 */
function setupPasswordStrength() {
    const passwordField = document.getElementById('password');

    if (passwordField) {
        passwordField.addEventListener('input', function() {
            const result = validatePassword(this.value);
            updatePasswordStrength(result.strength);
        });
    }
}

/**
 * Setup confirm password validation
 */
function setupConfirmPassword() {
    const confirmPasswordField = document.getElementById('confirmPassword');
    const passwordField = document.getElementById('password');

    if (confirmPasswordField && passwordField) {
        confirmPasswordField.addEventListener('input', function() {
            if (this.value.length > 0) {
                const result = validateConfirmPassword(passwordField.value, this.value);
                if (!result.valid) {
                    showError('confirmPassword', result.message);
                } else {
                    clearError('confirmPassword');
                }
            }
        });
    }
}

// ============================================
// FORM SUBMISSION
// ============================================

/**
 * Validate entire form
 * @returns {boolean} True if form is valid
 */
function validateForm() {
    let isValid = true;

    // Validate full name
    const fullName = document.getElementById('fullName').value;
    const nameResult = validateFullName(fullName);
    if (!nameResult.valid) {
        showError('fullName', nameResult.message);
        isValid = false;
    } else {
        clearError('fullName');
    }

    // Validate email
    const email = document.getElementById('email').value;
    const emailResult = validateEmail(email);
    if (!emailResult.valid) {
        showError('email', emailResult.message);
        isValid = false;
    } else {
        clearError('email');
    }

    // Validate phone
    const phone = document.getElementById('phone').value;
    const phoneResult = validatePhone(phone);
    if (!phoneResult.valid) {
        showError('phone', phoneResult.message);
        isValid = false;
    } else {
        clearError('phone');
    }

    // Validate location
    const location = document.getElementById('location').value;
    const locationResult = validateLocation(location);
    if (!locationResult.valid) {
        showError('location', locationResult.message);
        isValid = false;
    } else {
        clearError('location');
    }

    // Validate password
    const password = document.getElementById('password').value;
    const passwordResult = validatePassword(password);
    if (!passwordResult.valid) {
        showError('password', passwordResult.message);
        isValid = false;
    } else {
        clearError('password');
    }

    // Validate confirm password
    const confirmPassword = document.getElementById('confirmPassword').value;
    const confirmResult = validateConfirmPassword(password, confirmPassword);
    if (!confirmResult.valid) {
        showError('confirmPassword', confirmResult.message);
        isValid = false;
    } else {
        clearError('confirmPassword');
    }

    // Validate account type
    const accountTypeResult = validateAccountType();
    if (!accountTypeResult.valid) {
        showError('accountType', accountTypeResult.message);
        isValid = false;
    } else {
        clearError('accountType');
    }

    // Validate data consent
    const consentResult = validateCheckbox('dataConsent', 'You must consent to data processing to register');
    if (!consentResult.valid) {
        showError('dataConsent', consentResult.message);
        isValid = false;
    } else {
        clearError('dataConsent');
    }

    // Validate terms acceptance
    const termsResult = validateCheckbox('termsAccept', 'You must accept the Terms of Service');
    if (!termsResult.valid) {
        showError('termsAccept', termsResult.message);
        isValid = false;
    } else {
        clearError('termsAccept');
    }

    return isValid;
}

/**
 * Handle form submission
 * @param {Event} event - Submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();

    console.log('Form submission initiated');

    // Validate form
    if (!validateForm()) {
        showNotification('Please fix the errors in the form', 'error');
        trackInteraction('registration_failed', { reason: 'validation_error' });
        return;
    }

    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        accountType: document.querySelector('input[name="accountType"]:checked').value,
        marketingConsent: document.getElementById('marketingConsent').checked,
        timestamp: new Date().toISOString()
    };

    console.log('Registration data:', formData);

    // Save user preference for marketing consent
    if (formData.marketingConsent) {
        saveUserPreference('marketing_consent', 'true');
    }

    // Set user registered cookie
    setCookie('autohub_user_registered', 'true', 365);
    setCookie('autohub_user_email', formData.email, 365);
    setCookie('autohub_user_name', formData.fullName, 365);

    // Track successful registration
    trackInteraction('registration_completed', {
        accountType: formData.accountType,
        location: formData.location,
        marketingConsent: formData.marketingConsent
    });

    // Hide form and show success message
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');

    if (form) form.style.display = 'none';
    if (successMessage) successMessage.classList.remove('hidden');

    // Show success notification
    showNotification('Registration successful! Welcome to AutoHub Kenya', 'success');

    // In a real application, this would send data to the backend
    console.log('Registration successful');
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize registration form
 */
function initializeRegistrationForm() {
    console.log('Registration form initialized');

    // Setup field validations
    setupFieldValidation('fullName', validateFullName);
    setupFieldValidation('email', validateEmail);
    setupFieldValidation('phone', validatePhone);
    setupFieldValidation('location', validateLocation);

    // Setup password features
    setupPasswordStrength();
    setupConfirmPassword();

    // Setup form submission
    const form = document.getElementById('registrationForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Track form view
    trackInteraction('registration_form_viewed');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeRegistrationForm);
} else {
    initializeRegistrationForm();
}
