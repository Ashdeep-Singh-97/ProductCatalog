import Order from "../model/Order.js";
import Product from "../model/Product.js";
import { validationResult } from "express-validator";

class OrderController {
  // POST /orders - Customer only (create order)
  async createOrder(req, res) {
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

      const { products } = req.body;
      
      // Validate products exist and calculate total
      let totalAmount = 0;
      const validatedProducts = [];

      for (const item of products) {
        const product = await Product.findById(item.productId);
        if (!product) {
          return res.status(404).json({
            success: false,
            message: `Product with ID ${item.productId} not found`
          });
        }
        
        const quantity = item.quantity || 1;
        totalAmount += product.price * quantity;
        
        validatedProducts.push({
          productId: product._id,
          quantity: quantity
        });
      }

      const order = await Order.create({
        user: req.user._id,
        products: validatedProducts,
        totalAmount,
        status: "pending"
      });

      const populatedOrder = await Order.findById(order._id)
        .populate('user', 'name email')
        .populate('products.productId', 'name price');

      res.status(201).json({
        success: true,
        message: "Order created successfully",
        data: populatedOrder
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create order",
        error: error.message
      });
    }
  }

  // GET /orders - Admin sees all, Customer sees their own
  async getOrders(req, res) {
    try {
      let query = {};
      
      // If user is not admin, only show their orders
      if (req.user.role !== 'admin') {
        query.user = req.user._id;
      }

      const orders = await Order.find(query)
        .populate('user', 'name email')
        .populate('products.productId', 'name price category')
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        count: orders.length,
        data: orders
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch orders",
        error: error.message
      });
    }
  }

  // GET /orders/:id - Get single order (admin sees all, customer sees only their own)
  async getOrderById(req, res) {
    try {
      let query = { _id: req.params.id };
      
      // If user is not admin, only allow access to their own orders
      if (req.user.role !== 'admin') {
        query.user = req.user._id;
      }

      const order = await Order.findOne(query)
        .populate('user', 'name email')
        .populate('products.productId', 'name price category');

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found or you don't have permission to view it"
        });
      }

      res.json({
        success: true,
        data: order
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch order",
        error: error.message
      });
    }
  }

  // PUT /orders/:id/status - Admin only (update order status)
  async updateOrderStatus(req, res) {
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

      const { status } = req.body;
      
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
      )
        .populate('user', 'name email')
        .populate('products.productId', 'name price');

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found"
        });
      }

      res.json({
        success: true,
        message: "Order status updated successfully",
        data: order
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update order status",
        error: error.message
      });
    }
  }

  // DELETE /orders/:id - Customer can cancel their pending orders, Admin can delete any
  async cancelOrder(req, res) {
    try {
      let query = { _id: req.params.id };
      
      // If user is not admin, only allow cancelling their own pending orders
      if (req.user.role !== 'admin') {
        query.user = req.user._id;
        query.status = 'pending';
      }

      const order = await Order.findOne(query);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found or cannot be cancelled"
        });
      }

      // Update status to cancelled instead of deleting
      order.status = 'cancelled';
      await order.save();

      res.json({
        success: true,
        message: "Order cancelled successfully",
        data: order
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to cancel order",
        error: error.message
      });
    }
  }
}

export default OrderController;