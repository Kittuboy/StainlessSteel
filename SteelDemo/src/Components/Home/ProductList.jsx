import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ProductList.css";
import { Helmet } from "react-helmet-async";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const handleClick = (id) => {
        navigate(`/product/${id}`);
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/product`); // ❌ remove token

                const sorted = res.data.sort(
                    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                );

                setProducts(res.data.slice(0, 4)); // sirf latest 4

            } catch (err) {
                console.error("Error fetching products:", err);
            }
        };


        fetchProducts();
    }, []);

    return (
        <div className="product-grid-wrapper">
            <Helmet>
                <title>Latest Stainless Steel Products | Shivraj Steel</title>
                <meta
                    name="description"
                    content="Browse the latest high-quality stainless steel products including pipes, sheets, rods and industrial items. Explore recent arrivals from Shivraj Steel."
                />
                <meta
                    name="keywords"
                    content="stainless steel products, steel pipes, steel rods, industrial steel, Shivraj Steel, latest steel products"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <link rel="canonical" href="https://shindesteel.com/products" />
            </Helmet>
            <h2 className="purchase-heading">Purchase</h2>
            <div className="product-grid">
                {products.slice(0, 8).map((product, index) => (
                    <div
                        className="product-card"
                        key={index}
                        onClick={() => handleClick(product._id)}
                    >
                        <img src={product.imageUrl} alt={product.title} />
                        <h4>{product.title}</h4>
                        <p>₹{product.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
