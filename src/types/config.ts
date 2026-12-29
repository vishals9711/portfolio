export type NavBarLink = {
	title: string;
	url: string;
	external?: boolean;
};

export type SocialLink = {
	title: string;
	url: string;
	external?: boolean;
	label: string;
};

export type Identity = {
	name: string;
	email: string;
	location: string;
	role: string;
	timezone: string;
};

export type SEOInfo = {
	title: string;
	description: string;
	image?: string;
};

export type WorkProject = {
	slug: string;
	index: string;
	name: string;
	category: string;
	status: string;
	summary: string;
	problem: string;
	architecture: string[];
	proof: string[];
	attribution?: string;
	visualType: "caliber" | "operator" | "brain" | "garden";
};

export type SecondaryProject = {
	name: string;
	role: string;
	summary: string;
};

export type WorldSpecimen = {
	id: string;
	code: string;
	eyebrow: string;
	title: string;
	description: string;
	plateClass: "cinema-plate" | "analog-plate" | "city-plate";
};

export type ShelfItem = {
	title: string;
	medium: string;
	note: string;
};

export type TimelineItem = {
	label: string;
	title: string;
	period: string;
	description: string;
};

export type HomePageContent = {
	seo: SEOInfo;
	eyebrow: string;
	headline: string;
	subheadline: string;
	marqueeItems: string[];
};

export type AboutPageContent = {
	seo: SEOInfo;
	eyebrow: string;
	headline: string;
	intro: string;
	story: string[];
	principles: string[];
	timeline: TimelineItem[];
	shelf: ShelfItem[];
};

export type WritingPageContent = {
	seo: SEOInfo;
	eyebrow: string;
	headline: string;
	description: string;
};
