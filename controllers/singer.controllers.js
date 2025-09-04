import express from "express";
import { Singer } from "../models/singer.models.js";
const router = express.Router();

//שליפת כל הזמרים עם שם ותמונה בלבד-ניתן לצפיה לכולם
router.get('/',async (req,res)=>{
    try{
        const singer = await Singer.find({},'name img');
        res.status(200).send(singer);
    }
    catch(err){
        res.status(500).send({error: err.message});
    }
});
//שליפת זמר צפציפי לפי איידי כולל כל פרטיו ניתן לצפייה לזמר הזה
router.post('/:id',async (req,res)=>{
    try{
        //  כאן צריך לבדוק הרשאות האם זה הזמר הזה או שהוא מנהל ובכל מקרה אחר לא לתת להכנס 
        const singer = await Singer.findById(req.params.id);
        if(!singer)
            return res.status(404).send({error:"singer not found"});
        res.status(200).send(singer);
    }
    catch(err){
        res.status(500).send({error: err.message});
    }
});
//עדכון חלקי של המידע על הזמר כלומר שינוי תמונה וכדומה מיועד לזמר עצמו בעל אותו id 
router.patch('/:id',async (req,res)=>{
    try{
        //כאן צריך לבדוק הרשאות האם זה הזמר הזה  ובכל מקרה אחר לא לתת לעדכן
        const singer = await Singer.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
        if(!singer)
            return res.status(404).send({error:"singer not found"});
        res.status(200).send(singer);
    }  
    catch(err){
        res.status(400).send({error: err.message});
    }   
});

//מחיקת זמר ספציפי מיועד למנהל כאשר יש זמר שאינו תואם לתנאי האתר
router.delete("/:id", async (req, res) => {
  try {
    const singer = await Singer.findByIdAndDelete(req.params.id);   
    if (!singer) 
        return res.status(404).send({ error: "Singer not found" });
    res.status(204).send(); 
    } catch (err) {
     res.status(500).send({ error: err.message });
  }
});
export default router;