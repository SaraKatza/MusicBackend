import Joi from "joi";
import {Schema,model} from "mongoose";
const categorySchema=new Schema({
    name:{unique:true}//שם הקטגוריה הינו ייחודי
});

export const Category = model('Category',categorySchema);
export const categoryValidator = Joi.object(
  {
    name:Joi.string().required()//שם הקטגוריה הינו מחרוזת ושדה חובה
  }
);



