/* LUMORA — MAIN APPLICATION */

document.addEventListener("DOMContentLoaded", () => {

    const allBooks = new Map();

    /* 1. HELPER FUNCTIONS*/

    function escapeHTML(value = "") {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function getPagePath(page) {
        const isInsidePages = window.location.pathname.includes("/pages/");

        return isInsidePages
            ? page
            : `pages/${page}`;
    }

    function getBookDetailsLink(book) {
        return `${getPagePath("book-details.html")}?key=${encodeURIComponent(book.key)}`;
    }

    function registerBooks(books) {
        books.forEach(book => {
            if (book.key) {
                allBooks.set(book.key, book);
            }
        });
    }

    function getBookImage(book, size = "M") {
        const cover = LumoraAPI.getCoverUrl(book.coverId, size);

        if (!cover) {
            return `
                <div class="book-cover-placeholder">
                    <span>✦</span>
                    <p>${escapeHTML(book.title)}</p>
                </div>
            `;
        }

        return `
            <img
                src="${cover}"
                alt="Cover of ${escapeHTML(book.title)}"
                loading="lazy"
            >
        `;
    }

    function showMessage(container, message, type = "") {
        if (!container) return;

        container.innerHTML = `
            <p class="status-message ${type}">
                ${escapeHTML(message)}
            </p>
        `;
    }

    /* 2. THEME MANAGEMENT*/

    const themeToggle = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);

        if (themeToggle) {
            themeToggle.textContent = theme === "dark" ? "☀" : "☾";

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
            );
        }
    }

    function initializeTheme() {
        const savedTheme = LumoraStorage.getTheme();
        applyTheme(savedTheme);
    }

    initializeTheme();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            LumoraStorage.saveTheme(newTheme);
            applyTheme(newTheme);
        });
    }

    /* 3. BOOK CARD COMPONENT */

    function createBookCard(book) {
        const isSaved = LumoraStorage.isFavorite(book.key);

        const author = Array.isArray(book.authors)
            ? book.authors.join(", ")
            : book.authors || "Unknown Author";

        return `
            <article class="book-card">

                ${getBookImage(book)}

                <h3>${escapeHTML(book.title)}</h3>

                <p class="book-author">
                    ${escapeHTML(author)}
                </p>

                <div class="book-card-actions">

                    <a
                        href="${getBookDetailsLink(book)}"
                        class="details-button"
                    >
                        View Details
                    </a>

                    <button
                        type="button"
                        class="favorite-button ${isSaved ? "saved" : ""}"
                        data-action="favorite"
                        data-key="${escapeHTML(book.key)}"
                        aria-label="${isSaved ? "Remove from" : "Add to"} favourites"
                    >
                        ${isSaved ? "♥ Saved" : "♡ Save"}
                    </button>

                </div>

            </article>
        `;
    }

    function renderBooks(container, books) {
        if (!container) return;

        if (!books.length) {
            container.innerHTML = `
                <p class="empty-message">
                    No books found. Try another search!
                </p>
            `;
            return;
        }

        container.innerHTML = books
            .map(createBookCard)
            .join("");
    }

    /* 4. HOMEPAGE */

    async function initializeHomePage() {

        const container =
            document.getElementById("featured-container");

        if (!container) return;

        try {
            const books = await LumoraAPI.searchBooks(
                "subject:fiction",
                8
            );

            registerBooks(books);
            renderBooks(container, books);

        } catch (error) {
            showMessage(
                container,
                "We couldn't load featured books. Please try again.",
                "error"
            );
        }

        // Homepage search
        const searchForm = document.getElementById("search-form");
        const searchInput = document.getElementById("search-input");

        if (searchForm && searchInput) {
            searchForm.addEventListener("submit", event => {
                event.preventDefault();

                const query = searchInput.value.trim();

                if (!query) return;

                window.location.href =
                    `${getPagePath("explore.html")}?q=${encodeURIComponent(query)}`;
            });
        }

        // Homepage genre buttons
        document.querySelectorAll(".genre-card[data-genre]")
            .forEach(button => {
                button.addEventListener("click", () => {
                    const genre = button.dataset.genre;

                    window.location.href =
                        `${getPagePath("explore.html")}?genre=${encodeURIComponent(genre)}`;
                });
            });
    }

    /* 5. EXPLORE PAGE */

    async function initializeExplorePage() {

        const container =
            document.getElementById("explore-container");

        if (!container) return;

        const searchForm = document.getElementById("search-form");
        const searchInput = document.getElementById("search-input");
        const heading = document.getElementById("results-heading");
        const count = document.getElementById("results-count");
        const message = document.getElementById("explore-message");

        const params = new URLSearchParams(window.location.search);

        let currentGenre = params.get("genre") || "all";
        let currentQuery = params.get("q") || "";

        if (searchInput) {
            searchInput.value = currentQuery;
        }

        async function loadExploreBooks() {

            container.innerHTML = `
                <p class="loading-message">
                    Finding wonderful books for you...
                </p>
            `;

            if (message) {
                message.textContent = "";
            }

            try {
                let books;

                if (currentQuery) {
                    books = await LumoraAPI.searchBooks(currentQuery, 24);

                    if (heading) {
                        heading.textContent = `Search Results`;
                    }

                } else if (currentGenre !== "all") {
                    books = await LumoraAPI.getBooksByGenre(
                        currentGenre,
                        24
                    );

                    if (heading) {
                        heading.textContent =
                            `${currentGenre.charAt(0).toUpperCase()}${currentGenre.slice(1)} Books`;
                    }

                } else {
                    books = await LumoraAPI.searchBooks(
                        "subject:fiction",
                        24
                    );

                    if (heading) {
                        heading.textContent = "Explore Books";
                    }
                }

                registerBooks(books);
                renderBooks(container, books);

                if (count) {
                    count.textContent =
                        `${books.length} books found`;
                }

                if (message && books.length === 0) {
                    message.textContent =
                        "Try a different search or category.";
                }

            } catch (error) {
                showMessage(
                    container,
                    "Unable to load books. Check your internet connection and try again.",
                    "error"
                );

                if (count) {
                    count.textContent = "";
                }
            }
        }

        // Search form
        if (searchForm && searchInput) {
            searchForm.addEventListener("submit", event => {
                event.preventDefault();

                currentQuery = searchInput.value.trim();
                currentGenre = "all";

                document.querySelectorAll(".genre-card")
                    .forEach(button => button.classList.remove("active"));

                const allButton = document.querySelector(
                    '.genre-card[data-genre="all"]'
                );

                if (allButton) {
                    allButton.classList.add("active");
                }

                const newUrl = new URL(window.location.href);

                newUrl.searchParams.delete("genre");

                if (currentQuery) {
                    newUrl.searchParams.set("q", currentQuery);
                } else {
                    newUrl.searchParams.delete("q");
                }

                window.history.replaceState({}, "", newUrl);

                loadExploreBooks();
            });
        }

        // Genre filters
        document.querySelectorAll(".genre-card[data-genre]")
            .forEach(button => {

                if (button.dataset.genre === currentGenre) {
                    button.classList.add("active");
                } else {
                    button.classList.remove("active");
                }

                button.addEventListener("click", () => {

                    currentGenre = button.dataset.genre;
                    currentQuery = "";

                    if (searchInput) {
                        searchInput.value = "";
                    }

                    document.querySelectorAll(".genre-card")
                        .forEach(item => item.classList.remove("active"));

                    button.classList.add("active");

                    const newUrl = new URL(window.location.href);

                    newUrl.searchParams.delete("q");

                    if (currentGenre === "all") {
                        newUrl.searchParams.delete("genre");
                    } else {
                        newUrl.searchParams.set("genre", currentGenre);
                    }

                    window.history.replaceState({}, "", newUrl);

                    loadExploreBooks();
                });
            });

        await loadExploreBooks();
    }

    /* 6. FAVOURITES PAGE*/

    function initializeFavoritesPage() {

        const container =
            document.getElementById("favourites-container");

        if (!container) return;

        const count =
            document.getElementById("favourites-count");

        function loadFavorites() {

            const favorites = LumoraStorage.getFavorites();

            registerBooks(favorites);
            renderBooks(container, favorites);

            if (count) {
                count.textContent =
                    `${favorites.length} ${favorites.length === 1 ? "book" : "books"} saved`;
            }
        }

        loadFavorites();

        // Refresh saved books when another tab changes localStorage
        window.addEventListener("storage", event => {
            if (event.key === "lumora_favorites") {
                loadFavorites();
            }
        });
    }

    /* 7. BOOK DETAILS PAGE */

    async function initializeBookDetailsPage() {

        const container =
            document.getElementById("book-details-container");

        if (!container) return;

        const message =
            document.getElementById("details-message");

        const params = new URLSearchParams(window.location.search);
        const workKey = params.get("key");

        if (!workKey) {
            showMessage(
                container,
                "No book was selected. Please explore our books.",
                "error"
            );
            return;
        }

        try {
            let book = await LumoraAPI.getBookDetails(workKey);

            // Look up author information from the search API
            try {
                const matchingBooks = await LumoraAPI.searchBooks(
                    book.title,
                    10
                );

                const match = matchingBooks.find(
                    item => item.key === workKey
                );

                if (match) {
                    book = {
                        ...book,
                        authors: match.authors,
                        coverId: book.coverId || match.coverId,
                        firstPublishYear:
                            book.firstPublishYear || match.firstPublishYear
                    };
                }

            } catch (authorError) {
                console.warn("Author information unavailable.");
            }

            registerBooks([book]);

            const authors = Array.isArray(book.authors) && book.authors.length
                ? book.authors.join(", ")
                : "Unknown Author";

            const description = book.description ||
                "A description for this book is not currently available.";

            const subjects = book.subjects?.slice(0, 8) || [];

            container.innerHTML = `
                <div class="book-details-cover">
                    ${getBookImage(book, "L")}
                </div>

                <div class="book-details-content">

                    <p class="section-subtitle">DISCOVER THIS STORY</p>

                    <h1>${escapeHTML(book.title)}</h1>

                    <p class="book-author">
                        By ${escapeHTML(authors)}
                    </p>

                    <div class="book-description">
                        <h2>About this book</h2>
                        <p>${escapeHTML(description)}</p>
                    </div>

                    ${book.firstPublishYear ? `
                        <p class="book-meta">
                            <strong>First published:</strong>
                            ${escapeHTML(book.firstPublishYear)}
                        </p>
                    ` : ""}

                    ${subjects.length ? `
                        <div class="book-meta">
                            <strong>Subjects:</strong>
                            ${subjects.map(subject =>
                                escapeHTML(subject)
                            ).join(", ")}
                        </div>
                    ` : ""}

                    <button
                        type="button"
                        class="primary-button favorite-button"
                        data-action="favorite"
                        data-key="${escapeHTML(book.key)}"
                    >
                        ${LumoraStorage.isFavorite(book.key)
                            ? "♥ Remove from My Library"
                            : "♡ Add to My Library"}
                    </button>

                </div>
            `;

        } catch (error) {
            showMessage(
                container,
                "We couldn't open this book. Please return to Explore and try again.",
                "error"
            );
        }
    }

    /* 8. FAVOURITE BUTTON EVENTS */

    document.addEventListener("click", event => {

        const button = event.target.closest(
            '[data-action="favorite"]'
        );

        if (!button) return;

        const bookKey = button.dataset.key;
        const book = allBooks.get(bookKey);

        if (!book) {
            console.error("Book information is unavailable.");
            return;
        }

        const isSaved = LumoraStorage.toggleFavorite(book);

        // Update the clicked button
        if (document.getElementById("book-details-container")) {

            button.textContent = isSaved
                ? "♥ Remove from My Library"
                : "♡ Add to My Library";

        } else {

            button.textContent = isSaved
                ? "♥ Saved"
                : "♡ Save";

            button.classList.toggle("saved", isSaved);
        }

        // Refresh the favourites page if it is open
        if (document.getElementById("favourites-container")) {
            initializeFavoritesPage();
        }

        // Update other favourite buttons for the same book
        document.querySelectorAll(
            `[data-action="favorite"][data-key="${CSS.escape(bookKey)}"]`
        ).forEach(otherButton => {

            if (otherButton === button) return;

            if (document.getElementById("book-details-container")) {
                otherButton.textContent = isSaved
                    ? "♥ Remove from My Library"
                    : "♡ Add to My Library";
            } else {
                otherButton.textContent = isSaved
                    ? "♥ Saved"
                    : "♡ Save";

                otherButton.classList.toggle("saved", isSaved);
            }
        });
    });

    /* 9. INITIALIZE THE CORRECT PAGE */

    initializeHomePage();
    initializeExplorePage();
    initializeFavoritesPage();
    initializeBookDetailsPage();

});
