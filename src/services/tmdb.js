const BASE_URL = 'https://api.themoviedb.org/3';

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

async function tmdbRequest(endpoint, params = {}, signal) {
    if (!ACCESS_TOKEN) {
        throw new Error(
            'TMDB Access Token belum ditemukan. Periksa file .env.local.'
        );
    }

    const queryParams = new URLSearchParams({
        language: 'id-ID',
        ...params
    });

    const response = await fetch(
        `${BASE_URL}${endpoint}?${queryParams.toString()}`,
        {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${ACCESS_TOKEN}`
            },
            signal
        }
    );

    if (!response.ok) {
        let message = `TMDB API Error: ${response.status}`;

        try {
            const errorData = await response.json();
            message = errorData.status_message || message;
        } catch {
            // Gunakan pesan HTTP jika respons bukan JSON.
        }

        throw new Error(message);
    }

    return response.json();
}

// Mengambil film populer
export function getPopularMovies(signal) {
    return tmdbRequest('/movie/popular', {}, signal);
}

// Mengambil film trending mingguan
export function getTrendingMovies(signal) {
    return tmdbRequest('/trending/movie/week', {}, signal);
}

// Mengambil film dengan rating tertinggi
export function getTopRatedMovies(signal) {
    return tmdbRequest('/movie/top_rated', {}, signal);
}

// Mengambil film yang akan datang
export function getUpcomingMovies(signal) {
    return tmdbRequest('/movie/upcoming', {}, signal);
}

// Mencari film berdasarkan judul
export function searchMovies(query, signal) {
    return tmdbRequest(
        '/search/movie',
        {
            query,
            include_adult: 'false'
        },
        signal
    );
}

// Mengambil detail satu film
export function getMovieDetails(movieId, signal) {
    return tmdbRequest(`/movie/${movieId}`, {}, signal);
}

// Membuat URL poster film
export function getPosterUrl(path, size = 'w500') {
    if (!path) return null;

    return `${IMAGE_BASE_URL}/${size}${path}`;
}

// Membuat URL backdrop film
export function getBackdropUrl(path, size = 'w1280') {
    if (!path) return null;

    return `${IMAGE_BASE_URL}/${size}${path}`;
}