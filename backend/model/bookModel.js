import mongoose, { Mongoose } from "mongoose";

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            require: true
        },
        auther: {
            type: String,
            require: true
        },
        publishYear: {
            type: Number,
            require: true
        },
    },
    {
        timestamps: true
    }
)

export const Book = mongoose.model('Book', bookSchema);