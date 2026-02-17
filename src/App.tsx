import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { UIProvider } from './context/UIContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { Benefits } from './components/Benefits';
import { Proof } from './components/Proof';
import { Discovery } from './components/Discovery';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { PlantDoctor } from './components/PlantDoctor';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <UIProvider>
          <div className="min-h-screen bg-soft-bone">
            <Navigation />
            <main>
              <Hero />
              <Problem />
              <Solution />
              <Benefits />
              <Proof />
              <Discovery />
              <FAQ />
              <CTA />
            </main>
            <PlantDoctor />
            <Cart />
            <Checkout />
          </div>
        </UIProvider>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
