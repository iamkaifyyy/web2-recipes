document.addEventListener('DOMContentLoaded', () => {
    // Sliding Menu Toggle Code (Safe for all pages)
    const menuToggle = document.getElementById('menu-toggle');
    const menuBar = document.getElementById('menu-bar');
    const closeBtn = document.getElementById('close-btn');

    if (menuToggle && menuBar) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            menuBar.classList.add('open');
        });
    }

    if (closeBtn && menuBar) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            menuBar.classList.remove('open');
        });
    }

    // Close menu when clicking outside it
    document.addEventListener('click', (e) => {
        if (menuBar && menuBar.classList.contains('open')) {
            if (!menuBar.contains(e.target) && e.target !== menuToggle) {
                menuBar.classList.remove('open');
            }
        }
    });

    // Homepage Live Search & Category Filter
    const searchInput = document.getElementById('recipe-search');
    const searchBtn = document.getElementById('search-btn');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const recipeCards = document.querySelectorAll('.recipe-card');

    let activeCategory = 'all';
    let searchQuery = '';

    function filterRecipes() {
        recipeCards.forEach(card => {
            const name = card.getAttribute('data-name') || '';
            const category = card.getAttribute('data-category') || '';
            
            const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory === 'all' || category === activeCategory;

            if (matchesSearch && matchesCategory) {
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            filterRecipes();
        });
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchQuery = searchInput.value;
            filterRecipes();
        });
    }

    if (categoryButtons.length > 0) {
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCategory = btn.getAttribute('data-category');
                filterRecipes();
            });
        });
    }
});