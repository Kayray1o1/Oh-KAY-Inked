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

## 2026-11-30 (session 2): pricing, copy, men's chart, plans
- Headline now "Anime Designs: For YOU"; lede "Original anime art and fan art. Hand-painted, not printed." (`shop.tagline` in shop.ts is still the old text, also used as the meta description: ask Kay.)
- Prices: R250 drop price stays default. Crimson Moon SMALL print (size S, ready now) = R150 via `readyPrice: { S: 150 }` on the product, that shirt only; other sizes/pre-orders stay R250. Hero button + card say "from R150".
- Planned listings, NOT on the site yet (Kay adding photos 2026-12-01): white anime tee L female, same design, bigger print, has spots/flaws = R200 (mention flaws honestly); ronin samurai male M from PEP = R250 (not finished).
- Two-month payment plan was added then REMOVED (Kay: "for now"). Open question if it returns: deposit vs equal halves, ready-now + pre-orders both. The "pre-orders/custom: no refund once the first payment is in, I start the design" rule stayed in shopRules.
- Men's size chart added (`menSizeChart`, Pep "mens outerwear & sleepwear" guide, XS-XXL). Finder takes bust/chest cm and highlights BOTH tables. Check the XS row against the label (chest 72-77 vs number size 28/29 looked odd).
- Delivery (PAXI/Pudo) is added ON TOP of the shirt price, buyer pays. Not part of the margin.
- Rough earnings talk: 2 shirts/day x 5 days = ~43/month. At R250 and a ~R100 cost guess, ~R6,450/month profit if all sold. Demand + painting time are the limits. Kay's actual cost per shirt unknown: ask.

## PLANS (Kay, 2026-11-30)
- Photos of the other designs: Kay adds them 2026-11-30 to 2026-12-01.
- After the third shirt is finished: put the site public + start marketing, small first, grow later (hosting plan above: GitHub repo + Netlify + GoDaddy domain).
- **Facebook page**: Kay will make one for Oh KAY Inked (not started). Keep it in step with the site: same prices, size guide, delivery, rules. Fan-art caution: lead with original designs.
- **WhatsApp catalogue**: build a solid one (WhatsApp Business catalogue). Each item: photos, name, price, sizes, ready-now vs pre-order, delivery options. Reuse text from `src/shop.ts` so prices never differ between site, Facebook and WhatsApp.
- Whenever a price changes, update shop.ts first, then Facebook + the WhatsApp catalogue.

## Pricing policy (Kay, 2026-11-30)
- Official price = R250. Discounts for: special occasions, orders of ~3+ shirts, and FLAWED shirts (paint splashes, spots, errors).
- So the R150 (small print, size S) and R200 (large L print with spots) shirts are discounted/flawed prices. Show flaws honestly in photos.
- Exact discount amounts/percentages NOT decided: ask Kay before putting numbers on the site. Wording is in shopRules + FAQ ("Do you do discounts?") in shop.ts.

## Payments (2026-11-30)
- Decision: keep "EFT or cash" only for now. Site text unchanged.
- Yoco looked like it wants a card machine at sign-up (Kay's reading, not verified), and it has no instant EFT. Don't buy hardware before the first sales.
- Later, when orders come in: look at PayFast (most methods, no monthly fee) or Ozow (instant EFT, lowest fees) for links sent on WhatsApp. Fee figures from blogs disagree: check each provider's own pricing page. Check what sign-up needs (ID, business bank account).
- If card/EFT links are added, update shopRules + the "How do I pay?" FAQ in shop.ts.

## Market notes (Kay's own research, 2026-11-30)
- Few hand-painted anime shirt sellers in SA found. Could mean low competition or a small market: Kay thinks the market is large but unexplored. First sales will tell.

## Hosting (2026-11-30)
- GitHub repo: https://github.com/Kayray1o1/Oh-KAY-Inked (main). Netlify: new PROJECT under the kayraygaming account (Kay's call; same account as Oh KAY Gamers, separate project). Build `npm run build`, publish `dist`.
- Domain bought: **ohkayinked.co.za** (GoDaddy, R102.35, 2026-11-30). Still to do: connect it in Netlify (Domain management) and set the GoDaddy DNS. Site goes public/marketed after shirt #3.
- 2026-11-30: ohkayinked.co.za is LIVE on Netlify (Kay confirmed). GoDaddy "Idle" status is harmless (no GoDaddy product attached); never click Connect.

## 2026-12-01: Large R200 shirt added
- Crimson Moon now has size L ready now at R200 (`inStock.L`, `readyPrice.L` in shop.ts). Women's fit Pep "Originals" L (36/38), bigger print, paint spots/flaws.
- 2 new gallery photos (crimson-moon-L-*.jpg, from Pictures\Anime shirts). Build passes. NOT pushed yet (push = live on Netlify), waiting on Kay.
- TODO: visible flaw note on the panel (alt text isn't visible); Kay to check the photos are in the right order.
- Kay: the hem corners were marked by accident, she painted them into the design (alt text updated). Still disclose the flaw/marks honestly; she calls the R200 price for the flawed L.
- 2026-12-01: clicking S/L in the panel swaps the main photo (`sizeImage` in shop.ts); other sizes keep the photo and say 'Not in stock right now. This size/design will be made once you order it.'
- 2026-12-01: scarcity copy added (hero sticker, card link, size buttons '1 left', status line). Size buttons + status read inStock counts; the hero sticker and card link are HARDCODED text, update them when stock changes.

## 2026-12-01: email contact
- Kay's business email `ohKAYInked@proton.me` is in `src/shop.ts` (`shop.email`). Product panel + custom form now have an "Order by email" / "Send my custom request by email" button (mailto, same pre-written message as WhatsApp, enabled/disabled together with the WhatsApp button). Footer shows the email + WhatsApp. FAQ "How do I order?" mentions both. Build passes; not yet eyeballed in a browser by Kay.

## PICK UP HERE - 2026-12-03: shirt #3 added (committed, NOT pushed)
- Moonlit Ronin (men's M, 1 ready, R250) is a real listing; replaces the locked "Next drop" card. Page now loops over `products` (one panel each). Build + panel test passed.
- Waiting on Kay: review it, name OK?, small dark marks visible on the white fabric in the photos (wash out, or disclose/discount?), then push (push = live).
- Launch posts drafted: `Projects\Entrepreneurial-Endeavors\Anime-Shirts\Launch_Posts.md`.
- 2026-12-03 LATER: PUSHED and verified live on ohkayinked.co.za. Kay: the specks are tiny and will wash off; she'll update photos later. Next: WhatsApp catalogue, Facebook page, launch posts.
