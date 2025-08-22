const Bacteria = require("../models/Bacteria.model");
const asyncHandler = require("express-async-handler");

const getAllBacteria = asyncHandler(async (req, res) => {
  try {
    // Get all bacteria from MongoDB
    const bacteria = await Bacteria.find().lean();

    // If no bacteria
    if (!bacteria.length) {
      return res.status(400).json({ message: "No data found" });
    }

    res.json(bacteria);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const getBacteriaByName = asyncHandler(async (req, res) => {
  try {
    const name = req.params.name;
    console.log(name);
    const bacteria = await Bacteria.findOne({ name }); // Search for the bacteria by name
    console.log(bacteria);
    res.json({ data: bacteria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

const getBacteriaById = asyncHandler(async (req, res) => {
  try {
    const bacteria = await Bacteria.findById(req.params.id);
    if (!bacteria) {
      return res.status(404).json({ message: "Bacteria not found" });
    }
    res.json(bacteria);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = {
  getAllBacteria,
  getBacteriaById,
  getBacteriaByName,
};
