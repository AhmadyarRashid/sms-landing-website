import Link from "next/link";
import { notFound } from "next/navigation";
import RegenxEmbed from "@/components/RegenxEmbed";

const REGENX_ORIGIN = "https://regenx.eco";
const BASE_PATH = "/services/regenx";

// Re-fetch RegenX at most once an hour (ISR).
export const revalidate = 3600;

// Prerender the homepage + the known interior pages; any other valid slug is
// rendered on demand and then cached.
export async function generateStaticParams() {
  return [
    { page: [] },
    { page: ["approach"] },
    { page: ["work"] },
    { page: ["team"] },
    { page: ["contact"] },
    { page: ["case-al-marjan"] },
    { page: ["case-jubail-mangroves"] },
    { page: ["case-glacier-early-warning"] },
    { page: ["case-dubai-silicon-oasis"] },
  ];
}

// Only allow a single, simple slug segment — never arbitrary paths — so this
// can only ever proxy a top-level RegenX .html page.
function resolveRegenxPath(pageParam) {
  const segs = pageParam || [];
  if (segs.length === 0) return { file: "/", slug: null };
  if (segs.length > 1) return null;
  const slug = segs[0];
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  return { file: `/${slug}.html`, slug };
}

function stripSiteSuffix(title) {
  if (!title) return null;
  return title
    .replace(/\s*[—–|-]\s*RegenX\.eco.*$/i, "")
    .replace(/\s*RegenX\.eco\s*[—–|-]\s*/i, "")
    .trim();
}

async function buildRegenx(resolved) {
  const res = await fetch(`${REGENX_ORIGIN}${resolved.file}`, {
    headers: { "User-Agent": "SMS-Services-Website/1.0 (+service-embed)" },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`RegenX ${resolved.file} responded ${res.status}`);
  const html = await res.text();

  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) throw new Error("Could not locate RegenX <main> content");
  const mainHtml = mainMatch[0];

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const pageTitle = resolved.slug ? stripSiteSuffix(titleMatch?.[1]) : null;

  // Injected into the iframe: report height, and keep RegenX's internal
  // navigation INSIDE the embed. Any click on a regenx.eco page link is
  // turned into a parent route change to /services/regenx/<slug> (so the SMS
  // header/footer stay); external links and mailto open normally.
  const bridge = `
    (function () {
      var BASE = ${JSON.stringify(BASE_PATH)};
      function postHeight() {
        var b = document.body;
        if (!b) return;
        parent.postMessage(
          { __regenxEmbed: true, height: Math.max(b.scrollHeight, b.offsetHeight) },
          "*"
        );
      }
      window.addEventListener("load", postHeight);
      window.addEventListener("resize", postHeight);
      if (window.ResizeObserver && document.body) {
        new ResizeObserver(postHeight).observe(document.body);
      }
      var ticks = 0, t = setInterval(function () {
        postHeight();
        if (++ticks > 20) clearInterval(t);
      }, 300);
      postHeight();

      document.addEventListener("click", function (e) {
        var a = e.target && e.target.closest ? e.target.closest("a") : null;
        if (!a) return;
        var raw = a.getAttribute("href");
        if (!raw || raw.charAt(0) === "#") return; // in-page anchor: default
        var url;
        try { url = new URL(a.href, document.baseURI); } catch (_) { return; }
        if (url.protocol === "mailto:" || url.protocol === "tel:") return;
        if (url.hostname === "regenx.eco" || url.hostname === "www.regenx.eco") {
          e.preventDefault();
          var path = url.pathname.replace(/^\\//, "").replace(/\\.html$/i, "");
          var to = (path === "" || path === "index") ? BASE : BASE + "/" + path;
          parent.postMessage({ __regenxNav: true, to: to }, "*");
          return;
        }
        // External link: open in a new tab.
        e.preventDefault();
        window.open(url.href, "_blank", "noopener,noreferrer");
      }, true);
    })();
  `;

  const srcDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="${REGENX_ORIGIN}/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@500;600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css">
<style>html,body{margin:0;overflow-x:hidden;}</style>
</head>
<body>
${mainHtml}
<script src="assets/js/site.js" defer></script>
<script>${bridge}<\/script>
</body>
</html>`;

  return { srcDoc, pageTitle };
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  const resolved = resolveRegenxPath(page);
  if (resolved && !resolved.slug) {
    return {
      title: "RegenX.eco — Geospatial Computational Research",
      description:
        "RegenX.eco builds terrain and satellite models for coastlines, cities, farmland and glaciers — open data, reproducible method, published validation. An SMS Services capability.",
    };
  }
  return { title: "RegenX.eco — SMS Services" };
}

export default async function RegenxServicePage({ params }) {
  const { page } = await params;

  // Validate BEFORE the try/catch so notFound()'s control-flow signal is not
  // swallowed and the route correctly 404s on bad slugs.
  const resolved = resolveRegenxPath(page);
  if (!resolved) notFound();

  let srcDoc = null;
  let pageTitle = null;
  let error = null;
  try {
    const built = await buildRegenx(resolved);
    srcDoc = built.srcDoc;
    pageTitle = built.pageTitle;
  } catch (e) {
    error = e?.message || "Unable to load RegenX right now.";
  }

  if (!srcDoc) {
    return (
      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-32 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">
          Geospatial Computational Research
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          RegenX.eco
        </h1>
        <p className="mt-4 max-w-xl text-gray-600">
          We couldn&apos;t load this RegenX page inline just now. Please try
          again in a moment.
        </p>
        <Link
          href="/services"
          className="btn-shine mt-8 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all duration-300 hover:shadow-xl"
        >
          Back to Services
          <span aria-hidden>→</span>
        </Link>
        {process.env.NODE_ENV !== "production" && (
          <p className="mt-4 text-xs text-gray-400">({error})</p>
        )}
      </section>
    );
  }

  return (
    <div className="bg-white">
      {/* Context strip / breadcrumb. */}
      <div className="border-b border-gray-100 bg-gray-50/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-sm sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-gray-500" aria-label="Breadcrumb">
            <Link href="/services" className="transition-colors hover:text-brand">
              Services
            </Link>
            <span aria-hidden className="text-gray-300">/</span>
            {pageTitle ? (
              <>
                <Link href={BASE_PATH} className="transition-colors hover:text-brand">
                  RegenX.eco
                </Link>
                <span aria-hidden className="text-gray-300">/</span>
                <span className="font-medium text-gray-900">{pageTitle}</span>
              </>
            ) : (
              <span className="font-medium text-gray-900">RegenX.eco</span>
            )}
          </nav>
        </div>
      </div>

      <RegenxEmbed srcDoc={srcDoc} title="RegenX.eco — Geospatial Computational Research" />
    </div>
  );
}
