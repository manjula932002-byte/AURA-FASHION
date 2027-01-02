import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import { AboutPage, ContactPage } from './pages/StaticPages';
import AuthPage from './pages/AuthPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import AccountPage from './pages/AccountPage';
import OrdersPage from './pages/OrdersPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <CartProvider>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route
                  path="/men"
                  element={<ShopPage title="Men's Fashion" subtitle="Sharp tailoring and refined essentials" defaultDepartment="men" />}
                />
                <Route
                  path="/women"
                  element={<ShopPage title="Women's Fashion" subtitle="Mulberry silk, cashmere, and modern silhouettes" defaultDepartment="women" />}
                />
                <Route
                  path="/kids"
                  element={<ShopPage title="Kids' Fashion" subtitle="Heritage knits and organic cotton" defaultDepartment="kids" />}
                />
                <Route
                  path="/new-arrivals"
                  element={<ShopPage title="New Arrivals" subtitle="Fresh from our seasonal atelier" onlyNewArrivals />}
                />
                <Route
                  path="/trending"
                  element={<ShopPage title="Trending Collections" subtitle="Most coveted pieces this season" onlyTrending />}
                />
                <Route path="/product/:id" element={<ProductDetailsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<AuthPage />} />

                <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
                <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
                <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
                <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
                <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboardPage /></ProtectedRoute>} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </HashRouter>
  );
}

export default App;
