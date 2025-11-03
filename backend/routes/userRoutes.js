const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {protect} = require('../middleware/authMiddleware');

router.post('/register', async (req, res) => {
    const {name, email, password} = req.body;

    try {
        let user = await User.findOne({email});
        if (user) {
            return res.status(400).json({message: 'User already exists'});
        }

        user = new User({
            name,
            email,
            password,
        });

        await user.save();

        res.status(201).json({message: 'User registered successfully'});
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
});

router.post('/login', async (req, res) => {
    const {email, password} = req.body;

    try {
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const payload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            payload, 
            'yourSecretKey',
            {expiresIn: 3600},
            (err, token) => {
                if (err) throw err;
                res.json({token});
            }
        );
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
});

router.get('/profile', protect, async (req,res) => {
    try {
        res.json(req.user);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;