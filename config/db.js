const mongoose = require("mongoose");

async function connectToDB() {
  try {
    console.log("Connecting with URI:", process.env.DB_URI); // debug
    await mongoose.connect(process.env.DB_URI);
    console.log("Connected to DB");
  } catch (error) {
    console.log("Error occurred:", error);
  }
}

module.exports = connectToDB;
