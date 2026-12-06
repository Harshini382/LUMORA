
/* LUMORA — OPEN LIBRARY API */

const LumoraAPI = (() => {

    const BASE_URL = "https://openlibrary.org";

    // Search books by title, author or subject
    async function searchBooks(query, limit = 20) {
        const url = new URL(`${BASE_URL}/search.json`);

        url.searchParams.set("q", query);
        url.searchParams.set("limit", limit);
        url.searchParams.set(
            "fields",
            "key,title,author_name,cover_i,first_publish_year,subject,edition_count,first_sentence"
        );

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to retrieve books. Please try again.");
            }

            const data = await response.json();

            return (data.docs || []).map(normalizeBook);

        } catch (error) {
            console.error("Book search error:", error);
            throw error;
        }
    }

    // Search books belonging to a particular genre
    async function getBooksByGenre(genre, limit = 20) {
        return searchBooks(`subject:${genre}`, limit);
    }

    // Retrieve detailed information about one book
    async function getBookDetails(workKey) {
        if (!workKey || !/^\/works\/OL\d+W$/.test(workKey)) {
            throw new Error("Invalid book reference.");
        }

        const url = `${BASE_URL}${workKey}.json`;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to retrieve book details.");
            }

            const data = await response.json();

            let description = "";

            if (typeof data.description === "string") {
                description = data.description;
            } else if (data.description?.value) {
                description = data.description.value;
            }

            return {
                key: workKey,
                title: data.title || "Untitled",
                description,
                subjects: data.subjects || [],
                coverId: data.covers?.find(id => id > 0) || null,
                firstPublishYear: data.first_publish_date || "",
                authors: []
            };

        } catch (error) {
            console.error("Book details error:", error);
            throw error;
        }
    }

    // Convert API results into a consistent format
    function normalizeBook(book) {
        return {
            key: book.key || "",
            title: book.title || "Untitled",
            authors: book.author_name || ["Unknown Author"],
            coverId: book.cover_i || null,
            firstPublishYear: book.first_publish_year || "",
            subjects: book.subject || [],
            editionCount: book.edition_count || 0,
            description: Array.isArray(book.first_sentence)
                ? book.first_sentence.join(" ")
                : book.first_sentence || ""
        };
    }

    // Generate a book cover URL
    function getCoverUrl(coverId, size = "M") {
        if (!coverId) {
            return null;
        }

        return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
    }

    return {
        searchBooks,
        getBooksByGenre,
        getBookDetails,
        getCoverUrl
    };

})();
