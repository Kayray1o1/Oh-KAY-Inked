# Oh KAY Inked: website notes

Shop site for Kay's hand-painted anime shirts (later art prints too). Kay profile, NOT EgoHackers.
- Stack: Astro 6, one page. Run: `npm run dev` -> http://localhost:4322 (4321 is Oh KAY Gamers).
- **All shop settings in `src/shop.ts`**: WhatsApp number, price, deposit, stock per size, size chart, policies, care.
- Photos in `public/images/` (cropped from Kay's WhatsApp photo 2026-11-26).
- Business plan + prices + policies source: `Projects\Entrepreneurial-Endeavors\Anime-Shirts\NOTES.md`.
- Not hosted yet. Plan: own GitHub repo + Netlify (new account) + GoDaddy domain.

## What's on the page
Hero (tilting shirt photo, moon glow, falling petals) -> marquee -> Shop (Crimson Moon live, "Next drop" ronin teaser blurred until hover, Art prints "later") -> "Look into the ink" spotlight -> Size guide (flat-tee drawing + chest finder + chart) -> How it's made (4 steps + care card) -> FAQ (policies) -> footer.
Product panel: 3 photos + hover magnifier, size buttons (S = ready, others = pre-order w/ deposit), "Order on WhatsApp" builds a pre-written message.

## Waiting on Kay
- [ ] WhatsApp number -> `shop.whatsapp`
- [ ] Measure each Pep women's size flat (chest armpit-to-armpit, length shoulder-to-hem) -> `sizeChart`. Pep's online size guide couldn't be fetched 2026-11-26, no numbers invented.
- [ ] Confirm R250 / R125 deposit and the policy wording
- [ ] Check "How it's made" steps match how she really made the first shirt (it says stencil + fabric paint + iron heat-set, from NOTES.md)
- [ ] Shop name check: Oh KAY Inked domain available?

## PICK UP HERE - 2026-11-26
First design pass built and screenshot-checked (desktop + mobile, no console errors). Kay hasn't reviewed it yet.
