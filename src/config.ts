import type {
	AboutPageContent,
	HomePageContent,
	Identity,
	NavBarLink,
	SecondaryProject,
	SocialLink,
	WorkProject,
	WorldSpecimen,
	WritingPageContent,
} from "./types/config";

export const identity: Identity = {
	name: "Vishal Ramanand Sharma",
	email: "vishalsharma1907@gmail.com",
	location: "New York",
	role: "Senior Software Engineer & Technical Lead",
	timezone: "America/New_York",
};

export const navBarLinks: NavBarLink[] = [
	{ title: "Home", url: "/" },
	{ title: "Work", url: "/work" },
	{ title: "Writing", url: "/writing" },
	{ title: "About", url: "/about" },
];

export const socialLinks: SocialLink[] = [
	{
		title: "GitHub",
		url: "https://github.com/vishals9711",
		external: true,
		label: "Code, tooling, and open repositories",
	},
	{
		title: "LinkedIn",
		url: "https://linkedin.com/in/vishals9711",
		external: true,
		label: "Career history and professional updates",
	},
	{
		title: "Email",
		url: "mailto:vishalsharma1907@gmail.com",
		label: "Direct line for thoughtful engineering conversations",
	},
];

export const homePageContent: HomePageContent = {
	seo: {
		title: "Vishal Ramanand Sharma — Senior Software Engineer & Technical Lead",
		description:
			"Senior Software Engineer in New York building media platforms, applied AI workflows, and human-in-the-loop developer tooling.",
		image: "/logo.webp",
	},
	eyebrow: "SENIOR SOFTWARE ENGINEER & TECHNICAL LEAD · NEW YORK",
	headline: "Building intelligent software with intent.",
	subheadline:
		"I build media platforms, applied AI workflows, and developer tooling at Caliber. Autonomous systems should do the heavy lifting, but humans should keep the merge button.",
	marqueeItems: [
		"Systems Engineering",
		"Applied AI",
		"Media Platforms",
		"Developer Tooling",
		"Cinema Analysis",
		"Photography",
		"Analog Craft",
		"Indoor Gardening",
	],
};

export const featuredWork: WorkProject[] = [
	{
		slug: "caliber",
		index: "01",
		name: "Caliber",
		category: "Media & AI Systems",
		status: "Production · Current",
		summary:
			"Backend architecture, cloud infrastructure, and production RAG/agentic pipelines for a creator-focused news platform.",
		problem:
			"Editorial and creator workflows move fast and arrive messy. The engineering challenge is turning unstructured content streams into reliable, low-latency product features without letting model unpredictability leak into production.",
		architecture: [
			"Cloud infrastructure provisioned across AWS CDK, Terraform, and GCP with strict environment and data boundaries.",
			"Structured RAG and agentic workflows (LangChain + deterministic validation layers) built for repeatable editorial assistance rather than one-off demos.",
			"Full-stack ownership bridging backend services, authentication, performance, and consumer-facing media surfaces.",
		],
		proof: [
			"Formerly The News Movement, now Caliber — shipping production media infrastructure across multiple surfaces.",
			"Balances model capability with structured outputs, latency discipline, and explicit editorial review.",
		],
		visualType: "caliber",
	},
	{
		slug: "minion",
		index: "02",
		name: "minion",
		category: "Agentic Developer Tooling",
		status: "Active Development",
		summary:
			"GitHub-native orchestration workspace for human-directed coding agents — Issue → Plan → Approval → PR → Merge, with Git worktree isolation and decision records.",
		problem:
			"Coding agents can write code quickly, but dropping unreviewed edits into a shared repository breaks architectural coherence and erodes trust across multi-step initiatives.",
		architecture: [
			"Explicit state machine enforcing Issue → Plan → Approval → PR → Merge so every autonomous step lands behind a reviewable human checkpoint.",
			"Isolated Git worktrees per task so concurrent agents never stomp on active working state.",
			"Persistent decision records and observable execution logs attached directly to repository history.",
		],
		proof: [
			"Treats AI coding agents like junior engineers working inside real engineering guardrails.",
			"Automates context gathering and implementation drafting while preserving human accountability.",
		],
		visualType: "operator",
	},
	{
		slug: "brain",
		index: "03",
		name: "Brain",
		category: "AI Memory & Context",
		status: "Working Prototype",
		summary:
			"Local-first, Git-backed context and memory layer unifying fragmented documents, sessions, and multi-agent state with conflict detection and human approval.",
		problem:
			"Project knowledge scatters across terminals, editors, docs, and AI chats. Without a durable, inspectable base layer, every agent session starts from scratch or hallucinates stale assumptions.",
		architecture: [
			"Plain Markdown memory files versioned in Git with explicit separation between proposed writes and confirmed facts.",
			"Cross-agent session capture and conflict detection so multiple coding assistants share one coherent project state.",
			"Lightweight local control panel and MCP-compatible interfaces without vendor lock-in.",
		],
		proof: [
			"Runs daily as a local-first memory system across multiple repositories and AI coding tools.",
			"Builds on open-source vault conventions, extending upstream Superpaper patterns (originally authored by Darshil Dhameliya) into an automated, Git-backed multi-agent memory layer.",
		],
		attribution:
			"Includes workflow extensions built atop the open-source Superpaper knowledge system by Darshil Dhameliya.",
		visualType: "brain",
	},
	{
		slug: "garden-os",
		index: "04",
		name: "Garden OS",
		category: "Physical-World Software",
		status: "Design & Build",
		summary:
			"Specimen-level plant care interface tracking watering history, real-world observations, and botanical timelines.",
		problem:
			"Generic watering reminders ignore species differences, seasonal light shifts, soil dryness, and changing plant health on an actual apartment windowsill.",
		architecture: [
			"Specimen-first data model recording individual care observations, propagation logs, and environmental context.",
			"Calm, botanical-first UI designed around legible timelines and actionable next-window recommendations.",
			"Software grounded in imperfect physical observations rather than synthetic dashboard metrics.",
		],
		proof: [
			"Built for real Brooklyn east-facing windowsill plants and propagation experiments.",
			"Tests how tactile, restrained interface design translates to everyday physical care.",
		],
		visualType: "garden",
	},
];

export const secondaryWork: SecondaryProject[] = [
	{
		name: "YouDescribeX",
		role: "Team Lead · Smith-Kettlewell Eye Research Institute",
		summary:
			"Led a four-engineer team upgrading an AI audio-description platform for blind and low-vision viewers (YOLOv3 → YOLOv8, LLM fine-tuning, local Ollama/Llama.cpp inference).",
	},
	{
		name: "DevLens",
		role: "Local-First Work Journal",
		summary:
			"Normalized GitHub and WakaTime activity into PostgreSQL and clean Markdown weekly syntheses (Next.js, FastAPI, PostgreSQL, Atlas migrations).",
	},
	{
		name: "Interface Research",
		role: "HCI Experiment",
		summary:
			"Exploring the Sanctuary / Engine Room / Airlock UI pattern for keeping autonomous agent complexity out of sight until a human needs to inspect or approve it.",
	},
];

export const worldSpecimens: WorldSpecimen[] = [
	{
		id: "cinema",
		code: "A · CINEMA & SCENE ANALYSIS",
		eyebrow: "Visual Storytelling",
		title: "Visual Storytelling",
		description:
			"Taking films apart — looking at what makes a scene work without dialogue (Arrival, The Prestige, Chernobyl, Andor, Dark, Invincible).",
		plateClass: "cinema-plate",
	},
	{
		id: "analog",
		code: "B · ANALOG CRAFT & PHOTOGRAPHY",
		eyebrow: "Tactile Precision",
		title: "Tactile Precision",
		description:
			"Precision in small tactile systems — Nikon Z5 photography (street, events, stacked Milky Way exposures), 18.5g Hario V60 pour-overs, and classic mechanical watches (Timex Marlin, HMT Kohinoor).",
		plateClass: "analog-plate",
	},
	{
		id: "living",
		code: "C · LIVING SYSTEMS & NEW YORK",
		eyebrow: "Brooklyn & Field Notes",
		title: "Brooklyn & Field Notes",
		description:
			"Propagating indoor plants on Brooklyn windowsills, cooking from scratch, tennis at Prospect Park, and paying attention to everyday design and materials.",
		plateClass: "city-plate",
	},
];

export const aboutPageContent: AboutPageContent = {
	seo: {
		title: "About | Vishal Ramanand Sharma",
		description:
			"Senior Software Engineer in New York working on media platforms, applied AI workflows, developer tooling, photography, and cinema analysis.",
		image: "/logo.webp",
	},
	eyebrow: "ABOUT · NEW YORK",
	headline: "Product-minded systems engineering, grounded in details.",
	intro:
		"I'm a Senior Software Engineer and Technical Lead based in New York, currently building media platforms and production AI workflows at Caliber (formerly The News Movement). I hold an MS in Computer Science from San Francisco State University.",
	story: [
		"I gravitate toward the unglamorous middle ground between model capabilities and reliable software: deterministic pipelines, clean data boundaries, and human-in-the-loop tooling. Most of my engineering work starts from a simple bias — autonomous systems should do the heavy lifting, but humans should keep the merge button.",
		"Beyond the terminal, I care about precision in analog tools and visual craft: breaking down film scenes without dialogue, shooting street and stacked night-sky frames on a Nikon Z5, dialing in 18.5g V60 pour-overs, propagating indoor plants on Brooklyn windowsills, cooking Indian, Thai, and Mexican food from scratch, and playing tennis at Prospect Park.",
	],
	principles: [
		"Build deterministic data layers before strapping an LLM onto messy streams.",
		"Keep human review and approval gates explicit wherever automated systems touch production or repository state.",
		"Treat typography, latency, spacing, and defaults as part of software correctness — not finishing polish.",
		"Design interfaces that earn attention by staying calm until complexity is actually needed.",
	],
	timeline: [
		{
			label: "Now",
			title: "Senior Software Engineer & Technical Lead, Caliber",
			period: "Present · New York",
			description:
				"Leading backend architecture, cloud infrastructure, media platforms, and production RAG/agentic workflows (formerly The News Movement).",
		},
		{
			label: "Research",
			title: "Team Lead, YouDescribeX (Smith-Kettlewell)",
			period: "San Francisco",
			description:
				"Led four engineers modernizing an AI audio-description platform for blind and low-vision users using computer vision and open-source local inference.",
		},
		{
			label: "Foundation",
			title: "MS in Computer Science",
			period: "San Francisco State University",
			description:
				"Graduate training in software engineering, distributed systems, and machine learning foundations.",
		},
	],
	shelf: [
		{
			title: "Arrival",
			medium: "Film",
			note: "Treats language, patience, and structure as the real drama rather than spectacle.",
		},
		{
			title: "The Prestige",
			medium: "Film",
			note: "An intricate study of craft, obsession, and the invisible machinery behind an effortless result.",
		},
		{
			title: "Chernobyl",
			medium: "Series",
			note: "A masterclass in systemic failure and how ignoring small details compounds into catastrophe.",
		},
		{
			title: "Andor",
			medium: "Series",
			note: "Proof that sharp writing, pacing, and lived-in world-building elevate any setting.",
		},
		{
			title: "Dark",
			medium: "Series",
			note: "Maintaining narrative coherence across dozens of characters, dependencies, and timelines.",
		},
		{
			title: "Invincible",
			medium: "Animation",
			note: "Uses a sci-fi empire to invert human assumptions about power and perspective.",
		},
		{
			title: "tldraw",
			medium: "Interface Reference",
			note: "Spatial canvas thinking as a refreshing alternative to rigid dashboards.",
		},
		{
			title: "Swiss Editorial Typography",
			medium: "Design Reference",
			note: "Precision, hierarchy, hairline grids, and negative space doing the work without decoration.",
		},
	],
};

export const writingPageContent: WritingPageContent = {
	seo: {
		title: "Writing | Vishal Ramanand Sharma",
		description:
			"Essays on human-in-the-loop architecture, agent context, intentional software, and cinema.",
		image: "/logo.webp",
	},
	eyebrow: "MONOGRAPH · ESSAYS",
	headline: "Writing",
	description:
		"Essays on human-in-the-loop architecture, agent context, intentional software, and visual storytelling.",
};
