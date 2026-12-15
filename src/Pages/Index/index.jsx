import React, { useEffect, useState } from 'react';
import Header from "../../Components/Header/index.jsx"
import Footer from "../../Components/Footer/index.jsx";
import {FooterContainer, GlobalStyle} from "../../styles.js";
import {Link, useParams} from 'react-router-dom';
import {Tags, Wrapper, IndexWrapper, Imagehover, SkeletonLine} from "./styles.js"

import { getDataByVersion } from "../../Services/fetchingAPI.js"
import {useStoryblokfetch} from "../../Hook/useStoryblokfetch.jsx";
import SEO from "../../Components/SEO/index.jsx";

const formatDate = (datum) => new Date(datum).getFullYear();

function Index () {

    // Sprache
    const { lang } = useParams();
    const activeLang = lang === "de" ? "de-de" : (lang || "en");
    const { story, loading, error } = useStoryblokfetch("index", activeLang);

    const [titles, setTitles] = useState([]);
    const [hasLoaded, setHasLoaded] = useState(false);

    useEffect(() => {
        const fetchTitles = async () => {
            const uuidsRaw = story?.content?.body?.[0]?.Title;
            const isReady = Array.isArray(uuidsRaw) && uuidsRaw.length > 0;
            if (!isReady || hasLoaded) return;

            const results = await getDataByVersion(uuidsRaw, "published");
            setTitles(results);
            setHasLoaded(true);
        };
        fetchTitles();
    }, [story, hasLoaded]);

    if (error) return <p>Fehler: {error.message}</p>;

    const isReady = !loading && titles.length > 0;

    return (
        <>
            <GlobalStyle />
            <SEO
                lang={activeLang}
                routePath="index"
                title="Projekte & Artikel – Studio Manuel Rau"
                description="Übersicht aller Projekte und Artikel von Manuel Rau – UX/UI & Motion Design, Branding und App-Design für Agenturen und Startups."
            />
            <Header />
            <IndexWrapper>
                {isReady
                    // echte Artikel-Kacheln, sobald geladen
                    ? titles.map((t, index) => (
                        <Wrapper key={index}>
                            <Link className="LinkClass" to={`/${lang}/articles/${t.slug.split('/').pop()}`}>
                                {t.name}
                            </Link>
                            <Imagehover className="ImageHover" src={t.img} alt="" />
                            <Tags>
                                {t.date && `${formatDate(t.date)} · `}
                                {t.tags.join(', ')}
                            </Tags>
                        </Wrapper>
                    ))
                    // Platzhalter während des Ladens, damit das Layout nicht springt
                    : Array.from({ length: 6 }).map((_, i) => (
                        <Wrapper key={i}>
                            <SkeletonLine />
                        </Wrapper>
                    ))
                }
            </IndexWrapper>
            <FooterContainer>
                <Footer />
            </FooterContainer>
        </>
    )
}

export default Index;
