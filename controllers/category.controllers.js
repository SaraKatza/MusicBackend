import express from "express";
import { Category } from "../models/category.models.js";






//הוספת קטגוריה חדשה מיועד למנהל
export async function AddCategory( req, res,next) 
 {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).send(category);
  } catch (err) {
    res.status(400).send({ error: err.message }); 
  }
 }



//קבלת כל הקטגוריות מיועד לכולם לבחירת קטגוריה רצויה
export async function GetCategory( req, res) {
  try {
    const categories = await Category.find();
    res.status(200).send(categories); 
  } catch (err) {
    res.status(500).send({ error: 'Server error' }); 
  }
}

//עדכון מלא של הקטגוריה כגון שינוי שמה מיועד למנהל
export async function UpdateCategory( req, res,next) {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!category) {
      return res.status(404).send({ error: 'Category not found' });
    }
    res.status(200).send(category);
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
}
//מחיקת קטגוריה לפי id מיועד למנהל
export async function DeleteCategory( req, res,next) {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).send({ error: 'Category not found' });
    }
    res.status(204).send(); 
  } catch (err) {
    res.status(500).send({ error: 'Server error' });
  }
}


