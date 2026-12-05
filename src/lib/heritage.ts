// The heritage this book is dressed in: every craft, building and custom it borrows from,
// where each one appears, and where each fact comes from.
// This is interface writing, not the manual's text. Nothing here is a mantra, a verse or a teaching.

export interface Source { label: string; url: string }
export interface Item {
  id: string;
  gu: string;
  en: string;
  place: string;
  text: string;
  saying?: { gu: string; en: string };
  inBook: string;
  sources: Source[];
}
export interface Group { gu: string; en: string; items: Item[] }

export const groups: Group[] = [
  {
    gu: 'કાપડ', en: 'Cloth',
    items: [
      {
        id: 'khadi', gu: 'ખાદી', en: 'Khadi', place: 'Sabarmati Ashram, Ahmedabad, 1917–18',
        text: 'Cotton spun and woven by hand. The first piece was woven at the Sabarmati Ashram, and Gandhi made khadi and the charkha the signs of self-reliance.',
        inBook: 'The daylight version of every page is drawn as undyed handspun cotton.',
        sources: [
          { label: 'Wikipedia: Khadi', url: 'https://en.wikipedia.org/wiki/Khadi' },
          { label: 'Gandhiji on Khadi, mkgandhi.org', url: 'https://www.mkgandhi.org/ebks/gandhijionkhadi.pdf' },
        ],
      },
      {
        id: 'ajrakh', gu: 'અજરખ', en: 'Ajrakh', place: 'Dhamadka and Ajrakhpur, Kutch',
        text: 'Cotton printed on both faces with carved blocks, through many rounds of resist and dye, by Khatri families. Its printers say indigo blue and madder red, used together, became the colours of their region.',
        inBook: 'The palette: indigo for every page, with its faint star lattice, and madder for every rule and numeral.',
        sources: [
          { label: 'Khamir: The Art of Ajrakh', url: 'https://exhibitions-khamir.org/ajrakh/art-of-ajrakh' },
          { label: 'Office of the Development Commissioner (Handicrafts): Kutch Ajrakh', url: 'https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Textile/Hand_Block_Printing/Kutch_Ajrakh/KutchAjrakhwebpage.html' },
        ],
      },
      {
        id: 'patola', gu: 'પટોળું', en: 'Patola', place: 'Patan, North Gujarat',
        text: 'Double ikat silk. Warp and weft are each tied and dyed to the design before the loom is set, so the pattern is the same on both faces. The stepped diamond is the ratan chowk, the jewel square.',
        saying: { gu: 'પડી પટોળે ભાત, ફાટે પણ ફીટે નહીં', en: 'A pattern set in patola may tear, but it never fades.' },
        inBook: 'The woven border where the cover meets the page, and the strip under the head of every page.',
        sources: [
          { label: 'Incredible India: Patan Patola', url: 'https://incredibleindia.gov.in/en/gujarat/patan-patola' },
          { label: 'Deccan Herald: Pride of Patan', url: 'https://www.deccanherald.com/features/pride-patan-2272455' },
        ],
      },
      {
        id: 'bandhani', gu: 'બાંધણી', en: 'Bandhani', place: 'Kutch, Jamnagar and Saurashtra',
        text: 'Cloth pinched into tiny points and tied with thread before it is dyed. The knots are named by how many sit together: ekdali one, trikunti three, chaubundi four.',
        inBook: 'Every dot and status mark. On the cover, each step of puja is counted in tied dots.',
        sources: [
          { label: 'Office of the Development Commissioner (Handicrafts): Kutch Bandhani', url: 'https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Textile/Other_Textiles_Based/kutch_bandhani/kutch_bandhaniwebpage.html' },
        ],
      },
      {
        id: 'gharchola', gu: 'ઘરચોળું', en: 'Gharchola', place: 'Gujarat',
        text: 'A bride’s red bandhani, ruled into squares by lines of zari with a tied motif in each square. It comes to her from her new family.',
        inBook: 'The grid of six squares that holds the steps of puja on the cover.',
        sources: [
          { label: 'Google Arts & Culture: Gharchola', url: 'https://artsandculture.google.com/asset/iwEddBJhkRbyRw' },
          { label: 'Cultural India: Gujarati wedding', url: 'https://www.culturalindia.net/weddings/regional-weddings/gujarati-wedding.html' },
        ],
      },
      {
        id: 'abhla', gu: 'આભલાં', en: 'Abhla, mirror work', place: 'Kutch',
        text: 'Small mirrors stitched into the embroidery of Kutch by Rabari, Ahir and other communities. The same round mirrors are pressed into lippan, the mud relief on the walls of Kutch homes.',
        inBook: 'The mirrors in the toran and in the tied dots on the cover.',
        sources: [
          { label: 'Incredible India: Kutch embroidery', url: 'https://www.incredibleindia.gov.in/en/gujarat/dwarka/kutch-embroidery' },
          { label: 'Live History India: Lippan Kaam', url: 'https://www.livehistoryindia.com/story/living-history/lippan-kaam/' },
        ],
      },
      {
        id: 'toran', gu: 'તોરણ', en: 'Toran', place: 'Saurashtra and Kutch',
        text: 'In Gujarati homes a toran is hung over the door of the main room as a welcome. The plainest is a string of mango leaves; embroidered ones hang a row of pointed pennants.',
        inBook: 'Across the top of the cover.',
        sources: [
          { label: 'Cooper Hewitt: A traditional toran', url: 'https://www.cooperhewitt.org/2016/07/11/a-traditional-toran/' },
          { label: 'Cooper Hewitt collection: Toran', url: 'https://www-6.collection.cooperhewitt.org/objects/18575203' },
        ],
      },
    ],
  },
  {
    gu: 'ઘર અને પોળ', en: 'House and pol',
    items: [
      {
        id: 'chopda', gu: 'ચોપડો', en: 'Chopda', place: 'The walled city of Ahmedabad',
        text: 'The red-bound account book of Gujarat’s traders. At Diwali a new one is opened and its first page is marked શુભ and લાભ. In Ahmedabad’s old city, Muslim craftsmen have long made the books that Hindu traders worship.',
        inBook: 'The ruled pages with their double red margin line, and શુભ and લાભ on the cover.',
        sources: [
          { label: 'Outlook Traveller: Chopda Pujan explained', url: 'https://www.outlooktraveller.com/experiences/heritage/chopda-pujan-explained-why-gujarati-traders-begin-a-new-business-year-on-diwali' },
        ],
      },
      {
        id: 'pol', gu: 'પોળ અને ચબૂતરો', en: 'Pol and chabutro', place: 'Ahmedabad, World Heritage City since 2017',
        text: 'Old Ahmedabad is built of pols, close-packed lanes of timber houses, and in 2017 it became India’s first World Heritage city. At the entrance of a pol stands the chabutro, a raised feeder where grain and water are left for birds.',
        inBook: 'The drawing at the head of the Today page.',
        sources: [
          { label: 'UNESCO: Decision 41 COM 8B.17', url: 'https://whc.unesco.org/en/decisions/6889' },
          { label: 'Outlook Traveller: India’s first heritage city', url: 'https://www.outlookindia.com/traveller/destinations/ahmedabad-indias-first-heritage-city/' },
          { label: 'Knocksense: Ahmedabad’s chabutaras', url: 'https://www.knocksense.com/ahmedabad/nurturing-nature-the-story-of-ahmedabads-chabutaras' },
        ],
      },
      {
        id: 'jali', gu: 'જાળી', en: 'Jali', place: 'Ahmedabad',
        text: 'Pierced stone screens that let the light through and keep a room private. The tree-of-life jali of Sidi Saiyyed’s mosque, carved in 1572–73, has become the emblem of the city; many other screens are carved as a grid of squares, each square with its own figure.',
        inBook: 'The screen in front of the locked Consultation.',
        sources: [
          { label: 'Ahmedabad Municipal Corporation: Sidi Saiyyed Mosque', url: 'https://heritage.ahmedabadcity.gov.in/details/67/heritage_site/en' },
          { label: 'The Wire: From temple to mosque, the jali', url: 'https://thewire.in/culture/from-temple-to-mosque-transformations-in-the-jali' },
        ],
      },
    ],
  },
  {
    gu: 'પથ્થર અને માટી', en: 'Stone and clay',
    items: [
      {
        id: 'vav', gu: 'રાણીની વાવ', en: 'Rani ni Vav', place: 'Patan, 11th century, World Heritage Site since 2014',
        text: 'A stepwell is entered by going down. Rani ni Vav was built as an inverted temple that honours the sanctity of water, in seven levels of stairs.',
        inBook: 'The Puja page goes down six steps to the water: seven levels in all.',
        sources: [{ label: 'UNESCO: Rani-ki-Vav at Patan', url: 'https://whc.unesco.org/en/list/922/' }],
      },
      {
        id: 'kund', gu: 'સૂર્યકુંડ', en: 'Surya Kund', place: 'Sun Temple, Modhera, 1026–27',
        text: 'The stepped tank before the Sun Temple has 108 small shrines set into its steps.',
        inBook: 'One hundred and eight is also the count of a mala, and of the beads on the japa counter.',
        sources: [
          { label: 'Incredible India: Sun Temple, Modhera', url: 'https://www.incredibleindia.gov.in/en/gujarat/patan/sun-temple' },
          { label: 'Outlook Traveller: The other Sun Temple', url: 'https://www.outlooktraveller.com/explore/culture/sun-temple-modhera-artisanal-wonder' },
        ],
      },
      {
        id: 'akik', gu: 'અકીકના મણકા', en: 'Carnelian beads', place: 'Khambhat, and Lothal before it',
        text: 'Agate and carnelian beads have been cut around the Gulf of Khambhat since the Harappan town of Lothal, in the third millennium BCE, and Khambhat is still one of the great bead-working towns.',
        inBook: 'The beads of the japa counter turn carnelian as they are counted.',
        sources: [
          { label: 'Penn Museum Expedition: Cambay beadmaking', url: 'https://www.penn.museum/sites/expedition/cambay-beadmaking/' },
          { label: 'Harappa.com: Carnelian bead production in Khambhat', url: 'https://www.harappa.com/content/carnelian-bead-production-khambat-india-ethnoarchaeological-study' },
        ],
      },
      {
        id: 'garbo', gu: 'ગરબો', en: 'Garbo', place: 'All Gujarat, at Navratri',
        text: 'A clay pot pierced all over, with an oil lamp burning inside. At Navratri, Garba is danced in a circle around it, or around an image of Amba. UNESCO inscribed Garba of Gujarat on its list of intangible heritage in 2023, noting that the circle is open to all.',
        inBook: 'The lamp on the cover.',
        sources: [
          { label: 'UNESCO: Garba of Gujarat', url: 'https://ich.unesco.org/en/RL/garba-of-gujarat-01962' },
          { label: 'Press Information Bureau: Garba declared intangible heritage', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1983133' },
        ],
      },
    ],
  },
  {
    gu: 'લિપિ અને વાણી', en: 'Script and speech',
    items: [
      {
        id: 'lipi', gu: 'ગુજરાતી લિપિ', en: 'Gujarati script', place: 'Gujarat, from the 16th century',
        text: 'Gujarati is written without the headline that joins Devanagari letters. It was long called the bankers’ or merchants’ script, because until the middle of the 19th century it was used mostly for accounts and letters.',
        inBook: 'Every Gujarati word in the book, and the numerals ૧ to ૬ that number the steps.',
        sources: [
          { label: 'Wikipedia: Gujarati script', url: 'https://en.wikipedia.org/wiki/Gujarati_script' },
          { label: 'r12a: Gujarati orthography notes', url: 'https://r12a.github.io/scripts/gujr/gu' },
        ],
      },
      {
        id: 'pothi', gu: 'પોથી', en: 'Pothi', place: 'Gujarat’s manuscript libraries',
        text: 'Manuscripts were written on wide loose leaves, their margins ruled and filled red, with red discs where a cord once bound the leaves together.',
        inBook: 'The leaf you read on when a text is shown one verse at a time.',
        sources: [
          { label: 'V&A: Uttaradhyayanasutra manuscript page', url: 'https://collections.vam.ac.uk/item/O154667/uttaradhyayanasutra-manuscript-page-unknown/' },
          { label: 'Manuscript Evidence', url: 'https://manuscriptevidence.org/wpme/?p=10910' },
        ],
      },
      {
        id: 'aavjo', gu: 'આવજો', en: 'Aavjo', place: 'Gujarati',
        text: 'The everyday Gujarati goodbye. It does not say farewell; it says come again.',
        inBook: 'The last word on the contents page.',
        sources: [{ label: 'Omniglot: Useful Gujarati phrases', url: 'https://www.omniglot.com/language/phrases/gujarati.php' }],
      },
    ],
  },
];

export const items = groups.flatMap((g) => g.items);
export const entryCount = items.length;
export const numberOf = (id: string) => items.findIndex((i) => i.id === id) + 1;

// What these crafts and places keep. Each value points back to the entries that show it.
export const values: { gu: string; en: string; text: string; refs: string[] }[] = [
  { gu: 'આવકાર', en: 'Welcome', text: 'A toran over the door, and a goodbye that asks you to come again.', refs: ['toran', 'aavjo'] },
  { gu: 'શુભ-લાભ', en: 'Gain that is auspicious', text: 'The first two words in a new account book.', refs: ['chopda'] },
  { gu: 'જીવદયા', en: 'Care for every creature', text: 'Grain and water on the chabutro at the mouth of the pol.', refs: ['pol'] },
  { gu: 'સ્વાવલંબન', en: 'Self-reliance', text: 'Cloth spun at home.', refs: ['khadi'] },
  { gu: 'ધીરજ', en: 'Patience', text: 'Threads dyed to the pattern before the loom is set, and cloth tied knot by knot.', refs: ['patola', 'bandhani'] },
  { gu: 'સહઅસ્તિત્વ', en: 'Living together', text: 'A mosque’s screen as the emblem of the city, ledgers bound by Muslim hands for Hindu traders, and a dance circle open to all.', refs: ['jali', 'chopda', 'garbo'] },
  { gu: 'જળની પવિત્રતા', en: 'Water held sacred', text: 'A well built as a temple turned downward.', refs: ['vav'] },
  { gu: 'પ્રકાશ', en: 'Light', text: 'A lamp lit inside a pierced clay pot.', refs: ['garbo'] },
];

// Gujarat on UNESCO's lists.
export const unesco: { year: number; name: string; list: string; url: string }[] = [
  { year: 2004, name: 'Champaner-Pavagadh Archaeological Park', list: 'World Heritage', url: 'https://deshgujarat.com/2025/04/17/over-36-95-lakh-tourists-visited-18-heritage-sites-in-gujarat-in-2024/' },
  { year: 2014, name: 'Rani-ki-Vav (the Queen’s Stepwell) at Patan', list: 'World Heritage', url: 'https://whc.unesco.org/en/list/922/' },
  { year: 2017, name: 'Historic City of Ahmadabad', list: 'World Heritage', url: 'https://whc.unesco.org/en/decisions/6889' },
  { year: 2021, name: 'Dholavira: a Harappan City', list: 'World Heritage', url: 'https://deshgujarat.com/2025/04/17/over-36-95-lakh-tourists-visited-18-heritage-sites-in-gujarat-in-2024/' },
  { year: 2023, name: 'Garba of Gujarat', list: 'Intangible heritage', url: 'https://ich.unesco.org/en/RL/garba-of-gujarat-01962' },
];
