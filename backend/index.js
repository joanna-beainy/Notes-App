import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./Routes/usersRoutes.js";
import notesRoutes from "./Routes/notesRoutes.js";
import historyRoutes from "./Routes/historyRoutes.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const frontend_origin = "http://localhost:5173"
app.use(cors({
    origin: frontend_origin
}))

const PORT = process.env.PORT || 3000;

if(process.env.MONGO_URI){
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("Connected to MongoDB")
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    }).catch((err) => {
        console.log("MongoDb connection error", err)
    })
}

app.use("/auth", userRoutes)

app.use("/notes", notesRoutes)
app.use("/history", historyRoutes)
