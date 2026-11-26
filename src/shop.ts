// Oh KAY Inked: every shop setting lives here. Change a value, save, and the site updates.
// Anything marked KAY is waiting on you.

export const shop = {
	name: 'Oh KAY Inked',
	tagline: 'Original anime art, painted by hand onto shirts you can wear.',
	town: 'Witbank',
	// KAY: your WhatsApp number in international form, no + or spaces (e.g. 27821234567).
	// While it's empty, the order button opens WhatsApp and lets the buyer pick the contact.
	whatsapp: '',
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
		],
		// Sizes you have ready to go right now. Everything else is a pre-order.
		inStock: { S: 1 } as Partial<Record<Size, number>>,
		sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'] as Size[],
	},
];

// Size chart: measure YOUR shirt lying flat (see the drawing on the site).
// Fill in cm numbers as you measure each size at Pep. null = not measured yet.
export const sizeChart: Record<Size, { chest: number | null; length: number | null }> = {
	XS: { chest: null, length: null },
	S: { chest: null, length: null }, // KAY: measure the Small you painted first
	M: { chest: null, length: null },
	L: { chest: null, length: null },
	XL: { chest: null, length: null },
	'2XL': { chest: null, length: null },
};

// Your draft policies from NOTES.md (KAY to confirm wording).
export const policies = [
	{
		q: 'How do I order?',
		a: 'Pick your design and size, then tap “Order on WhatsApp”. Your message is already written for you. I’ll reply to confirm.',
	},
	{
		q: 'Ready-made vs pre-order',
		a: `Shirts marked “Ready now” are already painted. Pay in full and it’s yours. Any other size is a pre-order: pay half (${shop.currency}${shop.deposit}) up front and the rest when you collect. Deposits can’t be refunded, because the shirt is bought and painted just for you.`,
	},
	{
		q: 'How do I pay?',
		a: 'EFT or cash. Use your name as the reference. Shirts are handed over once the EFT shows in my account.',
	},
	{
		q: 'How long does it take?',
		a: 'About 7 days from your deposit. Allow 10 days for 3 or more shirts.',
	},
	{
		q: 'Collection and delivery',
		a: `Collect in ${'Witbank'} within 30 days of my “it’s ready” message. Middelburg and Gauteng orders go by Pudo locker: you pay the locker fee, and the full amount is paid before it’s sent.`,
	},
	{
		q: 'Why does mine look a little different?',
		a: 'Every shirt is painted by hand, so small differences from the photos are normal. That’s what makes yours one of a kind.',
	},
	{
		q: 'What if the paint peels?',
		a: 'If the paint peels or cracks within 14 days of normal washing, bring it back and I’ll fix or redo it. Worn, damaged or wrongly washed shirts can’t be swapped.',
	},
	{
		q: 'Can I swap sizes?',
		a: 'Please check the size guide first. Sizes can’t be swapped once the shirt is painted.',
	},
];

export const care = [
	'Wash inside-out in cold water',
	'No bleach, no tumble dryer',
	'Iron inside-out, never on the design',
];
