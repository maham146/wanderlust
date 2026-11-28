if(process.env.NODE_ENV != 'production'){
require('dotenv').config()
}

      
  const dbUrl = process.env.ATLASDB_URL
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const path = require('path')        
const methodOverride  = require('method-override')
const ejsMate = require('ejs-mate')
const ExpressError = require('./utils/ExpressError.js')
const flash = require('connect-flash')
const session = require('express-session')
const {MongoStore} = require('connect-mongo')

const passport = require('passport')
const LocalStrategy = require('passport-local')
const User = require('./models/user.js')





const listingRouter = require('./routes/listing.js')
const reviewRouter = require('./routes/review.js')
const userRouter = require('./routes/user.js')

app.set('views',path.join(__dirname,'views'))
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(methodOverride('_method'))
app.engine('ejs',ejsMate)
app.use(express.static(path.join(__dirname,'/public')))

const store = MongoStore.create({
  mongoUrl:dbUrl,
  crypto:{
    secret:process.env.SECRET
  },
  touchAfter:24*3600
})

store.on('error',(err)=>{
  console.log('ERROR IN MONGO SESSION STORE',err)
})

const sessionOptions ={
  store,
  secret:process.env.SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+1000*60*60*24*7,
    maxAge:1000*60*60*24*7,
    httpOnly:true
  }
}


app.use(session(sessionOptions))
app.use(flash())


app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()))

passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())

app.get('/', (req, res) => {
  res.redirect('/listings');
});


app.use((req,res,next)=>{
  res.locals.success = req.flash('success')
  res.locals.error = req.flash('error')
  res.locals.currUser = req.user;
  next()
})


main().then(()=> console.log('Connected Successfully')).
catch(err => console.log(err));

async function main() {



   await mongoose.connect(dbUrl);

}




// Express Route
app.use('/listings',listingRouter)
app.use('/listings/:id/reviews',reviewRouter)
app.use('/',userRouter)




//Page not found Route for all

app.all(/.*/,(req,res,next)=>{
  next( new  ExpressError(404,'Page not found'))
})

app.use((err,req,res,next)=>{
  console.error(err)  
  let {statusCode=500,message='Something went wrong'} = err
  res.status(statusCode).render('error.ejs',{message,statusCode})
  // res.status(statusCode).send(message)
})

if (process.env.VERCEL !== '1') {
  app.listen(3000, () => {
    console.log('Server is listening on port 3000')
  })
}

module.exports = app
