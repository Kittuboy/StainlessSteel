import PublicCommunity from "../Components/Community/PublicCommunity";
import { Helmet } from "react-helmet-async";
const Community = () => {
    return (
        <>
            <Helmet>
                <title>Shinde Stainless Steel – Join Our Public Community & Connect with Fabrication Experts</title>
                <meta
                    name="description"
                    content="Be a part of the Shinde Stainless Steel Community. Connect with other customers, share experiences, and stay updated with the latest products & offers."
                />
                <meta
                    name="keywords"
                    content="stainless steel community, Shinde Stainless Steel, user forum, connect customers, public group"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Shinde Stainless Steel Public Community" />
                <meta
                    property="og:description"
                    content="Explore our public community space to interact, review, and engage with Shinde Stainless Steel users and team."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/community" />
            </Helmet>
            <PublicCommunity />
        </>
    )
};

export default Community;