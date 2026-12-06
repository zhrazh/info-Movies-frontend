const navigation = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'film', label: 'Film' },
    { id: 'log', label: '+ Log' },
    { id: 'search', label: 'Search' },
    { id: 'settings', label: 'Settings' }
];

function Header({ activePage, onNavigate }) {
    return (
        <header id="mainHeader">
            <div className="header-inner">

                <button
                    id="appBranding"
                    type="button"
                    onClick={() => onNavigate('all')}
                    title="Tampilkan seluruh halaman infoMovies"
                >
                    <span className="brand-mark">✦</span>
                    <span>infoMovies</span>
                </button>

                <nav className="site-navigation">
                    {navigation.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={`site-nav-link ${activePage === item.id ? 'active' : ''
                                }`}
                            onClick={() => onNavigate(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

            </div>
        </header>
    );
}

export default Header;