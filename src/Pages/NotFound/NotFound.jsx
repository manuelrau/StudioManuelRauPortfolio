import React from 'react';
import { GlobalStyle} from "../../styles.js";
import {Frame} from "./styles.js";
import Header from "../../Components/Header/index.jsx";
import Footer from "../../Components/Footer/index.jsx";
import { useParams } from "react-router-dom";
import SEO from "../../Components/SEO/index.jsx";

// Wird vom Router als errorElement für unbekannte Routen angezeigt (siehe router.jsx)
function NotFoundPage() {
    const { lang } = useParams();
    const activeLang = lang === "de" ? "de-de" : (lang || "en");

    return(
        <>
            <SEO
                lang={activeLang}
                routePath="not-found"
                title="Seite nicht gefunden (404) – Studio Manuel Rau"
                description="Diese Seite existiert nicht oder wurde verschoben."
                noindex
            />
            <Header />
            <GlobalStyle />
            <Frame>
                <h1>Something went wrong :(</h1>
            </Frame>
            <Footer />
        </>
    )
}

export default NotFoundPage;