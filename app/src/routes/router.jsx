import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import HomePage from '../pages/HomePage';
import MenuPage from '../pages/MenuPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import OrdersPage from '../pages/OrdersPage';
import ReservationsPage from '../pages/ReservationsPage';
import GalleryPage from '../pages/GalleryPage';
import ContactPage from '../pages/ContactPage';
import AdminDashboard from '../pages/AdminDashboard';
import KitchenDisplay from '../pages/KitchenDisplay';

const NotFound = () => (
  <div className="space-y-4 text-center">
    <h1 className="text-4xl font-semibold text-brand-black">404</h1>
    <p className="text-brand-black/70">The page you are looking for is marinated elsewhere.</p>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'reservations', element: <ReservationsPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'admin/*', element: <AdminDashboard /> },
      { path: 'kitchen', element: <KitchenDisplay /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
