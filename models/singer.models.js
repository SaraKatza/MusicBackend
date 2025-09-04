
import Joi from "joi";
import bcrypt from "bcryptjs";
import { Schema, model } from "mongoose";

const singerSchema = new Schema({
  name: { type: String },
  password: { type: String },
  img: { type: String},
  countFavorite: { type: Number, default: 0 },
  sumCountDownloadAll: { type: Number, default: 0 },
});
//===========הצפנת סיסמה ============

// singerSchema.pre('save', async function(next) {
//   if (!this.isModified('password')) return next();
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();ש
// });

// singerSchema.methods.comparePassword = async function(candidatePassword) {
//   return await bcrypt.compare(candidatePassword, this.password);
// };

export const Singer = model('Singers', singerSchema);

export const singerValidator = Joi.object({
  name: Joi.string().required(),
  password: Joi.string().min(6).required(),
  img: Joi.string().uri().required(),
  countFavorite: Joi.number().integer().min(0),
  sumCountDownloadAll: Joi.number().integer().min(0)
});