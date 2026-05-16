import mongoose from "mongoose";

const deletedNoteSchema = new mongoose.Schema({
    originalId: {
        type: String, 
        required: true
    },
    content: {
        type: String, 
        required: true
    },
    category: {
        type: String, 
    },
    priority: {
        type: Number,
        default: 1,

    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true

    },
    deletedAt: {
        type: Date, 
        default: Date.now
    }
},{timestamps: true}
)

export default mongoose.model("DeletedNote", deletedNoteSchema);