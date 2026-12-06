/* LUMORA — LOCAL STORAGE MANAGEMENT*/

const LumoraStorage = (() => {

    const FAVORITES_KEY = "lumora_favorites";
    const THEME_KEY = "lumora_theme";

    // Get all saved favourite books
    function getFavorites() {
        try {
            const favorites = localStorage.getItem(FAVORITES_KEY);
            const parsed = favorites ? JSON.parse(favorites) : [];

            return Array.isArray(parsed) ? parsed : [];

        } catch (error) {
            console.error("Unable to read favourites:", error);
            return [];
        }
    }

    // Save favourite books
    function saveFavorites(favorites) {
        localStorage.setItem(
            FAVORITES_KEY,
            JSON.stringify(favorites)
        );
    }

    // Check whether a book is already a favourite
    function isFavorite(bookKey) {
        return getFavorites().some(book => book.key === bookKey);
    }

    // Add or remove a favourite book
    function toggleFavorite(book) {
        const favorites = getFavorites();

        const existingIndex = favorites.findIndex(
            item => item.key === book.key
        );

        if (existingIndex !== -1) {
            favorites.splice(existingIndex, 1);
            saveFavorites(favorites);

            return false;
        }

        favorites.push(book);
        saveFavorites(favorites);

        return true;
    }

    // Save the selected theme
    function saveTheme(theme) {
        localStorage.setItem(THEME_KEY, theme);
    }

    // Get the previously selected theme
    function getTheme() {
        const theme = localStorage.getItem(THEME_KEY);

        return theme === "dark" ? "dark" : "light";
    }

    return {
        getFavorites,
        saveFavorites,
        isFavorite,
        toggleFavorite,
        saveTheme,
        getTheme
    };

})();
