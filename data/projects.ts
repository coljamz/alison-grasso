export type ProjectType = "Commercial" | "Documentary" | "Films" | "Podcast";

export type VideoProvider = "vimeo" | "youtube" | "none";

export type ProjectPresentation = "commercial" | "film" | "trailer";

export interface Laurel {
  title: string;
  detail?: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  director: string;
  type: ProjectType;
  description?: string;
  provider: VideoProvider;
  videoId?: string;
  videoHash?: string;
  externalUrl?: string;
  /** Commercial credits */
  agency?: string;
  /** Film / trailer credits */
  cinematographer?: string;
  blurb?: string;
  laurels?: Laurel[];
  /** Total runtime of the full film (shown on film + trailer sheets). */
  runtime?: string;
  /** When true, the embedded video is a trailer and `watchUrl` points to the full film. */
  trailerOnly?: boolean;
  presentation?: ProjectPresentation;
  watchUrl?: string;
  watchLabel?: string;
  /** Filter / curation tags — e.g. 16:9, 9:16, 1:1 */
  aspectRatio?: string;
  /** Filter / curation tags — e.g. fashion, comedy, automotive */
  genre?: string[];
  /** Spot or piece length — e.g. :15, :30, :60, short, feature */
  length?: string;
  /** Additional filter tags — e.g. vertical, social, brand */
  tags?: string[];
}

/**
 * Real project data sourced directly from alisongrasso.com (Commercial, Films &
 * Podcasts, and Etc sections), merged into a single filterable list.
 */
export const projects: Project[] = [
  // Commercial
  {
    id: "pacifico",
    title: "Pacifico",
    client: "Pacifico",
    director: "Alina Montero",
    agency: "Anomaly",
    type: "Commercial",
    description: "\u201CNot Just A Beer\u201D :30 \u2014 Pacifico is more than just a beer",
    provider: "vimeo",
    videoId: "1177400831",
    videoHash: "b527af3bf7",
  },
  {
    id: "home-depot",
    title: "Home Depot",
    client: "Home Depot",
    director: "Plummer & Strauss",
    type: "Commercial",
    description: "\u201CLit\u201D :30 \u2014 A teenager is unimpressed with her dad\u2019s use of slang",
    provider: "vimeo",
    videoId: "844338491",
  },
  {
    id: "hettas",
    title: "Hettas",
    client: "Hettas",
    director: "Kelly McKay",
    type: "Commercial",
    description: "\u201CStrength\u201D :60 \u2014 Running is a feeling",
    provider: "vimeo",
    videoId: "1190249971",
    videoHash: "f26b12ca9d",
  },
  {
    id: "lola",
    title: "Lola",
    client: "Lola",
    director: "Abby Horton",
    type: "Commercial",
    description: "\u201CReady\u201D :30 \u2014 A young woman prepares for the Summer of Sex",
    provider: "vimeo",
    videoId: "574541775",
  },
  {
    id: "brilliant-earth",
    title: "Brilliant Earth",
    client: "Brilliant Earth",
    director: "Mei Tao",
    type: "Commercial",
    description: "\u201CBrand\u201D \u2014 Diamonds don\u2019t have to be so serious",
    provider: "vimeo",
    videoId: "879829371",
  },
  {
    id: "best-western",
    title: "Best Western",
    client: "Best Western",
    director: "Lloyd Lee Choi",
    type: "Commercial",
    description: "\u201CWaves\u201D :15 \u2014 A woman thinks the ocean is calling her name",
    provider: "vimeo",
    videoId: "1055749236",
  },
  {
    id: "sdge",
    title: "SDG&E",
    client: "SDG&E",
    director: "Bobby Moser",
    type: "Commercial",
    description: "\u201CThorn Brewing\u201D :30 \u2014 SDG&E keeps Thorn Brewing going",
    provider: "vimeo",
    videoId: "863317125",
  },
  {
    id: "savage-x-fenty",
    title: "Savage x Fenty",
    client: "Savage x Fenty / Amazon Prime",
    director: "Jason Miller",
    type: "Commercial",
    description: "\u201CDirector\u2019s Cut\u201D \u2014 A-listers walk for Rihanna\u2019s Amazon debut",
    provider: "vimeo",
    videoId: "369194809",
  },
  {
    id: "leica",
    title: "Leica",
    client: "Leica",
    director: "Jason Roman",
    type: "Commercial",
    description: "\u201CSL3 Launch\u201D \u2014 Jason Roman ponders what it means to be a native New Yorker",
    provider: "vimeo",
    videoId: "914825836",
    videoHash: "dcd99dcbb1",
  },
  {
    id: "ariat",
    title: "Ariat",
    client: "Ariat",
    director: "Matt Walker",
    type: "Commercial",
    description: "\u201CLinemen Dancing\u201D :30 \u2014 Brock Purdy dances in Ariat boots",
    provider: "vimeo",
    videoId: "1114965372",
  },
  {
    id: "true-chesapeake-oyster",
    title: "True Chesapeake Oyster",
    client: "True Chesapeake Oyster",
    director: "Mark Burchick",
    type: "Commercial",
    description: "\u201CSt. Jerome Creek\u201D \u2014 The story of where your oysters come from",
    provider: "vimeo",
    videoId: "253311390",
  },
  {
    id: "ad-council-x-kode-with-klossy",
    title: "Ad Council x Kode With Klossy",
    client: "Ad Council",
    director: "Rachel Fleit",
    type: "Commercial",
    description: "\u201CSheCanSTEM\u201D :30 \u2014 Karlie Kloss teaches girls to code",
    provider: "vimeo",
    videoId: "335229661",
  },
  {
    id: "aveeno",
    title: "Aveeno",
    client: "Aveeno",
    director: "Chris Hill",
    type: "Commercial",
    description: "\u201CSensitive\u201D \u2014 Being sensitive can be a good thing",
    provider: "vimeo",
    videoId: "861630465",
  },
  {
    id: "pantene",
    title: "Pantene",
    client: "Pantene",
    director: "Drew Reilly",
    type: "Commercial",
    description: "\u201CGo Gentle\u201D :60 \u2014 Priyanka reads her tweets",
    provider: "vimeo",
    videoId: "279337293",
  },
  {
    id: "american-family-insurance",
    title: "American Family Insurance",
    client: "American Family Insurance",
    director: "Brian Choy",
    type: "Commercial",
    description: "\u201CDrumline\u201D \u2014 The Seahawks might have the loudest fans",
    provider: "vimeo",
    videoId: "379890780",
  },
  {
    id: "new-york-presbyterian",
    title: "New York Presbyterian",
    client: "New York Presbyterian",
    director: "Riley Hooper",
    type: "Commercial",
    description: "\u201CStanding\u201D :30 \u2014 Patients are in good hands at New York Presbyterian",
    provider: "vimeo",
    videoId: "569093228",
  },
  {
    id: "loft",
    title: "Loft",
    client: "Loft",
    director: "Mei Tao",
    type: "Commercial",
    description: "\u201CBrand\u201D :30 \u2014 Fall is a feeling",
    provider: "vimeo",
    videoId: "585515861",
  },
  {
    id: "proactiv",
    title: "Proactiv",
    client: "Proactiv",
    director: "Dan Covert",
    type: "Commercial",
    description: "\u201CSkincare That Actually Works\u201D \u2014 Everyone has ideas on how to take care of your skin",
    provider: "vimeo",
    videoId: "501261378",
  },

  // Documentary
  {
    id: "hope-you-fail",
    title: "Hope You Fail",
    client: "\u2014",
    director: "Alison Grasso",
    type: "Documentary",
    description: "Documentary Short, TRT 20:01 \u2014 Grierson Awards Shortlist",
    provider: "vimeo",
    videoId: "756727393",
  },
  {
    id: "beyond-the-divide",
    title: "Beyond the Divide",
    client: "Netflix Talent Fund",
    director: "Imoje Aikhoje",
    type: "Documentary",
    description: "Documentary Short, TRT 12:01 \u2014 Official Selection, Raindance Film Festival",
    provider: "youtube",
    videoId: "5NA0FsUQ6bI",
  },
  {
    id: "exorcism",
    title: "Exorcism of the Last Painting I Ever Made",
    client: "\u2014",
    director: "Scott D Keenan",
    type: "Documentary",
    description: "Documentary Short, TRT 9:08",
    provider: "vimeo",
    videoId: "924930965",
  },
  {
    id: "marks-of-majesty-doc",
    title: "Marks of Majesty",
    client: "\u2014",
    director: "Julia Comita & Stephanie Francis",
    type: "Documentary",
    description: "Documentary Short, TRT 9:09 \u2014 Official Selection, San Diego Film Festival",
    provider: "vimeo",
    videoId: "1000420099",
  },
  {
    id: "artist-profile-series",
    title: "Artist Profile Series",
    client: "Kanbas Collection",
    director: "\u2014",
    type: "Documentary",
    description: "Documentary Shorts \u2014 Artist Profile Teasers",
    provider: "vimeo",
    videoId: "1175241521",
    videoHash: "5b6f7da8c6",
    externalUrl: "https://kanbas.art/films",
  },

  // Films
  {
    id: "wool-coat",
    title: "Wool Coat",
    client: "\u2014",
    director: "Megan Smith",
    type: "Films",
    blurb:
      "A narrative short about memory, distance, and the clothes we keep.",
    runtime: "14:34",
    laurels: [
      { title: "Winner", detail: "Spirit of Independence Short Film Festival" },
    ],
    provider: "vimeo",
    videoId: "992204467",
  },
  {
    id: "chambers-street",
    title: "Chambers Street",
    client: "\u2014",
    director: "Scott D Keenan",
    type: "Films",
    blurb: "An experimental narrative short set in downtown New York.",
    runtime: "7:55",
    laurels: [
      { title: "Best Experimental Short", detail: "Hawaii Film Awards" },
    ],
    provider: "vimeo",
    videoId: "1111792650",
  },
  {
    id: "dear-country",
    title: "Dear Country",
    client: "\u2014",
    director: "Jena Burchick",
    type: "Films",
    description: "Experimental Short, TRT 4:15",
    provider: "vimeo",
    videoId: "202067896",
  },
  {
    id: "savasana",
    title: "Savasana",
    client: "\u2014",
    director: "Jenny Donnheiser",
    type: "Films",
    description: "Comedy Short",
    provider: "none",
    externalUrl: "https://savasanafilm.persona.co/",
  },
  {
    id: "curious-case-of-the-inheritance",
    title: "Curious Case of the Inheritance",
    client: "\u2014",
    director: "Courtney Hopkins",
    type: "Films",
    description: "Narrative Short",
    provider: "none",
    externalUrl: "https://www.courtney-hopkins.com/the-curious-case-of-the-inheritance",
  },
  {
    id: "home-coming",
    title: "Home Coming",
    client: "\u2014",
    director: "Mei Tao",
    type: "Films",
    description: "A woman reconnects with her home state and herself",
    provider: "vimeo",
    videoId: "1055736895",
    videoHash: "89e69e0ee3",
  },
  {
    id: "volterre",
    title: "Volterre",
    client: "Volterre",
    director: "Mary Dauterman & Sarah Lloyd",
    type: "Films",
    description: "\u201CLost\u201D \u2014 There is nothing worse than losing your sunglasses",
    provider: "vimeo",
    videoId: "250904480",
  },
  {
    id: "school-ties",
    title: "School Ties",
    client: "\u2014",
    director: "Tory Rust",
    type: "Films",
    description: "You can be anyone you want on school picture day",
    provider: "vimeo",
    videoId: "1168975332",
  },
  {
    id: "hope-you-fail-trailer",
    title: "Hope You Fail",
    client: "\u2014",
    director: "Alison Grasso",
    type: "Films",
    trailerOnly: true,
    presentation: "trailer",
    blurb:
      "Illegal rainbow sprinkles throw a bakery owner into chaos in this documentary short.",
    runtime: "20:01",
    watchUrl: "https://vimeo.com/756727393",
    watchLabel: "Watch full film on Vimeo",
    provider: "vimeo",
    videoId: "791482146",
  },
  {
    id: "marks-of-majesty-lyssette",
    title: "Marks of Majesty \u2014 Lyssette",
    client: "\u2014",
    director: "Julia Comita & Stephanie Francis",
    type: "Films",
    description: "Social Shorts \u2014 Breast cancer affects a diverse cross-section of people",
    provider: "vimeo",
    videoId: "871992410",
  },
  {
    id: "letters-from-upstate",
    title: "Letters From Upstate",
    client: "\u2014",
    director: "Mei Tao",
    type: "Films",
    description: "A woman takes a break from the city",
    provider: "vimeo",
    videoId: "1161558889",
  },
  {
    id: "the-strangers",
    title: "The Strangers",
    client: "Cellotape Magazine",
    director: "Mei Tao",
    type: "Films",
    description: "Two young women have a lot in common",
    provider: "vimeo",
    videoId: "975323604",
  },
  {
    id: "koya",
    title: "Koya",
    client: "Rove",
    director: "Alison Grasso & Scott D Keenan",
    type: "Films",
    description: "\u201CRove Launch\u201D \u2014 Founder David Bronkie wants you to be able to do more but pack less",
    provider: "vimeo",
    videoId: "477644457",
  },
  {
    id: "work",
    title: "Work",
    client: "\u2014",
    director: "Alison Grasso",
    type: "Films",
    description: "Archival and found footage paints a picture of work in America",
    provider: "vimeo",
    videoId: "638794981",
  },
  {
    id: "men-getting-into-bathtubs",
    title: "Men Getting Into Bathtubs",
    client: "\u2014",
    director: "Alison Grasso",
    type: "Films",
    description: "An investigative look into the question: is bath water too hot for testicles?",
    provider: "vimeo",
    videoId: "656477263",
    videoHash: "7582c4dcac",
  },
  {
    id: "daydreaming-a-nightmare",
    title: "Daydreaming a Nightmare",
    client: "Cellotape Magazine",
    director: "Mei Tao",
    type: "Films",
    description: "A young woman reflects on a dream",
    provider: "vimeo",
    videoId: "1006343403",
  },
  {
    id: "ralph-lauren",
    title: "Ralph Lauren",
    client: "Ralph Lauren",
    director: "Scott Keenan",
    type: "Films",
    description: "\u201CWinter Olympics 2026\u201D \u2014 Docu-style videos featuring the best of Team USA",
    provider: "vimeo",
    videoId: "1151268196",
    videoHash: "a334a83f67",
  },
  {
    id: "juice-beauty",
    title: "Juice Beauty",
    client: "Juice Beauty",
    director: "Julia Comita",
    type: "Films",
    description: "\u201CWinter 2024\u201D \u2014 Product videos for skin care brand Juice",
    provider: "vimeo",
    videoId: "1021122241",
    videoHash: "16b7d65b8a",
  },
  {
    id: "supergoop",
    title: "Supergoop",
    client: "Supergoop",
    director: "Julia Comita",
    type: "Films",
    description: "\u201CFall 2025\u201D \u2014 Product videos for the Supergoop line",
    provider: "vimeo",
    videoId: "1140074241",
    videoHash: "8389a6f445",
  },
  {
    id: "maison-simons",
    title: "Maison Simons",
    client: "Maison Simons",
    director: "Mei Tao",
    type: "Films",
    description: "\u201CSpring 2025\u201D \u2014 The social component of the full campaign",
    provider: "vimeo",
    videoId: "1109999773",
    videoHash: "c01ff9c8d5",
  },

  // Podcast
  {
    id: "shipworm",
    title: "Shipworm",
    client: "Two Up Productions",
    director: "\u2014",
    type: "Podcast",
    description: "Feature Length Podcast",
    provider: "none",
    externalUrl:
      "https://open.spotify.com/episode/0oTEfGb4LpSKh65YnK6uul?si=IVhEuv41TP2oTFZ5Moc-FQ",
  },
  {
    id: "limetown-season-2",
    title: "Limetown Season 2",
    client: "Two Up Productions",
    director: "\u2014",
    type: "Podcast",
    description: "Episodic Podcast",
    provider: "none",
    externalUrl:
      "https://open.spotify.com/show/1tshi3C3cIBEj6XkyLuo6b?si=f4365ab26f914512",
  },
  {
    id: "the-wilderness",
    title: "The Wilderness",
    client: "Crooked Media",
    director: "\u2014",
    type: "Podcast",
    description: "Podcast Promos",
    provider: "none",
  },
];

export const projectTypes: ProjectType[] = [
  "Commercial",
  "Documentary",
  "Films",
  "Podcast",
];

/** Alison's homepage sizzle reel (real, public "AG_LandingSizzle" embed from alisongrasso.com). */
export const sizzleReel = {
  provider: "vimeo" as const,
  videoId: "1164801415",
};

/**
 * Curated pick for the homepage grid. Random for now, spanning Commercial,
 * Documentary, and Films (Podcast entries have no embeddable video).
 * Easy to swap out later.
 */
export const homepagePickIds = [
  "pacifico",
  "brilliant-earth",
  "hope-you-fail",
  "beyond-the-divide",
  "wool-coat",
  "koya",
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function projectHref(project: Project): string | undefined {
  if (project.externalUrl) return project.externalUrl;
  if (project.provider === "vimeo" && project.videoId) {
    return `https://vimeo.com/${project.videoId}`;
  }
  if (project.provider === "youtube" && project.videoId) {
    return `https://youtu.be/${project.videoId}`;
  }
  return undefined;
}

export function hasPlayableVideo(project: Project): boolean {
  return (
    (project.provider === "vimeo" || project.provider === "youtube") &&
    !!project.videoId
  );
}

export function hasLightbox(project: Project): boolean {
  return hasPlayableVideo(project) || !!project.externalUrl || !!project.watchUrl;
}
