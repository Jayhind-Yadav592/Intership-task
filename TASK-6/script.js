
const form = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const country = document.getElementById('country');
const message = document.getElementById('message');
const terms = document.getElementById('terms');
const successMessage = document.getElementById('successMessage');

// Real-time validation
fullName.addEventListener('blur', () => validateName());
email.addEventListener('blur', () => validateEmail());
phone.addEventListener('blur', () => validatePhone());
password.addEventListener('input', () => checkPasswordStrength());
password.addEventListener('blur', () => validatePassword());
country.addEventListener('change', () => validateCountry());
terms.addEventListener('change', () => validateTerms());

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isCountryValid = validateCountry();
    const isTermsValid = validateTerms();

    if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid && isCountryValid && isTermsValid) {
        // Form is valid
        successMessage.classList.add('show');
        form.reset();

        // Clear all validation states
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('success', 'error');
        });

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.form-group.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

function validateName() {
    const nameValue = fullName.value.trim();
    const formGroup = fullName.parentElement;

    if (nameValue.length < 3) {
        setError(formGroup);
        return false;
    } else {
        setSuccess(formGroup);
        return true;
    }
}

function validateEmail() {
    const emailValue = email.value.trim();
    const formGroup = email.parentElement;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
        setError(formGroup);
        return false;
    } else {
        setSuccess(formGroup);
        return true;
    }
}

function validatePhone() {
    const phoneValue = phone.value.trim();
    const formGroup = phone.parentElement;
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phoneValue)) {
        setError(formGroup);
        return false;
    } else {
        setSuccess(formGroup);
        return true;
    }
}

function validatePassword() {
    const passwordValue = password.value;
    const formGroup = password.parentElement;

    if (passwordValue.length < 8) {
        setError(formGroup);
        return false;
    } else {
        setSuccess(formGroup);
        return true;
    }
}

function checkPasswordStrength() {
    const passwordValue = password.value;
    const strengthBar = document.querySelector('.password-strength-bar');
    const strengthText = document.querySelector('.password-strength-text');

    let strength = 0;

    if (passwordValue.length >= 8) strength++;
    if (/[a-z]/.test(passwordValue) && /[A-Z]/.test(passwordValue)) strength++;
    if (/[0-9]/.test(passwordValue)) strength++;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) strength++;

    strengthBar.className = 'password-strength-bar';

    if (strength === 0 || strength === 1) {
        strengthBar.classList.add('weak');
        strengthText.textContent = 'Weak password';
        strengthText.style.color = '#e74c3c';
    } else if (strength === 2 || strength === 3) {
        strengthBar.classList.add('medium');
        strengthText.textContent = 'Medium strength';
        strengthText.style.color = '#f39c12';
    } else if (strength === 4) {
        strengthBar.classList.add('strong');
        strengthText.textContent = 'Strong password';
        strengthText.style.color = '#27ae60';
    }

    if (passwordValue.length === 0) {
        strengthBar.className = 'password-strength-bar';
        strengthText.textContent = '';
    }
}

function validateCountry() {
    const countryValue = country.value;
    const formGroup = country.parentElement;

    if (countryValue === '') {
        setError(formGroup);
        return false;
    } else {
        setSuccess(formGroup);
        return true;
    }
}

function validateTerms() {
    const formGroup = terms.closest('.form-group');

    if (!terms.checked) {
        setError(formGroup);
        return false;
    } else {
        setSuccess(formGroup);
        return true;
    }
}

function setError(formGroup) {
    formGroup.classList.remove('success');
    formGroup.classList.add('error');
}

function setSuccess(formGroup) {
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
}