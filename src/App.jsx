import { useEffect, useState } from 'react';
import './App.css';

import Header from './components/header';
import WelcomeBanner from './components/welcomeBanner';
import MovieStats from './components/movieStats';
import MovieList from './components/movieList';
import MovieForm from './components/movieForm';
import SearchBar from './components/searchBar';
import SettingsPage from './components/settingsPage';

import initialMovies from './data/movies';

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [activePage, setActivePage] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('infomovies-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('infomovies-theme', theme);
    } catch {
      // Tema tetap aktif selama aplikasi dibuka.
    }
  }, [theme]);

  function handleAddMovie(newMovie) {
    setMovies((previousMovies) => [
      newMovie,
      ...previousMovies
    ]);
  }

  function handleResetSearch() {
    setSearchTerm('');
    setSelectedGenre('all');
  }

  function handleNavigate(page) {
    setActivePage(page);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  const genres = [
    ...new Set(movies.flatMap((movie) => movie.genres))
  ].sort();

  const filteredMovies = movies.filter((movie) => {
    const keyword = searchTerm.toLowerCase().trim();

    const matchesSearch =
      movie.title.toLowerCase().includes(keyword) ||
      movie.director.toLowerCase().includes(keyword) ||
      String(movie.year).includes(keyword);

    const matchesGenre =
      selectedGenre === 'all' ||
      movie.genres.some(
        (genre) =>
          genre.toLowerCase() === selectedGenre.toLowerCase()
      );

    return matchesSearch && matchesGenre;
  });

  const averageRating = movies.length
    ? movies.reduce(
      (total, movie) => total + movie.rating,
      0
    ) / movies.length
    : 0;

  const topRatedMovie = movies.length
    ? movies.reduce((top, movie) =>
      movie.rating > top.rating ? movie : top
    ).title
    : '-';

  const hasActiveFilter =
    searchTerm.trim() !== '' ||
    selectedGenre !== 'all';

  function renderPage() {
    switch (activePage) {
      case 'all':
      return (
        <>
          <WelcomeBanner />

          <MovieStats
            totalMovies={movies.length}
            averageRating={averageRating}
            topRatedMovie={topRatedMovie}
          />

          <MovieForm onAddMovie={handleAddMovie} />

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            genres={genres}
            onReset={handleResetSearch}
          />

          <MovieList
            movies={filteredMovies}
            emptyMessage="Belum ada film di koleksi."
          />

          <SettingsPage
            theme={theme}
            onThemeChange={setTheme}
          />
        </>
        );
        
      case 'film':
        return (
          <MovieList
            movies={movies}
            emptyMessage="Belum ada film di koleksi. Tambahkan film melalui menu + Log."
          />
        );

      case 'log':
        return (
          <MovieForm onAddMovie={handleAddMovie} />
        );

      case 'search':
        return (
          <>
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedGenre={selectedGenre}
              onGenreChange={setSelectedGenre}
              genres={genres}
              onReset={handleResetSearch}
            />

            <MovieList
              movies={filteredMovies}
              emptyMessage={
                hasActiveFilter
                  ? 'Film tidak ditemukan. Coba kata kunci atau genre lain.'
                  : 'Belum ada data film.'
              }
            />
          </>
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
          <>
            <WelcomeBanner />

            <MovieStats
              totalMovies={movies.length}
              averageRating={averageRating}
              topRatedMovie={topRatedMovie}
            />
          </>
        );
    }
  }

  return (
    <>
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main key={activePage}>
        {renderPage()}
      </main>

      <footer>
        <p>&copy; 2026 infoMovies. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;