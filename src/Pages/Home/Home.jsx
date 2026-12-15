
import Header from '../../Components/Header/index.jsx'
import Footer from '../../Components/Footer/index.jsx'
import LandingPage from '../../Components/LandingPage/index.jsx'
import Images from "../../Components/Images/index.jsx";
import {GlobalStyle, FooterContainer} from '../../styles.js'
import { StoryblokComponent, useStoryblok } from "@storyblok/react";
// Wrapp ist eigentlich ein Article/Text-Style, wird hier nur für das Layout wiederverwendet
import { Wrapp } from "../../Components/Article/Text/styles.js";
import { useParams } from "react-router-dom";
import SEO from "../../Components/SEO/index.jsx";
import { SITE_URL } from "../../lib/seo.js";

function Home() {
    // Sprache
    const { lang } = useParams();
    const activeLang = lang === "de" ? "de-de" : (lang || "en");

    const story = useStoryblok("home", { version: "published", language: activeLang });

    const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Manuel Rau",
        jobTitle: "UX/UI & Motion Designer",
        url: SITE_URL,
        worksFor: {
            "@type": "Organization",
            name: "Studio Manuel Rau",
        },
    };

    return(
        <>
            <GlobalStyle />
            <SEO
                lang={activeLang}
                routePath=""
                title="Studio Manuel Rau – UX/UI & Motion Design | Freelance Designer"
                description="Manuel Rau – Freelance UX/UI & Motion Designer aus Deutschland. Branding, App-Design und Motion Concepts für Agenturen und Startups."
                jsonLd={personJsonLd}
            />
            <Header/>
            <LandingPage story={story}/>
            <Wrapp>
                {story?.content?.Content?.map((blok) => (
                    <StoryblokComponent blok={blok} key={blok._uid} />
                ))}
            </Wrapp>

            {/* Fotogalerie liest aus story.content.body[1].ImageData */}
            <Images story={story}/>

            <FooterContainer>
                <Footer/>
            </FooterContainer>
        </>
    )
}

export default Home;