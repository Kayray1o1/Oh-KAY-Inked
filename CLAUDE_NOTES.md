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
- [x] Size chart: DONE 2026-11-30 from Kay's body-measurement chart (see below).
- [ ] XXS row in Kay's chart says hip 75 (XS is 88): probably a typo, check. XXS isn't sold on the site anyway.
- [ ] Confirm R250 / R125 deposit and the policy wording
- [ ] Shop name check: Oh KAY Inked domain available?

## PICK UP HERE - 2026-11-26
First design pass built and screenshot-checked (desktop + mobile, no console errors). Kay hasn't reviewed it yet.

## 2026-11-26 (round 2): custom orders, FAQ, care, real process
- Kay's real process: Design -> TRACE onto shirt -> HAND-PAINT the rest -> heat-set with iron. NOT stencils. Site updated.
- Custom order: nav + hero button + shop card -> #custom section. 6 rules (draft) left, form right (name, idea, colour, fit, size, placement, must tick "can't be refunded"). Builds a WhatsApp message; button stays locked until idea + size + tick.
- Sections now: Shop, Custom, Spotlight, Size guide, How it's made, Care (6 cards), Shop rules, FAQ (9 Qs). All text in src/shop.ts.
- Waiting on Kay: custom rules wording (50% deposit? "original art only" rule? turnaround?), custom colours (only White for now), care items 4-6 were Claude's additions (shade dry, gentle cycle, no soak), check against her paint bottle.

## 2026-11-26 (round 3): WhatsApp, SA-only, delivery, care moved
- WhatsApp set: 079 218 4509 -> wa.me/27792184509 (Kay gave it for the site).
- Orders: South Africa ONLY. Witbank = free collection; rest of SA = Pudo locker or PEP store (PAXI), fee added, posted orders paid in full first.
- Delivery prices (`delivery` in shop.ts): PAXI standard bag R59.95 (7-9 days) / R109.95 (3-5 days), from paxi.co.za. Pudo "from about R60": Courier Guy site blocks bots, NOT verified, Kay to check in the Pudo app.
- New "Delivery in South Africa" section after the shop; delivery picker in product panel + custom form (goes into the WhatsApp message, changes the payment text).
- Care: standalone section + "Keep your villain looking sharp" REMOVED (Kay's ask). Care list now shows in the product panel + custom form just before ordering, and as an FAQ ("How do I look after my shirt?").

## 2026-11-26 (round 4): better photos
- Main shirt photo = DownloadsI.jpeg, close-up = Downloads\WhatsApp Image 2026-11-26 at 15.34.45.jpeg (Kay's better versions). Face detail re-cropped from the new close-up. Same filenames in public/images, so nothing else changed.

## 2026-11-26 (round 5)
- "Look into the ink" spotlight section REMOVED (Kay: too cheesy). Do not bring it back.
- Petals are now a fixed page layer (z-index 40, under the nav) so they fall the whole way down the page.
- FAQ: same-design shirts look very much alike (painted, not printed); drop shirts are cheaper than customs.
- FAQ: "Why are the shirts white?" added (dark shirts don't show the paint well and tint its colours).

## 2026-11-30: real size chart
- Kay pasted the body ('to fit') chart: bust/waist/hip cm, each letter size = two number sizes (XS 24/26 ... 2XL 44/46). Now in `sizeChart` (shop.ts) as [min, max] ranges.
- Size guide changed from 'measure a flat shirt' to 'measure yourself': body drawing (bust/waist/hips), finder takes BUST cm, between sizes = go up, outside XS-2XL = message on WhatsApp.
- Kay hasn't reviewed it yet.
