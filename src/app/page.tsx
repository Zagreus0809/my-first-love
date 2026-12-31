"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, Star, Feather, ArrowDown } from "lucide-react";
import { siteContent as defaultContent } from "@/data/memories";

const DEFAULT_DISPLAY_TEXT = {
  envelopeEyebrow: "A letter, just for you",
  envelopeHeading: "A little something for you",
  tapHint: "Tap the heart to open",
  envelopeFooter: "Made with love, just for you",
  heroEyebrow: "A collection of little forever moments",
  heroScript: "A story worth keeping",
  comeInside: "Come inside",
  letterEyebrow: "A letter from my heart",
  storyEyebrow: "Every story has its little chapters",
  storyHeading: "The Story So Far",
  storySubheading: "And the best part is, we're not done yet.",
  counterEyebrow: "A little count of us",
  counterText: "Every day is a page worth keeping.",
  counterLabel: "Days and counting",
  footerScript: "To more memories together",
  footerCredit: "Made with love"
};

type SiteContent = typeof defaultContent & {
  displayText: typeof DEFAULT_DISPLAY_TEXT;
};

function daysBetween(startDate: string) {
  const start = new Date(`${startDate}T00:00:00`);

  if (Number.isNaN(start.getTime())) return 0;

  const today = new Date();
  const localToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const diff = localToday.getTime() - start.getTime();

  return Math.max(0, Math.floor(diff / 86400000));
}

export default function Home() {
  const [opened, setOpened] = useState(false);

  const [content, setContent] = useState<SiteContent>({
    ...defaultContent,
    displayText: DEFAULT_DISPLAY_TEXT
  });

  useEffect(() => {
    fetch("/content/site-content.json")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load website content");
        return response.json();
      })
      .then((data) => {
        setContent({
          ...defaultContent,
          ...data,
          displayText: {
            ...DEFAULT_DISPLAY_TEXT,
            ...(data.displayText ?? {})
          }
        });
      })
      .catch((error) => {
        console.error("Content loading error:", error);
      });
  }, []);

  const days = useMemo(
    () => daysBetween(content.relationshipStartDate),
    [content.relationshipStartDate]
  );

  useEffect(() => {
    if (opened) {
      window.setTimeout(() => {
        document
          .getElementById("home")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 650);
    }
  }, [opened]);

  return (
    <main className="min-h-screen overflow-hidden">
      <AnimatePresence>
        {!opened && (
          <motion.section
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.65 }}
            className="paper-bg min-h-screen flex flex-col items-center justify-center px-5 py-16 text-center"
          >
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <p className="eyebrow mb-5">
                {content.displayText.envelopeEyebrow}
              </p>

              <h1 className="serif text-4xl sm:text-5xl mb-3">
                {content.displayText.envelopeHeading}
              </h1>

              <p className="text-sm sm:text-base text-[#8b7665] max-w-sm mx-auto leading-7 mb-14">
                {content.introLine}
              </p>
            </motion.div>

            <div className="envelope-scene mb-8">
              <div className={`envelope ${opened ? "open" : ""}`}>
                <div className="envelope-back" />

                <div className="letter-card">
                  <span className="script text-4xl text-[#a9575d]">
                    Dear {content.recipientName},
                  </span>

                  <Heart
                    size={17}
                    className="mt-3 text-[#b76e70]"
                    fill="currentColor"
                  />
                </div>

                <div className="envelope-front" />
                <div className="envelope-flap" />

                <motion.button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="seal"
                  aria-label="Open the letter"
                >
                  <Heart size={22} fill="currentColor" />
                </motion.button>
              </div>
            </div>

            <p className="text-xs text-[#9c8876] tracking-wide">
              {content.displayText.tapHint}
            </p>

            <p className="text-[11px] text-[#9c8876] mt-5 tracking-wide">
              {content.displayText.envelopeFooter}
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <header
            id="home"
            className="paper-bg relative min-h-[76vh] flex items-center justify-center px-6 py-24 text-center"
          >
            <div className="absolute top-10 left-8 text-[#c99b89] opacity-60">
              <Sparkles size={22} />
            </div>

            <div className="absolute top-20 right-10 text-[#c99b89] opacity-60">
              <Star size={19} />
            </div>

            <div className="absolute bottom-20 left-[14%] text-[#c99b89] opacity-50">
              <Heart size={18} />
            </div>

            <div className="max-w-3xl fade-up">
              <p className="eyebrow mb-7">
                {content.displayText.heroEyebrow}
              </p>

              <h1 className="serif text-5xl sm:text-7xl leading-tight mb-5">
                Dear {content.recipientName},
              </h1>

              <p className="script text-4xl sm:text-5xl text-[#a9575d] mb-7">
                {content.displayText.heroScript}
              </p>

              <p className="max-w-xl mx-auto text-sm sm:text-base leading-8 text-[#806d5d]">
                {content.introLine}
              </p>

              <div className="ornament mt-9">✦ &nbsp; ♡ &nbsp; ✦</div>

              <a
                href="#letter"
                className="inline-flex items-center gap-2 mt-12 text-xs tracking-[.18em] uppercase text-[#8f4f54]"
              >
                {content.displayText.comeInside}
                <ArrowDown size={14} />
              </a>
            </div>
          </header>

          <section id="letter" className="paper-bg px-5 py-24">
            <div className="max-w-2xl mx-auto bg-[#fffaf0] border border-[#d9c7aa] shadow-[0_18px_55px_rgba(77,48,35,.09)] px-7 py-12 sm:px-14 sm:py-16 relative">
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-dashed border-[#ddcbb4] pointer-events-none" />

              <div className="relative">
                <div className="text-center mb-10">
                  <Feather
                    className="mx-auto text-[#b76e70] mb-4"
                    size={23}
                  />
                  <p className="eyebrow">
                    {content.displayText.letterEyebrow}
                  </p>
                </div>

                <h2 className="serif text-2xl sm:text-3xl mb-7 italic">
                  {content.letterGreeting}
                </h2>

                <div className="space-y-5 text-[.94rem] sm:text-base leading-8 text-[#665448]">
                  {content.letterParagraphs.map(
                    (paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    )
                  )}
                </div>

                <div className="mt-10">
                  <p className="serif italic text-[#806d5d]">
                    {content.letterSignoff}
                  </p>

                  <p className="script text-4xl text-[#a9575d] mt-2">
                    {content.senderName}
                  </p>
                </div>

                <Heart
                  className="text-[#b76e70] mt-8"
                  size={19}
                  fill="currentColor"
                />
              </div>
            </div>
          </section>

          <section id="story" className="paper-bg px-5 py-24">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <p className="eyebrow mb-4">
                  {content.displayText.storyEyebrow}
                </p>

                <h2 className="section-title">
                  {content.displayText.storyHeading}
                </h2>

                <p className="text-sm text-[#8b7665] mt-4">
                  {content.displayText.storySubheading}
                </p>
              </div>

              <div className="space-y-16 sm:space-y-24">
                {content.timeline.map((item, index) => (
                  <motion.article
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55 }}
                    className={`story-entry flex flex-col gap-7 sm:gap-12 sm:items-center ${
                      index % 2
                        ? "sm:flex-row-reverse"
                        : "sm:flex-row"
                    }`}
                  >
                    <div className="story-photo relative w-full sm:w-1/2 aspect-[5/4] overflow-hidden bg-[#e8d9c3]">
                      <Image
                        src={item.photo.src}
                        alt={item.photo.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="w-full sm:w-1/2 sm:px-5">
                      <p className="eyebrow mb-3">{item.date}</p>

                      <h3 className="serif text-2xl sm:text-3xl mb-4">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-8 text-[#806d5d]">
                        {item.description}
                      </p>

                      <div className="ornament mt-6">♡ &nbsp; ✦</div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#ead9c5] px-5 py-20 text-center">
            <div className="max-w-xl mx-auto">
              <Heart
                className="mx-auto text-[#a9575d] mb-5"
                size={25}
                fill="currentColor"
              />

              <p className="eyebrow mb-3">
                {content.displayText.counterEyebrow}
              </p>

              <p className="serif text-2xl sm:text-3xl">
                {content.displayText.counterText}
              </p>

              <div className="my-8">
                <p className="script text-7xl sm:text-8xl text-[#a9575d]">
                  {days.toLocaleString()}
                </p>

                <p className="text-xs tracking-[.2em] uppercase text-[#806d5d] mt-2">
                  {content.displayText.counterLabel}
                </p>
              </div>

              <p className="text-xs text-[#8b7665]">
                Counting from{" "}
                {new Date(
                  `${content.relationshipStartDate}T00:00:00`
                ).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric"
                })}{" "}
                ♡
              </p>
            </div>
          </section>

          <footer className="bg-[#49382f] text-[#f8f0df] text-center px-5 py-14">
            <Heart
              className="mx-auto mb-4 text-[#e6aaa2]"
              size={19}
              fill="currentColor"
            />

            <p className="script text-4xl mb-3">
              {content.displayText.footerScript}
            </p>

            <p className="text-[10px] tracking-[.2em] uppercase text-[#d4c0a8]">
              {content.displayText.footerCredit} · {new Date().getFullYear()}
            </p>
          </footer>
        </motion.div>
      )}
    </main>
  );
}
            />

              <p className="eyebrow mb-3">
                {content.displayText.counterEyebrow}
              </p>

              <p className="serif text-2xl sm:text-3xl">
                {content.displayText.counterText}
              </p>

              <div className="my-8">
                <p className="script text-7xl sm:text-8xl text-[#a9575d]">
                  {days.toLocaleString()}
                </p>

                <p className="text-xs tracking-[.2em] uppercase text-[#806d5d] mt-2">
                  {content.displayText.counterLabel}
                </p>
              </div>

              <p className="text-xs text-[#8b7665]">
                Counting from{" "}
                {new Date(
                  `${content.relationshipStartDate}T00:00:00`
                ).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                ♡
              </p>
            </div>
          </section>

          <footer className="bg-[#49382f] text-[#f8f0df] text-center px-5 py-14">
            <Heart
              className="mx-auto mb-4 text-[#e6aaa2]"
              size={19}
              fill="currentColor"
            />

            <p className="script text-4xl mb-3">
              {content.displayText.footerScript}
            </p>

            <p className="text-[10px] tracking-[.2em] uppercase text-[#d4c0a8]">
              {content.displayText.footerCredit} · {new Date().getFullYear()}
            </p>
          </footer>
        </motion.div>
      )}
    </main>
  );
}
