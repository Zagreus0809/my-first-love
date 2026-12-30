 "use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Music2, Pause, Play, Sparkles, Star, Feather, MailOpen, ArrowDown, LockKeyhole, X } from "lucide-react";
import { siteContent } from "@/data/memories";

function daysBetween(startDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return 0;
  const today = new Date();
  const localToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diff = localToday.getTime() - start.getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [musicNotice, setMusicNotice] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const days = useMemo(() => daysBetween(siteContent.relationshipStartDate), []);

  useEffect(() => {
    if (opened) {
      window.setTimeout(() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }), 650);
    }
  }, [opened]);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!siteContent.musicSrc || !audio) {
      setMusicNotice(true);
      window.setTimeout(() => setMusicNotice(false), 3500);
      return;
    }
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicNotice(true);
        window.setTimeout(() => setMusicNotice(false), 3500);
      }
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <audio ref={audioRef} src={siteContent.musicSrc || undefined} loop preload="none" onEnded={() => setMusicOn(false)} />

      <AnimatePresence>
        {!opened && (
          <motion.section
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: .65 }}
            className="paper-bg min-h-screen flex flex-col items-center justify-center px-5 py-16 text-center"
          >
            <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8 }}>
              <p className="eyebrow mb-5">A letter, just for you</p>
              <h1 className="serif text-4xl sm:text-5xl mb-3">For {siteContent.recipientName}</h1>
              <p className="text-sm sm:text-base text-[#8b7665] max-w-sm mx-auto leading-7 mb-14">
                {siteContent.introLine}
              </p>
            </motion.div>

            <div className={`envelope-scene mb-14 ${opened ? "opened" : ""}`}>
              <div className={`envelope ${opened ? "open" : ""}`}>
                <div className="envelope-back" />
                <div className="letter-card">
                  <span className="script text-4xl text-[#a9575d]">For you</span>
                  <Heart size={17} className="mt-3 text-[#b76e70]" fill="currentColor" />
                </div>
                <div className="envelope-front" />
                <div className="envelope-flap" />
                <div className="seal"><Heart size={22} fill="currentColor" /></div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}
              onClick={() => setOpened(true)}
              className="soft-button bg-[#fffaf0]/60"
            >
              <MailOpen size={16} /> Open your letter
            </motion.button>
            <p className="text-[11px] text-[#9c8876] mt-5 tracking-wide">made with love, and only you in mind ♡</p>
          </motion.section>
        )}
      </AnimatePresence>

      {opened && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>
          <header id="home" className="paper-bg relative min-h-[76vh] flex items-center justify-center px-6 py-24 text-center">
            <div className="absolute top-10 left-8 text-[#c99b89] opacity-60"><Sparkles size={22} /></div>
            <div className="absolute top-20 right-10 text-[#c99b89] opacity-60"><Star size={19} /></div>
            <div className="absolute bottom-20 left-[14%] text-[#c99b89] opacity-50"><Heart size={18} /></div>
            <div className="max-w-3xl fade-up">
              <p className="eyebrow mb-7">A collection of little forever moments</p>
              <h1 className="serif text-5xl sm:text-7xl leading-tight mb-5">Dear {siteContent.recipientName},</h1>
              <p className="script text-4xl sm:text-5xl text-[#a9575d] mb-7">this little place is ours.</p>
              <p className="max-w-xl mx-auto text-sm sm:text-base leading-8 text-[#806d5d]">{siteContent.introLine}</p>
              <div className="ornament mt-9">✦ &nbsp; ♡ &nbsp; ✦</div>
              <a href="#letter" className="inline-flex items-center gap-2 mt-12 text-xs tracking-[.18em] uppercase text-[#8f4f54]">
                Come inside <ArrowDown size={14} />
              </a>
            </div>
          </header>

          <section id="letter" className="paper-bg px-5 py-24">
            <div className="max-w-2xl mx-auto bg-[#fffaf0] border border-[#d9c7aa] shadow-[0_18px_55px_rgba(77,48,35,.09)] px-7 py-12 sm:px-14 sm:py-16 relative">
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-dashed border-[#ddcbb4] pointer-events-none" />
              <div className="relative">
                <div className="text-center mb-10"><Feather className="mx-auto text-[#b76e70] mb-4" size={23} /><p className="eyebrow">A letter from my heart</p></div>
                <h2 className="serif text-2xl sm:text-3xl mb-7 italic">{siteContent.letterGreeting}</h2>
                <div className="space-y-5 text-[.94rem] sm:text-base leading-8 text-[#665448]">
                  {siteContent.letterParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
                <div className="mt-10">
                  <p className="serif italic text-[#806d5d]">{siteContent.letterSignoff}</p>
                  <p className="script text-4xl text-[#a9575d] mt-2">{siteContent.senderName}</p>
                </div>
                <Heart className="text-[#b76e70] mt-8" size={19} fill="currentColor" />
              </div>
            </div>
          </section>

          <section id="memories" className="bg-[#f3e8d5] px-5 py-24">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-14">
                <p className="eyebrow mb-4">Little pieces of forever</p>
                <h2 className="section-title">Our memory book</h2>
                <p className="text-sm text-[#8b7665] mt-4">A few moments I wish I could keep in my pocket.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-9 sm:gap-y-14">
                {siteContent.gallery.map((photo, index) => (
                  <motion.figure
                    key={`${photo.src}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: .15 }}
                    transition={{ delay: (index % 3) * .08 }}
                    className="photo-frame"
                    style={{ ["--tilt" as string]: `${index % 2 === 0 ? -2 : 2}deg` }}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#e8d9c3]">
                      <Image src={photo.src} alt={photo.alt} fill unoptimized sizes="(max-width: 768px) 45vw, 30vw" className="object-cover" />
                    </div>
                    <figcaption className="pt-3 text-center">
                      <p className="serif text-sm sm:text-base">{photo.caption}</p>
                      {photo.date && <p className="text-[9px] sm:text-[10px] uppercase tracking-[.15em] text-[#a18b77] mt-1">{photo.date}</p>}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
              <p className="text-center text-xs text-[#9b8876] mt-12">Replace these sample photos with your own favorite memories ♡</p>
            </div>
          </section>

          <section id="story" className="paper-bg px-5 py-24">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <p className="eyebrow mb-4">Every story has its little chapters</p>
                <h2 className="section-title">The story so far</h2>
                <p className="text-sm text-[#8b7665] mt-4">And the best part is, we're not done yet.</p>
              </div>
              <div className="relative">
                <div className="timeline-line absolute left-[9px] sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-1/2" />
                <div className="space-y-12">
                  {siteContent.timeline.map((item, index) => (
                    <motion.div key={index} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`relative pl-10 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-14 ${index % 2 ? "" : ""}`}>
                      <div className="timeline-dot absolute left-[5px] sm:left-1/2 top-2 w-[9px] h-[9px] rounded-full bg-[#a9575d] sm:-translate-x-1/2" />
                      <div className={`${index % 2 === 0 ? "sm:text-right sm:pr-2" : "sm:col-start-2 sm:row-start-1 sm:pl-2"}`}>
                        <p className="eyebrow mb-2">{item.date}</p>
                        <h3 className="serif text-xl sm:text-2xl mb-2">{item.title}</h3>
                        <p className="text-sm leading-7 text-[#806d5d] max-w-sm sm:ml-auto">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#ead9c5] px-5 py-20 text-center">
            <div className="max-w-xl mx-auto">
              <Heart className="mx-auto text-[#a9575d] mb-5" size={25} fill="currentColor" />
              <p className="eyebrow mb-3">A little count of us</p>
              <p className="serif text-2xl sm:text-3xl">Every day is a page worth keeping.</p>
              <div className="my-8">
                <p className="script text-7xl sm:text-8xl text-[#a9575d]">{days.toLocaleString()}</p>
                <p className="text-xs tracking-[.2em] uppercase text-[#806d5d] mt-2">days and counting</p>
              </div>
              <p className="text-xs text-[#8b7665]">Counting from {new Date(`${siteContent.relationshipStartDate}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} ♡</p>
            </div>
          </section>

          <section className="paper-bg px-5 py-24 text-center">
            <div className="max-w-xl mx-auto">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[#d8b9a6] text-[#a9575d] mb-7"><LockKeyhole size={24} /></div>
              <p className="eyebrow mb-3">One last little thing</p>
              <h2 className="section-title mb-5">Psst... there's a note for you.</h2>
              <p className="text-sm leading-7 text-[#806d5d] mb-8">A tiny surprise, tucked away just for you to find.</p>
              <button onClick={() => setSurpriseOpen(true)} className="soft-button"><MailOpen size={16} /> Open your secret note</button>
            </div>
          </section>

          <footer className="bg-[#49382f] text-[#f8f0df] text-center px-5 py-14">
            <Heart className="mx-auto mb-4 text-[#e6aaa2]" size={19} fill="currentColor" />
            <p className="script text-4xl mb-3">To more memories together</p>
            <p className="text-[10px] tracking-[.2em] uppercase text-[#d4c0a8]">made with love · {new Date().getFullYear()}</p>
          </footer>
        </motion.div>
      )}

      {opened && (
        <>
          <button className="music-button" onClick={toggleMusic} aria-label={musicOn ? "Pause music" : "Play music"}>
            {musicOn ? <Pause size={15} /> : <Play size={15} />} <Music2 size={15} /> {musicOn ? "Pause our song" : "Play our song"}
          </button>
          <AnimatePresence>
            {musicNotice && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-20 right-4 z-30 max-w-[260px] rounded-xl bg-[#fffaf0] border border-[#d9c7aa] p-3 text-xs text-[#665448] shadow-lg">Add your song at <code>public/music/our-song.mp3</code> and set its path in <code>memories.ts</code>. ♡</motion.div>}
          </AnimatePresence>
        </>
      )}

      <AnimatePresence>
        {surpriseOpen && (
          <motion.div className="fixed inset-0 z-50 bg-[#382a25]/65 backdrop-blur-sm flex items-center justify-center p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ y: 25, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 15, scale: .98 }} className="relative max-w-lg w-full bg-[#fffaf0] border border-[#d9c7aa] p-8 sm:p-12 shadow-2xl text-center">
              <button onClick={() => setSurpriseOpen(false)} className="absolute top-4 right-4 text-[#8b7665]" aria-label="Close note"><X size={19} /></button>
              <Sparkles className="mx-auto text-[#b76e70] mb-5" size={24} />
              <p className="eyebrow mb-4">Just between us</p>
              <h3 className="serif text-3xl mb-6">A little reminder ♡</h3>
              <p className="text-sm sm:text-base leading-8 text-[#665448]">{siteContent.surpriseMessage}</p>
              <p className="script text-4xl text-[#a9575d] mt-8">Always yours,</p>
              <button onClick={() => setSurpriseOpen(false)} className="soft-button mt-8">Keep this in my heart</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
