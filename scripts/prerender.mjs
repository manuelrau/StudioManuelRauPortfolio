// Postbuild-Schritt: rendert jede Route headless (mit der fertigen App aus dist/,
// unverändert inkl. Client-Fetching/Helmet/Animationen) und speichert das Ergebnis
// als statisches HTML. So bekommen Crawler ohne JS-Ausführung (u.a. AI-Bots) echten
// Content statt eines leeren <div id="root">, ohne dass die App selbst umgebaut werden muss.
import { preview } from "vite";
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import "dotenv/config";
import StoryblokClient from "storyblok-js-client";

const LANGS = ["de-de", "en"];
const STATIC_ROUTES = ["", "about", "index", "imprint"];
const DIST_DIR = path.resolve(import.meta.dirname, "..", "dist");

// Jede Seite braucht etwas Zeit, bis Storyblok-Daten geladen und Einstiegs-Animationen
// (motion/framer-motion) durchgelaufen sind - ohne Wartezeit würde teils nur das
// Lade-"..." eingefroren.
const RENDER_SETTLE_MS = 1200;

async function getArticleSlugs() {
    const token = process.env.VITE_STORYBLOK_TOKEN?.trim();
    if (!token) {
        console.warn("VITE_STORYBLOK_TOKEN fehlt - Artikel-Routen werden übersprungen.");
        return [];
    }

    const client = new StoryblokClient({ accessToken: token });
    const res = await client.get("cdn/stories", {
        version: "published",
        starts_with: "articles/",
        per_page: 100,
    });
    return res.data.stories.map((story) => story.full_slug);
}

function buildRoutes(articleSlugs) {
    const routes = [];
    for (const lang of LANGS) {
        for (const route of STATIC_ROUTES) {
            routes.push(route ? `/${lang}/${route}` : `/${lang}`);
        }
        for (const slug of articleSlugs) {
            routes.push(`/${lang}/${slug}`);
        }
    }
    return routes;
}

async function snapshotRoute(page, baseUrl, route) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(RENDER_SETTLE_MS);
    const html = await page.content();

    const outDir = path.join(DIST_DIR, route);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, "index.html"), html);
    console.log(`✓ ${route}`);
}

async function main() {
    const articleSlugs = await getArticleSlugs();
    const routes = buildRoutes(articleSlugs);

    const server = await preview({ preview: { port: 4173, strictPort: false } });
    const resolvedUrls = server.resolvedUrls;
    const baseUrl = resolvedUrls.local[0].replace(/\/$/, "");

    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        for (const route of routes) {
            try {
                await snapshotRoute(page, baseUrl, route);
            } catch (err) {
                console.error(`✗ ${route}:`, err.message);
            }
        }
    } finally {
        await browser.close();
        await server.close();
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
