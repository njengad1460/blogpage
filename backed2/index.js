const express = require ('express')
const app = express()
const mongoose = require('mongoose')
const dotenv = require('dotenv');
const cors = require ('cors');
const multer = require('multer')

app.use(cors())
const corsOptions = {
    origin: '*',
    Credential: true,
};

app.use(cors(corsOptions));

const ConnectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log ("database connection established")
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}

dotenv.config()
app.use(express.json)


app.listen(process.env.PORT,() =>{
    ConnectDB()
    console.log("app running on port"+ process.env.PORT)
})

module.exports = ConnectDB;