import express from 'express'
import cors from "cors"
import cookieParser from 'cookie-parser'

const app = express();

// app.use(cors({
//     origin: process.env.CORS_ORIGIN, //"http://localhost:5173"
//     credentials: true
// }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("Api is working.")
});


// import router
import userRouter from "./routes/user.routes.js"

// Route decleration
app.use("/api/v1/users", userRouter)

export default app