const mongoose = require('mongoose');
const VaccinationEventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vaccine: { type: mongoose.Schema.Types.ObjectId, ref: 'Vaccine' },
  date: Date,
  dose_number: Number,
  notes: String
});
module.exports = mongoose.model('VaccinationEvent', VaccinationEventSchema);