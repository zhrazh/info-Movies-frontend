import { getPosterUrl } from '../services/tmdb';

function MovieCollection({
    movies,
    onUpdateStatus,
    onRemove,
    onWriteReview
}) {
    return (
        <section className="personal-page">
            <div className="personal-heading">
                <span className="welcome-label">YOUR PERSONAL LIBRARY</span>
                <h1>My Collection</h1>
                <p>Kelola film yang sudah kamu simpan dan tonton.</p>
            </div>

            {movies.length === 0 ? (
                <div className="personal-empty">
                    <span>🎬</span>
                    <h3>Koleksimu masih kosong</h3>
                    <p>
                        Kunjungi Discover untuk mencari dan menyimpan film favoritmu.
                    </p>
                </div>
            ) : (
                <div className="personal-grid">
                    {movies.map((movie) => (
                        <article className="personal-movie-card" key={movie.id}>
                            {movie.poster_path ? (
                                <img
                                    src={getPosterUrl(movie.poster_path)}
                                    alt={`Poster ${movie.title}`}
                                />
                            ) : (
                                <div className="personal-no-poster">🎬</div>
                            )}

                            <div className="personal-movie-content">
                                <h3>{movie.title}</h3>

                                <p>
                                    {movie.release_date?.slice(0, 4) || 'Tahun tidak tersedia'}
                                </p>

                                <label htmlFor={`status-${movie.id}`}>
                                    Watch Status
                                </label>

                                <select
                                    id={`status-${movie.id}`}
                                    value={movie.watchStatus || 'plan'}
                                    onChange={(event) =>
                                        onUpdateStatus(movie.id, event.target.value)
                                    }
                                >
                                    <option value="plan">Plan to Watch</option>
                                    <option value="watching">Watching</option>
                                    <option value="watched">Watched</option>
                                </select>

                                <button
                                    type="button"
                                    onClick={() => onWriteReview(movie)}
                                >
                                    Write a Review
                                </button>

                                <button
                                    type="button"
                                    className="remove-button"
                                    onClick={() => onRemove(movie.id)}
                                >
                                    Remove from Collection
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default MovieCollection;