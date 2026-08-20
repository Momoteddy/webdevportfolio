document.querySelectorAll('.navbar-toggler').forEach(function (button) {
    button.addEventListener('click', function () {
        const targetSelector = button.getAttribute('data-target') || button.getAttribute('data-bs-target');
        const menu = document.querySelector(targetSelector);

        if (!menu) {
            return;
        }

        const isOpen = menu.classList.toggle('show');
        button.setAttribute('aria-expanded', String(isOpen));
    });
});
