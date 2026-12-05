# Source notes

Things noticed while setting the book. **Nothing below was changed.** Every word is printed as it stands in `source/Spiritual_Practices.md`; correct the source if you want any of these changed.

## Possible slips in the text

**Daily mantras**
- Mahadev and Vishnu gayatri: the transliteration has "Tanaah" where the Devanagari has तन्नः.
- Laxmi mantra: प्रचोदयात has no final virama (the others read प्रचोदयात्), and the dandas were typed as plain bars.
- Shani mantra: the Devanagari has the seed syllable शं, the transliteration ("Om Shanaishacharaya Namah") does not.
- "For Moon in Ashlesha" has a transliteration only, no Devanagari.
- Vishnu Suktam: "Shan-Patrastho" here, "Shan-Patrestho" where it repeats as mantra 7 before the Sahasranamam.

**Vishnu Sahasranamam**
- The note says "Chant 6 mantras 11 times"; the heading under it says "Mantras to Chant(7 times each)" and seven are listed.
- The title is spelled three ways: Sahasranamam, Sahastranam, Sahasranam.
- Shloka 87 has "Vasupradah" followed by "Vasuprado".
- The Shantakaram verse appears twice (as mantra 4 and at the close) with different hyphenation.

**Sri Suktam**
- Stray spaces or joins that look like typing slips: "Pipaasaa-ma alaam" and "Sarvaan  Niir-nud" (verse 8), "Karishi nim" (verse 9), "AsmiRaa-shtreAsmin" (verse 7).

**Shiv Tandav Stotram**
- Verses 14 and 15 have no danda at the half-verse; the others do.

**Shri Devi Atharv Sheersham**
- Verse 2: "Shunyam cha  sunyam ch".

**Durga Ashtottara Sata Namavali**
- "Om Nirgunayai Namah" appears twice (14th and 17th). The list still counts 108 lines.
- "Om Nirahankaraya Namah" ends in -aya where its neighbours end in -ayai.

**Misc**
- "Atharvashiram", "sahasttram" and "kshmapan" are spelled differently from the section titles.
- "Durga keelak last and 2nd last mantra," ends on a comma, as if unfinished.
- The list ends with an empty bullet.

## Missing material

- **Devi Kavach** and **Devi Argala** hold only the salutation "Om Namas Chandikayai".
- These titles exist in the Google Doc with no text: Devi Keelakam, Siv Kavach, 108 names or 1008 - Mahadev, Devi kshmapan, Kaal Bhairav Ashtakam, Hanuman Chalisa, Nakshatra Shanti Stotram. All nine show as "Text to be added".
- The export ends with ten image references and no image data. The site is built without them.

## Editorial decisions

- **Which text sits under which puja step.** The manual gives the six steps but does not assign texts to them. Kavach: the two kavachs. Names: Mahadev's names, Durga Ashtottara, Vishnu Sahasranamam. Stotra: everything else. Closing: Devi kshmapan. Change the `step` values in `src/lib/content.ts` if this is wrong.
- **Dandas.** The export's `\|` and `\|\|` are printed as । and ॥. Verse numbers stay where they were typed.
- **Japa counts** come from the mantra's own note ("27 times", "108 Times"). Where the note gives no count, the counter runs freely on a 108-bead mala and says so.
- **Tithi and nakshatra are not calculated.** The Today page lists the tithi-linked mantras as a reference to use with a panchang.
- **Weekday observances** come from the Consultation, so they show on the Today page only on a device where the Consultation has been opened.
- **Gujarati on the site is mine, not the manual's.** The title (આધ્યાત્મિક સાધના), its subtitle (નિત્ય પૂજાની પોથી), the navigation (અનુક્રમ, આજ, પૂજા, મંત્ર, શોધ, પરોઢ, દિવસ), the headings (પૂજાનો ક્રમ, આજનો વાર, દરરોજ, તિથિ પ્રમાણે), the short names of the six steps (દીવો, કવચ, નામ, મંત્ર, સ્તોત્ર, ક્ષમાપન), the farewell (આવજો) and every Gujarati word on the Heritage page are interface wording added for the Gujarati theme. Tell me if any word should read differently. No mantra or verse has been put into Gujarati script.
- **The Heritage page (Reference C) is my writing, not the manual's.** It names the crafts, buildings and customs the design borrows from, gives a source for each fact, and lists eight values those things keep (welcome, auspicious gain, care for every creature, self-reliance, patience, living together, water held sacred, light). It also quotes one Gujarati folk saying about patola, with its source. It is kept apart from the manual and the text check does not cover it. Remove or change any of it freely: it lives in `src/lib/heritage.ts`.
- **Numbering is editorial.** The manual lists six steps of puja; the site numbers them ૧ to ૬, numbers the texts under each step as chapters (3.3 is the third text of step 3), and letters the reference pages A to C.
- **શુભ and લાભ** at the top corners of the cover are not in the manual. They are what traders write on the first page of a new chopda.
- **No sathiyo.** A chopda's first page usually carries one in kumkum. It is left out because this page is public and the mark is easily misread out of context. It can be added.
