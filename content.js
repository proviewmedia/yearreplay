// Everything in the experience comes from this file.
// Moments play in the order written here. No dates are shown.
// Photo moment: { title, short, text, photos: [...] }
//   short = the one line shown in the replay. text = the fuller line on the scroll page.
//   Two or three photos of the same event show as a small stack. Never reuse a photo anywhere else.
//   pageOnly: true  = scroll page only, left out of the replay.
// Stat moment: { type: "stat", number, label, text, replayOnly: true }  (replay only)

window.REPLAY = {
  year: "2026",
  from: "Jenn & Mel",
  // Name at the very end of the page (closing signature and footer)
  signature: "Jenn, Mel & Jaia",
  secondsPerMoment: 5,
  // Background music for the replay. Public domain: US Air Force Band of Mid-America, Jingle Bells (2020), via Wikimedia Commons.
  music: "audio/jingle-bells.mp3",

  cover: {
    kicker: "A holiday card from Jenn & Mel",
    title: "Our year,\non replay",
    // Faded prints behind the big year. These photos are used only here.
    collage: ["photos/c-amalfi.jpg", "photos/c-charleston.jpg", "photos/c-dinner.jpg", "photos/c-balloon.jpg",
      "photos/c-anw.jpg", "photos/c-shore.jpg", "photos/c-sunset.jpg", "photos/c-lights.jpg",
      "photos/c-stadium.jpg", "photos/c-santa.jpg"]
  },

  moments: [
    { title: "Spending time with friends",
      short: "Friends came to see us, and we went to see them.",
      text: "Friends came out to Vegas, and we flew out to see friends too. Rooftops, long brunches and a lot of catching up.",
      photos: ["photos/friends-rooftop.jpg", "photos/friends-house.jpg", "photos/friends-brunch.jpg"] },
    { title: "35 and 31", pageOnly: true,
      text: "Jenn turned 35 and Mel turned 31 this year.",
      photos: ["photos/bday-bellagio.jpg"] },
    { title: "Mexico, twice",
      short: "Mel got scuba certified in Cancun.",
      text: "Mexico City, then Cancun, where Mel got scuba certified so we could finally dive together.",
      photos: ["photos/cancun-scuba.jpg", "photos/cancun-palms.jpg", "photos/mexico-city.jpg"] },
    { title: "Across Nevada",
      short: "Elko, Great Basin and a lot of highway.",
      text: "A big road trip for Mel's first landscape exhibit: seven hours up to Elko and a stop at Great Basin, the only national park in Nevada.",
      photos: ["photos/nv-telephoto.jpg", "photos/nv-cathedral.jpg", "photos/nv-elko.jpg"] },
    { title: "Our backyard", pageOnly: true,
      text: "The Knights and the Avalanche both made the playoffs. Both lost. Add concerts at the Sphere and a lot of miles on the motorcycle.",
      photos: ["photos/vegas-hockey.jpg", "photos/vegas-sphere.jpg", "photos/vegas-moto.jpg"] },
    { title: "On the wall",
      short: "Mel's first photo exhibit. Six months on the wall.",
      text: "Mel's first photo exhibit opened. It was renewed, so it hung for six months in all.",
      photos: ["photos/exhibit.jpg"] },
    { title: "Alaska", pageOnly: true,
      text: "Bikes, rain jackets and Denali.",
      photos: ["photos/alaska-denali.jpg"] },
    { title: "World Cup weekend",
      short: "FIFA 26 in San Francisco.",
      text: "San Francisco for FIFA 26, with the Golden Gate and the park in between.",
      photos: ["photos/sf-fifa.jpg", "photos/sf-bridge.jpg", "photos/sf-windmill.jpg"] },
    { title: "America at 250", pageOnly: true,
      text: "We celebrated the 250th at Hoover Dam and on the trail.",
      photos: ["photos/hoover-dam.jpg", "photos/hike-250.jpg"] },
    { title: "Jaia came too",
      short: "She tagged along on everything.",
      text: "Hikes, paddles and road trips. She tagged along on all of it, and got a treat for every one.",
      photos: ["photos/jaia-cream.jpg", "photos/jaia-paddle.jpg", "photos/jaia-donuts.jpg"] },
    { title: "Moving more", pageOnly: true,
      text: "A year focused on health. Mel did his second triathlon in St George, Utah, we ran with friends, and Mel bought his first set of golf clubs.",
      photos: ["photos/fit-triathlon.jpg", "photos/fit-runclub.jpg", "photos/fit-golf.jpg"] },
    { title: "Myrtle Beach", pageOnly: true,
      text: "Sand, towels and one last sunset to end the summer.",
      photos: ["photos/myrtle-beach.jpg"] },
    { title: "Europe with Michael",
      short: "A cruise with Jenn's brother Michael.",
      text: "One cruise with Jenn's brother Michael: Venice, Montenegro, Greece, Croatia, Sicily and finally Rome.",
      photos: ["photos/cruise-gondola.jpg", "photos/cruise-deck.jpg", "photos/cruise-colosseum.jpg"] },
    { type: "stat", replayOnly: true, number: "5", label: "countries abroad",
      text: "Mexico, Italy, Croatia, Montenegro and Greece." },
    { title: "Chicago",
      short: "A half marathon and Jenn's family.",
      text: "Mel ran the Chicago half marathon, then we had hot dogs, saw the Bean and spent time with Jenn's family.",
      photos: ["photos/chicago-medal.jpg", "photos/chicago-bean.jpg", "photos/chicago-game.jpg"] },
    { title: "Wedding season",
      short: "Friends on both sides got married.",
      text: "Friends on both sides got married this year, so we crossed the country to celebrate them.",
      photos: ["photos/wedding-1.jpg", "photos/wedding-2.jpg", "photos/wedding-3.jpg"] },
    { type: "stat", replayOnly: true, number: "1.6x", label: "around the Earth",
      text: "38,675 miles over 27 flights." },
    { title: "Next stop, College Station",
      short: "Moving to Texas next year.",
      text: "We are moving to Texas next year, so we ended this one house shopping.",
      photos: ["photos/house-lot.jpg"] }
  ],

  summary: {
    title: "2026 in one look",
    stats: [
      { number: "38,675", label: "miles flown" },
      { number: "5", label: "countries abroad" },
      { number: "2", label: "finish lines" },
      { number: "1", label: "very good dog" }
    ]
  },

  closing: {
    title: "Happy holidays",
    text: "A great year with friends and family. Thank you for being part of it. Here is to more adventures in 2027.",
    signoff: "With love,"
  }
};
