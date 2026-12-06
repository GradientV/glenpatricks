# GlenPatrick's Pub website

Website for GlenPatrick's Pub ("GlenPatrick's Pub Queens Bills Backers" on Google), the Irish pub and Buffalo Bills bar at 53-73 65th Place in Maspeth, Queens. Built and maintained by [GradientV](https://gradientv.com).

The bar spells its name several ways: GLENPATRICK'S on the sign, "GlenPatrick's Pub" on Google, "Glenpatrick's Pub" on Instagram, "Glenn Patrick's Pub" on their January 2026 flyer, and "Glen Patrick's" or "Glens" in their own captions. The site uses Google's spelling, with the sign's capitals for the logo. Everything here was checked on Dec 6, 2026 against their Google listing and their Instagram ([@glenpatricks_pub](https://www.instagram.com/glenpatricks_pub/)) for **53-73 65th Place, phone (718) 429-8334**. Research and sources: `Context/research-notes.md` (kept on this computer, not pushed).

**Status: spec mockup for the owner.** Nobody has spoken with Phil, the owner, yet. Every photo is the bar's own or a customer's photo of the bar (no stock), and the copy flagged under "Before launch" needs his OK.

## The page

One page about what GlenPatrick's is known for: the Bills, the bar, and the back room. It's kept short on purpose.

- **First screen:** the black of the header carries on, like walking in at night. One specific line ("An Irish pub in Maspeth, and the home of Bills fans in Queens."), what's there in one more, "Get directions" in gold, and under a hairline the live status ("Open now until 4 AM") and the next Bills game ("Sunday, 8:20 PM: Bills at Packers on NBC"). Beside it, the back room from their Instagram: the pool table, the neon and an Andre Reed jersey on the wall.
- **Bills games:** the red of the sign. "On Bills game days, the bar fills up with fans in blue.", the rest of the season as a schedule with the next game marked ("On now", "Today", "Tomorrow" or "Next game"), and three photos of game days at the bar.
- **The bar:** "Guinness at the front, pool and darts in the back." One paragraph, the Guinness and Smithwick's taps, and the bar from their Instagram.
- **Reviews:** "4.4 stars from 97 reviews on Google.", three short quotes and the Eat Up New York line, beside a tall pour from their Instagram.
- **Parties:** "Throw your birthday party in the back room." The back room set for a birthday, the review that customer wrote about it, and "Call about a party" or "Message on Instagram".
- **Visit:** "Look for the red sign on 65th Place." The address with a copy button, the live status, the hours, access, the front by day, the map, and the sign lit up at night.
- **Footer:** their own line set large, "Best Guinness in Maspeth."; and on phones a fixed Call / Directions / Hours bar.

**Left out on purpose:**

- **Weekly nights.** Their Instagram bio says beer pong on Monday, Wednesday and Saturday and game night on Monday. We only put a weekly schedule up once the owner confirms it, so the list is empty until Phil does. It's built: add the nights he confirms to `src/data/nights.ts` and "The bar" lists them, with a "Tonight" tag on the night they're on.
- **Food.** Reviews disagree about it, so it isn't mentioned.
- Staff names, live music (only in two customer photos), and the seasonal flyers (New Year's Eve, Halloween).

## Stack

- **Vite 6 + TypeScript + Tailwind CSS v4**, no UI framework (same setup as our other client sites).
- The page is rendered to static HTML at build time: a small plugin in `vite.config.ts` swaps each `<!-- @section name -->` marker in `index.html` for the markup from `src/sections/`. The hours, address and Bills schedule are in the page source, so search engines (and a phone on one bar of signal outside the bar) can read them without JavaScript. The `<head>` carries schema.org `BarOrPub` data with the hours, address, phone, map and Instagram.
- The browser runs about 3.4 KB (gzipped) of TypeScript, in `src/ui/`: the mobile menu, the live open status (New York time), the Bills schedule, and the copy button (with a fallback for in-app browsers, like Instagram's, that block the clipboard).
- **Hours past midnight:** the bar closes at 4 AM, so `src/data/hours.ts` writes closing times past 24 hours (28 = 4 AM), and `src/lib/hours.ts` treats 1:30 AM on a Tuesday as still Monday night: "Open now until 4 AM", then "Closing soon, at 4 AM" from 3:15, then "Closed now, opens at 12 PM".
- **The Bills schedule** is `src/data/bills.ts`: the 2026 regular season from buffalobills.com, with kickoff times in New York time. The page lists every game that isn't over yet. In the browser, `src/ui/bills.ts` drops each game about four hours after kickoff, marks the next one, and keeps the line on the first screen in step, checking every minute. After the last game the table gives way to a note that playoff games go up once they're set.
- **Fonts** are self-hosted through Fontsource: Archivo (one variable font with width and weight axes) for everything, and Libre Caslon Text in bold capitals for the logo only (declared in `src/styles.css` with `font-display: block`, so the logo never flashes Times).
- **Photos** are the bar's own, served as WebP in several widths from `public/images` (3.6 MB in all; each visitor loads the size that fits their screen).

## Design

**The sign is the brand:** a red board with gold capitals over the door. The references Jorel gave us were [Carnegie Diner](https://www.carnegiediner.com/), [The Smith](https://thesmithrestaurant.com/) and, from the Gibbons' Home site last week, [Phebe's](https://www.phebesnyc.com/). Checked against the 40 rules in `../CLAUDE.md`.

- **From the sign:** sign red for the Bills band and the logo board, and gold as the one accent: the main buttons, the game tags, and the open status on black. A warm night black for the header, first screen, parties and footer, and white for everything else. No cream anywhere.
- **From The Smith:** black bands between white ones, big photos, and a sturdy sans in place of a decorative serif.
- **From Carnegie Diner:** spaced, semi-condensed capitals for the nav, buttons, labels and table heads, and a plain, confident layout.
- **From Phebe's:** they call themselves "NYC's Home of the Cincinnati Bengals" and keep the game schedule on their site. GlenPatrick's is the Queens Bills bar, so the Bills schedule, with the next game marked, sits right after the first screen. Not from Phebe's: the greige background, the pill-shaped buttons and the sections that fade in.
- **Type does the work:** sentence-case headlines in Archivo condensed and heavy, like the scoreboard over the bar, that say something specific ("Look for the red sign on 65th Place."), normal-width text for reading, and tabular figures for the schedule, hours and phone number.
- **Group with spacing and hairlines, not cards.** No eyebrows over headlines, numbered sections, colored left borders, "·" separators, arrows on buttons, status dots or badges. The only tags are the game tags in the schedule.
- **Details:** 2px corners on buttons and tags; every call and directions button carries the same icon set; photos load on a tint of the band they sit on; "Loading map…" behind the map; "Copied" with a check on the copy button; the open status and the next-game line swap in with a short animation when they change while the page is open.

## Commands

```bash
npm install
```

```bash
npm run dev       # http://localhost:5181 (see .claude/launch.json)
```

```bash
npm run build     # type-checks, then builds to dist/
```

```bash
npm run preview   # serves dist/
```

```bash
npm run images    # makes the WebP sizes in public/images from the originals in images-raw/
```

Vite is pinned to v6 because this machine runs Node 22.9; Vite 7+ needs Node 20.19+ or 22.12+. The dev server restarts on its own when anything in `src/data`, `src/sections` or `src/lib` changes.

## Updating content

| What | Where |
| --- | --- |
| Name, phone, address, Instagram, domain, Google rating | `src/data/site.ts` |
| Opening hours | `src/data/hours.ts` |
| Weekly nights (empty until Phil confirms them) | `src/data/nights.ts` |
| Bills schedule (playoff games, next season) | `src/data/bills.ts` |
| Reviews and the Eat Up New York quote | `src/data/reviews.ts` |
| Photos | `src/data/photos.ts`, `images-raw/`, then `npm run images` |
| Page copy and layout | `src/sections/*.ts` |
| Colors and fonts | `@theme` in `src/styles.css` |

**Bills games.** Add playoff games to `season.games` as they're set (week, kickoff with its UTC offset, home or away, opponent, TV), and swap in the next season when the NFL releases it in May. A game without a kickoff yet gets a `tbd` label and a date to stop listing it, like Week 18.

**Photos.** Put the original in `images-raw/` (kept on this computer, not committed), add an entry to `src/data/photos.ts` with its size, the widths to make, the alt text and where it came from, and run `npm run images`. The script checks each original's size against the entry. CSS crops each photo to its spot, so any shape works.

**Link preview.** `public/og-image.png` is rendered from `scripts/og-image.html`; the command is at the top of that file. `public/favicon.svg` is the "G" from the sign, in Libre Caslon Text as paths, gold on the red board, and `public/apple-touch-icon.png` is the same at 180 × 180.

## Deploying

Vercel picks up `vercel.json` (build command, output folder, caching and security headers). Push a branch to get a preview deployment, then merge to `main` to go live.

## Before launch

- [ ] **Domain.** `glenpatricks.com` (their old domain, live 2019 to March 2023 and still linked from Yelp) and `glenpatrickspub.com` were both unregistered on Dec 6, 2026. Register one in the bar's name, then update `site.url`, `public/robots.txt` and `public/sitemap.xml`.
- [ ] **Instagram bio.** No link at all. Add the site on launch day.
- [ ] **Google listing.** No website ("Add website"). Add it with Phil, and set holiday hours.
- [ ] **Yelp.** Still shows the old hours (2 AM close Sunday to Thursday) and the lapsed glenpatricks.com. Correct both.
- [ ] **Hours.** From Google: every day, 12 PM to 4 AM. Confirm, and ask about Christmas Eve, New Year's Eve and St. Patrick's Day (Wednesday, March 17, 2027).
- [ ] **Weekly nights.** Ask whether beer pong on Monday, Wednesday and Saturday and game night on Monday (from the bio and the Jan 2026 flyer) are still on, and what game night is. Add only what he confirms to `src/data/nights.ts`.
- [ ] **The Bills.** "Home to the Queens Bills Backers" comes from the name on their Google listing; we couldn't find the chapter in a public directory, so ask whether it's registered. "Bills jerseys on the walls", "Labatt Blue on ice" and "the game on every TV" come from reviews, the owner's photos and Eat Up New York. Confirm, and check they show every game, including Thursday night on Prime Video and Christmas Day on Netflix.
- [ ] **The room.** The red stools, the NFL helmets, the taps (Guinness and Smithwick's, from a 2018 photo) and the pool table and dartboard in the back room are from photos. Confirm the taps are still the same.
- [ ] **Parties.** The section rests on one customer's review and photo from 2019. Ask whether he books the back room, how many it holds, whether there's a minimum, and whether a call or an Instagram message is how he'd like people to ask.
- [ ] **Reviews.** Get his OK on the picks: Masked Maniac Reviews, Joel Magloire, Niomi Spencer and Barbora Majkusová on Google, and the Eat Up New York line.
- [ ] **Photos.** Two are customers' photos from the Google listing: the full room on game day (Daniel Pino) and the birthday setup (Barbora Majkusová). Ask them, or ask Phil for his own of the same. People can be recognized in the back room, the bar, game day and Labatt photos; make sure Phil is happy showing them, or swap them.
- [ ] **Logo.** The sign on the site is a stand-in set in Libre Caslon Text. Ask whether there's original artwork for it.
- [ ] **Name.** Ask which spelling he wants on the site: GlenPatrick's (Google), Glen Patrick's or Glenn Patrick's.
- [ ] Optional: turn on Vercel Web Analytics.

## Photo sources

Every photo on the page is GlenPatrick's own, posted by the bar, except the two customer photos marked below. Links and alt text are in `src/data/photos.ts`.

| Photo | Where | Posted by | Date |
| --- | --- | --- | --- |
| The back room (first screen) | [Instagram](https://www.instagram.com/glenpatricks_pub/p/DMY42NUNbQX/) | the bar | July 21, 2025 |
| Game day high-five (Bills) | Google listing, still from a video | the owner's account | January 2023 |
| Full bar on game day (Bills) | Google listing | **customer: Daniel Pino** | January 2023 |
| Labatt Blue Light over the bar (Bills) | Google listing | the owner's account | September 2022 |
| At the bar (The bar) | [Instagram](https://www.instagram.com/glenpatricks_pub/p/DVgzpbgkeJS/) | the bar | March 5, 2026 |
| Guinness and Smithwick's taps (The bar) | Google listing | the owner's account | June 2018 |
| A tall pour (Reviews) | [Instagram](https://www.instagram.com/glenpatricks_pub/p/DTBEBl_ETfK/) | the bar | January 2, 2026 |
| Birthday in the back room (Parties) | Google listing | **customer: Barbora Majkusová** | June 2019 |
| The front by day (Visit) | Google listing | the owner's account | September 2022 |
| The sign at night (Visit) | [Instagram](https://www.instagram.com/glenpatricks_pub/reel/DOG_539EZIQ/), still from a reel | the bar | September 2, 2025 |

No stock photos.
