import { Helmet } from "react-helmet-async";
import {
    SITE_URL,
    SITE_NAME,
    DEFAULT_OG_IMAGE,
    localeForLang,
    htmlLangForLang,
    buildAlternateUrls,
} from "../../lib/seo.js";

// Zentrale Meta-Tag-Komponente: Title, Description, Canonical, hreflang-Alternates,
// Open Graph, Twitter Card und optionales JSON-LD. Wird auf jeder Seite mit
// seiten-spezifischen Werten befüllt statt die Tags pro Seite zu duplizieren.
function SEO({
    lang,
    routePath = "",
    title,
    description,
    image = DEFAULT_OG_IMAGE,
    type = "website",
    noindex = false,
    jsonLd,
}) {
    const alternates = buildAlternateUrls(routePath);
    const canonicalUrl = alternates[lang] || alternates["en"];
    const jsonLdList = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

    return (
        <Helmet>
            <html lang={htmlLangForLang(lang)} />
            <title>{title}</title>
            <meta name="description" content={description} />
            {noindex && <meta name="robots" content="noindex, nofollow" />}

            <link rel="canonical" href={canonicalUrl} />
            <link rel="alternate" hrefLang="de-de" href={alternates["de-de"]} />
            <link rel="alternate" hrefLang="en" href={alternates["en"]} />
            <link rel="alternate" hrefLang="x-default" href={alternates["en"]} />

            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={image} />
            <meta property="og:locale" content={localeForLang(lang)} />
            <meta property="og:site_name" content={SITE_NAME} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {jsonLdList.map((entry, index) => (
                <script key={index} type="application/ld+json">
                    {JSON.stringify(entry)}
                </script>
            ))}
        </Helmet>
    );
}

export default SEO;
export { SITE_URL };