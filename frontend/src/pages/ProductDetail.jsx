// src/pages/product/ProductDetail.jsx

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

const ProductDetail = () => {
  const { id } = useParams(); // 🔑 Extract product ID from URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { isAuthenticated, user } = useAuth();
  const { addItem, isInCart, getItemQuantity } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productService.getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to load product');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) addItem(product, 1);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12 text-red-600">
        {error || 'Product not found'}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
      
      <p className="text-gray-700 mb-4">{product.description || 'No description provided.'}</p>

      {product.category && (
        <span className="inline-block bg-gray-100 text-gray-800 text-sm px-2 py-1 rounded-full mb-4">
          Category: {product.category}
        </span>
      )}

      <div className="text-2xl font-bold text-blue-600 mb-4">
        ${product.price.toFixed(2)}
      </div>

      <div className="text-sm text-gray-500 mb-6">
        Created by: {product.createdBy?.name || 'Unknown'}
      </div>

      {isAuthenticated && user?.role === 'customer' && (
        <button
          onClick={handleAddToCart}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 space-x-2"
        >
          <ShoppingCartIcon className="h-5 w-5" />
          <span>
            {isInCart(product._id)
              ? `In Cart (${getItemQuantity(product._id)})`
              : 'Add to Cart'}
          </span>
        </button>
      )}
    </div>
  );
};

export default ProductDetail;
