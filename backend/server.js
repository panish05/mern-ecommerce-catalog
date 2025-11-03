const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const cors = require('cors')
const app = express();
const userRoutes = require('./routes/userRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/wishlist', wishlistRoutes);

mongoose.connect('mongodb://localhost:27017/e-commerce-db')
.then( () => console.log('MongoDB connected successfully.'))
.catch( (err) => console.log('MongoDB connection error:', err));

app.get('/', (req, res) => {
    res.send('<h1>Welcome to our E-commerce platform</h1>');
});

app.get('/api/products', async(req, res) => {
    try {
        const filter = {};

        if(req.query.search) {
            filter.name = {
                $regex: req.query.search,
                $options: 'i' //'i' for case insensitive
            };
        }

        const products = await Product.find(filter);
        res.status(200).json(products);
    }catch(error) {
        res.status(500).json({message:'Error fetching products'});
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(!product) {
            return res.status(404).json({message: 'Product not found.'});
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: 'Error fetching product'});
    }
});

app.post('/api/products', async(req, res) => {
    try {
        const newProduct = new Product( {
            name: req.body.name,
            price: req.body.price,
            description: req.body.description,
            rating: req.body.rating,
            specifications: req.body.specifications
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({message: 'Error creating product'});
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});