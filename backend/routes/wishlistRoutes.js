const express = require('express');
const router = express.Router();
const User = require('../models/User');
const {protect} = require('../middleware/authMiddleware');

router.post('/:productId', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const productId = req.params.productId;

        if(user.wishlist.includes(productId)) {
            return res.status(400).json({message: 'Product already in wishlist'});
        }

        user.wishlist.push(productId);
        await user.save();
        res.json(user.wishlist);
    } catch (error) {
        res.status(500).json({message: 'Server error'});
    }
});

router.get('/', protect, async (req,res) => {
    try {
        const user = await User.findById(req.user.id).populate('wishlist');
        res.json(user.wishlist);
    } catch (error) {
        res.status(500).json({message: 'Server error'});
    }
});

router.delete('/:productId', protect, async(req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const productId = req.params.productId;

        user.wishlist.pull(productId);

        await user.save();
        res.json(user.wishlist);
    } catch (error) {
        res.status(500).json({message: 'Server error' });
    }
});

module.exports = router;