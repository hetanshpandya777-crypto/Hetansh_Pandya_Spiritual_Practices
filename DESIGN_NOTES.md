# Design notes

The site is dressed in the crafts and buildings of Gujarat. Each motif does one job, and each was checked against a source before it was drawn. Nothing here is decoration for its own sake.

| Motif | Its job on the site | What it refers to | Source |
|---|---|---|---|
| **Chopda** | The red cloth cover on the home page | The red-bound account books of Ahmedabad's old city, opened at Diwali | [Outlook Traveller](https://www.outlooktraveller.com/experiences/heritage/chopda-pujan-explained-why-gujarati-traders-begin-a-new-business-year-on-diwali) |
| **શુભ / લાભ** | The two words at the cover's upper corners | Shubh and labh, the words traders write on the first page of a new ledger | same |
| **Toran** | The garland across the top of the cover | The frieze hung over a Gujarati doorway as a welcome; at its simplest, strung mango leaves | [Cooper Hewitt](https://www.cooperhewitt.org/2016/07/11/a-traditional-toran/) |
| **Bandhani** | The cover roundel, the japa counter, every small marker | Tied-and-dyed dots. A single dot is an ekdali, three a trikunti, four a chaubundi; a boond is a dot with a dark centre | [Deccan Herald](https://www.deccanherald.com/features/art-bandhni-2258900), [eSamskriti](https://esamskriti.com/e/Culture/Traditional-Textiles-India/About-Indian-Tie-And-Dye-Technique--1.aspx) |
| **Gharchola** | The grid of six squares holding the steps of puja | A cloth ruled into squares by zari lines, one tied motif in each square | [Google Arts & Culture](https://artsandculture.google.com/asset/iwEddBJhkRbyRw), [Global InCH](https://www.globalinch.org/craft/gharchola-craft-of-gujarat/) |
| **Patola** | The woven border wherever cloth meets paper, and the selvedge under the header | Patan's double ikat. The stepped diamond is a ratan chowk, the "jewel square". The same geometry is carved at Rani ki Vav | [Incredible India](https://incredibleindia.gov.in/en/gujarat/patan-patola), [Fibre2Fashion](https://www.fibre2fashion.com/industry-article/7808/patola-a-legendary-heritage-of-indian-textiles-from-north-gujarat), [Wikipedia: Rani ki Vav](https://en.wikipedia.org/wiki/Rani_ki_Vav) |
| **Gokhlu** | The arch with a lamp that opens each text | The small niche built into the walls of old Gujarati houses, where the oil lamp was kept. The cusped arch over it is my own drawing | [CEPT University on Google Arts & Culture](https://artsandculture.google.com/asset/owHxqKmb0THq3g) |
| **Pothi** | The leaf shown when reading one verse at a time | Gujarati manuscript folios: wide leaves, ruled margins filled with red, red discs where the binding cord passed | [V&A](https://collections.vam.ac.uk/item/O154667/uttaradhyayanasutra-manuscript-page-unknown/), [Manuscript Evidence](https://manuscriptevidence.org/wpme/?p=10910) |
| **Vav** | The descending steps that track the puja | A stepwell is entered by going down, tread by tread, to the water | [Lonely Planet](https://www.lonelyplanet.com/articles/best-step-wells-baoli-gujarat-india) |
| **Jali** | The screen in front of the locked consultation | Ahmedabad's pierced stone screens, many carved as a grid of squares | [The Wire](https://thewire.in/culture/from-temple-to-mosque-transformations-in-the-jali) |

## Palette

Red, black and white, with zari gold. This is the palette of Mata ni Pachedi, the painted cloths of Ahmedabad, which traditionally use only those three ([Google Arts & Culture](https://artsandculture.google.com/asset/mata-ni-pachedi-traditional-mata-ni-pachedi-art-form/VgHXQybQqrNOgA)). Leaf green appears only in the toran, indigo only in links.

## Numbers that mean something

- The cover roundel has rings of 108, 54 and 27 dots: a mala and its halves.
- The japa counter is the same roundel. Each repetition ties one more dot.
- Each gharchola square holds as many tied dots as its step number.

## Type

- **Montserrat** for all Latin text, in light weights.
- **Noto Serif Gujarati** for Gujarati. It was chosen over Rasa, Anek Gujarati, Hind Vadodara and Mukta Vaani in a side-by-side specimen because its pen-modulated strokes carry the look of old Gujarati printing.
- **Tiro Devanagari Sanskrit** for Devanagari.

## Rules the design keeps

- The words of every mantra and verse come from `source/Spiritual_Practices.md` untouched. The Gujarati on the site is interface wording only.
- Every Gujarati label has its English beneath it. Screen readers are given the English.
- The weekday and date on the Today page are written by the browser's own Gujarati calendar data.
- No hooked-cross sathiyo is drawn, although a chopda's first page traditionally carries one. See `SOURCE_NOTES.md`.
