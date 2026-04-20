import express, { json, request, response } from 'express';
import { PORT, mongoDBURL } from './config.js';
import mongoose, { Mongoose } from 'mongoose';
import { Book } from './model/bookModel.js';
import booksRoute from './routes/booksRoute.js';
import cors from 'cors';

// import dns from "node:dns/promises";
// dns.setServers(["1.1.1.1"]);

const app = express();

// Middleware for parsing request body
app.use(express.json());

// Middleware for handling CROS Polley
// Option 1: Allow All Origins with default of cors(*)
app.use(cors());
// Option 2: Allow custom Origins
// app.use(cors({
//     origin: 'http://localhost:5555',
//     method: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders:['Content-Type']
// }))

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