# kummalabs.com: catalogue and shop design

kummalabs.com is the catalogue and shop of Kumma Wu's works: the KOTA voice line for restaurants, three
themes for Hyprland (Cockpit, Game, Shuimo), and future products. It doubles as a portfolio, so it is held to an award-level standard.

## Structure ("Exhibition")

- `/` is a numbered catalogue: 01 KOTA, 02 Cockpit, 03 Game, 04 Shuimo, in two groups (Voice line; Hyprland
  themes). Each row shows number, name, one line, year, and price with status. Order and numbers live in
  `src/lib/catalogue.ts`. `/shop` shows the same groups.
- The three themes are sold alike: "Theme for Hyprland" on the label card, one price each, the same terms, and
  one page order (`ThemeSections`): every part, three looks, the thing it is known for, setup, what it needs, and
  the same box to get it. A theme in testing takes payment-link requests; the link follows its release.
- On a fine pointer, hovering a row shows the work's picture following the pointer. Clicking grows that picture
  into the work's page (React ViewTransition, `experimental.viewTransition`). Touch screens and reduced motion get
  the plain list and a plain navigation.
- `/works/<slug>` hangs the work on a wall lit in its colour, with a caption and a label card (number, status,
  name, what it is, specs, one action). The work's own sections follow below.
- `/shop` is the same list, limited to what can be bought or started today.
- Custom engineering work is one quiet page, `/studio`.

## Colours and type ("Control room")

- Ground `#090B0C`, text `#E9ECE8`, soft `#7C8682`, hairlines `rgba(233,236,232,.10)`, panel `#0F1314`, a faint grid
  that fades downwards.
- One signal colour per work drives its row highlight, status light, frame corners, wall glow and main button:
  KOTA `#FFB13B`, Cockpit `#55C7FF`, Game `#FF4FA3`, Shuimo `#7FD6B8`. A new work gets a new colour.
- Inter Tight for headings and text, Instrument Serif italic for the human words, JetBrains Mono only for labels,
  numbers, specs and status, Noto Serif SC for Chinese names.

## Data model

`CatalogueEntry` in `src/lib/catalogue.ts`: number, slug, name, original name, line, kind, year, colour, status
(`on-sale`, `plans`, `preview`), specs, quote, caption, the sale product it uses, and plans. A plan carries its
name, monthly amount, whether it is a starting price, its allowance, its features and `available`. An unavailable
plan never offers a purchase; its button opens an early-access request.

## Truthfulness

Every spec and plan feature traces to verified behaviour or is shown as not yet available. Pictures are captures
of the running software with made-up data, labelled as such. KOTA's wall shows a verbatim recorded test call.

## Quality bar

Lighthouse on a phone profile: performance 90 or more, accessibility 95 or more, on the catalogue and each
exhibit. No horizontal scroll at 390 px. Everything works by keyboard. `prefers-reduced-motion` removes the
following picture, the grow transition and the typing transcript.
