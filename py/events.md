# Analytics events

Every event is sent by `window.uxTrack(name, details)` in `tokens.js`, and every
name is `verb_noun`. New pages are covered automatically: one listener reads the
links and buttons on whatever page it is on.

Every event goes to Google Analytics and to Amplitude, search words included.
Amplitude also gets `page` and `language` with each one. `privacy.html` describes all
of this to readers, so change it when this changes.

Events are only sent from ux-guidelines.com. Anywhere else they collect in
`window.uxEvents`, so type that in the browser console to see them locally. To send
them to Amplitude from this computer, run `localStorage.setItem('ux-amplitude-test', '1')`
and reload; remove it afterwards.

Pages are always named by their English address (`hicks-law`), so one page is one
row in the reports whatever language it was read in. The language is in the page
address Google records with every event (`/sv/...`).

## Search the site

| Event | When | Details |
|---|---|---|
| `open_search` | The search field is entered | |
| `search_keyword` | Typing pauses for a second, or the reader picks a result, presses Enter, clears, or leaves | `search_term`, `results_count` (0 means nothing was found) |
| `select_result` | A result is opened | `search_term`, `content_type` (page, section, person, term, bookmark, recent), `content_id`, `result_position` |
| `clear_search` | The field is cleared | `search_term` |

Keywords are lowercased, so "Hick" and "hick" count together. Email addresses and
numbers of nine or more digits are replaced with `[email]` and `[number]` first:
Google does not allow personal details in its reports.

## Open pages and links

| Event | When | Details |
|---|---|---|
| `view_page` | A page opens (Amplitude only: Google counts its own `page_view`) | `content_id` |
| `select_page` | A link to another page here | `content_id`, `method` (menu, brand, card, related, text, reading, bookmarks, footer, people, glossary, by_year, site_map, release_log, privacy, missing_page) |
| `select_person` | A link to someone on the People page | `content_id`, `method` |
| `jump_section` | A letter, month, or other link within a page | `content_id` |
| `turn_page` | The left or right arrow key | `method` (next, previous), `content_id` |
| `open_source` | A link to a study, book, or article | `link_url` |
| `open_profile` | A person's or Patrick's profile elsewhere | `link_url` |
| `open_site` | A sister site in the footer | `link_url` |
| `open_notebook` | The NotebookLM banner | `link_url` |
| `scroll_page` | 25, 50, 75, and 90 percent of the way down | `percent_scrolled` |
| `scroll_top` | The back to top button | |
| `skip_navigation` | The skip to content link | |
| `view_missing_page` | The page not found screen | `content_id` (the address that failed) |

## Save, share, and copy

| Event | When | Details |
|---|---|---|
| `add_bookmark`, `remove_bookmark` | A bookmark is added or removed | `content_id`, `method` (page, bookmarks) |
| `clear_bookmarks` | Clear all | |
| `share_page` | A share option is chosen | `method` (x, linkedin, facebook, bluesky, email), `content_id` |
| `copy_link` | Copy link in the share menu | `content_id` |
| `copy_svg`, `copy_png` | An illustration is copied | `content_id` (page and card number, `hicks-law-3`) |
| `copy_list` | The site map's page list is copied | `content_id` (language) |

## Use settings and panels

| Event | When | Details |
|---|---|---|
| `change_theme`, `change_language` | A new choice, on the home page or saved in Settings | `content_id`, `method` (home, settings) |
| `change_font`, `change_shortcuts` | A new choice saved in Settings | `content_id`, `method` |
| `save_settings`, `cancel_settings` | The two buttons in Settings | |
| `switch_tab` | Any tab, by click, tap, arrow key, or the phone dropdown | `content_id` (the tab opened), `method` (sections, home, menu, help) |
| `use_shortcut` | A keyboard shortcut | `content_id` (the keys) |
| `expand_group`, `collapse_group` | One group in the menu or on By Year | `content_id` |
| `expand_groups`, `collapse_groups` | Expand all or Collapse all on By Year | |
| `open_menu`, `open_settings`, `open_help`, `open_bookmarks`, `open_share`, `open_list` | A panel opens, however it was opened | |
| `close_menu`, `close_settings`, `close_help`, `close_bookmarks`, `close_share`, `close_list` | A panel closes, however it was closed | |

For `switch_tab`, `sections` is the row of section tabs on the home page, `home` is
Page Type or Task Type on the home page, `menu` is the same pair in the menu, and
`help` is Help or Keyboard shortcuts. A press on the tab already open is not counted.

## Seeing the details in Google Analytics

Event names appear in Reports > Engagement > Events a day or so after they start.
To use a detail in reports, register it once under Admin > Custom definitions:

- Dimensions (event scope): `content_id`, `content_type`, `method`, `search_term`, `link_url`
- Metrics (event scope): `results_count`, `result_position`, `percent_scrolled`

Google only fills these in from the day they are registered.
