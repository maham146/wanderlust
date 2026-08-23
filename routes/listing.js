const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')
const path = require('path')
const Listing = require('../models/listing.js')
const Review = require('../models/review.js')
const methodOverride  = require('method-override')
const ejsMate = require('ejs-mate')
const wrapAsync = require('../utils/wrapAsync.js')
const ExpressError = require('../utils/ExpressError.js')
const {listingSchema,reviewSchema}= require('../schema.js')
const {isLoggedIn,isOwner,validateListing} = require('../middleware.js')


  
const listingController = require('../controllers/listings.js')
const multer  = require('multer')
const {cloudinary , storage} = require('../cloudConfig.js')
const upload = multer({storage })



router
  .route('/')
  .get(wrapAsync(listingController.index))
  .post(upload.single('listing[image]'), 
  isLoggedIn,
   validateListing,
  wrapAsync(listingController.showListing))



router.get('/new',
  isLoggedIn,
  listingController.renderNewForm)


router
  .route('/:id')
  .get(wrapAsync(listingController.createListing))
  .put(

    isLoggedIn,
  isOwner,
  upload.single('listing[image]'), 

  validateListing,
  wrapAsync(listingController.updateListing))
  .delete(
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyListing))



//New Route



//Edit Route
router.get('/:id/edit',
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm))



module.exports = router;