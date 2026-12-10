/* =========================================================================
   config.js  ·  "Your Name in Lights"  ·  Birthday-Website V3
   -------------------------------------------------------------------------
   EVERYTHING you can change lives in this one file: her name, your photos,
   the song, your message and every word on the screen. You never need to
   touch any other file.

   How to edit safely (no coding needed):
   1. Change only the words between the quote marks "like this".
      Apostrophes are fine inside them:  "I'm here"  works.
   2. Keep the commas at the ends of lines exactly where they are.
   3. Your message (part 7) sits between two backticks  `  ...  `
      Type it line by line. Leave ONE empty line to start a new card.
      Never type a backtick inside it.
   4. Save, then open  index.html?preview  in your browser. It skips the
      countdown and lists "rehearsal notes" if anything needs fixing.
   5. Lines that start with // are notes for you. The page ignores them.
   ========================================================================= */
window.BDAY_CONFIG = {

  /* ---------- 1. Who it's for --------------------------------------------- */
  name: "Nidhayyyyy",      // his name, the way you'd write it in a sentence
  nickname: "Nidhayyyy",  // what you call him. "" = use his name instead
  lights: "Nidhayyy",    // what the sign spells at the big moment (up to 20 letters)
  portrait: "assets/images/nidhay.jpeg",   // his picture for the "Starring" slide. "" = none

  /* ---------- 2. Who it's from -------------------------------------------- */
  from: "",              // your name. "" = your name is never shown anywhere
  replyLink: "",         // optional: a link he can tap at the very end to message you,
  // e.g. "https://wa.me/6281234567890". "" = no button

  /* ---------- 3. Dates and clocks ----------------------------------------- */
  birthdayDate: "",      // set to "2026-12-11" if you want it locked until midnight on his birthday.
  // "" = unlocked right away. Testing? Open index.html?preview to skip the lock.
  locale: "en-US",       // how dates are written: "en-US", "en-GB", "en-IN", ...
  clock: "12h",          // "12h" shows 12:03 AM, "24h" shows 00:03

  /* ---------- 4. The cake -------------------------------------------------- */
  age: 18,               // Born Dec 11, 2008 — puts "1" and "8" number candles on the cake
  candles: 5,            // fallback plain candles if age is set to null (1 to 9)

  /* ---------- 5. Photos & short video clips (1 to 12, any shape) ------------ */
  // Every photo or short video is shown whole, never cropped. "caption" is optional: "" = none.
  // Supports images (.jpg, .png, .webp) and short silent looping videos (.mp4, .webm, .mov).
  // Replace assets/videos/clip1.mp4 with your own 3–5 second clip whenever you're ready.
  photos: [
    { src: "assets/images/photo.jpeg", caption: "" },
    { src: "assets/videos/vdo.mp4", caption: "" },
    // { src: "assets/images/photo3.jpg", caption: "" },
  ],

  /* ---------- 6. Music ----------------------------------------------------- */
  music: {
    src: "assets/audio/hbd.mp3",   // "" = no music at all
    volume: 0.48,                   // 0 (silent) to 1 (full)
    // At the big moment the room sings "happy birthday dear ..." and his name
    // lights up exactly on the name. These three numbers fit hbd.mp3 only.
    // Using another song? Leave them alone: when your song is a different
    // length, the page notices and restarts your song from the top instead.
    nameAt: 50.36,                 // the second where hbd.mp3 sings the name
    beat: 0.673,                   // seconds per beat (89 beats a minute)
    songLength: 77.45              // how long hbd.mp3 is, in seconds
  },

  /* ---------- 7. Your message ---------------------------------------------- */
  // One line here = one line on a card. An EMPTY line starts the next card.
  // Up to 5 lines fit on a card; a longer card is split into smaller cards for you.
  message: `
Ten years since 4th standard.
We’ve basically grown up together,
from hanging out every chance we got
to somehow standing here at 18.

Having you around these 10 years has 
meant more than you know. Happy 18th, Nidhayyy. 
Always in your corner.

Acha ek aur cheez... LEGA?
`,

  /* ---------- 8. Analytics (optional) -------------------------------------- */
  googleAnalyticsId: "",   // "" = no tracking script is loaded at all

  /* ---------- 9. Every word on the screen ---------------------------------- */
  // Reword or translate anything below. Words in {curly braces} are filled in
  // for you, so keep them as they are:
  //   {name} {nickname} {from} {lights} {age} {time} {date} {n} {total}
  // A line that uses {from} is simply not shown while "from" (part 2) is "".
  ui: {
    meta: {
      title: "Happy 18th, {name}"                         // the browser tab
    },
    chrome: {                                             // the thin bar at the top
      slate: "Scene {n} of {total}",
      soundHint: "(Turn your sound on)",
      pauseMusic: "Pause music",
      playMusic: "Play music"
    },
    countdown: {                                          // only if birthdayDate is in the future
      slug: "INT. A DARK ROOM — ALMOST MIDNIGHT",
      lead: "Hold on, {nickname}.",
      line: "This unlocks at midnight on December 11.",
      oneDay: "{n} DAY",                                  // shown before the clock: 1 DAY 03:14:09
      manyDays: "{n} DAYS",                               // 2 DAYS 03:14:09
      hint: "(Keep this open. It starts on its own.)",
      timerLabel: "Time left until midnight"              // read aloud by screen readers
    },
    dark: {                                               // scene 1: the dark room
      slug: "INT. A DARK ROOM — {time}",
      leadOfficial: "Welcome to 18, {name}.",             // first hour of the day
      leadToday: "It’s officially your day, {name}.",     // later on the birthday
      leadDefault: "Happy birthday bhai, {name}.",                 // any other time
      line: "Light jala",
      cordLabel: "Pull for the lights",
      cordAria: "Pull the cord to turn on the lights",
      cordHint: "(Or just tap it.)",
      lightsUp: "(Ajaaaaa)",
      midnight: "(Right at midnight. Respect.)",
      playRecord: "Put the music on"
    },
    record: {                                             // scene 2: the record player
      playing: ".",
      blocked: "(No sound? Tap Play music up top.)",
      missing: "(Quiet tonight, but the show goes on.)",
      projectorOn: "Turn on the projector"
    },
    projector: {                                          // scene 3: the photos & video clips
      starring: "YE KON HAIII 🤣",
      portraitAlt: "{name}",
      next: "Next slide",
      back: "Back",
      skip: "Skip to the cake",
      counter: "Slide {n} / {total}",
      photoAlt: "Slide {n} of {total}",
      captionHint: "(add a caption in config.js)",        // only seen with ?preview
      bringCake: "Bring out the cake"
    },
    cake: {                                               // scene 4: candles and the wish
      enter: "(Candle jala aur apni wish mang)",
      strike: "Strike a match",
      strikeHint: "(Tap it, or swipe the match along the box.)",
      light: "Light the candles",
      lightHint: "(Touch the flame to each wick, or tap Light the candles.)",
      counter: "{n} of {total} lit",
      candleAria: "Light candle {n} of {total}",
      wish: "Make a real wish. Take a second.",
      hold: "Hold to blow them out",
      holdLonger: "Hold it a bit longer.",
      useMic: "or blow into your mic",
      micNote: ":)",
      listening: "Go ahead, blow.",
      micFailed: "Didn’t catch that. Hold the button instead."
    },
    peak: {                                               // scene 5: your name in lights
      title: "Happy birthday,",
      wishMade: "(Wish locked in at {time}. Don’t tell anyone.)",
      openCard: "Read what I wrote",
      encore: "Light it up again",
      sr: "Happy birthday, {name}. Your name is in lights.",
      srCustom: "Happy birthday, {name}. The sign says {lights}."
    },
    card: {                                               // scene 6: the cue cards
      next: "Next card",
      back: "Back",
      counter: "{n} / {total}",
      cardLabel: "Card {n} of {total}",
      lightsOff: "Turn off the lights",
      readAll: "Read it all at once"
    },
    letter: {                                             // the whole message on one page
      heading: "For {nickname}",
      stamp: "({date} · {time})",
      signoff: "— {from}",
      save: "Save this as a picture",
      saved: "(Saved. Check your downloads.)",
      savedIos: "(Press and hold the picture to save it.)",
      close: "Close",
      fileName: "happy-18th-{name}"
    },
    curtain: {                                            // scene 7: closing
      direction: "(Big year ahead, man. Go take it.)",
      title: "Happy 18th, {name}.",
      playbill: "Turning 18 · {date} · {time}",
      credit: "Made for you by {from}.",
      replay: "Watch it again",
      relight: "or light the candles again",
      reply: "Message {from}",
      replyNoName: "Message me"
    },
    rehearsal: {                                          // notes for YOU, only with ?preview
      heading: "REHEARSAL NOTES",
      start: "(Tap anywhere to start the show.)",
      roll: "(Rehearsal: {scene}. Tap anywhere to roll.)",
      photoFailed: "{file} didn’t load, so it’s skipped.",
      tooManyPhotos: "Only the first 12 photos are shown.",
      portraitFailed: "{file} didn’t load. The Starring slide shows the name only.",
      musicFailed: "{file} didn’t load. The show runs without music.",
      songSync: "Your song isn’t {seconds} seconds long, so the big moment restarts it from the top.",
      signTrimmed: "The sign fits 20 characters, so it shows “{lights}”.",
      signEmoji: "The sign can’t light up emoji (a heart works), so it shows “{lights}”.",
      signSmall: "On phones the sign comes out small. A shorter word, or two words, reads bigger.",
      dateInvalid: "birthdayDate “{value}” isn’t a date like 2026-12-11, so there’s no countdown.",
      cardSplit: "A card had more than 5 lines, so it was split to fit.",
      replyRefused: "replyLink should start with https://, so the Write back button is hidden.",
      missingText: "Some words are missing in config.js: {key}.",
      unknownWord: "{key} has {word}, which the page doesn’t know, so it’s left out. Check the spelling."
    }
  }
};
