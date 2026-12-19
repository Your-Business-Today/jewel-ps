import { img } from '$lib/site.js';

/** Jewel PS's six service lines, in the order the homepage shows them, with the emergency callout after them. */
export const services = [
	{
		id: 'refurbishment',
		index: '01',
		title: 'Refurbishment',
		href: '/refurbishment',
		image: img('image6.jpg'),
		icon: 'ruler',
		short: 'Kitchens, bathrooms, joinery, tiling & decoration.',
		blurb:
			'Bespoke renovation and refurbishment, from a single room to a complete property transformation — designed around you and finished to exacting standards.'
	},
	{
		id: 'maintenance',
		index: '02',
		title: 'Maintenance',
		href: '/maintenance',
		image: img('common-roof-repairs.webp'),
		icon: 'wrench',
		short: 'Planned & reactive, across every trade.',
		blurb:
			'Planned and reactive maintenance across every trade, keeping your property or portfolio safe, compliant and running smoothly all year round.'
	},
	{
		id: 'restoration',
		index: '03',
		title: 'Fire & Flood Restoration',
		href: '/fire-flood-restoration',
		image: img('Jewel-repair.jpg'),
		icon: 'flame',
		short: 'Nominated main contractor for UK insurers.',
		blurb:
			'Restoring fire and flood damaged properties to their pre-loss condition — quickly, carefully, and in step with your insurer.'
	},
	{
		id: 'building-safety',
		index: '04',
		title: 'Building Safety (BSR)',
		href: '/building-safety',
		image: img('Fire-escape-sign-in-workplace.jpg'),
		icon: 'shield',
		short: 'Building Safety Regulator applications and upkeep.',
		blurb:
			'Support for owners of higher-risk buildings through Building Safety Regulator applications, and the works and maintenance that follow.'
	},
	{
		id: 'cleaning',
		index: '05',
		title: 'Cleaning',
		href: '/cleaning',
		image: img('Property-Maintenance.jpg'),
		icon: 'droplets',
		short: 'Commercial, communal & deep cleaning.',
		blurb:
			'Contract office cleaning, communal areas, deep cleans and specialist exterior cleaning, booked through the same service desk.'
	},
	{
		id: 'handyman',
		index: '06',
		title: 'Handyman',
		href: '/handyman',
		image: img('Carpentry-and-Joinery.png'),
		icon: 'hammer',
		short: 'A named handyman for your buildings.',
		blurb:
			'One named handyman on regular agreed days, keeping on top of the small jobs across your buildings, backed by the full team of trades.'
	},
	{
		id: 'emergency',
		index: '07',
		title: '24hr Emergency Callout',
		href: '/emergency',
		image: img('customer-service-24-hours-7-days-support2.jpg'),
		icon: 'clock',
		short: 'Around the clock, 365 days a year.',
		blurb:
			'When an emergency strikes, help is only ever a phone call away. Our engineers are on standby day and night, every day of the year.'
	}
];
