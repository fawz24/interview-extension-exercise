import { Routes, Route } from 'react-router-dom';
import { Header } from './Header';
import { Navigation } from './Navigation';
import { HomePage, BuyerPage, OfferPage } from '../pages';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-indigo-900 text-foreground">
      <Header />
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
