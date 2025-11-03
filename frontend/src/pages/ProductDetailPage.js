import {useState, useEffect} from 'react';
import { useParams } from 'react-router-dom';

const ProductDetailPage = () => {
    const {id} = useParams();

    console.log('ID from URL:', id);

    const [product,setProduct] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);

    useEffect( () => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${id}`);
                if(!response.ok) {
                    throw new Error('Product not found');
                }

                const data = await response.json();
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if(loading) {
        return <div>Loading...</div>;
    }

    if(error) {
        return <div>Error: {error}</div>
    }

    return (
        <div className='product-detail-container'>
            <h1>{product.name}</h1>
            <div className='product-detail-content'>
                <p className='price'>&#8377;{product.price}</p>
                <p className='description'>{product.description}</p>
                <div className='specs'>
                    <h3>Specifications:</h3>
                    <p>{product.specifications}</p>
                </div>
                <div className='rating'>
                    <p>Rating: {product.rating} / 5</p>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;