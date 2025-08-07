import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { 
  ShoppingCartIcon, 
  UserIcon, 
  Bars3Icon, 
  XMarkIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="text-xl font-bold text-gray-800 hover:text-blue-600"
              onClick={closeMenu}
            >
              Product Catalog
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/products" 
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Products
            </Link>
            
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' ? (
                  <Link 
                    to="/admin/dashboard" 
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <>
                    <Link 
                      to="/cart" 
                      className="relative text-gray-600 hover:text-blue-600 transition-colors flex items-center"
                    >
                      <ShoppingCartIcon className="h-6 w-6" />
                      {itemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {itemCount}
                        </span>
                      )}
                    </Link>
                    <Link 
                      to="/orders" 
                      className="text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      My Orders
                    </Link>
                  </>
                )}
                
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">
                    Hello, {user?.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 transition-colors flex items-center space-x-1"
                  >
                    <ArrowRightIcon className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                to="/products" 
                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                onClick={closeMenu}
              >
                Products
              </Link>
              
              {isAuthenticated ? (
                <>
                  {user?.role === 'admin' ? (
                    <Link 
                      to="/admin/dashboard" 
                      className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                      onClick={closeMenu}
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link 
                        to="/cart" 
                        className="px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors flex items-center"
                        onClick={closeMenu}
                      >
                        <ShoppingCartIcon className="h-5 w-5 mr-2" />
                        Cart ({itemCount})
                      </Link>
                      <Link 
                        to="/orders" 
                        className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                        onClick={closeMenu}
                      >
                        My Orders
                      </Link>
                    </>
                  )}
                  
                  <div className="px-3 py-2 text-gray-600">
                    Hello, {user?.name}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="block px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    onClick={closeMenu}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;