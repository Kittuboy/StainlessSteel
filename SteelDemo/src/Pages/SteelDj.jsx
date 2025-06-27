import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const SteelDj = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Steel-DJ-Sound-Vehicle";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products15?type=${type}`);

                console.log("🎯 API Data:", res.data); // check this
                setProducts(res.data);
            } catch (err) {
                console.error("Fetch failed", err);
            }
        };

        fetchChairs();
    }, []);

    return (
        <div>
             {/* ✅ SEO Meta Tags */}
            <Helmet>
                <title>Steel DJ Sound Vehicles – Custom DJ Vans & Sound Systems | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Explore our premium collection of Steel DJ Sound Vehicles built for powerful sound, mobility, and customization. Ideal for weddings, events, and functions."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="Steel DJ Sound Vehicle, DJ Van, DJ Truck, Mobile DJ Setup, Sound System Vehicle, Shinde Stainless Steel"
                />
                <meta property="og:title" content="Mobile DJ Sound Vehicles | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Custom-built steel DJ sound vehicles for events and functions. Loud, stylish, and fully mobile with powerful audio systems."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/steel-dj-sound-vehicle" />
            </Helmet>
            
            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Steel Dj Sound Vehicle</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default SteelDj;
