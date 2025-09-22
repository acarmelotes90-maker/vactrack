const mongoose = require('mongoose');
const VaccineSchema = new mongoose.Schema({
  name: String,
  manufacturer: String,
  doses_required: Number
});
module.exports = mongoose.model('Vaccine', VaccineSchema);