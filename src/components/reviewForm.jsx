import { useEffect, useState } from 'react';

function ReviewForm({ movie, existingReview, onSave, onCancel }) {
    const [rating, setRating] = useState(
        existingReview?.rating || 8
    );

    const [content, setContent] = useState(
        existingReview?.content || ''
    );

    const [watchedAt, setWatchedAt] = useState(
        existingReview?.watchedAt ||
        new Date().toISOString().slice(0, 10)
    );

    const [error, setError] = useState('');

    useEffect(() => {
        setRating(existingReview?.rating || 8);
        setContent(existingReview?.content || '');
        setWatchedAt(
            existingReview?.watchedAt ||
            new Date().toISOString().slice(0, 10)
        );
    }, [movie?.id, existingReview?.id]);

    function handleSubmit(event) {
        event.preventDefault();

        if (!content.trim()) {
            setError('Tuliskan review film terlebih dahulu.');
            return;
        }

        if (!watchedAt) {
            setError('Tanggal menonton wajib diisi.');
            return;
        }

        onSave({
            id: existingReview?.id || Date.now(),
            movieId: movie.id,
            movieTitle: movie.title,
            posterPath: movie.poster_path || '',
            releaseDate: movie.release_date || '',
            rating: Number(rating),
            content: content.trim(),
            watchedAt
        });

        setError('');
    }

    return (
        <section className="review-form-section">
            <div className="personal-heading">
                <span className="welcome-label">SHARE YOUR THOUGHTS</span>
                <h2>{existingReview ? 'Edit Review' : 'Write a Review'}</h2>
                <p>Bagikan pendapatmu tentang {movie.title}.</p>
            </div>

            <form className="review-form" onSubmit={handleSubmit}>
                <div className="review-selected-movie">
                    <strong>{movie.title}</strong>
                    <span>
                        {movie.release_date?.slice(0, 4) || 'Tahun tidak tersedia'}
                    </span>
                </div>

                <label htmlFor="review-rating">
                    Your Rating: {rating}/10
                </label>

                <input
                    id="review-rating"
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={rating}
                    onChange={(event) => setRating(event.target.value)}
                />

                <div className="rating-scale">
                    <span>1 - Poor</span>
                    <span>10 - Excellent</span>
                </div>

                <label htmlFor="watched-date">
                    Watched Date
                </label>

                <input
                    id="watched-date"
                    type="date"
                    value={watchedAt}
                    max={new Date().toISOString().slice(0, 10)}
                    onChange={(event) => setWatchedAt(event.target.value)}
                    required
                />

                <label htmlFor="review-content">
                    Your Review
                </label>

                <textarea
                    id="review-content"
                    rows="6"
                    maxLength="1500"
                    placeholder="Ceritakan pendapatmu tentang film ini..."
                    value={content}
                    onChange={(event) => {
                        setContent(event.target.value);
                        setError('');
                    }}
                    required
                />

                <p className="review-character-count">
                    {content.length}/1500 karakter
                </p>

                {error && (
                    <p className="review-error" role="alert">
                        {error}
                    </p>
                )}

                <div className="review-form-actions">
                    <button type="submit">
                        {existingReview ? 'Update Review' : 'Save Review'}
                    </button>

                    <button
                        type="button"
                        className="review-cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </section>
    );
}

export default ReviewForm;