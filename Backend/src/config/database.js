const mongoose = require("mongoose")


async function connectToDB() {

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not set. Add it to your environment variables.")
    }

    await mongoose.connect(process.env.MONGO_URI)

    console.log("Connected to Database")
}

module.exports = connectToDB
