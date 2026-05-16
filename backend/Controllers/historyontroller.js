import mongoose from "mongoose";
import DeletedNote from "../Models/DeletedNote.js";

export async function listHistory(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: "Invalid token/user" });

        const history = await DeletedNote.find({ owner: userId }).sort({ deletedAt: -1 });
        res.status(200).json({ success: true, history });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch notes" });
    }
}
