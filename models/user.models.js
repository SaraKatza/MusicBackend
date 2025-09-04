import Joi from "joi";
import bcrypt from "bcryptjs";
import { Schema,model } from "mongoose";

const userSchema= new Schema({
    name:{type: String},
    password:{type: String},
    email:{type: String, unique:true, lowercase:true, trim:true},
    role: { type: String, enum: ['admin', 'singer', 'user'], default: 'user' }
});

//===========הצפנת סיסמה ============

// userSchema.pre('save', async function(next) {
//   if (!this.isModified('password')) return next();
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });


// userSchema.methods.comparePassword = async function(candidatePassword) {
//   return await bcrypt.compare(candidatePassword, this.password);
// };

export const User = model('Users', userSchema);

export const userValidator = Joi.object({
  name: Joi.string().required(),
  password: Joi.string().min(6).required(),
  email: Joi.string().email().required(),
  role: Joi.string().valid('admin', 'singer', 'user').default('user')
});