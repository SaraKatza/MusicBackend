import Joi from "joi";
import { Schema, model } from "mongoose";

const fevoriteSchema = new Schema({
    userid: {type: Schema.Types.ObjectId, ref: 'User' },
    songorsinger: {type: String},
    idsongorsinger: {type: Schema.Types.ObjectId},
});

fevoriteSchema.index({ userid: 1, songorsinger: 1, idsongorsinger: 1 }, { unique: true });

export const Fevorite = model('Fevorites', fevoriteSchema);

export const fevoriteValidator = Joi.object({
  userid: Joi.string().hex().length(24).required(),
  songorsinger: Joi.string().valid("song", "singer").required(),
  idsongorsinger: Joi.string().hex().length(24).required(),
});
