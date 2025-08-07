import express from "express";
import OrderController from "../controller/OrderController.js";
import { protect } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorizeRoles.js";
import { body } from "express-validator";

const router = express.Router();
const orderController = new OrderController();

// Validation middleware for order creation
const orderValidation = [
  body('products')
    .isArray({ min: 1 })
    .withMessage('Products array is required and must contain at least one item'),
  body('products.*.productId')
    .isMongoId()
    .withMessage('Valid product ID is required'),
  body('products.*.quantity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer')
];

// Validation middleware for order status update
const statusValidation = [
  body('status')
    .isIn(['pending', 'shipped', 'cancelled'])
    .withMessage('Status must be one of: pending, shipped, cancelled')
];

// All routes require authentication
router.use(protect);

// Customer and Admin routes
router.post("/", 
  authorizeRoles("customer", "admin"), 
  orderValidation, 
  orderController.createOrder
);

router.get("/", 
  authorizeRoles("customer", "admin"), 
  orderController.getOrders
);

router.get("/:id", 
  authorizeRoles("customer", "admin"), 
  orderController.getOrderById
);

// Admin only routes
router.put("/:id/status", 
  authorizeRoles("admin"), 
  statusValidation, 
  orderController.updateOrderStatus
);

// Customer can cancel their own orders, Admin can cancel any
router.delete("/:id", 
  authorizeRoles("customer", "admin"), 
  orderController.cancelOrder
);

export default router;