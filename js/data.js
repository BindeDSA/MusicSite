/**
 * JABARI NURUDDIN (BARRY THE BINARY) - OFFICIAL ARTIST DATA & CATALOG
 * Incorporates lyrical philosophy (entendres, cadence switches, rhyme schemes),
 * prioritized external music links (YouTube, SoundCloud, BandLab), and track metadata.
 */

const ARTIST_DATA = {
  name: "Jabari Nuruddin",
  stageName: "Barry The Binary",
  tagline: "Entendres and cadence switches are the root of lyrical technicality, bound by intricate rhyme scheme play.",
  
  philosophy: {
    core: "Entendres, sudden cadence switches, and complex rhyme schemes form the DNA of true lyrical technicality.",
    pillars: [
      {
        title: "Multi-Layered Entendres",
        desc: "Constructing bars that operate on dual and triple frequencies simultaneously—bridging algorithmic logic, philosophical metaphors, and real-life introspection."
      },
      {
        title: "Dynamic Cadence Switches",
        desc: "Permutating flow states mid-verse with polyrhythmic speed changes, shifting pocket accents, and breathless vocal control."
      },
      {
        title: "Intricate Rhyme Scheme Play",
        desc: "Weaving mosaic rhymes, multi-syllabic assonance, and internal symmetrical cadences that reward attentive listeners."
      }
    ]
  },

  shortBio: "Underground lyricist, MC, producer, and the 'King of Algs'. Known for dense multisyllabic rhyme schemes, rapid flow switches, soulful boom-bap production, and uncompromising pen craft.",
  
  fullBio: {
    lead: "Jabari Nuruddin, rapping under the moniker Barry The Binary, crafts dense underground hip-hop rooted in the belief that entendres and cadence switches define the pinnacle of lyrical technicality.",
    paragraphs: [
      "Known worldwide in the speedcubing sphere as the 'King of Algs' for memorizing and executing thousands of complex permutation formulas with instantaneous reflex, Jabari approaches songwriting as an interlocking matrix of sound, cadence, and emotion.",
      "His music moves effortlessly from soulful introspective confessionals over dusty sample chops ('Look Outside', 'Peace', 'Forewords') to fierce, relentless lyrical exhibitions ('Haikus', 'Sisyphus', 'Demonstrating Skill').",
      "Rejecting superficial formulas, Barry The Binary prioritizes substance, authentic narrative, and the timeless art of the bar—creating music for listeners who appreciate the depth of language and the pulse of honest rhythm."
    ],
    highlights: [
      { number: "1000+", label: "Algorithms Mastered", detail: "Speedcubing 'King of Algs'" },
      { number: "25+", label: "Original Recordings", detail: "Vault catalog & releases" },
      { number: "100%", label: "Lyrical Integrity", detail: "Entendres, cadences & rhyme craft" }
    ],
    quote: "Entendres and cadence switches are the root of lyrical technicality, along with rhyme scheme play."
  },

  photos: {
    portrait: "pictures_of_jabari/1000001561.jpg",
    live: "pictures_of_jabari/1000000032.jpg",
    studio: "pictures_of_jabari/1000001566.jpg",
    cover: "pictures_of_jabari/Here I Am Agan Cover.png"
  },

  // Direct Audio Releases
  albums: [
    {
      id: "bright-series",
      title: "Bright",
      subtitle: "EP / Collection Series",
      year: "2025 - 2026",
      cover: "pictures_of_jabari/1000001566.jpg",
      description: "A soulful, introspective project exploring clarity, resilience, and personal evolution over warm sample chops.",
      youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
      featured: true,
      tracks: [
        {
          id: "tr-look-outside",
          title: "Look Outside",
          file: "assets/audio/look_outside.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "3:45",
          vibe: "Soulful / Introspective / Warm Flow",
          rhymeHighlight: "threshold • breathe through the noise • finding voice",
          lyrics: [
            { time: 0, text: "Stepping past the threshold, letting the rhythm breathe through the noise." },
            { time: 8, text: "Watching daylight break across the skyline, tuning out the static." },
            { time: 18, text: "Every syllable aligned with intention, no room for hesitation." },
            { time: 30, text: "Look outside—the world moves fast, but the cadence stays grounded." }
          ]
        },
        {
          id: "tr-peace",
          title: "Peace",
          file: "assets/audio/peace.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "3:50",
          vibe: "Late Night Calm / Meditative Soul",
          rhymeHighlight: "inner headspace • steady pace • sacred space",
          lyrics: [
            { time: 0, text: "Quiet in the headspace, finding stillness in the groove." },
            { time: 10, text: "Calibrating every thought before the rhythm starts to move." },
            { time: 22, text: "Peace isn't given, it's carved out of the daily noise." }
          ]
        },
        {
          id: "tr-forewords",
          title: "Forewords",
          file: "assets/audio/forewords.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "2:42",
          vibe: "Introductory State of Mind / Reflective",
          rhymeHighlight: "foundation • chapter turns • lessons learned",
          lyrics: [
            { time: 0, text: "Setting the foundation before the chapter turns." },
            { time: 8, text: "Writing out the foreword while the midnight candle burns." }
          ]
        },
        {
          id: "tr-last-saw",
          title: "Last Saw Your Face",
          file: "assets/audio/look_outside.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "3:30",
          vibe: "Emotional Narrative / Video Single",
          rhymeHighlight: "familiar moments • open doors • distant shores",
          lyrics: [
            { time: 0, text: "Memories lingering through the chords and the melodies." }
          ]
        },
        {
          id: "tr-one-of-those-days",
          title: "One of Those Days",
          file: "assets/audio/forewords.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "3:10",
          vibe: "Relatable Underground Groove",
          rhymeHighlight: "grind • state of mind • redefine",
          lyrics: [
            { time: 0, text: "Navigating through one of those days with the pen on the pad." }
          ]
        }
      ]
    },
    {
      id: "vault-and-sinners",
      title: "The Vault & Standalone Cuts",
      subtitle: "Dense Underground Lyricism & Collabs",
      year: "2024 - 2026",
      cover: "pictures_of_jabari/1000000032.jpg",
      description: "Hard-hitting bar-for-bar exhibitions, complex rhyme symmetry, and fierce flow switches.",
      youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
      featured: true,
      tracks: [
        {
          id: "tr-haikus",
          title: "Haikus",
          file: "assets/audio/haikus.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "2:06",
          vibe: "Rapid Multisyllabic / Dense Bars",
          rhymeHighlight: "syllable precision • vivid vision • no division",
          lyrics: [
            { time: 0, text: "Syllable precision, five-seven-five inside the cadence." },
            { time: 6, text: "Rapid fire delivery with unmatched lyric patience." },
            { time: 14, text: "Algorithmic formulas unlocking every statement." }
          ]
        },
        {
          id: "tr-sisyphus",
          title: "Sisyphus (Remixed)",
          file: "assets/audio/sisyphus.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "4:12",
          vibe: "Relentless Cadence / Philosophical Drive",
          rhymeHighlight: "rolling the stone • incline • defined in the grind",
          lyrics: [
            { time: 0, text: "Rolling the stone up the incline, finding victory in the climb." },
            { time: 12, text: "Defying the gravity of circumstance one verse at a time." }
          ]
        },
        {
          id: "tr-demonstrating-skill",
          title: "Demonstrating Skill",
          file: "assets/audio/demonstrating_skill.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "2:20",
          vibe: "Bar-for-Bar Technical Exhibition",
          rhymeHighlight: "pure execution • solution • flow revolution",
          lyrics: [
            { time: 0, text: "Pure technical exhibition, rhyme schemes woven effortlessly." }
          ]
        },
        {
          id: "tr-above-all",
          title: "Above All",
          file: "assets/audio/above_all.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "2:08",
          vibe: "Decisive Energy / Confident Delivery",
          rhymeHighlight: "clarity • high frequency • legacy",
          lyrics: [
            { time: 0, text: "Standing tall through the storm, prioritizing the craft above all." }
          ]
        },
        {
          id: "tr-ash",
          title: "Ash",
          file: "assets/audio/ash.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "1:39",
          vibe: "Moody / Vulnerable Soul",
          rhymeHighlight: "flame • smoke • rise again",
          lyrics: [
            { time: 0, text: "From the remnants of the flame, rising through the smoke." }
          ]
        },
        {
          id: "tr-burdens",
          title: "Burdens",
          file: "assets/audio/burdens.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "2:15",
          vibe: "Life Weight & Resilience",
          rhymeHighlight: "heavy load • winding road • truth unfold",
          lyrics: [
            { time: 0, text: "Carrying the weight with purpose down a winding road." }
          ]
        },
        {
          id: "tr-shut-up",
          title: "Shut Up",
          file: "assets/audio/shut_up.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "3:28",
          vibe: "Aggressive Flow / Unfiltered Energy",
          rhymeHighlight: "talk is cheap • actions speak • peak focus",
          lyrics: [
            { time: 0, text: "Less talk, more execution on the beat." }
          ]
        },
        {
          id: "tr-raging",
          title: "Raging",
          file: "assets/audio/raging.m4a",
          youtubeUrl: "https://www.youtube.com/@JabariNuruddin",
          duration: "2:04",
          vibe: "High Octane / Rapid Fire",
          rhymeHighlight: "fury • ignite • battle night",
          lyrics: [
            { time: 0, text: "Igniting the fire inside the rhythm, relentless pace." }
          ]
        }
      ]
    }
  ],

  // External Music Ecosystem (YouTube, SoundCloud, BandLab)
  externalPlatforms: [
    {
      name: "YouTube Channel",
      icon: "▶",
      badge: "Primary Hub",
      color: "#ff0033",
      url: "https://www.youtube.com/@JabariNuruddin",
      description: "Official channel featuring all music video releases, full tracks, studio cuts, and lyric videos."
    },
    {
      name: "SoundCloud",
      icon: "☁",
      badge: "Audio Stream",
      color: "#ff5500",
      url: "https://soundcloud.com/jabari-nuruddin",
      description: "Stream raw tracks, demos, and underground audio uploads from Jabari Nuruddin."
    },
    {
      name: "BandLab",
      icon: "🎛️",
      badge: "Production / Collabs",
      color: "#00d2be",
      url: "https://www.bandlab.com",
      description: "Production sketches, collaborative sessions, and beat stems."
    }
  ],

  externalTracks: [
    { title: "Look Outside (Official Release)", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Bright Series" },
    { title: "Peace", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Bright Series" },
    { title: "Forwards", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Bright Series" },
    { title: "Last Saw Your Face", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Music Video" },
    { title: "Flow Switch (Evolution of Everything)", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Lyrical Flow" },
    { title: "Sisyphus (Remixed)", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Vault Standalone" },
    { title: "Demonstrating Skill", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Technical MC" },
    { title: "Haikus", platform: "SoundCloud", url: "https://soundcloud.com/jabari-nuruddin", category: "Sinners Series" },
    { title: "Struggle Rhymes", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Underground" },
    { title: "Above All", platform: "YouTube", url: "https://www.youtube.com/@JabariNuruddin", category: "Vault Standalone" }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ARTIST_DATA };
}
