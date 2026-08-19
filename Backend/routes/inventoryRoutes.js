import { Router } from "express";

import { getProducts, addProduct, updateQuantity } from "../controllers/inventoryController.js";

const router = Router();

router.get("/", getProducts);
router.post("/", addProduct);
router.put("/:id", updateQuantity);

export default router;