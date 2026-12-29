# Lyrik

**Guess the song from three words.** You get a run of three consecutive words
from somewhere in a song — punctuation stripped, line breaks erased, no telling
whether the window opened mid-line or straddled two. Name the song. Stuck? Pull
one more word from *before* or *after* the run you can see, up to seven. The fewer
words you need, the more it scores.

Lives at **lyrik.dexo.games**. Built to match the
[dexo.games](https://www.dexo.games) look but kept completely separate (its own
repo, build and deploy) so it can change or disappear without touching the main
site.

React + TypeScript + Vite, fully static. Scores and streaks live in
`localStorage`, and in the player's dexo.games account if they sign in, which
also shows how friends did on the same daily.

## Structure: catalogues, then modes

The game is two levels deep.

```
/                       the shelf — pick a catalogue
/the-beatles            that catalogue's modes and records
/the-beatles/daily      play
/the-beatles/run
/the-beatles/practice
/musicals               …and the same three inside every other catalogue
```

A **catalogue** is one body of work. It owns its songs, its colour scheme, its
wording and its records — a Beatles streak says nothing about anyone else's.
Usually that is one artist (**The Beatles**); it can equally be a collection
with a theme (**Musicals** — Broadway, the West End and the Disney songbook,
each show credited to its own cast). Inside a catalogue sit the three modes:

| Mode | Shape |
| --- | --- |
| **Daily** | Five songs, the same five for everyone, one attempt. Shareable result grid. |
| **Endless** | Keep naming songs on three shared lives. A wrong guess or a skip costs one. |
| **Practice** | Song after song, nothing recorded. |

### Scoring

Base points by how many words were showing when you got it — 3→100, 4→75,
5→55, 6→40 — multiplied by 1 / 0.7 / 0.45 for your first, second and third
guess. Three wrong guesses lose the song. A perfect daily is 500.

Tuning is a one-file job: `src/game/scoring.ts` holds the word limits, the
points ladder, the guess multipliers, the daily length and the run lives.

## Adding an artist

Three steps, no engine changes.

**1. The track list.** Add `data/catalogue/<artist>.json`:

```json
{
  "artist": "Artist Name",
  "slug": "artist-name",
  "skip": ["An Instrumental"],
  "releases": [
    { "album": "First LP", "year": 1970, "tracks": ["Song One", "Song Two"] }
  ]
}
```

Then `npm run songs` to fetch and build. The `slug` becomes the catalogue id and
the URL segment.

A release may carry its own `"artist"`, which overrides the catalogue's for
both the lyric search and the credit shown on screen. That is what makes a
catalogue like Musicals possible — one shelf, one skin, but each show looked up
under the cast that recorded it:

```json
{ "album": "Hamilton", "artist": "Hamilton", "year": 2015, "tracks": ["My Shot"] }
```

Titles must be unique *within* a catalogue: the raw lyric file is keyed by
`<catalogue-slug>/<title-slug>`, so two shows sharing a song title would collide
on disk.

An optional top-level `"familiarity"` map scores how well-known each track is,
0-100, keyed by the exact title string:

```json
{ "familiarity": { "Song One": 90, "Song Two": 15 } }
```

It's a hidden score — never shown to the player — that drives the daily's
hits-to-rarities curve (opens on the well-known, closes on a deep cut) and
tilts endless mode's draws toward more familiar songs without ruling rarities
out. A title left out of the map defaults to a neutral 50.

**2. The personality.** Add `src/catalogues/<artist>.tsx` exporting a
`CatalogueDef` — theme class, wording and a motif. Everything is optional except
the identity: spread `DEFAULT_COPY` and override only the lines worth giving a
voice to. Leave anything a player has to understand (lives, skipping, the modes)
plain.

```tsx
export const ARTIST: CatalogueDef = {
  id: "artist-name",              // must match the slug above
  name: "Artist Name",
  shortName: "Artist",
  theme: { className: "theme-artist", themeColor: "#161211" },
  Motif,                          // a small inline SVG
  copy: {
    ...DEFAULT_COPY,
    tagline: "…",
    intro: "…",
    won: ["Got it"],
    lost: ["Missed"],
    grades: [ /* best first; the last must have min: 0 */ ],
  },
};
```

Add a matching `.theme-artist` block in `src/styles/globals.css` — four custom
properties (`--accent`, `--accent-deep`, `--accent-ink`, `--accent-soft`) plus
`--glow`. Every component reads those, so the nav rule, buttons, highlighter
swipe and background wash all follow.

Not everything follows the skin, deliberately. `--sky`, `--violet`, `--teal`
and `--gold` are fixed across every catalogue, and the things that are the same
game whoever you are playing wear them: Endless is violet, Practice is sky,
Share is teal, streaks are gold, the way out to dexo.games is sky. So a screen
is never one colour top to bottom, and a mode is recognisable before you read
it. `<Button tone="teal">` is how a button opts in; `variant="outline"` draws
the same tone as an outline instead of a fill.

**3. Register it** in `src/catalogues/index.ts`.

`src/catalogues/catalogues.test.ts` checks the invariants that would otherwise
only show up at runtime: unique url-safe ids, a theme class, a grade ladder that
descends and reaches zero, and no empty copy.

A registered catalogue whose songs have not been built yet still appears on the
shelf, marked as not ready, rather than breaking the page.

## Develop

```bash
npm install      # first time only
npm run songs    # fetch + build the song data (required — see below)
npm run dev      # dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm test         # engine, catalogue and cleaner tests
```

## Song data

**The repo ships the pipeline, not the words.** Lyrics are third-party content,
so `data/raw/` and `public/data/songs.json` are both git-ignored and rebuilt on
demand — locally by you, and in CI before each deploy. Only a few words are ever
on screen at once.

```bash
node scripts/fetch-lyrics.mjs    # catalogue -> data/raw/<artist>/<song>.txt
node scripts/build-songs.mjs     # data/raw   -> public/data/songs.json
# or both:  npm run songs
```

`fetch-lyrics.mjs` walks every title in `data/catalogue/*.json` and pulls the
text from [LRCLIB](https://lrclib.net), falling back to
[lyrics.ovh](https://lyrics.ovh). It caches, so re-running only fills gaps.
Useful flags: `--force`, `--only=<substring>`, `--limit=N`.

### The cleaner works for any song

`scripts/lib/clean.mjs` is deliberately generic — nothing in it knows about any
particular artist. Hand it a blob of text from anywhere (an API, a copy-paste,
an `.lrc` file, something you typed) and it returns the flat word stream the
game plays with:

- section labels (`[Verse 1]`, `Chorus:`, `Instrumental`) and scrape furniture
  (`12 Contributors`, `You might also like`, `4Embed`) dropped
- `.lrc` timestamps stripped
- stage directions in brackets (`(x2)`, `(repeat)`) dropped, while sung words
  that merely sat in brackets are kept
- accents folded, apostrophes swallowed into the word (`don't` → `dont`)
- hyphens split, all other punctuation deleted, everything lowercased
- **line breaks erased entirely** — the point of the game
- anything under 40 words rejected as unplayable

You can also skip the fetch entirely: write lyrics to
`data/raw/<artist-slug>/<song-slug>.txt` and run `npm run songs:build`. Add a
sibling `<song-slug>.json` (`{title, artist, album, year}`) for the metadata,
or let it be inferred from the filename.

## Artwork

The app icon is `public/favicon.svg`; the PNG icons beside it are that file at
each size, and `scripts/art/icon-maskable.svg` is the same mark kept inside
Android's safe circle. `scripts/art/link-preview.html` is the link preview:
screenshot it at 1200×630 to remake `public/og-image.png`. The PNGs are committed.

## Project structure

```
data/
  catalogue/        titles/albums/years, one file per catalogue (committed)
  raw/              fetched lyric text  (git-ignored)
scripts/
  lib/clean.mjs     the general-purpose lyric cleaner
  fetch-lyrics.mjs  catalogue -> data/raw
  build-songs.mjs   data/raw   -> public/data/songs.json
  art/              sources for the icons and link preview
src/
  catalogues/       ONE FILE PER CATALOGUE — theme, wording, motif
  game/
    engine.ts       pure reducer: reveals, guesses, lives, round flow
    scoring.ts      THE RULES — word/guess values live here
    snippet.ts      window selection and growth
    songs.ts        loads songs.json, slices it per catalogue, title search
    stats.ts        per-catalogue streaks, histogram, endless records
  account/          dexo.games accounts: saves.ts is what gets kept. The dexo-*.js
                    files are built by the Accounts project, so don't edit them here
  components/       Snippet, GuessInput, Hud, RoundReveal, GameOver, modals
  screens/
    CatalogueHub/   the shelf
    ModeHub/        one catalogue's modes and records
    Play/           drives all three modes
```

## Licence

Code is MIT (see `LICENSE`). Lyrics are not included in this repository and are
not covered by it; they are fetched at build time from the sources above and
only ever surfaced a few words at a time.
