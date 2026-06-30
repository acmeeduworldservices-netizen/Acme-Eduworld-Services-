/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: string;
  genre: string;
}

// Iconic real-world hit templates for each legend
const ARTIST_BASES: { [key: string]: { name: string; genre: string; classics: string[] } } = {
  snoop: {
    name: "Snoop Dogg",
    genre: "West Coast Hip Hop",
    classics: [
      "Gin and Juice",
      "Drop It Like It's Hot",
      "Who Am I? (What's My Name?)",
      "Beautiful",
      "Nuthin' But a 'G' Thang",
      "Lay Low",
      "Bitch Please",
      "Murder Was the Case",
      "Sensual Seduction",
      "Doggy Dogg World",
      "Vato",
      "Lodi Dodi",
      "Tha Shiznit",
      "Snoop's Upside Ya Head",
      "Aint No Fun (If the Homies Cant Have None)",
      "Sweat",
      "Gangsta Luv",
      "Stoner's Anthem",
      "Groupie Luv",
      "From tha Chuuuch to da Palace"
    ]
  },
  icecube: {
    name: "Ice Cube",
    genre: "Gangster Rap & Boom Bap",
    classics: [
      "It Was a Good Day",
      "You Know How We Do It",
      "Check Yo Self",
      "No Vaseline",
      "We Be Clubbin'",
      "Friday",
      "Why We Thugs",
      "Go to Church",
      "The Wrong Nigga to Fuck With",
      "Legal Paper",
      "Bow Down",
      "Bop Gun (One Nation)",
      "What Can I Do?",
      "My Summer Vacation",
      "Ghetto Bird",
      "Pushin' Weight",
      "You Can Do It",
      "Hello",
      "Express Yourself",
      "Steady Mobbin'"
    ]
  },
  natedogg: {
    name: "Nate Dogg",
    genre: "G-Funk & Soulful R&B",
    classics: [
      "Regulate (feat. Warren G)",
      "Never Leave Me Alone",
      "Nobody Does It Better",
      "I Got Love",
      "These Days",
      "G-Funk Classics",
      "One More Day",
      "Music & Me",
      "Shake That (feat. Eminem)",
      "Keep It G.A.N.G.S.T.A.",
      "Hardest Man In Town",
      "Your Wife",
      "Real Pimp",
      "Deuces 'N Trayz",
      "Puppy Love",
      "Concrete Streets",
      "Backdoor",
      "Dirty Ryder",
      "Get Up",
      "The Next Episode (Classic Hook)"
    ]
  },
  usher: {
    name: "Usher",
    genre: "Nostalgic R&B & Neo-Soul",
    classics: [
      "Yeah! (feat. Lil Jon & Ludacris)",
      "Burn",
      "Confessions Part II",
      "U Got It Bad",
      "My Boo",
      "U Remind Me",
      "Caught Up",
      "Climax",
      "Nice & Slow",
      "You Make Me Wanna...",
      "DJ Got Us Fallin' In Love",
      "OMG",
      "Love in this Club",
      "Superstar",
      "U Don't Have to Call",
      "Trading Places",
      "Throwback",
      "Moving Mountains",
      "Good Kisser",
      "Hey Daddy (Daddy's Home)"
    ]
  },
  mase: {
    name: "Mase",
    genre: "East Coast Shiny Suit Era",
    classics: [
      "Feel So Good",
      "What You Want",
      "Lookin' at Me",
      "Welcome Back",
      "Breathe, Stretch, Shake",
      "24 Hrs. to Live",
      "Been Around the World (Hook)",
      "Tell Me What You Want",
      "Mo Money Mo Problems (Verse)",
      "All I Ever Wanted",
      "Get Ready",
      "Jealous Guys",
      "Cheat on You",
      "Stay Out of My Way",
      "My Harlem Lullaby",
      "Got To Hustle",
      "Intro (Harlem World)",
      "Do You Wanna Hurt Me",
      "Will They Die For You?",
      "Radio Outtakes"
    ]
  },
  puffdaddy: {
    name: "Puff Daddy",
    genre: "Bad Boy Golden Era Hip-Hop",
    classics: [
      "I'll Be Missing You",
      "Can't Nobody Hold Me Down",
      "Been Around the World",
      "It's All About the Benjamins",
      "Victory",
      "Satisfy You (feat. R. Kelly)",
      "Bad Boy for Life",
      "Best Friend",
      "I Need a Girl (Part One)",
      "I Need a Girl (Part Two)",
      "Shake Ya Tailfeather",
      "Show Me Your Soul",
      "Diddy",
      "Angels",
      "Come with Me",
      "Do You Like It...",
      "P.E. 2000",
      "Tell Me (feat. Christina Aguilera)",
      "Through the Pain",
      "We'll Always Love Biggie"
    ]
  },
  jarule: {
    name: "Ja Rule",
    genre: "2000s Melodic R&B / Rap",
    classics: [
      "Always on Time (feat. Ashanti)",
      "Mesmerize (feat. Ashanti)",
      "Put It On Me",
      "I'm Real (Remix)",
      "Livin' It Up (feat. Case)",
      "Between Me and You",
      "Down 4 U",
      "Wonderful (feat. R. Kelly & Ashanti)",
      "The Reign",
      "Holla Holla",
      "New York (feat. Fat Joe & Jadakiss)",
      "Clap Back",
      "Caught Up",
      "Thug Lovin'",
      "Daddy's Little Baby",
      "How We Believe",
      "Murder Reigns",
      "Race Against Time",
      "One of Us",
      "Rule 3:2"
    ]
  },
  biggie: {
    name: "The Notorious B.I.G.",
    genre: "Brooklyn Boom Bap Lyricism",
    classics: [
      "Juicy",
      "Big Poppa",
      "Hypnotize",
      "Mo Money Mo Problems",
      "One More Chance",
      "Gimme the Loot",
      "Warning",
      "Ten Crack Commandments",
      "Going Back to Cali",
      "Sky's the Limit",
      "Who Shot Ya?",
      "Suicidal Thoughts",
      "Notorious Thugs",
      "Nasty Boy",
      "Kick in the Door",
      "Machine Gun Funk",
      "Everyday Struggle",
      "What's Beef?",
      "Get Money",
      "Unbelievable"
    ]
  },
  tupac: {
    name: "Tupac Shakur",
    genre: "Poetic West Coast Hip Hop",
    classics: [
      "California Love",
      "Dear Mama",
      "Changes",
      "Ambitionz Az a Ridah",
      "Keep Ya Head Up",
      "I Ain't Mad at Cha",
      "All Eyez on Me",
      "Hail Mary",
      "To Live & Die in L.A.",
      "How Do U Want It",
      "Picture Me Rollin'",
      "Me Against the World",
      "So Many Tears",
      "Brenda's Got a Baby",
      "Life Goes On",
      "Hit 'Em Up",
      "Unconditional Love",
      "Thugz Mansion",
      "Do For Love",
      "Ghetto Gospel"
    ]
  }
};

// Selection of highly loopable chill preview beats from Mixkit for back-end study playability
const SOURCE_AUDIO_POOL = [
  "https://assets.mixkit.co/music/preview/mixkit-lazy-vibe-324.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-glowing-94.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-serenade-590.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-hip-hop-02-738.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-ghetto-groove-85.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-737.mp3",
  "https://assets.mixkit.co/music/preview/mixkit-sleepy-cat-241.mp3"
];

// Helper to generate exactly 50 songs per artist programmatically with premium titles/mixes
export function generateTotalCatalog(): Track[] {
  const finalCatalog: Track[] = [];

  Object.entries(ARTIST_BASES).forEach(([key, value]) => {
    // Generate 50 songs for this specific artist
    for (let index = 1; index <= 50; index++) {
      let title = "";
      
      if (index <= value.classics.length) {
        // Grab legendary real classics
        title = value.classics[index - 1];
      } else {
        // Elegant structural fillers (representing real b-sides, VIP cuts, live tapes, unreleased studio demos)
        const classicSeed = value.classics[(index) % value.classics.length];
        const modifiers = [
          "Instrumental Study Mix",
          "Vintage Studio Dub",
          "Unreleased Vinyl Demo",
          "Lofi Lounge Refix",
          "Acoustic Soul Session",
          "Classic 90s Acapella Blend",
          "Live at Capital Suite",
          "Harlem World Radio Cut",
          "Late Night Instrumental Loop",
          "OG Street Symphony Edit"
        ];
        const modifier = modifiers[index % modifiers.length];
        title = `${classicSeed} (${modifier})`;
      }

      // Assign realistic duration cycles
      const min = 2 + (index % 3);
      const sec = String((index * 13) % 60).padStart(2, '0');
      const duration = `${min}:${sec}`;

      // Pick loop stream safely
      const audioUrl = SOURCE_AUDIO_POOL[index % SOURCE_AUDIO_POOL.length];

      finalCatalog.push({
        id: `${key}-song-${index}`,
        title: title,
        artist: value.name,
        url: audioUrl,
        duration: duration,
        genre: value.genre
      });
    }
  });

  return finalCatalog;
}

export const EXHAUSTIVE_PLAYLIST = generateTotalCatalog();
