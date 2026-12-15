const express = require("express");
const router = express.Router();

const {
    addToCart,
    getCart,
    updateCart,
    deleteCart
} = require("../controllers/cartController");

// Add product to cart
router.post("/", addToCart);

// Get user's cart
router.get("/:userName", getCart);

// Update cart item
router.put("/:id", updateCart);

// Delete cart item
router.delete("/:id", deleteCart);

module.exports = router;