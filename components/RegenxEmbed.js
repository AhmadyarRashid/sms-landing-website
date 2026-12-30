"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Renders RegenX.eco's stripped page body inside a self-contained `srcdoc`
 * iframe. We do NOT point the iframe at regenx.eco (its X-Frame-Options:
 * SAMEORIGIN would block that) — instead the server hands us RegenX's own
 * <main> markup, and we wrap it in a minimal document that pulls in RegenX's
 * stylesheet, fonts and script via an absolute <base href>. This keeps their
 * look and animations intact while isolating their (very global) CSS from the
 * rest of the SMS site, and lets us drop their header/footer entirely.
 *
 * The inner document talks back to us via postMessage:
 *  - `__regenxEmbed` + height → grow the frame so there is no inner scrollbar.
 *  - `__regenxNav` + to       → a RegenX internal link was clicked; route to
 *                               /services/regenx/<slug> so the SMS header and
 *                               footer stay wrapped around it (navigation stays
 *                               INSIDE the embed instead of leaving the site).
 */
export default function RegenxEmbed({ srcDoc, title = "RegenX.eco" }) {
  const iframeRef = useRef(null);
  const router = useRouter();
  const [height, setHeight] = useState(1000);

  // When the embedded page changes, shrink first so a tall previous page does
  // not leave a gap before the new (shorter) one reports its height.
  useEffect(() => {
    setHeight(1000);
  }, [srcDoc]);

  useEffect(() => {
    function onMessage(e) {
      if (e.source !== iframeRef.current?.contentWindow) return;
      const d = e.data;
      if (!d || typeof d !== "object") return;

      if (d.__regenxEmbed && typeof d.height === "number") {
        // +1 guards against sub-pixel rounding that can trigger a scrollbar.
        setHeight(Math.ceil(d.height) + 1);
      } else if (
        d.__regenxNav &&
        typeof d.to === "string" &&
        d.to.startsWith("/services/regenx")
      ) {
        router.push(d.to);
        // Bring the top of the embed into view for the newly opened page.
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  return (
    <iframe
      ref={iframeRef}
      title={title}
      srcDoc={srcDoc}
      scrolling="no"
      loading="eager"
      className="block w-full border-0"
      style={{ height: `${height}px` }}
    />
  );
}
