import { useState, useEffect } from "react";
import ProductList from "../components/ProductList";
import axios from 'axios';

const HomePage = () => {
    const [products, setProducts] =  useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const getInitialProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            setProducts(res.data);
        } catch (error) {
            console.error('Error fetching initial products:', error);
        }
        };

        getInitialProducts();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const url = `http://localhost:5000/api/products?search=${searchTerm}`;
            const res = await axios.get(url);
            setProducts(res.data);
        } catch (error) {
            console.error('Error searching products:', error);
        }
    };

    return (
        <div>
            <h1>E-commerce product Catalog</h1>

            <form onSubmit={handleSearch} className="search_form">
                <input 
                    type="text"
                    placeholder="Search for products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <button type="submit" className="search-button">Search</button>
            </form>
            <ProductList products={products}/>
        </div>
    );
};

export default HomePage;