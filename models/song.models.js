import Joi from "joi";
import { Schema, model } from "mongoose";

const songSchema = new Schema({
  name: { type: String},
  idSinger: { type: Schema.Types.ObjectId, ref: 'Singers' },
  creationDate: { type: Date, default: Date.now, required: true },
  countDownload: { type: Number, default: 0 },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
  urlSong: { type: String},
  urlImg: { type: String},
});

export const Song = model('Songs', songSchema);


export const songValidator = Joi.object({
  name: Joi.string().required(),
  idSinger: Joi.string().required(), 
  creationDate: Joi.date(),
  countDownload: Joi.number().integer().min(0),
  categoryId: Joi.string().required(),
  urlSong: Joi.string().uri().required(),
  urlImg: Joi.string().uri().required(),
});