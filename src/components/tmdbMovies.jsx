import { useEffect, useState } from 'react';

import {
    getPopularMovies,
    getTrendingMovies,
    getTopRatedMovies,
    getUpcomingMovies,
    searchMovies,
    getMovieDetails,
    getPosterUrl
} from '../services/tmdb';

import MovieDetail from './movieDetail';

const categories = [
    { id: 'trending', label: 'Trending' },
    { id: 'popular', label: 'Popular' },
    { id: 'top_rated', label: 'Top Rated' },
    { id: 'upcoming', label: 'Upcoming' }
];

function TMDBMovies({
    collection,
    watchlist,
    onAddToCollection,
    onAddToWatchlist,
    onWriteReview
}) {
    const [category, setCategory] = useState('trending');
    const [movies, setMovies] = useState([]);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');
    const [queryInput, setQueryInput] = useState('');
    const [query, setQuery] = useState('');
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [detailStatus, setDetailStatus] = useState('idle');
    const [retryCount, setRetryCount] = useState(0);
    const [detailError, setDetailError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        async function fetchMovies() {
            setStatus('loading');
            setError('');

            try {
                let data;

                if (query.trim()) {
                    data = await searchMovies(query, controller.signal);
                } else {
                    const requests = {
                        trending: getTrendingMovies,
                        popular: getPopularMovies,
                        top_rated: getTopRatedMovies,
                        upcoming: getUpcomingMovies
                    };

                    data = await requests[category](controller.signal);
                }

                if (!Array.isArray(data.results)) {
                    throw new Error('Data TMDB tidak memiliki format yang sesuai.');
                }

                setMovies(data.results);
                setStatus('success');
            } catch (err) {
                if (err.name === 'AbortError') return;

                setError(err.message || 'Gagal mengambil data film.');
                setStatus('error');
            }
        }

        fetchMovies();

        return () => controller.abort();
    }, [category, query, retryCount]);

    async function handleSearch(event) {
        event.preventDefault();
        setQuery(queryInput.trim());
    }

    async function handleDetails(movieId) {
        const controller = new AbortController();

        setSelectedMovie({ id: movieId });
        setDetailStatus('loading');
        setDetailError('');

        try {
            const details = await getMovieDetails(
                movieId,
                controller.signal
            );

            setSelectedMovie(details);
            setDetailStatus('success');
        } catch (err) {
            if (err.name === 'AbortError') return;

            setDetailError(
                err.message || 'Gagal mengambil detail film.'
            );

            setDetailStatus('error');
        }
    }

    function changeCategory(id) {
        setCategory(id);
        setQuery('');
        setQueryInput('');
    }

    const heading = query
        ? `Search Results: ${query}`
        : categories.find((item) => item.id === category)?.label;

    return (
        <section className="tmdb-page">
            <div className="tmdb-heading">
                <span className="welcome-label">DISCOVER YOUR NEXT FAVORITE</span>
                <h1>Discover Movies</h1>
                <p>Temukan film favorit dari database TMDB.</p>
            </div>

            <form className="tmdb-search" onSubmit={handleSearch}>
                <input
                    type="search"
                    placeholder="Cari judul film..."
                    value={queryInput}
                    onChange={(event) => setQueryInput(event.target.value)}
                    aria-label="Cari film"
                />
                <button type="submit">Search</button>
            </form>

            <div className="tmdb-categories">
                {categories.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        className={!query && category === item.id ? 'active' : ''}
                        onClick={() => changeCategory(item.id)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="tmdb-result-heading">
                <h2>{heading}</h2>
                {status === 'success' && <p>{movies.length} films found</p>}
            </div>

            {status === 'loading' && (
                <div className="tmdb-status" role="status">
                    <div className="tmdb-spinner"></div>
                    <h3>Loading Movies...</h3>
                    <p>Fetching movie data from TMDB.</p>
                </div>
            )}

            {status === 'error' && (
                <div className="tmdb-status tmdb-error" role="alert">
                    <h3>Failed to Load Movies</h3>
                    <p>{error}</p>
                    <button
                        type="button"
                        onClick={() => setRetryCount((count) => count + 1)}
                    >
                        ↻ Coba Lagi
                    </button>
                </div>
            )}

            {status === 'success' && (
                movies.length ? (
                    <div className="tmdb-grid">
                        {movies.map((movie) => (
                            <article className="tmdb-card" key={movie.id}>
                                <div className="tmdb-poster">
                                    {movie.poster_path ? (
                                        <img
                                            src={getPosterUrl(movie.poster_path)}
                                            alt={`Poster ${movie.title}`}
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="tmdb-no-poster">🎬</div>
                                    )}

                                    <span className="tmdb-rating">
                                        ★ {Number(movie.vote_average || 0).toFixed(1)}
                                    </span>
                                </div>

                                <div className="tmdb-card-content">
                                    <h3>{movie.title}</h3>
                                    <p className="tmdb-year">
                                        {movie.release_date?.slice(0, 4) || '-'}
                                    </p>

                                    <p className="tmdb-overview">
                                        {movie.overview || 'Sinopsis belum tersedia.'}
                                    </p>

                                    <button
                                        type="button"
                                        className="tmdb-detail-button"
                                        onClick={() => handleDetails(movie.id)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="tmdb-status">
                        <h3>No Movies Found</h3>
                        <p>Coba kata kunci lainnya.</p>
                    </div>
                )
            )}

            <div className="tmdb-attribution">
                <p>
                    This product uses the TMDB API but is not endorsed or certified by TMDB.
                </p>
            </div>


            {selectedMovie && (
                <MovieDetail
                    movie={selectedMovie}
                    status={detailStatus}
                    error={detailError}
                    onRetry={() => handleDetails(selectedMovie.id)}
                    onClose={() => {
                        setSelectedMovie(null);
                        setDetailStatus('idle');
                        setDetailError('');
                    }}
                    onAddToCollection={(movie) => {
                        onAddToCollection(movie);
                        setSelectedMovie(null);
                    }}
                    onAddToWatchlist={(movie) => {
                        onAddToWatchlist(movie);
                        setSelectedMovie(null);
                    }}
                    onWriteReview={(movie) => {
                        onWriteReview(movie);
                        setSelectedMovie(null);
                    }}
                    isInCollection={collection.some(
                        (item) => item.id === selectedMovie.id
                    )}
                    isInWatchlist={watchlist.some(
                        (item) => item.id === selectedMovie.id
                    )}
                />
            )}

        </section>
    );
}

export default TMDBMovies;