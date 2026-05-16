import mongoose from "mongoose";
import Notes from "../Models/Note.js";
import DeletedNote from "../Models/DeletedNote.js";

export async function listNotes(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: "Invalid token/user" });

        const notes = await Notes.find({ owner: userId }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, notes });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch notes" });
    }
}

export async function getNote(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: "Invalid token/user" });

        const noteId = req.params.id;
        
        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({ error: "Invalid note id" });
        }

        const note = await Notes.findOne({ _id: noteId, owner: userId });
        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        res.status(200).json({ success: true, note });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch note" });
    }
}

export async function createNote(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: "Invalid token/user" });

        const { content, category, priority } = req.body;
        if (!content) {
            return res.status(400).json({ error: "Content is required" });
        }

        const note = new Notes({
            content,
            category,
            priority: typeof priority === "number" ? priority : 1, 
            owner: new mongoose.Types.ObjectId(userId)
        });

        const error = note.validateSync();
        if(error){
            console.log(error);
            return res.status(400).json({ error: "Failed to validate note." });
        }
        
        await note.save();
        res.status(201).json({ success: true, message: "Note created successfully", note });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to create note" });
    }
}

export async function updateNote(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: "Invalid token/user" });

        const noteId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({ error: "Invalid note id" });
        }

        const updates = req.body;

        const updatedNote = await Notes.findOneAndUpdate({ _id: noteId, owner: userId }, updates, { new: true});

        if (!updatedNote) {
            return res.status(404).json({ error: "Note not found or unauthorized" });
        }

        res.status(200).json({ success: true, message: "Note updated successfully", note: updatedNote });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to update note" });
    }
}



export async function deleteNote(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: "Invalid token/user" });

        const noteId = req.params.id;
        const deleted = await Notes.findOneAndDelete({ _id: noteId, owner: userId });

        if (!deleted) {
            return res.status(404).json({ error: "Note not found or unauthorized" });
        }

        const deletedNote = new DeletedNote({
            originalId: deleted._id,
            content: deleted.content,
            category: deleted.category,
            priority: deleted.priority,
            owner: deleted.owner,
            deletedAt: new Date()
        });
        
        
        await deletedNote.save();


        res.status(200).json({ success: true, message: "Note deleted successfully", deleteNote });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to delete note" });
    }
}
