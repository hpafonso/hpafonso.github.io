import type { Metadata } from "next";
import Link from "next/link";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";

// Next.js already marks the 404 page noindex.
export const metadata: Metadata = { title: "Page not found" };

/** 404: the static export writes it to out/404.html, which GitHub Pages serves for unknown paths. */
export default function NotFound() {
  return (
    <main id="main" className="page page--narrow">
      <div className="not-found">
        <p className="kicker">ERROR 404</p>
        <h1 className="title">Level not found</h1>
        <p className="lead">This page doesn&apos;t exist, or it has moved. Pick another level.</p>
        <div className="not-found__actions">
          <Link href="/" className="btn">
            <span aria-hidden="true">▶&nbsp;</span>BACK TO START
          </Link>
          <Link href="/projects/" className="btn btn--outline">
            VIEW PROJECTS
          </Link>
        </div>
      </div>
      <section className="mascot-row" aria-label="Tip">
        <PixelSprite pose="curious" alt="" bob />
        <SpeechBubble>Nothing to catch here.</SpeechBubble>
      </section>
    </main>
  );
}
