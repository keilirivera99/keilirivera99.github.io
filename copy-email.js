// Copies the email address, for visitors without an email app set up.
const button = document.querySelector('.copy');
const email = document.querySelector('.email');
const status = document.querySelector('.copy-status');

button.hidden = false;
button.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(email.textContent.trim());
        status.textContent = 'Email address copied';
    } catch {
        // Clipboard blocked: select the address so it can be copied by hand.
        getSelection().selectAllChildren(email);
        status.textContent = 'Address selected. Press Ctrl+C or ⌘C to copy it.';
    }
});
