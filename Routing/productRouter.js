var express = require('express');
var router = express.Router();
var {
    getProductByIdAndUpdate,
    getProductByIdAndDelete,
    getProductById,
    postProduct,
    getProduct,
} = require("../Controller/productController");
var { authMiddleware, adminMiddleware } = require('./middleware/authMiddleware');

router.post("/", authMiddleware, adminMiddleware, postProduct);
router.get("/", getProduct);
router.get("/:id", getProductById);
router.put("/:id", authMiddleware, adminMiddleware, getProductByIdAndUpdate);
router.delete("/:id", authMiddleware, adminMiddleware, getProductByIdAndDelete);

module.exports = router;
