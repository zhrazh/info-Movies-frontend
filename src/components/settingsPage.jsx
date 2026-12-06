function SettingsPage({ theme, onThemeChange }) {
    return (
        <section className="settings-page">

            <div className="settings-heading">
                <span className="welcome-label">
                    PERSONALIZE YOUR SPACE
                </span>

                <h2>Settings</h2>

                <p>
                    Atur tampilan dan lihat informasi aplikasi infoMovies.
                </p>
            </div>

            <div className="settings-card">
                <div className="settings-copy">
                    <h3>Tampilan Aplikasi</h3>
                    <p>
                        Pilih tema yang paling nyaman untuk digunakan.
                    </p>
                </div>

                <div
                    className="theme-options"
                    role="group"
                    aria-label="Pilih tema aplikasi"
                >
                    <button
                        type="button"
                        className={`theme-option ${theme === 'dark' ? 'selected' : ''
                            }`}
                        onClick={() => onThemeChange('dark')}
                        aria-pressed={theme === 'dark'}
                    >
                        <span aria-hidden="true">🌙</span>
                        <span>Dark Mode</span>
                    </button>

                    <button
                        type="button"
                        className={`theme-option ${theme === 'light' ? 'selected' : ''
                            }`}
                        onClick={() => onThemeChange('light')}
                        aria-pressed={theme === 'light'}
                    >
                        <span aria-hidden="true">☀️</span>
                        <span>Light Mode</span>
                    </button>
                </div>
            </div>

            <div className="settings-card about-card">
                <div className="settings-copy">
                    <h3>Tentang infoMovies</h3>
                    <p>
                        infoMovies adalah aplikasi untuk menyimpan,
                        melihat, mencari, dan mengelola koleksi film favorit.
                    </p>
                </div>

                <span className="about-version">
                    Version 1.0
                </span>
            </div>

        </section>
    );
}

export default SettingsPage;