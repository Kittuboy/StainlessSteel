import React from "react";
import HeroSlider from "../Components/Home/HeroSlider";
import SecondHero from "../Components/Home/SecondHero";
import ThreeColumnHero from "../Components/Home/ThreeColumnHero";
import SteelFooter from "../Components/Home/SteelFooter";
import FloatingWhatsApp from "../Components/Home/FloatingWhatsApp";
// import ScrollEndInfo from "../Components/Home/ScrollEndInfo";
import ProductList from "../Components/Home/ProductList";
import SteelPressCard from "../Components/Home/SteelPressCard";
import SteelFeatureCards from "../Components/Home/SteelFeatureCards";
import { Helmet } from "react-helmet-async";

const Home = () => {

    return <>
        <Helmet>
            <title>Shinde Stainless Steel – Steel Gates, Railings, Counters & Fabrication Work</title>
            <meta
                name="description"
                content="Welcome to Shinde Stainless Steel – manufacturers of high-quality steel gates, railings, food counters, windows, DJ vans, and custom fabrication work in India."
            />
            <meta
                name="keywords"
                content="stainless steel products, steel gate, railing, pani puri counter, DJ van, fabrication, Shinde Stainless Steel"
            />
            <meta name="author" content="Vikas Ranjave" />
            <meta name="owner" content="Shivraj Shinde" />
            <meta property="og:title" content="Shinde Stainless Steel – Premium Steel Fabrication Work" />
            <meta
                property="og:description"
                content="Explore top-quality stainless steel gates, windows, pavilions, food counters, and more by Shinde Stainless Steel."
            />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://yourwebsite.com/" />
            <meta property="og:image" content="https://yourwebsite.com/assets/og-banner.jpg" />
            <link rel="canonical" href="https://yourwebsite.com/" />
        </Helmet>
        <HeroSlider />
        <SteelFeatureCards />
        <SecondHero />
        <ThreeColumnHero />
        <ProductList />
        <SteelPressCard />
        <FloatingWhatsApp />
    </>
}

export default Home;