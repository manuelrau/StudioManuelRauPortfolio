export const SITE_URL = "https://manuelrau.studio";
export const SITE_NAME = "Studio Manuel Rau";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/apple-touch-icon.png`;

// Storyblok liefert "de-de" / "en" als language-Param, aber og:locale und
// <html lang> erwarten "de_DE"/"de" bzw. "en_US"/"en".
export function localeForLang(lang) {
    return lang === "de-de" ? "de_DE" : "en_US";
}

export function htmlLangForLang(lang) {
    return lang === "de-de" ? "de" : "en";
}

// Baut die kanonische URL sowie die hreflang-Alternates für eine Route,
// unabhängig davon, welche Sprache der Besucher gerade aktiv hat.
export function buildAlternateUrls(routePath) {
    const suffix = routePath ? `/${routePath}`.replace(/\/+/g, "/") : "";
    return {
        "de-de": `${SITE_URL}/de-de${suffix}`,
        "en": `${SITE_URL}/en${suffix}`,
    };
}

// Extrahiert reinen Text aus einem Storyblok-Richtext-Dokument, für Meta-Descriptions,
// die aus Artikel-Content abgeleitet werden (Storyblok hat kein eigenes SEO-Feld).
export function extractPlainText(richTextDoc, maxLength = 160) {
    if (!richTextDoc) return "";

    const parts = [];
    const walk = (node) => {
        if (!node) return;
        if (node.text) parts.push(node.text);
        if (Array.isArray(node.content)) node.content.forEach(walk);
    };
    walk(richTextDoc);

    const text = parts.join(" ").replace(/\s+/g, " ").trim();
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}…`;
}