const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

if (form) {
    document.addEventListener('DOMContentLoaded', () => {
        const savedName = localStorage.getItem('name');
        const savedEmail = localStorage.getItem('email');
        const savedMessage = localStorage.getItem('message');

        if (savedName) nameInput.value = savedName;
        if (savedEmail) emailInput.value = savedEmail;
        if (savedMessage) messageInput.value = savedMessage;
    });

    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            localStorage.setItem('name', nameInput.value);
            localStorage.setItem('email', emailInput.value);
            localStorage.setItem('message', messageInput.value);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const userName = nameInput.value.trim();
        const userEmail = emailInput.value.trim();
        const status = document.getElementById('return-message');

        if (!userName || !userEmail) {
            status.textContent = 'Kindly fill in all the required fields appropriately!';
            status.style.color = 'red';
        } else {
            status.textContent = 'Message sent successfully';
            status.style.color = 'green';
            form.reset();

            setTimeout(() => {
                status.textContent = '';
            }, 3000);


            localStorage.removeItem('name');
            localStorage.removeItem('email');
            localStorage.removeItem('message');
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    if (path.includes('about.html')) {
        alert('Congratulations! You navigated to about!');
    } else if (path.includes('services.html')) {
        alert('Congratulations! You navigated to services!');
    }
});
