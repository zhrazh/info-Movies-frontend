import {
    getBackdropUrl,
    getPosterUrl
} from '../services/tmdb';

function MovieDetail({
    movie,
    status,
    error,
    onRetry,
    onClose,
    onAddToCollection,
    onAddToWatchlist,
    onWriteReview,
    isInCollection,
    isInWatchlist
}) {
    if (!movie) return null;

    return (
        <div className="tmdb-modal-overlay" onClick={onClose}>
            <section
                className="tmdb-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Movie details"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="tmdb-modal-close"
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ×
                </button>

                {status === 'loading' && (
                    <div className="tmdb-status">
                        <div className="tmdb-spinner"></div>
                        <h3>Loading Movie Details...</h3>
                        <p>Please wait while TMDB loads the information.</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="tmdb-status tmdb-error">
                        <h3>Failed to Load Details</h3>
                        <p>{error}</p>
                        <button type="button" onClick={onRetry}>
                            ↻ Coba Lagi
                        </button>
                    </div>
                )}

                {status === 'success' && (
                    <>
                        <div className="tmdb-detail-backdrop">
                            {movie.backdrop_path && (
                                <img
                                    src={getBackdropUrl(movie.backdrop_path)}
                                    alt=""
                                />
                            )}
                        </div>

                        <div className="tmdb-detail-body">
                            <div className="detail-main">
                                {movie.poster_path && (
                                    <img
                                        className="detail-poster"
                                        src={getPosterUrl(movie.poster_path)}
                                        alt={`Poster ${movie.title}`}
                                    />
                                )}

                                <div>
                                    <h2>{movie.title}</h2>

                                    <div className="tmdb-detail-meta">
                                        <span>
                                            ★ {Number(movie.vote_average || 0).toFixed(1)}/10 TMDB
                                        </span>

                                        <span>
                                            {movie.release_date?.slice(0, 4) || '-'}
                                        </span>

                                        <span>
                                            {movie.runtime
                                                ? `${movie.runtime} menit`
                                                : 'Durasi tidak tersedia'}
                                        </span>
                                    </div>

                                    <h3>Overview</h3>
                                    <p>
                                        {movie.overview || 'Sinopsis belum tersedia.'}
                                    </p>

                                    <h3>Genres</h3>

                                    <div className="tmdb-genres">
                                        {(movie.genres || []).map((genre) => (
                                            <span key={genre.id}>{genre.name}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="detail-actions">
                                <button
                                    type="button"
                                    disabled={isInCollection}
                                    onClick={() => onAddToCollection(movie)}
                                >
                                    {isInCollection
                                        ? '✓ In Collection'
                                        : '+ Add to Collection'}
                                </button>

                                <button
                                    type="button"
                                    disabled={isInWatchlist}
                                    onClick={() => onAddToWatchlist(movie)}
                                >
                                    {isInWatchlist
                                        ? '✓ In Watchlist'
                                        : '+ Watchlist'}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onWriteReview(movie)}
                                >
                                    ✍ Write a Review
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </section>
        </div>
    );
}

export default MovieDetail;