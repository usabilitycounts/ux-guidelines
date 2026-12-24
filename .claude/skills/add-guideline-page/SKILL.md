---
name: add-guideline-page
description: Add one or more new guideline pages (a law, effect, principle, bias, or theory) to UX Guidelines, from research to a committed, checked page in all eight languages. Use whenever the user asks to add, create, or write new pages for ux-guidelines.com, for example "add Trust Calibration, Algorithm Aversion".
---

# Add a guideline page

Run this from `/Users/patrickneeman/Claude/UX Guidelines`. Use the Xcode Python and git (`/Applications/Xcode.app/Contents/Developer/usr/bin/python3` and `.../git`) if the system stubs refuse to run. The local server is the preview named "UX Guidelines" on port 4178.

Work in batches: research and write every page in the request together, wire them in with one script, translate them in parallel, then check and commit once. Deploy only when the user asks.

## Start here

The decisions that keep a page from duplicating or contradicting the rest of the site.

1. **Know what a page is.** One idea, explained for product managers and designers: where it came from, what it says, when and how to use it, eight applied cards with illustrations, two AI cards, and sources. Every page exists in English, French, German, Swedish, Spanish, Japanese, Chinese, and Korean.
2. **Check it is new.** Search the site, the Site Map, and the menus. If the idea is already a card on another page, or a close synonym of a page, tell the user and suggest extending that page instead.
3. **Start from the examples.** `examples/` in this skill holds the scripts from a real batch (Trust Calibration through Variable Rewards): `content.py` with the full content of seven pages, `build.py` that writes and wires them in, and `merge.py` that merges the translations. Copy them to the scratchpad, replace the content and the per-page tables, and rerun. Both scripts skip work already done, so they are safe to run again after a fix.

## Research the idea

Every claim and link has to hold up. Do this before writing.

1. **Find the original source.** Who coined or demonstrated the idea, in what paper or book, and in what year. The year places the page on By Year; the authors become the home card tag, such as "Lee and See, 2004".
2. **Verify every DOI.** Resolve each one at `https://doi.org/api/handles/<doi>` and link papers as `https://doi.org/<doi>`. Never cite a DOI from memory.
3. **Check people links.** Each researcher gets a People entry with one outside link. Prefer Wikipedia, but read the article: several researchers share a name with someone else (John D. Lee and Joseph Simmons did). With no article, use a university or society profile. Some university sites return 403 to scripts; open them in the browser before ruling them out.
4. **Collect Further Reading.** Two or three groups of two or three links each, such as Research, Wikipedia, Nielsen Norman Group, or Books. Open every link. A site that blocks scripts can still be fine; a moved article is not.

## Plan each page

Decide these first; several appear in more than one file.

1. **Slug.** Lowercase words joined by hyphens, from the title: `trust-calibration`. It is the file name and the English address. French, German, and Spanish addresses are generated later from the translated title.
2. **Title and head title.** The title is the idea's name in title case. The head title adds a hook after a colon, for tabs and search results: "Trust Calibration: Matching Trust to What a System Can Do". Keep it to 60 characters; the checks fail above that.
3. **Tagline and subtitle.** The tagline is one short line with the key phrase in `<em>`; without tags it is also the home card description, so keep it to about seven words. The subtitle is one or two plain sentences and doubles as the description in search results, so name the idea in it.
4. **Menu group and neighbor.** One of Build Systems, Apply Standards, Design Controls, Retain Users, Compose Pages, Explain Data, Shape Choices, and the page it follows in that group.
5. **Page type.** One of Every Page, Chat, Dashboards, Detail Pages, Flows, Forms, Landing Pages, Navigation, Tables, Other.
6. **Feature label.** The Law, The Effect, The Principle, The Bias, or The Theory.

## Write the page

Sections in page order. `build.py` produces this markup from `content.py`; match a recent page such as `trust-calibration.html` if writing by hand.

1. **Header.** The title in `<h1><em>`, the tagline, the subtitle.
2. **Origin.** Two paragraphs on who found the idea, how, and how it developed. Link each researcher to their People entry: the People page address, then `#p-` and their id, such as `p-john-d-lee`.
3. **The plain statement.** Under the feature label, three or four sentences without jargon. Then the meta row: Coined by (required), Also called (optional), Source (optional), In practice (required, a short instruction such as "Show when to trust and when to check").
4. **When to Use and How to Use.** Three bullets each: the situations where the idea applies, then the moves to make once it does.
5. **Eight cards.** Numbered `01 / 10` to `08 / 10`. Each has a one- or two-word tag (the first is always "The classic"), a title, a one- or two-sentence description, an illustration, and the meta rows Best for, Use when, Avoid when. Each card has at least one Related chip to another page.
6. **The AI section.** A divider with ✦, the heading "[Title] in the Age of AI", and one sentence on why the idea matters more, or differently, with AI. Then two cards, `09 / 10` and `10 / 10`, tagged "✦ AI Era", illustration above the text, with the meta rows Shift (written "old → new"), Use when, Watch for.
7. **Further Reading.** The link groups from research, each link opening in a new tab with the outbound arrow.
8. **Headings and main area.** Everything between the header and the footer goes inside one `<main>`. Origin, the feature label, When to Use, How to Use, the AI divider, and Further Reading are `<h2>`; card titles are `<h3>`. A visually hidden `<h2>` "Examples" opens the card grid. The preflight stops the deploy if a heading level is skipped.

## Write in Global English

Every page is translated into seven languages, and many people read the English as a second language. Global English is plain English that means one thing only. The name comes from John R. Kohl's The Global English Style Guide; the rules here also draw on Google's and Microsoft's advice on [writing for translation](https://developers.google.com/style/translation).

1. **Keep sentences short.** Aim for 20 words and stop at 25. One idea in each. If a sentence needs several commas, split it or make it a list.
2. **Put the subject and verb first.** Use the active voice and the present tense: "People skip long menus", not "Long menus are often skipped". Use the past tense only for history.
3. **Keep the small words.** Leave in "that", "who", "the", and "a", even where English lets you drop them. Write "Check that the label is visible", not "Check the label is visible".
4. **Repeat a word to stay clear.** "Do not remove the label or the icon" is clearer than "the label or icon". Follow "this" or "these" with a noun: "this delay", not "this" alone.
5. **Use one term for one idea.** Pick the word the site already uses, such as "menu" or "field", and keep it. A second word for the same thing gets a second translation. Check the Glossary first.
6. **Leave out idioms, slang, and jokes.** No "low-hanging fruit" or "burns out fast". Avoid sports, holidays, and seasons as comparisons, because they do not mean the same thing everywhere.
7. **Choose the plain verb.** Write "use", not "utilize" or "leverage"; "start", not "commence"; "remove", not "get rid of". Do not use one word as a noun and a verb close together.
8. **Break up strings of nouns.** Two nouns before another noun is the limit. Write "the error message for the checkout form", not "the checkout form error message text".
9. **Watch words that end in -ing.** Say who does what: "by using a default" or "a page that uses a default", not "using a default".
10. **Use words with one meaning.** "Because", not "since" or "as", for a reason. "After", not "once", for time. "Although", not "while", for a contrast. "Can" for ability, "might" for possibility, and "may" only for permission.
11. **Say what to do.** Prefer the positive: "Keep the menu short", not "Do not make the menu long". Never use two negatives in one sentence.
12. **Go easy on contractions.** "Don't" and "it's" are fine. Avoid a noun with 's for "is" ("the menu's slow"), and 'd, which can mean "had" or "would".
13. **Leave room for longer text.** Plan for translations about 25 percent longer, more in short labels. Keep words out of drawings.
14. **Use examples from everywhere.** Vary names, countries, and currencies. Prefer products and situations that people in all eight languages would know.

## Follow Associated Press style

The Associated Press (AP) Stylebook settles spelling, numbers, names, and punctuation in English. These are the entries this site meets most, in our own words. They were written in December 2026 from published summaries and the changes announced for the 58th edition, not from the Stylebook itself. The [AP Stylebook](https://www.apstylebook.com) needs a subscription; it has the final word. Translations follow the norms of their own language instead.

1. **Spell out one through nine.** Use figures from 10 up. Always use figures for ages, percentages, measurements, money, and versions: "a 5-second delay". Do not start a sentence with a figure, except a year.
2. **Use the percent sign with a figure.** Write "20%", with no space, not "20 percent". Repeat it in a range: "20% to 30%". Many older pages still say "percent", so change them when you edit those pages.
3. **Write years and decades plainly.** "The 1950s", with no apostrophe, and "the 20th century". Within a sentence, abbreviate a long month only when it comes with a day: "Dec. 20, 2026", but "December 2026".
4. **Name people in full once.** Use the full name first and the last name after that. No "Mr.", "Ms.", or "Dr.". Give the person's role in lowercase after the name: "Don Norman, a cognitive scientist". Capitalize a formal title only directly before a name.
5. **Use "they" for one person.** Do so when the person's pronouns are not known, or rewrite the sentence in the plural.
6. **Introduce an abbreviation only if it earns its place.** Spell it out first, and use the short form after that. Add it in parentheses only when readers need it later on the page. "AI" needs no explanation here, because every page uses it.
7. **Do not make AI human.** It has no thoughts, feelings, or intentions, so avoid "the model thinks" or "wants". Call it "it", never "he" or "she". Name what the tool does: "the model predicts", "the assistant suggests".
8. **Say who said it.** Credit every finding, number, and quotation to a person, study, or organization. Use "said" or "found", not "claimed" or "admitted".
9. **Quote exactly.** Never change the words inside quotation marks. Periods and commas go inside the closing mark. Other marks go inside only when they belong to the quotation.
10. **Put a space on each side of a dash.** Use a dash for a sharp break only, one sentence at most in a paragraph. A comma, a colon, or a new sentence is usually better, and translates better.
11. **Use the current spellings.** website, email, internet, online, smartphone, and healthcare, which became one word in 2026. Use American spelling throughout.
12. **Describe people with respect.** Mention age, race, gender, or disability only when it matters to the point. Ask what a community calls itself, and avoid "suffers from" and "the disabled".

## Settle conflicts between the guides

The guides disagree in a few places. House rules come first, then Global English, then AP.

1. **Serial comma: use it.** Write "menus, forms, and tables". AP leaves it out of a simple series unless it is needed for clarity. The site uses it everywhere, and it prevents misreading in translation.
2. **Headings: title case.** Page titles, card titles, and section headings capitalize the main words. AP headlines and Global English capitalize only the first word and names.
3. **Dates on their own: mm/dd/yy.** Labels, footers, and tables use 12/20/26. AP dates are for dates inside a sentence.
4. **Titles of works: title case, no marks.** Write The Design of Everyday Things without quotation marks or italics. AP puts book titles in quotation marks.
5. **"That": keep it.** AP allows it to be dropped after "said". Global English keeps it, and so does this site.
6. **Quotation marks and apostrophes: curly.** Some advice on writing for translation prefers straight ones. The site uses curly marks in page copy.
7. **"And", never an ampersand.** The exception is an ampersand inside a company's own name, which AP keeps. Here, write "and" there too.

## Draw the illustrations

Each of the ten cards has a small abstract drawing that follows the theme.

1. **Format.** Inline SVG, `viewBox="0 0 220 120"`, inside `<div class="demo"><div class="shape-drawing">`, with `aria-hidden="true"`. No images, and no text longer than a word or two.
2. **Shapes and colors.** Only the shared classes, so the drawing works in all four themes: `shape-accent` accent fill; `shape-muted` and `shape-faint` grey fills; `line-accent` and `line-muted` lines; `axis-line` axes; `outline` outlines; `outline-dashed-accent` and `outline-dashed` dashed lines; `label-muted` and `label-accent` short labels. A new class is named for what it is, in whole words, never an abbreviation. One accent element per drawing.
3. **Look at them.** Open every new page in the browser in the light and dark themes. Shapes must not touch the edges or overlap.
4. **Describe them.** Screen readers read one sentence for each drawing. Write `py/alts/<page>.json`, one object per drawing in page order: `{"card": "the card's English title", "en": "…", "fr": "…", "de": "…", "sv": "…", "es": "…", "ja": "…", "zh": "…", "ko": "…"}`. Say what is drawn and what it shows, in 8 to 20 words. Say "highlighted" for the accent, because the color changes with the theme. No colons and no "Illustration of". Then run `py/gen_alts.py`. The preflight stops the deploy if a drawing has no description or a card was moved.

## Wire it into the site

`build.py` does all of this. Check each item afterwards; the preflight catches most misses, but not all.

1. **Navigation menu.** Insert the link after its neighbor on every page in the site folder, then rerun `py/gen_admin.py`, which copies the menu to the pages in `admin/`. The menu must be identical everywhere except the active link.
2. **Home page.** Add a card after its neighbor (title, tagline without tags, source tag), add the slug to its type in `TYPE_GROUPS`, and update the count in the subtitle, "A growing library of …".
3. **Menu page types.** Add the slug to the same type in `MENU_TYPES` in `tokens.js`.
4. **Site Map and By Year.** Alphabetical on the Site Map. On By Year, sorted by year then title; a page that is the first of its decade goes before the next item, not after the previous one.
5. **Glossary.** The term with a one-sentence definition, linked to the page, in alphabetical order, plus the DefinedTerm entry in the structured data.
6. **People.** Each new researcher filed by surname, id `p-firstname-lastname`, a one-sentence bio, and "Appears in" linking the page. For people already listed, append the page to their "Appears in" line.
7. **Related return chips.** Every Related link must be mutual: add a chip back on the other page, inside one of its cards' meta. A few older pages use compact card markup the script cannot parse (Yerkes-Dodson Law did); add those chips by hand.
8. **Smaller lists.** Add the slug to its group in `GROUPS` in `py/gen_llms.py`. The counts on the Roadmap page update by themselves when `py/gen_admin.py` runs.

## Translate it

French, German, Swedish, Spanish, Japanese, Chinese, Korean. A missing or misaligned translation silently falls back to English.

1. **Snapshot, then extract.** Copy `i18n/src/` to the scratchpad as `src_old`, then run `py/extract.py`. It writes `i18n/src/<slug>.json` and rewrites the other source files; restore any that are JSON-equal to git HEAD, and restore `microsoft-ai-guidelines.json` and `power-law-of-practice.json` with git checkout (their committed versions are intentionally different).
2. **Write an extras file.** `tr/extras_en.json` in the scratchpad: the new titles, home tags, glossary terms and definitions, and People bios, keyed by slug or person id.
3. **Translate in parallel.** Start one subagent per language. Tell each to write `i18n/<lang>/<slug>.json` for every new page with exactly the source's keys, order, array lengths, HTML tags, and links, changing only the words; to translate `extras_en.json` into `tr/extras_<lang>.json`; to reuse the labels and terms the existing pages in that language use (read two or three of them first); to keep local number formats; to use no ampersands; and to verify all of that with a script before reporting.
4. **Merge.** Run `merge.py` when all seven are in. It adds each title to `TITLES` and each tagline and subtitle to the header table in `i18n.js`, updates the page count in every language, and inserts the new entries into the index, glossary, people, sitemap, and by-year overlays at the same positions as in English. If it fails partway, restore those overlays with `git checkout -- i18n/<lang>/{index,glossary,people,sitemap,by-year}.json` and rerun.

## Regenerate and check

1. **Bump cache versions.** For each shared file that changed, raise its number on every page with a glob replace: `tokens.css?v=`, `tokens.js?v=`, `i18n.js?v=` (in tokens.js and each page head), and the overlay `.json?v=` (in i18n.js and each page head). An overlay change bumps all three of overlay, i18n.js, and tokens.js.
2. **Run the generators.** `gen_slugs`, `gen_release_log`, `gen_meta` (titles, descriptions, author, and dates), `gen_alts` (illustration descriptions), `gen_pages` (every translated page as finished HTML), `gen_sitemap`, `gen_search`, `gen_llms`, `gen_rss`, `gen_admin`, each as `python3 py/<name>.py`, in that order. Start `gen_og` in the background; it is slow.
3. **Preflight.** `python3 py/check.py` must print "Preflight clean". Fix the cause of any failure; there is no skip flag.
4. **Every language.** `python3 py/check_live.py --base http://localhost:4178` must report every page found in every language.
5. **Read the pages.** Open each new page in the browser, in English and at least one other language, and look at every illustration. Read the English once more against Write in Global English and Follow Associated Press style.
6. **Release notes.** New pages appear on the Release Log by themselves, dated by the commit that added them. Add to `py/release_notes.py` only for improvements to the site itself, in all eight languages.

## Commit and report

1. **Commit.** One commit for the batch, ending with the attribution line the session gives. Never amend, never force-push, and push only when asked.
2. **Report.** Tell the user which pages were added, the new page count, anything you could not verify, and translation choices worth checking. Then ask whether to deploy; deploying is the deploy-ux-guidelines skill.

## Follow the house rules

1. **No ampersands.** Write "and" in all copy, tags, and translations.
2. **Icons.** Every interface icon is an inline Lucide SVG; brand marks are the only exception.
3. **Dates.** Dates people see are mm/dd/yy, such as 12/20/26.
4. **Credentials.** FTP credentials live only in `py/ftp_credentials.py`, which git ignores. Never commit, repeat, or publish them: the GitHub repository is public.
5. **The Admin page.** `admin/claude.html` shows this skill as one page, generated by `py/gen_admin.py`. Edit this file and rerun that script rather than editing the page. Every page in the `admin` folder is internal: it is never committed or uploaded, and every generator skips it.
