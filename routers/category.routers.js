import express from "express";
import { Category } from "../models/category.models.js";
import { AddCategory, GetCategory, UpdateCategory, DeleteCategory } from "../controllers/category.controllers.js";
import { isAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post('/',isAdmin, AddCategory);
router.get('/', GetCategory);
router.put('/:id',isAdmin, UpdateCategory);
router.delete('/:id',isAdmin, DeleteCategory);



export default router;