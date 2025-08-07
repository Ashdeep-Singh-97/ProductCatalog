import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBagIcon, 
  UserGroupIcon, 
  CogIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: ShoppingBagIcon,
      title: 'Browse Products',
      description: 'Discover a wide variety of products in our catalog',
      link: '/products',
      linkText: 'View Products'
    },
    {
      icon: UserGroupIcon,
      title: 'Customer Experience',
      description: 'Easy shopping cart and order management for customers',
      link: isAuthenticated ? (user?.role === 'customer' ? '/cart' : '/products') : '/register',
      linkText: isAuthenticated ? (user?.role === 'customer' ? 'View Cart' : 'Browse Products') : 'Get Started'
    },
    {
      icon: CogIcon,
      title: 'Admin Management',
      description: 'Complete product and order management for administrators',
      link: isAuthenticated && user?.role === 'admin' ? '/admin/dashboard' : '/login',
      linkText: isAuthenticated && user?.role === 'admin' ? 'Admin Dashboard' : 'Admin Login'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-6 rounded-lg mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Product Catalog
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            A modern full-stack e-commerce solution with role-based access control
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Browse Products</span>
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            {!isAuthenticated && (
              <Link
                to="/register"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Welcome Message for Authenticated Users */}
      {isAuthenticated && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-green-800 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-green-700">
            You are logged in as {user?.role === 'admin' ? 'an Administrator' : 'a Customer'}.
            {user?.role === 'admin' 
              ? ' You can manage products and view all orders.' 
              : ' You can browse products and manage your orders.'
            }
          </p>
        </div>
      )}

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => (
          <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <feature.icon className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {feature.title}
            </h3>
            <p className="text-gray-600 mb-6">
              {feature.description}
            </p>
            <Link
              to={feature.link}
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium space-x-1"
            >
              <span>{feature.linkText}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* Tech Stack Section */}
      <div className="bg-gray-100 p-8 rounded-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Built with Modern Technologies
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-white p-4 rounded-lg">
            <div className="font-semibold text-gray-900">Frontend</div>
            <div className="text-sm text-gray-600">React + Vite</div>
            <div className="text-sm text-gray-600">Tailwind CSS</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="font-semibold text-gray-900">Backend</div>
            <div className="text-sm text-gray-600">Node.js + Express</div>
            <div className="text-sm text-gray-600">JWT Auth</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="font-semibold text-gray-900">Database</div>
            <div className="text-sm text-gray-600">MongoDB</div>
            <div className="text-sm text-gray-600">Mongoose</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="font-semibold text-gray-900">Features</div>
            <div className="text-sm text-gray-600">Role-based Access</div>
            <div className="text-sm text-gray-600">Shopping Cart</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;