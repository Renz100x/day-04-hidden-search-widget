
const search = document.querySelector('.search');
const btn = document.querySelector('.btn');
const input = document.querySelector('.input');

function updateSearch(isOpen) {
    search.classList.toggle('active', isOpen);

    btn.setAttribute('aria-expanded', isOpen);

    btn.setAttribute(
        'aria-label',
        isOpen ? 'Close search' : 'Open search'
    );

    input.tabIndex = isOpen ? 0 : -1;

    if (isOpen) {
        input.focus();
    } else {
        btn.focus();
    }
}

btn.addEventListener('click', () => {
    const isOpen = !search.classList.contains('active');

    updateSearch(isOpen);
});

search.addEventListener('keydown', (event) => {
    if (
        event.key === 'Escape' &&
        search.classList.contains('active')
    ) {
        updateSearch(false);
    }
});
