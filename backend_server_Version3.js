const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const Vaccine = require('./models/Vaccine');
const VaccinationEvent = require('./models/VaccinationEvent');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/vaccination_tracker');

// User endpoints
app.post('/api/users', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// Get all users
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Vaccine endpoints
app.post('/api/vaccines', async (req, res) => {
  const vaccine = new Vaccine(req.body);
  await vaccine.save();
  res.json(vaccine);
});

// Get all vaccines
app.get('/api/vaccines', async (req, res) => {
  const vaccines = await Vaccine.find();
  res.json(vaccines);
});

// Vaccination event endpoints
app.post('/api/vaccinations', async (req, res) => {
  const event = new VaccinationEvent(req.body);
  await event.save();
  res.json(event);
});

// Get vaccination events for a user
app.get('/api/vaccinations/:userId', async (req, res) => {
  const events = await VaccinationEvent.find({ user: req.params.userId }).populate('vaccine');
  res.json(events);
});

app.listen(4000, () => console.log('Server running on port 4000'));