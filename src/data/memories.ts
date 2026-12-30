export type MemoryPhoto = {
  src: string;
  alt: string;
  caption: string;
  date?: string;
};

export type TimelineMemory = {
  date: string;
  title: string;
  description: string;
};

export const siteContent = {
  recipientName: "My First Love",
  senderName: "Your person",
  // IMPORTANT: Replace this with the date you want the counter to start from.
  relationshipStartDate: "2026-12-30", // Replace with the date you want the counter to start from.
  musicSrc: "", // Example: "/music/our-song.mp3"

  introLine: "A little place for all the moments that mean the world to me.",
  letterGreeting: "To my first love,",
  letterParagraphs: [
    "I made this little corner of the internet just for you. It may be simple, but every part of it carries a thought of you and a little piece of what you mean to me.",
    "I want you to have somewhere you can return to whenever you want to remember our moments. The big ones, the quiet ones, and even the ordinary days that somehow become special because you're in them.",
    "Thank you for being part of my days and for giving me memories I never want to take for granted. I may not always find the perfect words, but I hope my actions keep showing you how much you matter to me.",
    "Here's to every memory we've made, every laugh still waiting for us, and all the beautiful little moments that are yet to come."
  ],
  letterSignoff: "With all my heart,",
  timeline: [
    {
      date: "The beginning",
      title: "The day our story started",
      description: "Somehow, one conversation became something I looked forward to. I'm glad our paths crossed."
    },
    {
      date: "A favorite memory",
      title: "The first time we met",
      description: "A moment I can look back on and still smile about. Add your own details here."
    },
    {
      date: "A little closer",
      title: "Our first date",
      description: "One of those days I wish I could press pause on and experience all over again."
    },
    {
      date: "Still unfolding",
      title: "More memories to make",
      description: "This story is still being written, and I can't wait for the pages ahead."
    }
  ] satisfies TimelineMemory[],
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&q=85",
      alt: "A couple holding hands",
      caption: "A moment worth keeping",
      date: "A favorite moment"
    },
    {
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=85",
      alt: "A couple walking together",
      caption: "Anywhere feels lovely with you",
      date: "One lovely day"
    },
    {
      src: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=85",
      alt: "Soft pink flowers",
      caption: "A little reminder of you",
      date: "Just because"
    },
    {
      src: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900&q=85",
      alt: "Friends laughing together",
      caption: "The kind of happiness I want to remember",
      date: "A happy memory"
    },
    {
      src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85",
      alt: "Golden sunset over a field",
      caption: "Here's to more sunsets together",
      date: "A day to remember"
    },
    {
      src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=85",
      alt: "Delicate flowers in warm light",
      caption: "For someone who makes life bloom",
      date: "Always"
    }
  ] satisfies MemoryPhoto[],
  surpriseMessage: "If you're reading this, here's one more thing I want you to know: even on the most ordinary days, you are someone I feel lucky to have in my life. I hope we keep choosing patience, honesty, laughter, and each other. I love the memories we've made, and I'm excited for the ones we haven't made yet. ♡"
};
