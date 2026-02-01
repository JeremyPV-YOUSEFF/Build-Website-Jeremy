document.getElementById('checked').addEventListener('change', (e) => {
    document.getElementById('html').setAttribute(
        'data-theme',
        e.target.checked ? 'dark' : 'light'
    )
})