// Live character counter for message textarea
const messageBox = document.getElementById('message');
const charCount  = document.getElementById('char-count');

if (messageBox) {
    messageBox.addEventListener('input', () => {
        const remaining = messageBox.maxLength - messageBox.value.length;
        charCount.textContent = remaining;
    });
}

// Form validation and submission
const form = document.getElementById('feedback-form');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const errors = [];
        const errorsEl  = document.getElementById('form-errors');
        const successEl = document.getElementById('form-success');

        // Clear previous messages
        errorsEl.textContent  = '';
        successEl.style.display = 'none';

        const name    = document.getElementById('full-name').value.trim();
        const email   = document.getElementById('email').value.trim();
        const phone   = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate fields
        if (!name)    errors.push('Full name is required.');
        if (!email)   errors.push('Email address is required.');
        if (!phone)   errors.push('Telephone number is required.');
        if (!message) errors.push('Please enter a comment or message.');

        if (errors.length > 0) {
            errorsEl.innerHTML = errors.join('<br>');
        } else {
            successEl.style.display = 'block';
            form.reset();
            charCount.textContent = messageBox.maxLength;
        }
    });
}
