function Dashboard({ collection, reviews, watchlist, onNavigate }) {
    const averageRating = reviews.length
        ? reviews.reduce(
            (sum, review) => sum + Number(review.rating), 0
        ) / reviews.length
        : 0;

    const highestRated = [...reviews].sort(
        (a, b) => Number(b.rating) - Number(a.rating)
    )[0];

    return (
        <section className="dashboard-page">
            <div className="dashboard-welcome">
                <span className="welcome-label">YOUR PERSONAL MOVIE SPACE</span>
                <h1>Welcome to infoMovies</h1>
                <p>
                    Discover movies, build your collection, and share your thoughts.
                </p>
                <button onClick={() => onNavigate('discover')}>
                    Explore Movies
                </button>
            </div>

            <div className="movie-stats">
                <article className="stat-card">
                    <span className="stat-icon">🎬</span>
                    <div>
                        <p>My Collection</p>
                        <h3>{collection.length}</h3>
                    </div>
                </article>

                <article className="stat-card">
                    <span className="stat-icon">✍️</span>
                    <div>
                        <p>Total Reviews</p>
                        <h3>{reviews.length}</h3>
                    </div>
                </article>

                <article className="stat-card">
                    <span className="stat-icon">⭐</span>
                    <div>
                        <p>Average Personal Rating</p>
                        <h3>{averageRating.toFixed(1)}/10</h3>
                    </div>
                </article>

                <article className="stat-card">
                    <span className="stat-icon">🔖</span>
                    <div>
                        <p>Watchlist</p>
                        <h3>{watchlist.length}</h3>
                    </div>
                </article>
            </div>

            <section className="dashboard-section">
                <h2>Recent Reviews</h2>

                {reviews.length === 0 ? (
                    <div className="personal-empty">
                        <p>Belum ada review. Mulai ulas film favoritmu!</p>
                        <button onClick={() => onNavigate('discover')}>
                            Discover Movies
                        </button>
                    </div>
                ) : (
                    <div className="dashboard-recent-list">
                        {reviews.slice(-3).reverse().map((review) => (
                            <article key={review.id}>
                                <div>
                                    <strong>{review.movieTitle}</strong>
                                    <p>{review.content}</p>
                                </div>
                                <span>★ {Number(review.rating).toFixed(1)}</span>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {highestRated && (
                <section className="dashboard-section">
                    <h2>Highest Rated Movie</h2>
                    <div className="highest-rated-card">
                        <strong>{highestRated.movieTitle}</strong>
                        <span>★ {Number(highestRated.rating).toFixed(1)}/10</span>
                    </div>
                </section>
            )}
        </section>
    );
}

export default Dashboard;