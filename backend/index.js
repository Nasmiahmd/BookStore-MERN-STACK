import express, { json, request, response } from 'express';
import { PORT, mongoDBURL } from './config.js';
import mongoose, { Mongoose } from 'mongoose';
import { Book } from './model/bookModel.js';

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

const app = express();

// Middleware for parsing request body
app.use(express.json());

app.get('/', (request, response)=>{
    // console.log(request);
    return response.status(234).send("Welcome to MERN Stack Project")
})


// Route for save New Book
app.post('/book', async(request, response) => {
    try{
        if(!request.body.title || !request.body.author || !request.body.publishYear){
            return response.status(404).send({message: "Send all required fields: title, author, publishYear"})
        }
        const newBook = {
            title: request.body.title,
            author: request.body.author,
            publishYear: request.body.publishYear
        }

        const book = await Book.create(newBook);
        return response.status(201).send(book)
    }catch(error){
        console.log(error.message)
        response.status(500).send({message: error.message});
    }
})

// Route for get all Books from databases
app.get('/books', async(request, response) => {
    try{
        const books = await Book.find();
        return response.status(200).json({
            count: books.length,
            data: books
        });
    }catch(error){
        console.log(error.message);
        response.status(404).send({message: error.message})
    }
})

// Route for get Book by id from databases
app.get('/book/:id', async(request, response) => {
    try{
        const { id } = request.params;

        const books = await Book.findById(id);
        return response.status(200).send(books);
    }catch(error){
        console.log(error.message);
        response.status(404).send({message: error.message})
    }
})


// Route for update Book by id
app.put('/book/:id', async(request, response) => {
    try{
        if(!request.body.title || !request.body.author || !request.body.publishYear){
            return response.status(404).send({message: "Send all required fields: title, author, publishYear"})
        }
        const { id } = request.params;

        const result = await Book.findByIdAndUpdate (id, request.body);

        if(!result){
            return response.status(404).send({message: "Book Not Found"});
        }

        return response.status(200).send({message: "Book Updated Successfully"});

    }catch(error){
        console.log(error.message);
        response.status(500).send({message: error.message})
    }
})

// Route for delete a Book
app.delete('/book/:id', async(request, response)=>{
    try{
        const { id } = request.params;

        const result = await Book.findByIdAndDelete(id);

        if(!result){
            return response.status(404).json({message: "Book not Found"})
        }

        return response.status(200).send({message: "Successfully Deleted"})
    }catch(error){
        console.log(error.message)
        return response.status(500).send(error.message)
    }
})

mongoose.connect(mongoDBURL)
.then(()=>{
    console.log('APP Connected to Databases');
    app.listen(PORT, ()=>{
        console.log(`App is listening to PORT ${PORT}`);
    })
}).catch((err) =>{
    console.log(err)
})