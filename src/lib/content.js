/**
 * Single source of truth for everything the site says.
 *
 * Edit facts here — components read from this file and never hardcode copy.
 *
 * Note: the employer is deliberately unnamed throughout (regulated financial
 * institution). Swap in the company name here if you'd rather be explicit.
 */

export const site = {
	name: 'Steven Carrillo',
	// What he does. Shown in the footer and used for SEO.
	role: 'Software Developer',
	// Current employed job title, which is a narrower thing than the above.
	jobTitle: 'Mainframe Operator',
	// The one-liner. Shows up in the hero, the meta description, and the JSON-LD.
	tagline:
		'Full-stack developer. I work as a mainframe operator at a financial institution, where I build the internal tools and automation the team runs on.',
	location: 'El Paso, Texas',
	url: 'https://stevencarrillo.net',
	email: 'me@stevencarrillo.net',
	github: 'https://github.com/httpsteven',
	linkedin: 'https://linkedin.com/in/steven-carrillo-aa0329228/'
};

/**
 * Hero rotator. Keep these short — they're set in large caps.
 */
export const hats = ['Software Developer', 'Full-Stack Developer', 'Mainframe Operator'];

/**
 * The "Now" section — a snapshot of current work.
 * Update `asOf` whenever you revise this; it renders as a timestamp.
 */
export const now = {
	asOf: 'October 2026',
	intro:
		'I work as a mainframe operator at a financial institution. The title is an operations title, but most of my work is building: internal tooling for the team, automation to replace manual processes, and side projects on my own time.',
	items: [
		{
			label: 'Full-stack',
			body: 'A monitoring dashboard the operations team uses day to day. Django and Django REST Framework on the backend, SvelteKit on the frontend, PostgreSQL underneath, deployed behind a reverse proxy with role-based access control.'
		},
		{
			label: 'Automation',
			body: 'Production scripts in PowerShell and Python that replace recurring manual processes, integrated with the job scheduling infrastructure.'
		},
		{
			label: 'Side projects',
			body: 'LumiAura is the long-running one — SvelteKit, a Next.js API, Stripe, and a server I administer myself. The rest usually start because I wanted to try something.'
		}
	]
};

/**
 * Longer-form background.
 */
export const about = {
	paragraphs: [
		'I graduated from the University of Texas at El Paso in December 2024 with a Computer Science degree and a Software Engineering concentration. Before that I interned at Steele Consulting building full-stack web applications in C#, .NET, and Angular, and mentored high school CyberPatriot teams across El Paso on Linux and Windows hardening.',
		'I started as a mainframe operator at a financial institution in August 2025. The role is operations, but a lot of it turned out to be work I could write software for — so I did. First automating the recurring manual tasks, then building the internal tools the team now depends on.',
		'That is still how I work. Most of what I build is full-stack: a Django REST backend, a SvelteKit frontend, and whatever scripting the problem needs. I build the same way outside of work, which is where LumiAura came from.'
	],
	// Short personality lines. Formerly the "Beyond the Code" GIF cards.
	facts: [
		{ label: 'Fuel', value: 'A Dunkin’ coffee a day.' },
		{ label: 'Hobby', value: 'Mechanical keyboards. Creamy, tactile, linear — just not clicky.' },
		{ label: 'Best game nobody played', value: 'Batman Begins on the GBA. Genuinely underrated.' },
		{ label: 'Approach', value: 'Not chasing one big thing. I just like building.' }
	]
};

/**
 * Career timeline, newest first.
 */
export const experience = [
	{
		title: 'Mainframe Systems Operator II',
		org: 'Financial institution',
		period: 'Aug 2026 — Present',
		points: [
			'Build and maintain the internal monitoring tooling the operations team uses day to day — Django/DRF backend, SvelteKit frontend, with role-based access control and reverse-proxy deployment.',
			'Write production automation in PowerShell and Python that replaces recurring manual processes.',
			'Helped standardize the team’s alerting and automation scripting conventions during a platform transition.'
		]
	},
	{
		title: 'Mainframe Systems Operator I',
		org: 'Financial institution',
		period: 'Aug 2025 — Aug 2026',
		points: [
			'Learned mainframe operations end to end: monitoring, job control, and daily processing routines.',
			'Identified and automated recurring manual work across the team, including alert routing, reporting pulls, and the daily checklist.'
		]
	},
	{
		title: 'CyberPatriot Technical Mentor',
		org: 'University of Texas at El Paso',
		period: 'Fall 2024',
		points: [
			'Mentored high school teams in cybersecurity fundamentals and Linux/Windows systems hardening.',
			'Worked with school sponsors across the El Paso area to prepare teams for CyberPatriot competition.'
		]
	},
	{
		title: 'SC Start Intern',
		org: 'Steele Consulting',
		period: 'Summer 2024',
		points: [
			'Full-stack development with SQL, C#, .NET, and Angular — database design, backend logic, and frontend work.',
			'Shipped features inside an Agile team, participating in Scrum ceremonies with cross-functional partners.'
		]
	}
];

/**
 * Projects, strongest first.
 * Set `link` to null to hide the live-site button.
 * Projects with no matching media in src/lib/assets/ simply render without a viewer.
 */
export const projects = [
	{
		slug: 'homelab',
		title: 'Home Lab Dashboard',
		year: '2026',
		status: 'Running locally',
		tagline: 'One pane of glass for a self-hosted server.',
		description:
			'A dashboard for my home server — live streaming activity, storage capacity and growth projections, library stats, and service health across every running service, with Discord alerting.',
		// Local-network only, so there's no public link.
		link: null,
		tech: ['SvelteKit', 'Node.js', 'Discord webhooks', 'Plex API', 'Sonarr/Radarr API', 'Glances'],
		overview:
			'A single dashboard for everything running on my home server. It pulls from Plex, Tautulli, Sonarr, Radarr, Bazarr and Glances, and puts streaming activity, disk capacity, library composition and service health on one screen instead of six separate web UIs. It polls each service, tracks history, and pushes alerts to Discord when something needs attention.',
		features: [
			'Live "now playing" view with per-user playback tracking',
			'Capacity per mount with growth rate and a projected full-by date',
			'Library breakdown by quality and codec, reconciled against Plex’s own counts',
			'Service health monitoring with per-service status, version and response time',
			'Discord webhook alerting, with a send-test button',
			'Global search across titles, pages and actions'
		],
		challenges:
			'Six services, six different APIs, and no two agreeing on what a "movie" is — Plex counts 751 films where Radarr tracks 1,003, because some were added straight to Plex. Rather than hide that, the dashboard surfaces both numbers and explains the gap. Polling also had to stay cheap enough to run continuously without loading the box it is monitoring.',
		role: 'Built the whole thing — API integrations, polling and history, the alerting pipeline, and the interface.'
	},
	{
		slug: 'deskpanel',
		title: 'DeskPanel',
		year: '2026',
		status: 'v1.0 · macOS',
		tagline: 'A configurable desktop panel, and the Mac utilities I kept wanting.',
		description:
			'A native macOS menu bar app that lays out live widget tiles on the desktop in switchable bento-grid layouts, and bundles PowerToys-style tools: region capture with markup, OCR straight to text, and a command palette — all on system-wide hotkeys.',
		link: null,
		tech: ['Swift', 'SwiftUI', 'AppKit', 'Vision', 'EventKit', 'WeatherKit', 'App Intents'],
		overview:
			'DeskPanel runs as a menu bar agent with no dock icon and draws a live panel onto the desktop. Widgets sit on a configurable grid — clock, calendar, weather, a focus timer, CPU and memory meters, a scratch note — and you can keep several named layouts (Home, Work, Tools, Scrapbook) at different grid sizes and cycle between them with a hotkey. Around that it bundles the small utilities macOS leaves out, in the spirit of PowerToys on Windows.',
		features: [
			'Multiple named layouts on configurable grids, switchable with a hotkey',
			'Bento-grid or free-form scrapbook placement, with adjustable gap, size and themes',
			'Stickers that use subject lifting to cut a subject out of a photo and add a white border',
			'Region capture that opens straight into a markup editor for annotation and redaction',
			'Capture Region as Text and Grab Text from Clipboard — OCR via the Vision framework',
			'Command palette and fully rebindable system-wide shortcuts',
			'File-based config with reload-from-disk, plus an installable command line tool'
		],
		challenges:
			'Binding system-wide hotkeys means taking them away from every other app, so the shortcut editor says so plainly and nudges toward two or three modifiers. The widgets each need their own macOS permission — Calendar, Reminders, Photos, Apple Events for Music and Spotify, screen access for capture — so every tile has to degrade on its own instead of taking the panel down with it. Everything is read-only and stays on the machine.',
		role: 'Sole developer. Swift and SwiftUI throughout — panel rendering, the layout engine, system integrations, and the capture and OCR pipeline.'
	},
	{
		slug: 'lumiaura',
		title: 'LumiAura',
		year: '2025',
		status: 'Live',
		tagline: 'Event photo sharing for weddings and events.',
		description:
			'A photo-sharing platform for weddings and events. Guests upload from their phones without making an account; hosts get a branded gallery they control.',
		link: 'https://lumiaura.net',
		tech: ['SvelteKit', 'Next.js', 'Firebase Storage', 'Stripe', 'PostgreSQL', 'NGINX', 'PM2'],
		overview:
			'LumiAura is a photo-sharing system for weddings and special events. Guests upload and browse galleries with nothing more than a passcode, and hosts can brand the gallery and sell access to full-resolution downloads.',
		features: [
			'Mobile-first upload flow with no account required',
			'Passcode-gated galleries',
			'Stripe checkout for premium downloads',
			'Firebase storage with client-side compression',
			'Self-hosted on Ubuntu behind an NGINX reverse proxy, managed with PM2'
		],
		challenges:
			'Four moving pieces — a SvelteKit frontend, a Next.js API, Firebase storage, and my own Ubuntu box — meant deployment and session handling had to be designed up front rather than discovered. I run the server, reverse proxy, and process management myself.',
		role: 'Sole architect and developer: frontend, API, storage, payments, and deployment.'
	},
	{
		slug: 'infiltr8',
		title: 'INFILTR8',
		year: '2024',
		status: 'Capstone · DevCom-sponsored',
		tagline: 'Secure file upload and analysis portal.',
		description:
			'A DevCom-sponsored capstone: a secure upload and analysis portal simulating malware detection workflows, on a hybrid Django and FastAPI backend.',
		link: null,
		tech: ['SvelteKit', 'FastAPI', 'Django', 'PostgreSQL'],
		overview:
			'INFILTR8 is a secure file upload and analysis portal built for a DevCom-sponsored capstone. A SvelteKit frontend sits on a hybrid backend — FastAPI for analysis endpoints, Django for admin and user management — simulating malware detection workflows in a research setting.',
		features: [
			'Secure file upload interface',
			'Token-based authentication',
			'FastAPI analysis endpoints',
			'Django admin panel for users and projects',
			'File metadata extraction with live analysis feedback'
		],
		challenges:
			'The integration work was straightforward. The harder part was a team where contribution was uneven — I took on more than the plan called for to keep the project on schedule.',
		role: 'Frontend lead on a Scrum team, and de facto team lead. Built the interface, handled backend integration, and kept the project on schedule.'
	},
	{
		slug: 'jeopardy',
		title: 'Jeopardy WebApp',
		year: '2024',
		status: 'Archived',
		tagline: 'Trivia game built to get reps with .NET.',
		description:
			'A trivia game on the Jeopardy format, built to get real reps with a .NET backend while keeping the frontend fast and light.',
		link: null,
		tech: ['SvelteKit', '.NET 8 (C#)', 'PostgreSQL'],
		overview:
			'A trivia platform built on the Jeopardy board structure. The goal was practicing REST API design in .NET, and the game was the part that made me finish it.',
		features: [
			'Custom board and clue-selection logic',
			'.NET REST endpoints for questions and scoring',
			'Lightweight SvelteKit interface',
			'Dynamic clue display and score tracking'
		],
		challenges:
			'Wiring SvelteKit to a .NET backend meant being deliberate about API routes and fetch behavior. Managing game state across turns was where most of the work went.',
		role: 'Full-stack. Game logic, API endpoints, and interface.'
	}
];
