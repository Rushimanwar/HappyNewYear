/* ============================================================================
   OUR WINTER WORLD: everything personal lives in this one file.

   Save it, refresh the page, and your changes are there. Nothing to build.

   Tips
   - Keep text inside the "quotes", and keep the comma at the end of each line.
   - Emoji and Hindi text both work.
   - To write a " inside a message, use \" instead.
   - You can use these words inside any text and they fill themselves in:
       {love}   the name you set below (or "My Love" when left empty)
       {you}    your own name
       {year}   the new year
       {years}  how many years you are celebrating
       {days}   days since togetherSince
   ========================================================================= */

window.LOVE_CONFIG = {

  /* ---------- Names and dates ---------- */
  names: {
    love: "Priuu",            // e.g. "Priya". Empty shows "My Love".
    you: "Rishi",             // e.g. "Rahul". Signs the final greeting when set.
  },

  newYear: 2027,
  yearsTogether: 2,
  togetherSince: "2025-01-01", // "YYYY-MM-DD". Adds a "days together" line to the finale. Empty hides it.


  /* ---------- Opening ---------- */
  opening: {
    gateLine: "I made you a little world.",
    gateHint: "Turn the sound up, and take your time.",
    startButton: "Tap to Start Our Music",
    quietButton: "Enter without sound",

    newYearGreeting: "Happy New Year, {love} ❤️",
    anniversaryGreeting: "Celebrating {years} Beautiful Years of Togetherness 💕",
    message: "Every light down there is for something you gave me. Come, let me show you.",
  },


  /* ---------- Music ----------
     The song plays through YouTube's own player, which starts closed. The
     small arrow button opens it. It never opens by itself.
     No video at all: save an MP3 you have the rights to as our-song.mp3 in
     the website folder (next to index.html) and it is used instead. */
  music: {
    youtubeUrl: "https://youtu.be/__ZvXBf1rmw",
    audioFile: "our-song.mp3",
    startAt: "0:21",          // the song begins here, and comes back here each time it repeats
    title: "Our song",
    volume: 60,               // 0 to 100
  },


  /* ---------- Firework sounds ---------- */
  crackers: {
    sound: true,              // false for silent fireworks
    volume: 70,               // 0 to 100
  },


  /* ---------- Words written in the snow with a stick, around the tree ----------
     Four quotes, one for each side of the tree. The first is the one in front.
     60 to 170 letters each looks best. An empty list [] removes them. */
  snowQuotes: [
    "Priu, even if every river froze and every star fell asleep, my heart would still find its way to you, in this life and in every life after it.",
    "There are a million stars in this winter sky, yet I have only ever made one wish, and every single time, it was you.",
    "Snow will melt and seasons will change, but my hand will always look for yours, on every road and in every year.",
    "If I could live one day again, I would choose the day we met, just to fall in love with your smile for the first time, twice.",
  ],


  /* ---------- Gift boxes ----------
     One entry = one gift box. Add or remove entries to change how many there are.

     photo    a file in the photos folder. Easiest way to swap: save your picture
              over photo-1.jpg, photo-2.jpg ... and change nothing here.
     caption  handwritten under the photo
     date     small line under the caption (optional)
     wrap     crimson, ivory, emerald, plum, midnight, rose, champagne, teal
     place    "ground" (under the tree) or "tree" (hanging on it)            */
  gifts: [
    { photo: "photos/photo-1.jpg", caption: "Where our story began: Instagram",                      date: "26 November 2024", wrap: "crimson",   place: "ground" },
    { photo: "photos/photo-2.jpg", caption: "The day I couldn't stop smiling: our first meeting",    date: "1 January 2025", wrap: "ivory",     place: "ground" },
    { photo: "photos/photo-3.jpg", caption: "You, me, and the long way home from Mahabaleshwar",     date: "", wrap: "midnight",  place: "ground" },
    { photo: "photos/photo-4.jpg", caption: "My favourite view: in your godi",                       date: "", wrap: "rose",      place: "tree"   },
    { photo: "photos/photo-5.jpg", caption: "Even the rain liked us at Matheran",                    date: "", wrap: "emerald",   place: "ground" },
    { photo: "photos/photo-6.jpg", caption: "One of our little adventures: climbing Rajgad",         date: "", wrap: "champagne", place: "tree"   },
    { photo: "photos/photo-7.jpg", caption: "A night I'd live again: the first of our six together", date: "10 June 2025", wrap: "plum",      place: "ground" },
    { photo: "photos/photo-8.jpg", caption: "Two years, and still my home",                          date: "1 January 2027", wrap: "teal",      place: "tree"   },
    { photo: "photos/photo-9.jpg", caption: "Snow, sunglasses, and your smile",                       date: "", wrap: "midnight",  place: "ground" },
    { photo: "photos/photo-10.jpg", caption: "A quiet lake, and you",                                  date: "", wrap: "emerald",   place: "ground" },
    { photo: "photos/photo-11.jpg", caption: "All in white, side by side",                             date: "", wrap: "ivory",     place: "tree"   },
  ],


  /* ---------- Sticky notes ----------
     One entry = one note on the tree. Add or remove entries freely.

     label    the few words visible on the tree
     message  what it says when opened. Use \n for a new line.
     color    butter, blush, mint, sky, lilac, peach, cream, rose
     design   lined, hearts, grid, stripes, dots, stars, vine, plain          */
  notes: [
    { label: "for you",         color: "butter", design: "lined",
      message: "Two years ago you were someone I was hoping to know.\nToday you are the first person I look for in every room." },
    { label: "a secret",        color: "blush",  design: "hearts",
      message: "I still read our old messages.\nI still smile at the same places." },
    { label: "read me",         color: "sky",    design: "stars",
      message: "If I could keep only one sound from these two years, it would be you laughing at something that wasn't even funny." },
    { label: "psst...",         color: "mint",   design: "grid",
      message: "Home stopped being a place for me.\nIt became wherever you are, asking if I have eaten." },
    { label: "remember?",       color: "lilac",  design: "vine",
      message: "We have had easy days and difficult ones.\nI would choose every single one again, because you were in all of them." },
    { label: "promise",         color: "peach",  design: "stripes",
      message: "I promise to hold your hand in the crowd, share the last bite, and always, always let you know when I reach home." },
    { label: "my reason",       color: "cream",  design: "plain",
      message: "People ask why I look so happy these days.\nI just say your name in my head, and let them wonder." },
    { label: "year three",      color: "rose",   design: "dots",
      message: "Two years down, a lifetime to go.\nSave me the seat next to you. I am not going anywhere." },
  ],


  /* ---------- Finale ---------- */
  finale: {
    button: "Our anniversary",
    title: "Happy 2nd Anniversary",
    message: "Two winters, two summers, and a thousand ordinary days that became my favourite ones because you were there.",
    daysLine: "{days} days together, and I'm still counting.",
    greeting: "Here's to {year}, and to every year after it, with you, Priu.",
    signOff: "Forever yours",
    closeButton: "Back to our tree",
  },


  /* ---------- Small texts ---------- */
  hints: {
    touch: "Drag to look around, pinch to come closer. Tap a gift or a note.",
    mouse: "Drag to look around, scroll to come closer. Click a gift or a note.",
    music: "Tap the music button below to start our song.",     // only if the browser held the song back
    simple: "Tap a gift or a note to open it.",     // shown when a browser has no 3D
    allFound: "You found every surprise. There is one more.",
  },
};
