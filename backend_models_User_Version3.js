const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  date_of_birth: Date
});
module.exports = mongoose.model('User', UserSchema);