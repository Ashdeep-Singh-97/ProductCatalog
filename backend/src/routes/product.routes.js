import express from "express";
import ProductController from "../controller/ProductController.js";
import { protect } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorizeRoles.js";
import { body } from "express-validator";

const router = express.Router();
const productController = new ProductController();

// Validation middleware for product creation/update
const productValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Product name must be between 2 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  body('price')
    .isNumeric()
    .withMessage('Price must be a number')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Category must not exceed 50 characters')
];

// Public routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

// Admin only routes
router.post("/", 
  protect, 
  authorizeRoles("admin"), 
  productValidation, 
  productController.createProduct
);

router.put("/:id", 
  protect, 
  authorizeRoles("admin"), 
  productValidation, 
  productController.updateProduct
);

router.delete("/:id", 
  protect, 
  authorizeRoles("admin"), 
  productController.deleteProduct
);

export default router;