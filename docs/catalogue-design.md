# KummaLabs catalogue and shop

The lead product is a preview of Kumma Desktop, a separate Hyprland login for Arch Linux. The three individual themes have their own release status, prices and delivery terms. KOTA has restaurant plans. The engineering studio still lives at `/studio`.

## Storefront

- `/` opens with Kumma Desktop and a compact illustrated index. `/shop` uses a smaller introduction and larger covers. Both pages let visitors switch between gallery and list. Prices come from validated offers. A shared price appears only when all three themes have the same visible price.
- Each theme links to its own gallery. The first picture shows the defining feature in both list and grid views, including on touch screens. Cockpit leads with its launcher and reminders, Game with its performance Waybar and Play mode, and Shuimo with a draft pinned across three palettes.
- `/works/kumma-desktop` has nine shareable views. For example, `?theme=shuimo&look=celadon` opens Celadon. The initial selection is rendered on the server. With scripting, changes replace the URL in place and the preview remembers the last look tried within each theme. Without scripting, ordinary links load the chosen view.
- `/works/cockpit`, `/works/game` and `/works/shuimo` retain their existing products, screenshots, compatibility notes and section links. Each has a four-image gallery, expandable component list and purchase panel. `/buy/<slug>` handles just the individual offers. Existing receipt and refund help stays at `/orders`.
- Watch demos opens the selected theme on the home, shop and desktop pages. A theme listing links to its own one-minute video, with a Mandarin option for Shuimo. The installation walkthrough is on `/setup#watch`. The player loads one film on demand, offers captions and a direct MP4 link, and includes the silent six-second overview. Files are served from `public/guides/demos` and `public/desktop`. The videos uses lab captures, sample data and synthetic narration.
- `/works/kota` retains its recorded demonstration and plan comparison. KOTA’s separate site, custom engineering services and notes keep their own routes.

## Availability

The bundle has its own page, canonical URL and share card. It has no checkout, product price or structured offer. The call to action opens the compatibility section.

The individual offers come from `src/lib/studio-products.ts`. The display label distinguishes a link at release, a payment link on request and a configured checkout. A paused offer has no price or payment action. A request never marks an order paid.

## Visuals and interaction

The studio uses the dark colours and type in `studio.css` and the original signal colour for each work. The site uses Inter Tight, Instrument Serif, JetBrains Mono and Noto Serif SC. The desktop preview updates its accent, image and description as a visitor changes themes.

The only display text set in Noto Serif SC is 水墨. The local 500-weight file is the [Google Fonts subset](https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500&display=swap&text=%E6%B0%B4%E5%A2%A8), with its licence in `src/assets/fonts/noto-serif-sc/OFL.txt`. Extend the selection when adding another Chinese product name. Other Chinese text continues to use the system font stack.

The lead pictures arrange enlarged details from real Hyprland windows and bars in the isolated lab. Each desktop colour has a corresponding full-screen capture in `src/assets/desktop/full`. Enlarge a picture and choose **Full desktop** to inspect how much space it takes on a single screen. Keep that view matched to its theme and colour.

- Cockpit uses fixture workspaces, music and calendar notifications. Two displays get a bar each. On one display the two bars sit at the top.
- Game shows sample readings from the native Instruments panel and Waybar. The lab focuses a dummy game window displaying the theme's own Night Circuit lock-screen artwork. The graphs illustrate monitoring. They do not measure game speed.
- Shuimo uses a sample journal and translation. The standalone theme has an accent editor on the desk. Kumma Desktop uses its own theme picker for colour selection.

The six-second silent preview in `public/desktop` shows Cockpit, Game and the same pinned journal in Rice Paper, Celadon and Night Ink. Its timing is illustrative. Keep both video encodings and the share card aligned with the lead pictures.

## Review

Use the studio hostname on loopback. Check arrow-key navigation, full-resolution zoom, Escape, focus return, ordinary links with JavaScript disabled, reduced motion, the mobile menu, local request feedback and disabled sales. Test widths down to 320 pixels. Wide bar captures and the readings table scroll inside their own keyboard-accessible regions.
