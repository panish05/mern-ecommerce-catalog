import { useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const WishlistButton = ({productId}) => {
    const {isAuthenticated} = useContext(AuthContext);

    const addToWishlist = async () => {
        if(!isAuthenticated) {
            alert('Please log in to add items to your wishlist.');
            return;
        }

        try {
            const token = localStorage.getItem('token');

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            };

            const res = await axios.post(
                `http://localhost:5000/api/wishlist/${productId}`,
                {},
                config
            );

            console.log('Wishlist updated:', res.data);
            alert('Product added to wishlist!');
        } catch (err) {
            console.error(err.response ? err.response.data : err.message);
            alert(err.response ? err.response.data.message : 'Error adding to wishlist');
        }
    };

    return (
        <button onClick={addToWishlist} className='wishlist-btn'>
            ❤️ Add to wishlist
        </button>
    );
};

export default WishlistButton;