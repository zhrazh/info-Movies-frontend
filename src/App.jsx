import { useEffect, useState } from 'react';
import './App.css';

import Header from './components/header';
import Dashboard from './components/dashboard';
import TMDBMovies from './components/tmdbMovies';
import MovieCollection from './components/movieCollection';
import Watchlist from './components/watchlist';
import ReviewsPage from './components/reviewsPage';
import ReviewForm from './components/reviewForm';
import SettingsPage from './components/settingsPage';

import {
  getCollection,
  saveCollection,
  getWatchlist,
  saveWatchlist,
  getReviews,
  saveReviews,
  getSavedTheme,
  saveTheme
} from './utils/storage';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const [collection, setCollection] = useState(getCollection);
  const [watchlist, setWatchlist] = useState(getWatchlist);
  const [reviews, setReviews] = useState(getReviews);

  const [theme, setTheme] = useState(getSavedTheme);
  const [reviewMovie, setReviewMovie] = useState(null);
  const [editingReview, setEditingReview] = useState(null);

  // Simpan koleksi ke LocalStorage
  useEffect(() => {
    saveCollection(collection);
  }, [collection]);

  // Simpan watchlist ke LocalStorage
  useEffect(() => {
    saveWatchlist(watchlist);
  }, [watchlist]);

  // Simpan review ke LocalStorage
  useEffect(() => {
    saveReviews(reviews);
  }, [reviews]);

  // Simpan tema aplikasi
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  function navigate(page) {
    setActivePage(page);
    setReviewMovie(null);
    setEditingReview(null);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function addToCollection(movie) {
    setCollection((previous) => {
      if (previous.some((item) => item.id === movie.id)) {
        return previous;
      }

      return [
        {
          ...movie,
          watchStatus: 'plan'
        },
        ...previous
      ];
    });
  }

  function removeFromCollection(movieId) {
    setCollection((previous) =>
      previous.filter((movie) => movie.id !== movieId)
    );
  }

  function updateWatchStatus(movieId, status) {
    setCollection((previous) =>
      previous.map((movie) =>
        movie.id === movieId
          ? { ...movie, watchStatus: status }
          : movie
      )
    );
  }

  function addToWatchlist(movie) {
    setWatchlist((previous) => {
      if (previous.some((item) => item.id === movie.id)) {
        return previous;
      }

      return [movie, ...previous];
    });
  }

  function removeFromWatchlist(movieId) {
    setWatchlist((previous) =>
      previous.filter((movie) => movie.id !== movieId)
    );
  }

  function moveToCollection(movie) {
    addToCollection(movie);
    removeFromWatchlist(movie.id);
  }

  function startReview(movie) {
    setReviewMovie(movie);
    setEditingReview(null);
    setActivePage('reviews');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function saveReview(review) {
    setReviews((previous) => {
      const existing = previous.some(
        (item) => item.id === review.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === review.id ? review : item
        );
      }

      return [review, ...previous];
    });

    // Pastikan film yang sudah direview juga masuk koleksi.
    setCollection((previous) => {
      if (previous.some((item) => item.id === review.movieId)) {
        return previous;
      }

      return [
        {
          id: review.movieId,
          title: review.movieTitle,
          poster_path: review.posterPath,
          release_date: review.releaseDate,
          watchStatus: 'watched'
        },
        ...previous
      ];
    });

    setReviewMovie(null);
    setEditingReview(null);
  }

  function deleteReview(reviewId) {
    setReviews((previous) =>
      previous.filter((review) => review.id !== reviewId)
    );
  }

  function renderPage() {
    switch (activePage) {
      case 'discover':
        return (
          <TMDBMovies
            collection={collection}
            watchlist={watchlist}
            onAddToCollection={addToCollection}
            onAddToWatchlist={addToWatchlist}
            onWriteReview={startReview}
          />
        );

      case 'collection':
        return (
          <MovieCollection
            movies={collection}
            onUpdateStatus={updateWatchStatus}
            onRemove={removeFromCollection}
            onWriteReview={startReview}
          />
        );

      case 'watchlist':
        return (
          <Watchlist
            movies={watchlist}
            onRemove={removeFromWatchlist}
            onMoveToCollection={moveToCollection}
          />
        );

      case 'reviews':
        if (reviewMovie) {
          return (
            <ReviewForm
              movie={reviewMovie}
              onSave={saveReview}
              onCancel={() => setReviewMovie(null)}
            />
          );
        }

        return (
          <ReviewsPage
            reviews={reviews}
            onSave={saveReview}
            onDelete={deleteReview}
          />
        );

      case 'settings':
        return (
          <SettingsPage
            theme={theme}
            onThemeChange={setTheme}
          />
        );

      case 'dashboard':
      default:
        return (
          <Dashboard
            collection={collection}
            reviews={reviews}
            watchlist={watchlist}
            onNavigate={navigate}
          />
        );
    }
  }

  return (
    <>
      <Header
        activePage={activePage}
        onNavigate={navigate}
      />

      <main key={activePage}>
        {renderPage()}
      </main>

      <footer>
        <p>
          &copy; 2026 infoMovies. All rights reserved.
        </p>
        <p className="footer-attribution">
          Movie data provided by TMDB.
        </p>
      </footer>
    </>
  );
}

export default App;