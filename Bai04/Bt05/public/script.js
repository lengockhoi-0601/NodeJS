
/* =========================================
   KHOI OCEAN LIBRARY
   SIGNATURE EDITION V3
   Designed by Le Ngoc Khoi - 0601
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* 01. LOCAL STORAGE */

    function readStorage(key, fallback) {
        try {
            return localStorage.getItem(key) ?? fallback;
        } catch (error) {
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            console.warn('Khong the luu tuy chon.');
        }
    }

    /* 02. LIGHT / NIGHT MODE */

    const themeToggle = document.getElementById('themeToggle');

    let currentTheme = readStorage('ocean-theme', 'light');

    function applyTheme(theme) {

        currentTheme = theme === 'dark' ? 'dark' : 'light';

        document.documentElement.setAttribute(
            'data-theme',
            currentTheme
        );

        writeStorage('ocean-theme', currentTheme);

        if (!themeToggle) return;

        if (currentTheme === 'dark') {

            themeToggle.innerHTML = `
                <i class="fa-regular fa-sun"></i>
                <span>Light</span>
            `;

            themeToggle.title = 'Chuyển sang chế độ ngày';

        } else {

            themeToggle.innerHTML = `
                <i class="fa-regular fa-moon"></i>
                <span>Night</span>
            `;

            themeToggle.title = 'Chuyển sang chế độ đêm';

        }

        themeToggle.setAttribute(
            'aria-label',
            themeToggle.title
        );
    }

    applyTheme(currentTheme);

    themeToggle?.addEventListener('click', () => {

        applyTheme(
            currentTheme === 'dark' ? 'light' : 'dark'
        );

    });

    /* 03. FAVORITE BOOKS */

    let favorites = [];

    try {

        const savedFavorites = JSON.parse(
            readStorage('ocean-favorites', '[]')
        );

        favorites = Array.isArray(savedFavorites)
            ? savedFavorites
            : [];

    } catch (error) {

        favorites = [];

    }

    const favoriteButtons = document.querySelectorAll(
        '.favorite-button'
    );

    const favoriteToggle = document.getElementById(
        'favoriteToggle'
    );

    let showFavoritesOnly = false;

    function updateFavoriteButtons() {

        favoriteButtons.forEach(button => {

            const id = button.dataset.id;

            const isFavorite = favorites.includes(id);

            const icon = button.querySelector('i');

            button.classList.toggle('active', isFavorite);

            button.setAttribute(
                'aria-pressed',
                String(isFavorite)
            );

            button.title = isFavorite
                ? 'Bỏ yêu thích'
                : 'Thêm vào yêu thích';

            button.setAttribute('aria-label', button.title);

            if (icon) {

                icon.classList.toggle(
                    'fa-solid',
                    isFavorite
                );

                icon.classList.toggle(
                    'fa-regular',
                    !isFavorite
                );

            }

        });

    }

    favoriteButtons.forEach(button => {

        button.addEventListener('click', () => {

            const id = button.dataset.id;

            if (favorites.includes(id)) {

                favorites = favorites.filter(
                    favoriteId => favoriteId !== id
                );

            } else {

                favorites.push(id);

            }

            writeStorage(
                'ocean-favorites',
                JSON.stringify(favorites)
            );

            updateFavoriteButtons();

            applyFilters();

        });

    });

    /* 04. BOOK COLLECTION */

    const bookGrid = document.getElementById('bookGrid');

    const bookCards = Array.from(
        document.querySelectorAll('.book-card')
    );

    const resultCount = document.getElementById(
        'resultCount'
    );

    const emptyState = document.getElementById(
        'emptyState'
    );

    const filterButtons = document.querySelectorAll(
        '.filter-button'
    );

    let currentCategory = 'all';

    function applyFilters() {

        if (!bookGrid) return;

        let visibleCount = 0;

        bookCards.forEach(card => {

            const matchesCategory =
                currentCategory === 'all' ||
                card.dataset.category === currentCategory;

            const matchesFavorite =
                !showFavoritesOnly ||
                favorites.includes(card.dataset.id);

            const isVisible =
                matchesCategory && matchesFavorite;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        if (resultCount) {

            resultCount.textContent = showFavoritesOnly
                ? `Hiển thị ${visibleCount} sách yêu thích`
                : `Hiển thị ${visibleCount} đầu sách`;

        }

        if (emptyState) {

            emptyState.hidden = visibleCount !== 0;

            const heading = emptyState.querySelector('h3');
            const description = emptyState.querySelector('p');

            if (heading) {

                heading.textContent = showFavoritesOnly
                    ? 'Không có sách yêu thích phù hợp'
                    : 'Không tìm thấy sách';

            }

            if (description) {

                description.textContent = showFavoritesOnly
                    ? 'Hãy thêm sách vào yêu thích hoặc đổi bộ lọc.'
                    : 'Hãy thử một từ khóa hoặc thể loại khác.';

            }

        }

        if (favoriteToggle) {

            favoriteToggle.classList.toggle(
                'active',
                showFavoritesOnly
            );

            favoriteToggle.setAttribute(
                'aria-pressed',
                String(showFavoritesOnly)
            );

            favoriteToggle.innerHTML = showFavoritesOnly
                ? '<i class="fa-solid fa-heart"></i>'
                : '<i class="fa-regular fa-heart"></i>';

        }

    }

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            currentCategory = button.dataset.category;

            filterButtons.forEach(item => {

                item.classList.remove('active');

            });

            button.classList.add('active');

            applyFilters();

        });

    });

    favoriteToggle?.addEventListener('click', () => {

        if (!bookGrid) {

            window.location.href =
                '/books?favorites=1#collection';

            return;

        }

        showFavoritesOnly = !showFavoritesOnly;

        applyFilters();

        document.getElementById('collection')
            ?.scrollIntoView({
                behavior: 'smooth'
            });

    });

    const urlParams = new URLSearchParams(
        window.location.search
    );

    if (urlParams.get('favorites') === '1') {

        showFavoritesOnly = true;

    }

    updateFavoriteButtons();

    applyFilters();

    /* 05. SORT BOOKS */

    const sortBooks = document.getElementById('sortBooks');

    sortBooks?.addEventListener('change', () => {

        const sortValue = sortBooks.value;

        const sortedCards = [...bookCards];

        sortedCards.sort((a, b) => {

            switch (sortValue) {

                case 'title':

                    return a.dataset.title.localeCompare(
                        b.dataset.title,
                        'vi'
                    );

                case 'year':

                    return Number(b.dataset.year) -
                           Number(a.dataset.year);

                case 'quantity':

                    return Number(b.dataset.quantity) -
                           Number(a.dataset.quantity);

                default:

                    return Number(a.dataset.index) -
                           Number(b.dataset.index);

            }

        });

        sortedCards.forEach(card => {

            bookGrid.appendChild(card);

        });

    });

    /* 06. GRID / LIST VIEW */

    const gridView = document.getElementById('gridView');

    const listView = document.getElementById('listView');

    function setView(view) {

        if (!bookGrid) return;

        const isList = view === 'list';

        bookGrid.classList.toggle('list-view', isList);

        gridView?.classList.toggle('active', !isList);

        listView?.classList.toggle('active', isList);

        gridView?.setAttribute(
            'aria-pressed',
            String(!isList)
        );

        listView?.setAttribute(
            'aria-pressed',
            String(isList)
        );

        writeStorage(
            'ocean-view',
            isList ? 'list' : 'grid'
        );

    }

    gridView?.addEventListener('click', () => {

        setView('grid');

    });

    listView?.addEventListener('click', () => {

        setView('list');

    });

    setView(readStorage('ocean-view', 'grid'));

    /* 07. DELETE CONFIRMATION MODAL */

    const deleteModal = document.getElementById(
        'deleteModal'
    );

    const deleteForm = document.getElementById(
        'deleteForm'
    );

    const deleteBookTitle = document.getElementById(
        'deleteBookTitle'
    );

    const cancelDelete = document.getElementById(
        'cancelDelete'
    );

    const deleteButtons = document.querySelectorAll(
        '[data-delete-id]'
    );

    let lastFocusedElement = null;

    let previousOverflow = '';

    function openDeleteModal(id, title) {

        if (!deleteModal || !deleteForm || !deleteBookTitle) {
            return;
        }

        lastFocusedElement = document.activeElement;

        deleteBookTitle.textContent = title;

        deleteForm.action =
            '/books/delete/' + encodeURIComponent(id);

        deleteModal.hidden = false;

        previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        cancelDelete?.focus();

    }

    function closeDeleteModal() {

        if (!deleteModal || deleteModal.hidden) return;

        deleteModal.hidden = true;

        document.body.style.overflow = previousOverflow;

        lastFocusedElement?.focus();

    }

    deleteButtons.forEach(button => {

        button.addEventListener('click', () => {

            openDeleteModal(
                button.dataset.deleteId,
                button.dataset.deleteTitle
            );

        });

    });

    cancelDelete?.addEventListener(
        'click',
        closeDeleteModal
    );

    deleteModal?.addEventListener('click', event => {

        if (event.target === deleteModal) {

            closeDeleteModal();

        }

    });

    document.addEventListener('keydown', event => {

        if (!deleteModal || deleteModal.hidden) return;

        if (event.key === 'Escape') {

            closeDeleteModal();

        }

        if (event.key === 'Tab') {

            const focusable = Array.from(
                deleteModal.querySelectorAll(
                    'button:not([disabled]), a[href], input:not([disabled])'
                )
            );

            const first = focusable[0];

            const last = focusable[focusable.length - 1];

            if (!first || !last) return;

            if (event.shiftKey &&
                document.activeElement === first) {

                event.preventDefault();

                last.focus();

            } else if (!event.shiftKey &&
                       document.activeElement === last) {

                event.preventDefault();

                first.focus();

            }

        }

    });

    /* 08. TOAST NOTIFICATION */

    const toast = document.getElementById('toast');

    const closeToast = document.getElementById(
        'closeToast'
    );

    function hideToast() {

        if (!toast) return;

        toast.style.transition =
            'opacity .3s ease, transform .3s ease';

        toast.style.opacity = '0';

        toast.style.transform = 'translateX(30px)';

        setTimeout(() => {

            toast.hidden = true;

        }, 300);

    }

    if (toast) {

        setTimeout(hideToast, 4500);

        const currentUrl = new URL(window.location.href);

        currentUrl.searchParams.delete('message');

        window.history.replaceState(
            {},
            '',
            currentUrl
        );

    }

    closeToast?.addEventListener('click', hideToast);

    /* 09. BACK TO TOP */

    const backToTop = document.getElementById('backToTop');

    function updateBackToTop() {

        backToTop?.classList.toggle(
            'show',
            window.scrollY > 350
        );

    }

    window.addEventListener(
        'scroll',
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

    backToTop?.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

    /* 10. NORMALIZE BOOK ID */

    const bookIdInput = document.querySelector(
        '.book-form input[name="id"]'
    );

    bookIdInput?.addEventListener('blur', () => {

        bookIdInput.value =
            bookIdInput.value.trim().toUpperCase();

    });

    /* 11. SIGNATURE CONSOLE */

    console.log(
        '%c KHOI OCEAN LIBRARY ',
        'background:#102b39;color:#f5e6d3;padding:12px;font-size:20px;'
    );

    console.log(
        '%c SIGNATURE EDITION V3 / 0601 ',
        'color:#176b87;font-size:12px;'
    );

    console.log(
        'Designed & Developed by Le Ngoc Khoi - CDCNTT18B16'
    );

});
