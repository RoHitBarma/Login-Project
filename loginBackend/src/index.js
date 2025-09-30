import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});

//connect databse and it will return a promise 
connectDB()
.then(() => {
    app.on("err", (err) => {
        console.log("ERR: ", err)
        throw err
    })
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at PORT: ${process.env.PORT}`)
    })
})
.catch((error) => {
    console.log("Server connection failed: ", error)
})

