import express from "express";

import { createProduct, deleteProduct, getProducts, updateProduct } from "../controllers/product.controller.js";

const router = express.Router();

//API FOR GETTING ALL PRODUCTS
router.get("/", getProducts);
//API FOR ADDING A PRODUCT
router.post("/", createProduct);
//API FOR UPDATING A PRODUCT
router.put("/:id", updateProduct);
//API FOR DELETING A PRODUCT
router.delete("/:id", deleteProduct);

export default router