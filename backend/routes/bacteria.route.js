const express = require('express')
const router = express.Router()
const Bacteria = require('../models/Bacteria.model'); 
const bacteriaController = require('../controllers/bacteria.controller')

// Get all bacteria
router.get('/', bacteriaController.getAllBacteria)   
// Get one bacteria by name 
router.get('/name/:name', bacteriaController.getBacteriaByName)   
// Get one bacteria by id
router.get('/id/:id', bacteriaController.getBacteriaById)   
   
module.exports = router