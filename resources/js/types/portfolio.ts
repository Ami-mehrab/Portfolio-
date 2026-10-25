export type SocialLink = {
    id: number;
    label: string;
    url: string;
};

export type PortfolioShared = {
    siteName: string;
    tagline: string | null;
    logoUrl: string | null;
    faviconUrl: string | null;
    accent: string;
    availability: string | null;
    contactEmail: string | null;
    footerNote: string | null;
    fullName: string;
    roleTitle: string;
    resumeUrl: string | null;
    socialLinks: SocialLink[];
};

export type SeoMeta = {
    title: string;
    description: string;
    canonical: string;
    image: string | null;
    favicon: string | null;
    accent: string;
    jsonLd: string;
};

export type ProfileContent = {
    fullName: string;
    roleTitle: string;
    location: string | null;
    email: string | null;
    phone: string | null;
    heroEyebrow: string | null;
    heroHeadline: string;
    heroSummary: string | null;
    about: string | null;
    portraitUrl: string | null;
    resumeUrl: string | null;
};

export type ProjectCard = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    coverUrl: string | null;
    client: string | null;
    year: number | null;
    technologies: string[];
    href: string;
};

export type ProjectPage = ProjectCard & {
    body: string | null;
    projectUrl: string | null;
    sourceUrl: string | null;
};

export type PostCard = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    publishedAt: string | null;
    href: string;
};

export type PostPage = PostCard & {
    body: string;
    coverUrl: string | null;
};

export type ExperienceItem = {
    id: number;
    company: string;
    role: string;
    location: string | null;
    summary: string | null;
    start: string;
    end: string | null;
};

export type SkillGroup = {
    name: string;
    skills: { id: number; name: string }[];
};

export type ServiceItem = {
    id: number;
    title: string;
    summary: string;
};

export type TestimonialItem = {
    id: number;
    name: string;
    role: string | null;
    company: string | null;
    quote: string;
    avatarUrl: string | null;
};

export type EducationItem = {
    id: number;
    school: string;
    credential: string;
    summary: string | null;
    startYear: number;
    endYear: number | null;
};
