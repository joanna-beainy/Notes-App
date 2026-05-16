import express from "express";
import { auth } from "../Middleware/auth.js";
import {listHistory} from "../Controllers/historyontroller.js";

const router = express.Router();

router.get("/", auth, listHistory);


export default router;