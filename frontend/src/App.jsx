import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Layout
import Layout from './components/Layout/Layout';

// Pages
import Home from './pages/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProductList from './components/Products/ProductList';

// Components
import Cart from './components/Cart/Cart';
import Orders from './components/Orders/Orders';
import AdminDashboard from './components/Admin/AdminDashboard';

// Protected Route
import ProtectedRoute from './components/Auth/ProtectedRoute';
import ProductCreate from './components/Admin/ProductCreate';
import ProductEdit from './components/Admin/ProductEdit';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* Public Routes */}
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="products" element={<ProductList />} />
              <Route path="/products/:id" element={<ProductDetail />} />

              {/* Protected Routes - Customer */}
              <Route
                path="cart"
                element={
                  <ProtectedRoute roles={['customer']}>
                    <Cart />
                  </ProtectedRoute>
                }
              />
              <Route
                path="orders"
                element={
                  <ProtectedRoute roles={['customer', 'admin']}>
                    <Orders />
                  </ProtectedRoute>
                }
              />

              {/* Protected Routes - Admin */}
              <Route
                path="admin/dashboard"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/products/new"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <ProductCreate />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/products/:id/edit"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <ProductEdit />
                  </ProtectedRoute>
                }
              />

              {/* Catch all route */}
              <Route
                path="*"
                element={
                  <div className="text-center py-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
                    <p className="text-gray-600">The page you're looking for doesn't exist.</p>
                  </div>
                }
              />
            </Route>
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
