// const express = require('express');
import express from 'express';
import config from './config/index.js';
import morgan from 'morgan';

const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies

const PORT = config.PORT;

//Loging middleware
app.use(morgan('dev'));

//Method:GET=> Routing: Client request to server::http://localhost:3000/
app.get('/', (req, res) => {
    // return res.send('API is working with Express');
    return res.status(200).json({ message: 'API is working with Express' });
})

//Method:POST=> Routing: Client request to server::http://localhost:3000/
app.post('/', (req, res) => {
    console.log('Received data:', req.body);
    console.log('Name:', req.body.name);
    console.log('Laser ID:', req.body.laser_id);

    return res.status(201).json({
        message: 'Data received successfully',
        data: req.body
    });
})

app.listen(PORT, () => {
    return console.log(`Server is running on port ${PORT}`);
})

