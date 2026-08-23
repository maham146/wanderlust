   if (process.env.NODE_ENV != 'production') {
     require('dotenv').config();
   }
    
const mongoose = require('mongoose')
const initData = require('./data.js')
const Listing = require('../models/listing.js')
const dbUrl = process.env.ATLASDB_URL;
const seedOwnerId = process.env.SEED_OWNER_ID;

  if (!seedOwnerId) {
     console.error('SEED_OWNER_ID is not set — aborting');
     process.exit(1);
   }

main().then(()=> console.log('Connected Successfully')).
catch(err => console.log(err));

async function main() {
  await mongoose.connect(dbUrl);

}



const initDB = async ()=>{
    await Listing.deleteMany({})
   initData.data =  initData.data.map((obj) => ({...obj , owner:seedOwnerId }))
    await Listing.insertMany(initData.data)
    console.log('data was initialized')
}

initDB();