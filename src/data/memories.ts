export type TimelineMemory = {
  date: string;
  title: string;
  description: string;
  photo: {
    src: string;
    alt: string;
  };
};

export const siteContent = {
  recipientName: "Keira",
  senderName: "Your person",
  relationshipStartDate: "2026-11-02",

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
      description: "Somehow, one conversation became something I looked forward to. I'm glad our paths crossed.",
      photo: {
        src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&q=85",
        alt: "A couple holding hands"
      }
    },
    {
      date: "A favorite memory",
      title: "The first time we met",
      description: "A moment I can look back on and still smile about. Add your own details here.",
      photo: {
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=85",
        alt: "A couple walking together"
      }
    },
    {
      date: "A little closer",
      title: "Our first date",
      description: "One of those days I wish I could press pause on and experience all over again.",
      photo: {
        src: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1200&q=85",
        alt: "Soft pink flowers"
      }
    },
    {
      date: "Still unfolding",
      title: "More memories to make",
      description: "This story is still being written, and I can't wait for the pages ahead.",
      photo: {
        src: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200&q=85",
        alt: "Friends laughing together"
      }
    }
  ] satisfies TimelineMemory[]
    ],
  displayText: {
    envelopeEyebrow: "A letter, just for you",
    envelopeHeading: "A little something for you",
    tapHint: "Tap the little heart to open ♡",
    envelopeFooter: "made with love, and only you in mind ♡",
    heroEyebrow: "A collection of little forever moments",
    heroScript: "this little place is ours.",
    comeInside: "Come inside",
    letterEyebrow: "A letter from my heart",
    storyEyebrow: "Every story has its little chapters",
    storyHeading: "The story so far",
    storySubheading: "And the best part is, we're not done yet.",
    counterEyebrow: "A little count of us",
    counterText: "Every day is a page worth keeping.",
    counterLabel: "days and counting",
    footerScript: "To more memories together",
    footerCredit: "made with love"
  }
};
};
