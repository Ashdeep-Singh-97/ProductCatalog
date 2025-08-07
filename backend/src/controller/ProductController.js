import Product from "../model/Product.js";
import { validationResult } from "express-validator";

class ProductController {
  // GET /products - Public (get all products)
  async getAllProducts(req, res) {
    try {
      const products = await Product.find()
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 });
      
      res.json({
        success: true,
        count: products.length,
        data: products
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch products",
        error: error.message
      });
    }
  }

  // GET /products/:id - Public (get single product)
  async getProductById(req, res) {
    try {
      const product = await Product.findById(req.params.id)
        .populate('createdBy', 'name email');
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch product",
        error: error.message
      });
    }
  }

  // POST /products - Admin only (create product)
  async createProduct(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array()
        });
      }

      const { name, description, price, category } = req.body;
      
      const product = await Product.create({
        name,
        description,
        price,
        category,
        createdBy: req.user._id
      });

      const populatedProduct = await Product.findById(product._id)
        .populate('createdBy', 'name email');

      res.status(201).json({
        success: true,
        message: "Product created successfully",
        data: populatedProduct
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create product",
        error: error.message
      });
    }
  }

  // PUT /products/:id - Admin only (update product)
  async updateProduct(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array()
        });
      }

      const { name, description, price, category } = req.body;
      
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        { name, description, price, category },
        { new: true, runValidators: true }
      ).populate('createdBy', 'name email');

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      res.json({
        success: true,
        message: "Product updated successfully",
        data: product
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update product",
        error: error.message
      });
    }
  }

  // DELETE /products/:id - Admin only (delete product)
  async deleteProduct(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      res.json({
        success: true,
        message: "Product deleted successfully"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to delete product",
        error: error.message
      });
    }
  }
}

export default ProductController;