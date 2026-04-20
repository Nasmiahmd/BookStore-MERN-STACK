import express from 'express';
import { Book } from '../model/bookModel.js';

const router = express.Router();

// Route for save New Book
router.post('/', async (request, response) => {
    try {
        if (!request.body.title || !request.body.author || !request.body.publishYear) {
            return response.status(404).send({ message: "Send all required fields: title, author, publishYear" })
        }
        const newBook = {
            title: request.body.title,
            author: request.body.author,
            publishYear: request.body.publishYear
        }

        const book = await Book.create(newBook);
        return response.status(201).send(book)
    } catch (error) {
        console.log(error.message)
        response.status(500).send({ message: error.message });
    }
})

// Route for get all Books from databases
router.get('/', async (request, response) => {
    try {
        const books = await Book.find();
        return response.status(200).json({
            count: books.length,
            data: books
        });
    } catch (error) {
        console.log(error.message);
        response.status(404).send({ message: error.message })
    }
})

// Route for get Book by id from databases
router.get('/:id', async (request, response) => {
    try {
        const { id } = request.params;

        const books = await Book.findById(id);
        return response.status(200).json({ data: book });
    } catch (error) {
        console.log(error.message);
        response.status(404).send({ message: error.message })
    }
})


// Route for update Book by id
router.put('/:id', async (request, response) => {
    try {
        if (!request.body.title || !request.body.author || !request.body.publishYear) {
            return response.status(404).send({ message: "Send all required fields: title, author, publishYear" })
        }
        const { id } = request.params;

        const result = await Book.findByIdAndUpdate(id, request.body);

        if (!result) {
            return response.status(404).send({ message: "Book Not Found" });
        }

        return response.status(200).send({ message: "Book Updated Successfully" });

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message })
    }
})

// Route for delete a Book
router.delete('/:id', async (request, response) => {
    try {
        const { id } = request.params;

        const result = await Book.findByIdAndDelete(id);

        if (!result) {
            return response.status(404).json({ message: "Book not Found" })
        }

        return response.status(200).send({ message: "Successfully Deleted" })
    } catch (error) {
        console.log(error.message)
        return response.status(500).send(error.message)
    }
})

export default router; 