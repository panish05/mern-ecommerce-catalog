import React from 'react';
import { Link } from 'react-router-dom';
import WishlistButton from './WishlistButton';

const ProductList = ({products}) => {
    return (
        
        <div className='product-list'>
            {products.map(product => (
                <div key={product._id} className="product-card-container">
                    <Link to={`/products/${product._id}`} key={product._id} className="product-card">
                        <div className='card-content'>
                            <h2>{product.name}</h2>
                            <p>{product.description}</p>
                        </div>

                        <p className='card-price'>&#8377;{product.price}</p>
                    </Link>

                    <WishlistButton productId={product._id}/>
                </div>
            ))}
        </div>
    );
};

export default ProductList;