const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://localhost:27017/GoStay";

main().then(() => {
    console.log("connected to DB");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(mongo_url); 
}

const initDB = async () => {
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({...obj,
        owner: '699df333c1f0d3df074be382',
    }));
    await Listing.insertMany(initdata.data);
    console.log("data was initialized");
}

initDB();
