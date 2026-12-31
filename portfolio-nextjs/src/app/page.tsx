import Image from "next/image";
import { SmoothScroll } from "@/components/effects";
import { Approach } from "@/components/approach";
import { Bar } from "@/components/bar";
import { BookStore, Chat } from "@/components/book";
import { CopyEmail } from "@/components/copy-email";
import { RiverScene } from "@/components/river-scene";
import { Toolkit } from "@/components/toolkit";
import { Voyage } from "@/components/voyage";
import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, OWNER_NAME } from "@/lib/site";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <SmoothScroll />
      <Bar />

      <main id="main">
        <Voyage />
        <Approach />

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title">Two things I built from end to end</h2>
          </div>
          <BookStore />
          <Chat />
        </section>

        <Toolkit />

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="wrap">
            <Image src="/avatar.jpg" alt="Standing at a mountain lookout above the city at night" width={1274} height={1280} sizes="(min-width: 960px) 38vw, 100vw" />
            <div>
              <h2 id="about-title">I like the part most people don’t notice</h2>
              <p>Most of my working day is complex forms, large tables and shared components that have to stay consistent. When that goes well nobody mentions it. They just get their work done.</p>
              <p>I start from the design and stay close to it, down to the spacing. When something feels off I look for the cause before I add a fix on top.</p>
              <p>I build whole projects in my own time, so I know what the API needs from the interface, and the other way round. That is also how I keep learning.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <RiverScene />
          <div className="wrap">
            <h2 id="contact-title">The lights are on. Let’s talk.</h2>
            <p>I am looking for a frontend-focused role. Email is the quickest way to reach me.</p>
            <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="actions">
              <CopyEmail />
              <a className="text-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="text-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="text-link" href={CV_URL} target="_blank" rel="noopener noreferrer">View CV</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>{OWNER_NAME}, Ho Chi Minh City. The river, the city and the boat are drawn in code.</p>
          <a className="text-link" href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
