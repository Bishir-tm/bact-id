const mongoose = require('mongoose');

const bacteriaSchema = new mongoose.Schema({
  name: String,
  image: String,
  description: String,
  features: [String],
  economic_medical_importance: String,
  disease_caused: String,
  host_name: String,
  mode_of_transmission: String
});

const Bacteria = mongoose.model('Bacteria', bacteriaSchema);

module.exports = Bacteria;
