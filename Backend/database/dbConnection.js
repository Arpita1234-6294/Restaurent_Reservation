import mongoose from "mongoose";

export const dbConnection = ()=>{
    mongoose.connect(process.env.MONGO_URL,{
        dbName: "Restaurentmern",
    })
    .then(()=>{
        console.log("Connected to Database Successful!")
    })
    .catch((err)=>{
        console.log(`Some Error occured in Connection! ${err}`)
    })
}