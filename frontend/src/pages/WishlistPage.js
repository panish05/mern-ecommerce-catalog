import {useState, useEffect} from 'react';
import axios from 'axios';
import {Link} from 'react-router-dom';
// import ProductList from '../components/ProductList';

const WishlistPage = () => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect( () => {
        const fetchWishlist = async () => {
            try {
                const token = localStorage.getItem('token');
                if(!token) {
                    setLoading(false);
                    return;
                }

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                };

                const res = await axios.get('http://localhost:5000/api/wishlist', config);
                setWishlistItems(res.data);
            } catch (error) {
                console.error('Error fetching wishlist', error);
            } finally {
                setLoading(false);
            }
        };

        fetchWishlist();
    }, []);

    const handleRemove = async (productId) => {
        if (!window.confirm('Are you sure you want to remove this item?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { Authorization: `Bearer ${token}`},
            };

            await axios.delete(`http://localhost:5000/api/wishlist/${productId}`, config);

            setWishlistItems(currentItems => 
                currentItems.filter(item => item._id !== productId)
            );
        } catch (error) {
            console.error('Error removing from wishlist', error);
            alert('Could not remove item from wishlist.');
        }
    };

    if (loading) {
        return <div>Loading your wishlist...</div>;
    }

    return (
        <div className='wishlist-container'>
            <h1>My Wishlist ❤️</h1>
            {wishlistItems.length > 0? (
                // <ProductList products={wishlistItems} />
                <div className='product-list'>
                    {wishlistItems.map(product => (
                        <div key={product._id} className='product-card-container'>
                            <Link to={`/products/${product._id}`} className='product-card'>
                                <div className='card-content'>
                                    <h2>{product.name}</h2>
                                    <p>{product.description}</p>
                                </div>
                                <p className='card-price'>&#8377;{product.price}</p>
                            </Link>

                            <button onClick={() => handleRemove(product._id)} className='wishlist-remove-btn'>
                                🗑️ Remove
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p>Your wishlist is empty.</p>
            )}
        </div>
    );
};

export default WishlistPage;