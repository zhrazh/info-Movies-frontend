import { getPosterUrl } from '../services/tmdb';

function Watchlist({ movies, onRemove, onMoveToCollection }) {
    return (
        <section className="personal-page">
            <div className="personal-heading">
                <span className="welcome-label">YOUR FUTURE MOVIE NIGHT</span>
                <h1>Watchlist</h1>
                <p>Daftar film yang ingin kamu tonton nanti.</p>
            </div>

            {movies.length === 0 ? (
                <div className="personal-empty">
                    <span>🔖</span>
                    <h3>Watchlist masih kosong</h3>
                    <p>Tambahkan film dari Discover untuk menontonnya nanti.</p>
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

                                <button
                                    type="button"
                                    onClick={() => onMoveToCollection(movie)}
                                >
                                    Add to Collection
                                </button>

                                <button
                                    type="button"
                                    className="remove-button"
                                    onClick={() => onRemove(movie.id)}
                                >
                                    Remove from Watchlist
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Watchlist;