const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  watchlist: [{ type: String }],
  balance: { type: Number, default: 100000 }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
