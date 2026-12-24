# Analytics events

Every event is sent by `window.uxTrack(name, details)` in `tokens.js`, and every
name is `verb_noun`. New pages are covered automatically: one listener reads the
links and buttons on whatever page it is on. `py/gen_admin.py` turns this file into
the admin pages Amplitude Events and Google Analytics Events, leaving out of each what is
marked as only for the other, and `py/check.py` stops the deploy if the code sends
an event that is not here.

Every event goes to Google Analytics and to Amplitude, search words included.
Amplitude's unified package (`amplitude-unified-1.3.8.js`, started once in `tokens.js`)
also collects events of its own and records visits for Session Replay. Settings made in
Amplitude under Autocapture and Session Replay win over the ones in the code. What is
typed in the search field, and the results heading that repeats it, are masked in recordings.
`privacy-policy.html` describes all of this to readers, so change it when this changes.

Events are only sent from ux-guidelines.com. Anywhere else they collect in
`window.uxEvents`, so type that in the browser console to see them locally. To send
them to Amplitude from this computer, run `localStorage.setItem('ux-amplitude-test', '1')`
and reload; remove it afterwards.

Each event starts with its plain name in italics, which the admin page Compare Events shows
beside the name each service uses.

Values are always in English, whatever language the page was read in, so one page,
tab, or group is one row in the reports.

## Send with every event

- **`page`** *Page.* The page it happened on, by its English address: `hicks-law`, `index` for the home page. Amplitude only: Google records the full address instead.
- **`language`** *Language.* The language the page was read in: `en`, `fr`, `de`, `sv`, `es`, `ja`, `zh`, `ko`. Amplitude only.
- **`ip`** *IP address.* The reader’s IP address, which Amplitude stores and turns into country, region, and city. Amplitude only: Google works out a location itself.
- **`page_location`** *Page.* The full address of the page, in whatever language it was read. Google only.
- **`page_title`** *Page title.* The title of the page, in that same language. Google only.
- **`page_referrer`** *Previous page.* The address of the page the reader came from. Google only.
- **`language`** *Language.* The language the reader’s browser is set to, such as `en-us`, which can differ from the language of the page. Google only.

## Search the site

- **`open_search`** *Search opened.* The search field is entered.
- **`search_keyword`** *Keyword searched.* Typing pauses for a second, or the reader picks a result, presses Enter, clears, or leaves.
  - `search_term`: the words typed, in lowercase, such as `hicks law`. Email addresses become `[email]` and numbers of nine or more digits become `[number]`, because Google does not allow personal details.
  - `results_count`: a number. `0` means nothing was found.
- **`select_result`** *Search result chosen.* A search result is opened.
  - `search_term`: the words typed, or nothing when the result came from the bookmarks or recent list
  - `content_type`: one of `page`, `section`, `person`, `term`, `bookmark`, `recent`
  - `content_id`: the page opened, such as `millers-law`, or a person, such as `people#p-ray-hyman`
  - `result_position`: a number. `1` is the first result.
- **`clear_search`** *Search cleared.* The search field is cleared.
  - `search_term`: the words that were cleared

## Open pages and links

- **`view_page`** *Page viewed.* A page opens. Amplitude only: Google counts its own `page_view`.
  - `content_id`: the page, such as `hicks-law`
- **`select_page`** *Page link used.* A link to another page on the site is used.
  - `content_id`: the page it leads to, such as `fitts-law`
  - `method`: where the link was, one of `menu`, `brand`, `card`, `related`, `text`, `reading`, `bookmarks`, `footer`, `people`, `glossary`, `by_year`, `site_map`, `release_log`, `privacy_policy`, `missing_page`
- **`select_person`** *Person link used.* A link to someone on the People page is used.
  - `content_id`: the person, such as `paul-fitts`
  - `method`: where the link was, with the same values as `select_page`
- **`jump_section`** *Section jumped to.* A letter, a month, or another link within the page is used.
  - `content_id`: the place it jumps to, such as `gl-a` on the Glossary, `pp-a` on People, `m-2026-11` on the Release Log, or `cookies` on the Privacy Policy
- **`turn_page`** *Page turned by arrow key.* The left or right arrow key is used to change page.
  - `method`: one of `next`, `previous`
  - `content_id`: the page it leads to, such as `information-foraging-theory`
- **`open_source`** *Source opened.* A link to a study, book, or article is opened.
  - `link_url`: the address, up to 100 characters
- **`open_profile`** *Profile opened.* A link to someone’s profile elsewhere is opened.
  - `link_url`: the address, such as `https://www.linkedin.com/in/patrick-neeman-ux/`
- **`open_site`** *Sister site opened.* A sister site in the footer is opened.
  - `link_url`: the address, such as `https://www.ux-components.com/`
- **`open_notebook`** *NotebookLM opened.* The NotebookLM banner is used.
  - `link_url`: the address of the notebook
- **`scroll_page`** *Page scrolled.* The reader gets this far down the page. Sent once for each mark.
  - `percent_scrolled`: a number, one of `25`, `50`, `75`, `90`
- **`scroll_top`** *Back to top used.* The back to top button is used.
- **`skip_navigation`** *Navigation skipped.* The skip to content link is used.
- **`view_missing_page`** *Missing page shown.* The page not found screen is shown.
  - `content_id`: the address that failed, such as `/no-such-page.html`

## Save, share, and copy

- **`add_bookmark`** *Bookmark added.* A page is bookmarked.
  - `content_id`: the page, such as `hicks-law`
  - `method`: always `page`
- **`remove_bookmark`** *Bookmark removed.* A bookmark is removed.
  - `content_id`: the page, such as `hicks-law`
  - `method`: one of `page`, `bookmarks`
- **`clear_bookmarks`** *All bookmarks cleared.* Every bookmark is removed with Clear all.
- **`share_bookmarks`** *Bookmark list shared.* Copy link to list is pressed in the bookmarks panel.
  - `results_count`: a number, how many pages are in the list
- **`view_shared_bookmarks`** *Shared list opened.* A link to someone’s bookmark list is opened.
  - `results_count`: a number, how many pages are in the list
- **`save_shared_bookmarks`** *Shared list saved.* Save to my bookmarks is pressed on a shared list.
- **`share_page`** *Page shared.* A share option is chosen.
  - `method`: one of `x`, `linkedin`, `facebook`, `bluesky`, `email`
  - `content_id`: the page, such as `hicks-law`
- **`copy_link`** *Link copied.* Copy link is chosen in the share menu.
  - `content_id`: the page, such as `hicks-law`
- **`copy_citation`** *Citation copied.* A citation is copied from the Cite this page panel.
  - `content_id`: the page, such as `hicks-law`
  - `content_type`: what is cited, one of `page`, `source`
  - `method`: the style, one of `apa`, `mla`, `bibtex`
- **`copy_markdown`** *Copied as Markdown.* A page or a card is copied as Markdown.
  - `content_id`: the page, such as `hicks-law`, or for a card, the page and the card’s number on it, such as `hicks-law-3`
- **`copy_svg`** *Illustration copied as SVG.* An illustration is copied as SVG.
  - `content_id`: the page and the illustration’s number on it, such as `hicks-law-3`
- **`copy_png`** *Illustration copied as PNG.* An illustration is copied as PNG.
  - `content_id`: the page and the illustration’s number on it, such as `hicks-law-3`
- **`copy_list`** *Page list copied.* The list of pages on the Site Map is copied.
  - `content_id`: the language of the list, one of `en`, `fr`, `de`, `sv`, `es`, `ja`, `zh`, `ko`

## Use settings and panels

- **`switch_tab`** *Tab switched.* A tab is opened, by click, tap, arrow key, or the phone dropdown. A press on the tab already open is not counted.
  - `method`: which set of tabs, one of `sections`, `home`, `menu`, `help`
  - `content_id`: with `home` or `menu`, one of `type`, `task`; with `help`, one of `help`, `keys`; with `sections`, one of `every-page`, `chat`, `dashboards`, `detail-pages`, `flows`, `forms`, `landing-pages`, `navigation`, `tables`, `other` under Page Type, or `build-systems`, `apply-standards`, `design-controls`, `retain-users`, `compose-pages`, `explain-data`, `shape-choices` under Task Type
- **`change_theme`** *Theme changed.* A new theme is chosen.
  - `content_id`: one of `light`, `dark`, `beige`, `blue`
  - `method`: one of `home`, `settings`
- **`change_language`** *Language changed.* A new language is chosen.
  - `content_id`: one of `en`, `fr`, `de`, `sv`, `es`, `ja`, `zh`, `ko`
  - `method`: one of `home`, `settings`
- **`show_language_offer`** *Language offered.* A reader in a country with another of the site’s languages sees the offer to switch. Counted once a visit.
  - `content_id`: the language offered, one of `en`, `fr`, `de`, `sv`, `es`, `ja`, `zh`, `ko`
- **`accept_language_offer`** *Language offer accepted.* The offer to read in that language is taken.
  - `content_id`: the language offered, one of `en`, `fr`, `de`, `sv`, `es`, `ja`, `zh`, `ko`
- **`reject_language_offer`** *Language offer rejected.* The offer is turned down, and is not made again.
  - `content_id`: the language offered, one of `en`, `fr`, `de`, `sv`, `es`, `ja`, `zh`, `ko`
- **`change_font`** *Font size changed.* A new font size is saved.
  - `content_id`: the size in percent, from `85` to `130` in steps of 5
  - `method`: always `settings`
- **`change_shortcuts`** *Shortcuts turned on or off.* Keyboard shortcuts are turned on or off.
  - `content_id`: one of `on`, `off`
  - `method`: always `settings`
- **`save_settings`** *Settings saved.* Save is pressed in Settings.
- **`cancel_settings`** *Settings canceled.* Cancel is pressed in Settings.
- **`save_offline`** *Pages saved for offline.* Save all pages is pressed in Settings.
- **`remove_offline`** *Offline pages removed.* Remove saved pages is pressed in Settings.
- **`install_app`** *App installed.* The browser installs the site as an app.
- **`use_shortcut`** *Shortcut used.* A keyboard shortcut is used.
  - `content_id`: the keys, one of `/`, `?`, `m`, `b`, `s`, `e`, `c`, `g h`, `g p`, `g y`
- **`expand_group`** *Group expanded.* One group opens, in the phone menu or on By Year.
  - `content_id`: a menu group, with the same values as the `sections` tabs plus `site`, or a decade, such as `1950s`
- **`collapse_group`** *Group collapsed.* One group closes, in the phone menu or on By Year.
  - `content_id`: a menu group or a decade, as for `expand_group`
- **`expand_groups`** *All groups expanded.* Expand all is pressed on By Year.
- **`collapse_groups`** *All groups collapsed.* Collapse all is pressed on By Year.
- **`open_menu`** *Menu opened.* The menu opens, by any route.
- **`open_settings`** *Settings opened.* Settings opens, by any route.
- **`open_help`** *Help opened.* Help opens, by any route.
- **`open_bookmarks`** *Bookmarks opened.* The bookmarks panel opens, by any route.
- **`open_citations`** *Citations opened.* The Cite this page panel opens.
- **`open_share`** *Share menu opened.* The share menu opens, by any route.
- **`open_list`** *Copy menu opened.* The copy menu on the Site Map opens, by any route.
- **`close_menu`** *Menu closed.* The menu closes, by any route.
- **`close_settings`** *Settings closed.* Settings closes, by any route.
- **`close_help`** *Help closed.* Help closes, by any route.
- **`close_bookmarks`** *Bookmarks closed.* The bookmarks panel closes, by any route.
- **`close_citations`** *Citations closed.* The Cite this page panel closes.
- **`close_share`** *Share menu closed.* The share menu closes, by any route.
- **`close_list`** *Copy menu closed.* The copy menu on the Site Map closes, by any route.

## Count automatically

- **`page_view`** *Page viewed.* A page opens. Google only.
- **`session_start`** *Visit started.* A visit begins.
- **`session_end`** *Visit ended.* A visit ends, after 30 minutes without activity. Amplitude only.
- **`first_visit`** *First visit.* A browser opens the site for the first time. Google only.
- **`user_engagement`** *Page engagement.* A page has been in view for at least a second when the reader leaves it. Google only.
- **`[Amplitude] Page Viewed`** *Page address viewed.* A page opens. It repeats `view_page` with the full address and title, so count one or the other. Amplitude only.
- **`[Amplitude] Viewport Content Updated`** *Content seen.* The part of the page on screen changes, or the page closes. Amplitude only.
- **`[Amplitude] Element Clicked`** *Anything clicked.* Any link, button, or field is clicked, including ones with an event of their own. Amplitude only.
- **`[Amplitude] Element Changed`** *Field changed.* A field or menu changes. What was typed is not sent. Amplitude only.
- **`[Amplitude] Rage Click`** *Clicked repeatedly.* The same thing is clicked several times quickly. Amplitude only.
- **`[Amplitude] Dead Click`** *Clicked with no effect.* A click changes nothing on the page. Amplitude only.
- **`[Amplitude] Network Request`** *Request failed.* Something the page asks a server for fails. Amplitude only.
- **`[Amplitude] Web Vitals`** *Page speed measured.* The page is left, with how fast it loaded and responded. Amplitude only.
- **`[Amplitude] File Downloaded`** *File downloaded.* A link to a file is used. Amplitude only.
- **`[Guides-Surveys] Engagement Booted`** *Guides ready.* Amplitude’s guides and surveys, which come with the package, have loaded. Amplitude only.

## Compare the services

- **Event names**
  - Amplitude: the same names, sent at the same moment
  - Google Analytics: the same names, sent at the same moment
- **A page opening**
  - Amplitude: `view_page`, sent by the site, and `[Amplitude] Page Viewed`, counted by Amplitude
  - Google Analytics: `page_view`, counted by Google
- **Which page it was**
  - Amplitude: `page`, the English name, such as `hicks-law`. All seven languages are one row.
  - Google Analytics: `page_location`, the full address. Each language is its own row.
- **Which language**
  - Amplitude: `language` is the language the page was read in
  - Google Analytics: `language` is the language the browser is set to
- **Where the reader is**
  - Amplitude: country, region, and city, worked out from the IP address, which it stores
  - Google Analytics: a location it estimates from the IP address, which it says it does not store
- **Values in reports**
  - Amplitude: every value is there as an event property, with nothing to set up
  - Google Analytics: a value shows only if Google has a dimension for it or you register one
- **How far back values go**
  - Amplitude: to the first time the event was sent
  - Google Analytics: for a registered value, to the day it was registered
- **When new data shows**
  - Amplitude: usually within minutes
  - Google Analytics: Realtime shows the last 30 minutes; other reports can take 24 to 48 hours
- **Events the service adds itself**
  - Amplitude: `session_start`, `session_end`, and the ones whose names begin with `[Amplitude]`
  - Google Analytics: `page_view`, `session_start`, `first_visit`, and `user_engagement`, plus more if Enhanced measurement is on
- **Watching a visit**
  - Amplitude: Session Replay records every visit, with typed words masked
  - Google Analytics: not available
- **Totals**
  - Amplitude: will not match Google exactly, because each counts visitors its own way and a browser can block one and not the other
  - Google Analytics: will not match Amplitude exactly, for the same reasons

## Register the values in Google Analytics

In Google Analytics, open Admin, then Data display, then Custom definitions, and choose Create custom dimension. Add each of these five, with the scope set to Event. The dimension name is what you will see in reports, and can be changed later. Type the event parameter exactly as shown: it and the scope cannot be changed after saving. Values appear 24 to 48 hours later, and only from that day on.

- **Where something was done**
  - Dimension name: `Event method`
  - Event parameter: `method`
  - What it holds: where a link was, which share option was used, or which set of tabs was switched
- **What people searched for**
  - Dimension name: `Site search term`
  - Event parameter: `search_term`
  - What it holds: the words typed
- **Whether they found anything**
  - Dimension name: `Search results count`
  - Event parameter: `results_count`
  - What it holds: how many results they got. `0` means nothing was found.
- **Which result they chose**
  - Dimension name: `Search result position`
  - Event parameter: `result_position`
  - What it holds: the place in the list. `1` is the first.
- **How far they read**
  - Dimension name: `Scroll depth`
  - Event parameter: `percent_scrolled`
  - What it holds: one of `25`, `50`, `75`, `90`

Before adding anything else:

- **Use dimensions for the numbers too.** A metric adds them up, which gives a total of all scroll percentages instead of how many people reached 75%.
- **Leave out the content values.** Do not register `content_id` or `content_type`. Google already has dimensions for them, called Content ID and Content type, and advises against duplicates.
- **Check the link address first.** Google has a Link URL dimension that depends on Enhanced measurement. If Link URL is still empty for `open_source` and `open_site` after a couple of days, add a dimension named `Link address` with the event parameter `link_url`.
- **Do not rely on Google’s own versions of the rest.** Its Method, Search term, and Percent scrolled only fill in for Google’s own events, such as `share` and `scroll`.
