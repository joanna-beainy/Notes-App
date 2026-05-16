import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
    },
    category: {
        type: String,
    },
    priority: {
        type: Number,
    },
    // Owner references the user who created the note or owns the note 
    // this enables use to Note.find({ owner: userID })
    // each user only sees their notes
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    
}, 
{timestamps: true}
);

export default mongoose.model("Note", noteSchema);