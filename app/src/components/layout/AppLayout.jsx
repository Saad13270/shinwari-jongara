import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const AppLayout = () => (
  <div className="min-h-screen bg-brand-white text-brand-black">
    <Navbar />
    <main className="mx-auto max-w-6xl px-6 py-10">
      <Outlet />
    </main>
    <Footer />
  </div>
);
