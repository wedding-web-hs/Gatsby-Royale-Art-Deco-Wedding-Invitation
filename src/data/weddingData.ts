export interface StoryChapter {
  id: string;
  roman: string;
  year: string;
  location: string;
  title: string;
  subtitle: string;
  narrative: string;
  quote: string;
  image: string;
  imageAlt: string;
}

export interface WeddingEvent {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  startIso: string;
  endIso: string;
  venueRoom: string;
  address: string;
  attire: string;
  entertainment: string;
  description: string;
  accentIcon: 'cocktail' | 'rings' | 'champagne' | 'sunburst';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  chapter: string;
  span?: 'tall' | 'wide' | 'square';
}

export interface HotelRecommendation {
  name: string;
  distance: string;
  rateCode: string;
  note: string;
}

export const COUPLE = {
  bride: {
    first: 'Genevieve',
    full: 'Genevieve Claire Beaumont',
    parents: 'Monsieur Henri & Madame Marguerite Beaumont',
    bio: 'Architectural historian & curator of rare manuscripts, whose fondness for midnight symphonies and gilded libraries brought radiance to every room.',
  },
  groom: {
    first: 'Julian',
    full: 'Julian Alexander Sterling',
    parents: 'Mr. Arthur & Mrs. Beatrice Sterling',
    bio: 'Restorer of historic theaters & devoted jazz collector, whose quiet devotion and fondness for vintage evenings turned fleeting moments into permanence.',
  },
  monogram: 'G · J',
  weddingDateIso: '2027-10-16T18:00:00-04:00',
  dateFormatted: 'Saturday, the Sixteenth of October',
  yearFormatted: 'Two Thousand Twenty-Seven',
  shortDate: 'October 16, 2027',
  timeFormatted: 'Six O’Clock in the Evening',
  themeTitle: 'Gatsby Royale',
  themeSubtitle: 'An Evening of Eternal Love',
  venueName: 'The Astor Conservatory & Grand Obsidian Ballroom',
  venueAddress: '420 Fifth Avenue, Manhattan, New York, NY 10018',
  dressCode: 'Black-Tie Gala · 1920s Art Deco Splendor Encouraged',
  rsvpDeadline: 'September 1, 2027',
};

export const FAMILY_MESSAGE = {
  salutation: 'Dearest Family & Cherished Friends,',
  paragraphs: [
    'With full and grateful hearts, the Beaumont and Sterling families invite you to gather beneath the gilded arches of The Astor Conservatory as Genevieve and Julian pledge their lives to one another.',
    'From the first rain-washed autumn evening in Manhattan to a moonlit proposal overlooking the Mediterranean, our families have watched a rare and luminous companionship unfold—one rooted in grace, laughter, and timeless devotion.',
    'Your presence is the jewel that completes this evening. Raise a coupe with us beneath the candlelight as we celebrate love that echoes across generations.',
  ],
  signOff: 'With warmth, honor, and eternal affection,',
  families: 'The Beaumont & Sterling Families',
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'manhattan',
    roman: 'I',
    year: 'October 2023',
    location: 'Fifth Avenue · New York',
    title: 'The Conservatory Encounter',
    subtitle: 'Where marble whispers met midnight jazz',
    narrative:
      'During an autumn restoration gala at the landmark library rotunda, both reached for the last 1926 architectural folio on gilded ironwork. What began as a polite debate over Chrysler Building motifs lingered past midnight over espresso and a quartet playing Cole Porter.',
    quote: '“In a hall built of stone and brass, you were the only light that moved.”',
    image: '/images/couple-grand-arch.jpg',
    imageAlt: 'Genevieve and Julian standing beneath a golden Art Deco archway in black-tie attire',
  },
  {
    id: 'emerald-parlor',
    roman: 'II',
    year: 'May 2024',
    location: 'The Emerald Lounge · Manhattan',
    title: 'Toasts in Velvet Shadow',
    subtitle: 'First anniversary under emerald glass',
    narrative:
      'A private corner table tucked behind velvet drapes, two chilled crystal coupes, and a handwritten pocket notebook detailing every city they promised to explore together. Rain tapped against leaded glass while brass horns hummed softly across the room.',
    quote: '“Time ceased to count in hours; we measured nights in melodies.”',
    image: '/images/emerald-soiree.jpg',
    imageAlt: 'Couple toasting champagne coupes in an emerald velvet and gold Art Deco parlor',
  },
  {
    id: 'proposal',
    roman: 'III',
    year: 'November 2025',
    location: 'Villa Aurelia · Moonlit Terrace',
    title: 'Beneath the Gilded Lantern',
    subtitle: 'A promise sealed above the skyline',
    narrative:
      'High upon a black marble terrace framed by carved balustrades and warm bronze lanterns, Julian knelt with an heirloom emerald-cut diamond set in champagne gold. As distant bells chimed eleven, Genevieve answered before the final note faded.',
    quote: '“Every road since that autumn evening led me straight to this terrace.”',
    image: '/images/moonlit-terrace.jpg',
    imageAlt: 'Couple embracing on a moonlit terrace beside a gilded bronze lantern',
  },
  {
    id: 'gala',
    roman: 'IV',
    year: 'October 2027',
    location: 'The Astor Conservatory · New York',
    title: 'Gatsby Royale',
    subtitle: 'An Evening of Eternal Love',
    narrative:
      'Now we return to the grand marble halls where our story began—inviting those dearest to our hearts for an unforgettable black-tie celebration of vows, candlelight, waltz, and champagne until the small hours.',
    quote: '“So we beat on, borne back lovingly into forever.”',
    image: '/images/ballroom-waltz.jpg',
    imageAlt: 'Bride and groom slow-dancing beneath a grand golden Art Deco chandelier',
  },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'welcome-soiree',
    tag: 'Evening I · Prelude',
    title: 'The Emerald Soirée',
    subtitle: 'Welcome Cocktails & Vintage Jazz',
    date: 'Friday, October 15, 2027',
    time: '8:00 PM — 11:30 PM',
    startIso: '20271015T200000',
    endIso: '20271015T233000',
    venueRoom: 'The Emerald Conservatory Lounge',
    address: '420 Fifth Avenue, West Wing · New York',
    attire: 'Cocktail Noir · Emerald & Gold Accents Welcome',
    entertainment: 'The Midnight Velvet Quartet & Champagne Tower',
    description:
      'Begin the weekend amidst deep emerald velvet banquettes, artisanal botanical libations, and late-evening hors d’oeuvres as guests reunite.',
    accentIcon: 'cocktail',
  },
  {
    id: 'ceremony',
    tag: 'Evening II · Sacred Vows',
    title: 'The Wedding Ceremony',
    subtitle: 'Exchange of Rings & Eternal Vows',
    date: 'Saturday, October 16, 2027',
    time: '6:00 PM — 7:00 PM',
    startIso: '20271016T180000',
    endIso: '20271016T190000',
    venueRoom: 'The Gilded Rotunda',
    address: '420 Fifth Avenue, Grand Atrium · New York',
    attire: 'Strict Black-Tie · Floor-Length Gowns & Tuxedos',
    entertainment: '24-Piece Conservatory String & Harp Ensemble',
    description:
      'Doors open at 5:30 PM. Beneath a vaulted starburst ceiling and two hundred tapered ivory candles, Genevieve and Julian exchange their vows.',
    accentIcon: 'rings',
  },
  {
    id: 'reception',
    tag: 'Evening II · The Gala',
    title: 'Gatsby Royale Ballroom',
    subtitle: 'Grand Dinner, Waltz & Midnight Revelry',
    date: 'Saturday, October 16, 2027',
    time: '7:30 PM — 1:30 AM',
    startIso: '20271016T193000',
    endIso: '20271017T013000',
    venueRoom: 'The Grand Obsidian Ballroom',
    address: '420 Fifth Avenue, Main Pavilion · New York',
    attire: 'Strict Black-Tie · 1920s Art Deco Elegance',
    entertainment: '16-Piece Savoy Swing Orchestra & Midnight Coupe Pour',
    description:
      'A five-course candlelit banquet served on obsidian and gold porcelain, followed by the first waltz, live swing brass, and a midnight champagne cascade.',
    accentIcon: 'champagne',
  },
  {
    id: 'farewell-brunch',
    tag: 'Morning III · Encore',
    title: 'The Sunburst Farewell',
    subtitle: 'Champagne Jazz Brunch',
    date: 'Sunday, October 17, 2027',
    time: '11:30 AM — 2:30 PM',
    startIso: '20271017T113000',
    endIso: '20271017T143000',
    venueRoom: 'The Sunburst Winter Terrace',
    address: '420 Fifth Avenue, Upper Solarium · New York',
    attire: 'Daytime Chic · Ivory, Tan & Tailored Separates',
    entertainment: 'Acoustic Gypsy-Jazz Trio & Artisanal Espresso Bar',
    description:
      'A sunlit farewell gathering with French pastries, bellinis, and warm embraces before our guests journey home.',
    accentIcon: 'sunburst',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/images/couple-grand-arch.jpg',
    alt: 'Genevieve and Julian beneath a gilded Art Deco arch in black marble hall',
    title: 'Beneath the Golden Arch',
    caption: 'Autumn engagement portrait at the Grand Marble Rotunda',
    chapter: 'Chapter I',
    span: 'tall',
  },
  {
    id: 'gal-2',
    src: '/images/emerald-soiree.jpg',
    alt: 'Couple clinking crystal champagne coupes in emerald velvet lounge',
    title: 'Velvet & Crystal',
    caption: 'A quiet toast inside the Emerald Conservatory Lounge',
    chapter: 'Chapter II',
    span: 'wide',
  },
  {
    id: 'gal-3',
    src: '/images/grand-ballroom.jpg',
    alt: 'Grand Art Deco black marble and gold ballroom interior',
    title: 'The Obsidian Cathedral',
    caption: 'Where two hundred candles will illuminate our vows',
    chapter: 'The Estate',
    span: 'square',
  },
  {
    id: 'gal-4',
    src: '/images/ballroom-waltz.jpg',
    alt: 'Bride and groom slow dancing under tiered brass Art Deco chandelier',
    title: 'Midnight Waltz',
    caption: 'Rehearsing the first dance beneath gilded bronze tiers',
    chapter: 'Chapter IV',
    span: 'wide',
  },
  {
    id: 'gal-5',
    src: '/images/moonlit-terrace.jpg',
    alt: 'Couple embracing on moonlit Art Deco terrace by bronze lantern',
    title: 'Villa Aurelia at Eleven',
    caption: 'Moments after the emerald-cut diamond was placed on her hand',
    chapter: 'Chapter III',
    span: 'tall',
  },
  {
    id: 'gal-6',
    src: '/images/champagne-detail.jpg',
    alt: 'Vintage champagne coupes, ivory roses, wax seal stationery on black marble',
    title: 'Paper, Wax & Coupes',
    caption: 'Engraved ivory stationery sealed in antique champagne gold',
    chapter: 'Artifacts',
    span: 'square',
  },
];

export const HOTEL_RECOMMENDATIONS: HotelRecommendation[] = [
  {
    name: 'The Astor Grand Suites',
    distance: 'Adjoining Residence · Private Interior Passage',
    rateCode: 'Code: BEAUMONTSTERLING27',
    note: 'Preferential suite allocation reserved through August 15, 2027.',
  },
  {
    name: 'The St. Regis Fifth Avenue',
    distance: '4 Minutes by Car · Complimentary Gala Shuttle',
    rateCode: 'Code: GATSBYROYALE',
    note: 'Classic Beaux-Arts suites with butler service and late checkout.',
  },
  {
    name: 'The Knickerbocker Residence',
    distance: '3 Blocks South · Valet Coordination Included',
    rateCode: 'Code: OCTOBERGALA',
    note: 'Rooftop terrace overlooking Bryant Park & Midtown spires.',
  },
];
