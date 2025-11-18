import { RouterProvider } from 'react-router-dom';
import { router } from './routes/router';
import { InstantProvider } from './hooks/useInstantClient';
import { ThemeProvider } from './hooks/useTheme';
import { CartProvider } from './hooks/useCart';

const App = () => (
  <InstantProvider>
    <ThemeProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ThemeProvider>
  </InstantProvider>
);

export default App;
