const STORAGE_KEYS = {
    collection: 'infomovies-collection',
    watchlist: 'infomovies-watchlist',
    reviews: 'infomovies-reviews',
    theme: 'infomovies-theme'
};

function readArray(key) {
    try {
        const data = localStorage.getItem(key);
        const parsed = data ? JSON.parse(data) : [];

        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error(`Storage error (${key}):`, error);
        return [];
    }
}

function writeArray(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error(`Storage error (${key}):`, error);
        return false;
    }
}

export function getCollection() {
    return readArray(STORAGE_KEYS.collection);
}

export function saveCollection(data) {
    return writeArray(STORAGE_KEYS.collection, data);
}

export function getWatchlist() {
    return readArray(STORAGE_KEYS.watchlist);
}

export function saveWatchlist(data) {
    return writeArray(STORAGE_KEYS.watchlist, data);
}

export function getReviews() {
    return readArray(STORAGE_KEYS.reviews);
}

export function saveReviews(data) {
    return writeArray(STORAGE_KEYS.reviews, data);
}

export function getSavedTheme() {
    try {
        return localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
    } catch {
        return 'dark';
    }
}

export function saveTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (error) {
        console.error('Gagal menyimpan tema:', error);
    }
}