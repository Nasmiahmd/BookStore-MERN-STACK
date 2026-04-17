import express, { json, request, response } from 'express';
import { PORT, mongoDBURL } from './config.js';
import mongoose, { Mongoose } from 'mongoose';
import { Book } from './model/bookModel.js';
import booksRoute from './routes/booksRoute.js';

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

const app = express();

// Middleware for parsing request body
app.use(express.json());

app.get('/', (request, response)=>{
    // console.log(request);
    return response.status(200).send("Welcome to MERN Stack Project")
})

app.use('/books', booksRoute);

mongoose.connect(mongoDBURL)
.then(()=>{
    console.log('APP Connected to Databases');
    app.listen(PORT, ()=>{
        console.log(`App is listening to PORT ${PORT}`);
    })
}).catch((err) =>{
    console.log(err)
})