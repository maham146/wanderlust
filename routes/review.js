const express = require('express')
const router = express.Router({ mergeParams: true })
const mongoose = require('mongoose')
const path = require('path')
const Listing = require('../models/listing.js')
const Review = require('../models/review.js')
const methodOverride  = require('method-override')
const ejsMate = require('ejs-mate')
const wrapAsync = require('../utils/wrapAsync.js')
const ExpressError = require('../utils/ExpressError.js')
const {listingSchema,reviewSchema}= require('../schema.js')
const {validateReview,isLoggedIn, isReviewAuthor} = require('../middleware.js')


const  reviewController = require('../controllers/reviews.js')




   
router.post('/',
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview))

//Delete review Route 
router.delete('/:reviewId',
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview))


module.exports = router;
