// Oh KAY Inked: every shop setting lives here. Change a value, save, and the site updates.
// Anything marked KAY is waiting on you.

export const shop = {
	name: 'Oh KAY Inked',
	tagline: 'Original anime art, painted by hand onto shirts you can wear.',
	town: 'Witbank',
	// KAY: your WhatsApp number in international form, no + or spaces (e.g. 27821234567).
	// While it's empty, the order button opens WhatsApp and lets the buyer pick the contact.
	whatsapp: '27792184509', // 079 218 4509
	// Business email (Kay, 2026-12-01). Buyers can order or ask questions by email as well as WhatsApp.
	email: 'ohKAYInked@proton.me',
	currency: 'R',
	price: 250, // draft price (NOTES.md), KAY to confirm
	deposit: 125, // half deposit for pre-orders
};

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL';

export const products = [
	{
		id: 'crimson-moon',
		name: 'Crimson Moon',
		line: 'Hot Villain line',
		blank: 'White tee, women’s fit',
		blurb:
			'A vampire villain with red eyes and a smirk, framed by a blood moon, roses and thorns. Painted by hand on a white cotton tee.',
		images: [
			{ src: '/images/crimson-moon-white-tee.jpg', alt: 'White T-shirt with the Crimson Moon vampire design on the front' },
			{ src: '/images/crimson-moon-print-closeup.jpg', alt: 'Close-up of the full Crimson Moon print' },
			{ src: '/images/crimson-moon-face-detail.jpg', alt: 'Detail of the vampire’s face and red eyes' },
			{ src: '/images/crimson-moon-L-white-tee.jpg', alt: 'Size L Crimson Moon shirt, bigger print. The hem corners were marked by accident and painted into the design' },
			{ src: '/images/crimson-moon-L-print-closeup.jpg', alt: 'Close-up of the bigger size L Crimson Moon print' },
		],
		// Sizes you have ready to go right now. Everything else is a pre-order.
		inStock: { S: 1, L: 1 } as Partial<Record<Size, number>>,
		// Special price for the ready-now shirt in that size ONLY (smaller, first print). Every other size uses shop.price.
		readyPrice: { S: 150, L: 200 } as Partial<Record<Size, number>>,
		// Which gallery photo (index into images) shows when that ready-now size is clicked.
		sizeImage: { S: 0, L: 3 } as Partial<Record<Size, number>>,
		sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'] as Size[],
	},
	{
		id: 'moonlit-ronin',
		name: 'Moonlit Ronin',
		line: 'Lone Warrior line',
		blank: 'White tee, men’s fit',
		blurb:
			'A long-haired ronin with a scarred cheek, layered shoulder armour, a katana and a hannya mask, standing before a blood moon. Painted by hand on a white cotton tee.',
		images: [
			{ src: '/images/moonlit-ronin-white-tee.jpg', alt: 'Men’s white T-shirt with the Moonlit Ronin design on the front' },
			{ src: '/images/moonlit-ronin-print-closeup.jpg', alt: 'Close-up of the full Moonlit Ronin painting' },
			{ src: '/images/moonlit-ronin-face-detail.jpg', alt: 'Detail of the ronin’s face and scar' },
			{ src: '/images/moonlit-ronin-hanging.jpg', alt: 'The Moonlit Ronin shirt on a hanger, showing the full length' },
		],
		inStock: { M: 1 } as Partial<Record<Size, number>>,
		readyPrice: {} as Partial<Record<Size, number>>,
		sizeImage: { M: 0 } as Partial<Record<Size, number>>,
		sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'] as Size[],
	},
];

// Size chart: BODY measurements in cm ("to fit"), from the chart Kay gave 2026-11-30.
// Each size covers two number sizes, so every measurement is [smallest, biggest].
// XXS (22: bust 79, waist 61, hip 75) is in that chart too but isn't sold here.
export const sizeChart: Record<Size, { nums: string; bust: [number, number]; waist: [number, number]; hip: [number, number] }> = {
	XS: { nums: '24 / 26', bust: [81, 84], waist: [63, 64.5], hip: [88, 91] },
	S: { nums: '28 / 30', bust: [87, 90], waist: [66.5, 68.5], hip: [94, 97] },
	M: { nums: '32 / 34', bust: [92, 95], waist: [71, 74], hip: [100, 102] },
	L: { nums: '36 / 38', bust: [99, 103], waist: [78, 82.5], hip: [106, 110] },
	XL: { nums: '40 / 42', bust: [109, 114], waist: [95, 100.5], hip: [120, 125] },
	'2XL': { nums: '44 / 46', bust: [120, 125], waist: [106, 112], hip: [130, 135] },
};

// Men's chart: Pep "Mens outerwear & sleepwear" size guide, pasted by Kay 2026-11-30.
// Body measurements in cm, [smallest, biggest]. Each size covers two number sizes.
export const menSizeChart: Record<string, { nums: string; chest: [number, number]; waist: [number, number]; hip: [number, number] }> = {
	XS: { nums: '28 / 29', chest: [72, 77], waist: [71, 74], hip: [86.5, 89] },
	S: { nums: '30 / 31', chest: [82, 87], waist: [76, 79], hip: [91.5, 94] },
	M: { nums: '32 / 34', chest: [92, 97], waist: [81, 87], hip: [96.5, 101.5] },
	L: { nums: '36 / 38', chest: [102, 107], waist: [92, 97], hip: [106.5, 111.5] },
	XL: { nums: '40 / 42', chest: [112, 117], waist: [102, 107], hip: [116.5, 121.5] },
	XXL: { nums: '44 / 46', chest: [122, 127], waist: [112, 117], hip: [126.5, 131.5] },
};

// ---------- Delivery (South Africa only) ----------
// PAXI prices from paxi.co.za (standard bag, fits a folded tee), checked 2026-11-26.
// Pudo: official price list couldn't be read online; R60 is the published "from" price. KAY: check in the Pudo app.
export const delivery = [
	{ id: 'collect', name: 'Collect in Witbank', price: 'Free', detail: 'Pick up your shirt in Witbank. I’ll message you when it’s ready.', msg: 'Collect in Witbank' },
	{ id: 'pudo', name: 'Pudo locker', price: 'from about R60', detail: 'Sent to a Pudo locker near you (garages, malls). About 1 to 3 working days. The exact fee shows when I book it, and I’ll tell you before you pay.', msg: 'Pudo locker (I’ll send my nearest locker)' },
	{ id: 'paxi', name: 'PEP store (PAXI)', price: 'R59.95 or R109.95', detail: 'Collect from any PEP store in South Africa. R59.95 takes 7 to 9 working days, R109.95 takes 3 to 5.', msg: 'PEP store / PAXI (I’ll send my nearest PEP)' },
];

// ---------- Shop rules (drop shirts) ----------
// Your draft policies from NOTES.md (KAY to confirm wording).
export const shopRules = [
	`Shirts marked “Ready now” are already painted. Pay in full and it’s yours.`,
	`Any other size is a pre-order: pay half (${shop.currency}${shop.deposit}) up front and the rest when you collect.`,
	`Discounts: the normal price is ${shop.currency}${shop.price}. Ask about a discount for special occasions, for orders of 3 or more shirts, and for flawed shirts (a paint splash, spot or small error), which are marked down and shown honestly in the photos.`,
	`Deposits can’t be refunded, because the shirt is bought and painted just for you.`,
	`Pre-orders and custom orders can’t be refunded once the first payment is in, because I start working on your design straight away.`,
	`Pay by EFT or cash. Use your name as the reference. Shirts are handed over once the EFT shows in my account.`,
	`Ready in about 7 days from your deposit. Allow 10 days for 3 or more shirts.`,
	`We only take orders inside South Africa for now.`,
	`Collect in Witbank within 30 days of my “it’s ready” message. After that the shirt goes up for sale and the deposit is kept.`,
	`Anywhere else in South Africa: Pudo locker or PEP store (PAXI). The delivery fee is added on top, and the full amount is paid before it’s sent.`,
	`Sizes can’t be swapped once the shirt is painted, so please check the size guide first.`,
];

// ---------- Custom orders ----------
// KAY: these are DRAFTS built from what you said (size, shirt, non-refundable). Change anything.
export const custom = {
	colours: ['White'], // KAY: add 'Black' here when you start doing black shirts
	fits: ['Women’s fit', 'Men’s fit'],
	placements: ['Front', 'Back', 'Front + back'],
	sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
	priceNote: `Custom designs cost more than the ready-made drop designs (${shop.currency}${shop.price}), because each one is drawn from scratch. I’ll send you a quote before anything starts.`,
};
export const customRules = [
	{ t: 'Tell me your idea', d: 'Describe it, then send reference pictures in the WhatsApp chat. I’ll reply with a price and a date.' },
	{ t: 'Choose your shirt and size', d: 'Pick the shirt colour, fit and size when you order. These can’t be changed once I start, so check the size guide first.' },
	{ t: 'Deposit to start', d: 'A 50% deposit locks in your order. The rest is paid before you collect, or in full (plus the delivery fee) before it’s sent by Pudo or PEP.' },
	{ t: 'No refunds once ordered', d: 'Once your order is made, it can’t be cancelled or refunded. The shirt is bought and painted just for you.' },
	{ t: 'Fan art yes, copies no', d: 'I can paint fan art of a character you love, drawn my way. I can’t copy official artwork from a show (screenshots, posters, covers) or brand logos. But feel free to send those images as inspiration pics. Your own OC, pet or idea works too.' },
	{ t: 'Painted by hand', d: 'Small differences from the reference are part of a hand-painted shirt, not a mistake.' },
];

// ---------- FAQ ----------
export const faq = [
	{ q: 'Is the design printed?', a: 'No. Each design is traced onto the shirt and then painted by hand. Shirts with the same design look very much alike, with only small differences from being painted.' },
	{ q: 'Why are the shirts white?', a: 'Paint shows up best on white. On darker shirts the paint doesn’t stand out as well, and the shirt’s colour can tint the paint, so the colours don’t come out the way they were painted. White keeps every colour bright and true.' },
	{ q: 'Will the paint wash out?', a: 'The paint is heat-set with an iron, so it’s made to last through washing. Follow the care steps below and it will stay bright for longer.' },
	{ q: 'What if the paint peels?', a: 'If the paint peels or cracks within 14 days of normal washing, bring it back and I’ll fix or redo it. Worn, damaged or wrongly washed shirts can’t be swapped.' },
	{ q: 'Will my shirt look exactly like the photo?', a: 'Very close. You get the same design, traced and painted the same way. Because it’s painted and not printed, small differences in the brushwork are normal.' },
	{ q: 'Drop shirt or custom order: which is cheaper?', a: `Drop shirts are cheaper. They’re my ready-made designs at a set price (${shop.currency}${shop.price}). A custom order is a brand-new design drawn just for you, so it costs more and gets its own quote.` },
	{ q: 'Can you paint my favourite anime character?', a: 'Yes, as fan art: my own drawing of that character. I can’t copy official artwork from the show, like screenshots, posters, covers or brand logos. But feel free to send those images as inspiration pics.' },
	{ q: 'Do you do discounts?', a: `The normal price is ${shop.currency}${shop.price}. I give discounts for special occasions, for orders of 3 or more shirts, and for flawed shirts: ones with a paint splash, a spot or a small error. Flawed shirts are marked down and the flaw is shown in the photos. Message me on WhatsApp to ask.` },
	{ q: 'How do I pay?', a: 'EFT or cash. Use your name as the reference.' },
	{ q: 'Do you ship outside South Africa?', a: 'Not yet. Right now we only take orders inside South Africa.' },
	{ q: 'How does delivery work, and what does it cost?', a: 'In Witbank you collect for free. Anywhere else in South Africa, choose a Pudo locker (from about R60, about 1 to 3 working days) or a PEP store with PAXI (R59.95 for 7 to 9 working days, or R109.95 for 3 to 5). The fee is added to your order, and the full amount is paid before it’s sent.' },
	{ q: 'How do I look after my shirt?', a: 'CARE' },
	{ q: 'How do I order?', a: `Pick a design and size, then tap “Order on WhatsApp” or “Order by email”. For something new, use the custom order form. Your message is written for you. You can also email me at ${shop.email}.` },
];

// ---------- Care ----------
// The first three are from your care card. KAY: check the rest against your paint bottle.
export const care = [
	{ icon: 'flip', t: 'Inside-out', d: 'Turn the shirt inside-out before every wash.' },
	{ icon: 'cold', t: 'Cold wash', d: 'Wash in cold water, by hand or on a gentle cycle.' },
	{ icon: 'nobleach', t: 'No bleach', d: 'No bleach and no strong stain removers on the design.' },
	{ icon: 'nodry', t: 'No tumble dryer', d: 'Hang it to dry in the shade. Strong sun fades colours.' },
	{ icon: 'iron', t: 'Iron inside-out', d: 'Iron on the back of the fabric, never straight on the paint.' },
	{ icon: 'nosoak', t: 'Don’t soak', d: 'Don’t leave it soaking or scrub the painted part hard.' },
];
