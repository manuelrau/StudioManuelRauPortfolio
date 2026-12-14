import Header from '../../Components/Header/index.jsx'
import Footer from "../../Components/Footer/index.jsx";
import { render, MARK_TEXT_STYLE } from "storyblok-rich-text-react-renderer";
import {
    AboutPtag,
    AboutSection,
    CenterBox,
    Images,
    Video,
    Container,
    Chapter,
    Wrapper,
    Section,
    HeadlineH1,
    AboutText, HeadlineH3
} from "./styles.js"
import React, {useEffect} from "react";
import {FooterContainer, GlobalStyle} from "../../styles.js";
import { animate, stagger  } from "motion"
import {useParams} from "react-router-dom";
import {useStoryblokfetch} from "../../Hook/useStoryblokfetch.jsx";
import SEO from "../../Components/SEO/index.jsx";
import { SITE_URL } from "../../lib/seo.js";




// Storyblok speichert im Rich-Text-Editor gewählte Textfarben als inline
// `style="color: ..."` auf einem <span>. Das überschreibt die Theme-Variable
// var(--color-text-primary) im Dark Mode, deshalb wird die Farbe hier ignoriert.
const richTextOptions = {
    markResolvers: {
        [MARK_TEXT_STYLE]: (children) => children,
    },
};

const About = () => {

    // Sprache
    const { lang } = useParams(); // Sprache aus der URL holen
    const activeLang = lang === "de" ? "de-de" : (lang || "en"); // Englisch als Fallback
    const { story, loading, error } = useStoryblokfetch("about", activeLang);

    // "body.orange" setzt in GlobalStyle (styles.js) den Hintergrund auf
    // --color-About-Background - nur auf der About-Seite aktiv, deshalb cleanup beim Unmount
    useEffect(() => {
        document.body.classList.add('orange')

        return () => {
            document.body.classList.remove('orange');
        }
    }, []);

    useEffect(() => {
        if (!story?.content) return;
        animate(
            ".container-animate",
            { opacity: [0, 1], y: [40, 0] },
            {
                delay: stagger(0.15),
                duration: 0.6,
                easing: "ease-in"
            }
        );
    }, [story?.content]);

    if (loading || !story?.content) return <p>Laden...</p>;
    if (error) return <p>Fehler: {error.message}</p>;

    const content = story?.content.body[1].OverviewComponent

    const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Manuel Rau",
        jobTitle: "UX/UI & Motion Designer",
        url: `${SITE_URL}/${activeLang}/about`,
        description: "Freelance UX/UI & Motion Designer aus Deutschland – Branding, App-Design und Motion Concepts für Agenturen und Startups.",
    };

       return (
           <>
               <GlobalStyle />
               <SEO
                   lang={activeLang}
                   routePath="about"
                   title="Über Manuel Rau – UX/UI & Motion Designer | Studio Manuel Rau"
                   description="Lerne Manuel Rau kennen: Freelance UX/UI & Motion Designer mit Fokus auf Branding, App-Design und Motion Concepts für Agenturen und Startups."
                   jsonLd={personJsonLd}
               />
               <Wrapper>

                   <Header/>
                   <AboutSection>
                       <CenterBox className="container-animate">
                           {story.content.body.map((section, index) => (
                               <Chapter key={index}>
                               {section.Headline &&
                                       <HeadlineH1>{section.Headline}</HeadlineH1>}
                                   {section.Text?.content?.[0]?.content?.[0]?.text && (
                                       <>
                                       {section.Text?.content.map((node, index) => (
                                           <AboutPtag className="container-animate" key={index}>{render({ type: 'doc', content:[node]}, richTextOptions)}</AboutPtag>

                                       ))}
                                       </>
                                   )}
                               </Chapter>
                           ))}
                       </CenterBox>
                       <Section>
                           {/* Storyblok liefert hier nur ein generisches "Asset"-Feld (Bild oder Video),
                               deshalb wird der Typ anhand der Dateiendung erkannt statt per Component-Typ */}
                           {content.map((section, index) => {
                               const filename = section?.Asset?.filename;
                               const isImage = /\.(jpe?g|png|gif|webp|bmp|svg)$/i.test(filename);
                               const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(filename);

                               if (isImage) {
                                   return (
                                       <Container key={index} className="container-animate">
                                           <HeadlineH3>{section.Headline}</HeadlineH3>
                                           <Images key={index} src={section?.Asset?.filename} />
                                           {section.Text?.content.map((node, index) => (
                                                <AboutText key={index}>{render({ type: 'doc', content:[node]}, richTextOptions)}</AboutText>
                                           ))}
                                       </Container>

                                   )
                               } else if(isVideo) {

                                   return (
                                       <Container key={index} className="container-animate">
                                           <HeadlineH3>{section.Headline}</HeadlineH3>
                                           <Video
                                               key={index}
                                               src={section?.Asset?.filename}
                                               autoPlay
                                               muted
                                               loop
                                               playsInline
                                           />
                                           {section.Text?.content.map((node, index) => (
                                            <AboutText key={index}> {render({ type: 'doc', content:[node]}, richTextOptions)}</AboutText>
                                           ))}
                                       </Container>
                                       )

                               }
                           })}
                       </Section>
                   </AboutSection>
               </Wrapper>
               <FooterContainer>
               <Footer/>
               </FooterContainer>


           </>

       )
}


export default About;
