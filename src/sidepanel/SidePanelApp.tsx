import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useParams,
} from 'react-router-dom';

// Page Components
const HomePage = () => (
  <div className="space-y-6">
    <section className="rounded-lg bg-white-alpha-50 p-6 border border-white-alpha-200">
      <h2 className="text-lg font-medium mb-3">Welcome</h2>
      <p className="text-muted text-sm">
        This is your side panel. You can add custom functionality here.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-sm font-medium text-muted">Quick Actions</h3>
      <div className="flex flex-col gap-2">
        <button className="w-full bg-primary hover:bg-opacity-90 text-indigo-900 font-medium py-2 px-4 rounded-md transition-all">
          Primary Action
        </button>
        <button className="w-full bg-white-alpha-200 hover:bg-white-alpha-300 font-medium py-2 px-4 rounded-md transition-all">
          Secondary Action
        </button>
      </div>
    </section>
  </div>
);

const BuyerPage = () => {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-white-alpha-50 p-6 border border-white-alpha-200">
        <h2 className="text-lg font-medium mb-3">Buyer</h2>
        <p className="text-muted text-sm mb-4">
          Buyer ID: {id || 'No ID provided'}
        </p>
      </section>
    </div>
  );
};

const OfferPage = () => {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-white-alpha-50 p-6 border border-white-alpha-200">
        <h2 className="text-lg font-medium mb-3">Offer</h2>
        <p className="text-muted text-sm mb-4">
          Offer ID: {id || 'No ID provided'}
        </p>
      </section>
    </div>
  );
};

// Navigation Component
const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', disabled: false },
    { path: '/buyers/123', label: 'Buyer', disabled: true },
    { path: '/offers/456', label: 'Offer', disabled: true },
  ];

  return (
    <nav className="border-b border-white-alpha-200 bg-indigo">
      <div className="flex">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return item.disabled ? (
            <span
              key={item.path}
              className={`px-6 py-3 text-sm font-medium cursor-not-allowed ${
                isActive
                  ? 'text-primary border-b-2 border-primary opacity-100'
                  : 'text-muted opacity-60'
              }`}
            >
              {item.label}
            </span>
          ) : (
            <Link
              key={item.path}
              to={item.path}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

// Main App Component
const AppContent = () => {
  return (
    <div className="min-h-screen bg-indigo-900 text-foreground">
      <header className="border-b border-white-alpha-200 bg-indigo px-6 py-4">
        <h1 className="text-xl font-semibold text-primary">
          Indigo Side Panel
        </h1>
      </header>

      <Navigation />

      <main className="p-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buyers/:id" element={<BuyerPage />} />
          <Route path="/offers/:id" element={<OfferPage />} />
        </Routes>
      </main>
    </div>
  );
};

export const SidePanelApp = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};
