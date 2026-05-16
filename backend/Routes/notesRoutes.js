import express from "express";
import { auth } from "../Middleware/auth.js";
import {listNotes, getNote, createNote, updateNote, deleteNote,} from "../Controllers/notesController.js";

const router = express.Router();

router.get("/", auth, listNotes);
router.get("/:id", auth, getNote);
router.post("/", auth, createNote);
router.put("/:id", auth, updateNote);
router.delete("/:id", auth, deleteNote);

export default router;