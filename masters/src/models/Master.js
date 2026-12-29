import mongoose from "mongoose"

const masterSchema = new mongoose.Schema({
    name: String,
    city: String,
    priceFrom: {
        type: Number,
        min: 0,
        required: true
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    images: [String],
    description: String,
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
})

export default mongoose.model("Master", masterSchema)
