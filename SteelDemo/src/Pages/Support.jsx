import React from 'react';
import AuthButtons from '../Components/Support/AuthButtons';
import SupportNavbar from '../Components/Support/SupportNavbar';
import LogoutButton from '../Components/Support/logoutButton';
import MyOrdersStatus from '../Components/Support/MyOrdersStatus';
import ContactCard from '../Components/Support/ContactCard';
import AboutCard from '../Components/Support/AboutCard';
import CommunityCard from '../Components/Support/CommunityCard';
import OurCommunityCard from '../Components/Support/OurCommunityCard';
import { Helmet } from 'react-helmet-async';
const Support = () => {
    return (
        <>

           {/* ✅ SEO-Friendly Meta Tags */}
            <Helmet>
                <title>Support Center – Help, Orders, Community & Contact | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Need help? Visit our support center for order assistance, contact information, community support, and more. Join the MyFurnitureMart community today."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="support, help center, customer service, community, contact us, about us, furniture orders"
                />
                <meta property="og:title" content="Support & Help Center | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Get support for your furniture orders, connect with our community, or contact our support team directly. We're here to help!"
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/support" />
            </Helmet>

            <AuthButtons />
            <SupportNavbar />
            <CommunityCard />
            <ContactCard />
            <AboutCard />
            <LogoutButton />
        </>
    );
};

export default Support;
