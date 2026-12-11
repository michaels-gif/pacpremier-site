/*
  Reads pages, team members and site settings from Sanity and hands them to the
  section components in the shape they expect. No copy lives in this file.
*/
import { client, showingDrafts } from './sanity';

/** The site's four addresses. Routes are code, not content. */
export const nav = {
  home: '/',
  about: '/about-us/',
  advisors: '/for-advisors/',
  contact: '/contact/',
} as const;

export type PageKey = keyof typeof nav;

const PAGE_IDS: Record<PageKey, string> = {
  home: 'page-home',
  about: 'page-about-us',
  advisors: 'page-for-advisors',
  contact: 'page-contact',
};

export interface Link { label: string; href: string }

export interface Member {
  name: string;
  title: string;
  /** Address of the photo on this site */
  photo: string;
  /** Short line used on the For Advisors page */
  short?: string;
  /** Full bio used on the About Us page */
  bio?: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  addressLines: string[];
  copyright: string;
  license: string;
  disclaimer: string;
  labels: Record<
    'home' | 'about' | 'advisors' | 'contact' | 'headerButton' | 'footerPages' | 'footerContact' | 'privacy' | 'phone' | 'email' | 'address',
    string
  >;
  form: Record<'name' | 'email' | 'phone' | 'introducedBy' | 'optional' | 'message', string> & { messageHint?: string };
  shareImage?: string;
}

export interface Section { _type: string; _key: string; [field: string]: any }

export interface Page {
  seoTitle: string;
  seoDescription?: string;
  shareImage?: string;
  sections: Section[];
}

/* ---------- pictures ---------- */

interface ImageValue {
  asset?: { url: string; extension: string; originalFilename?: string; metadata?: { dimensions?: { width: number; height: number } } };
  hotspot?: { x: number; y: number };
}

const IMAGE = `{ hotspot, asset->{ url, extension, metadata{ dimensions{ width, height } } } }`;

/** Pictures are copied into the site when it is built, so visitors only load them from our own address. */
export interface LocalImage { file: string; source: string }
const localImages = new Map<string, LocalImage>();

function localImage(folder: 'team' | 'share', image: ImageValue | undefined, width: number, height: number): string | undefined {
  const asset = image?.asset;
  if (!asset?.url) return undefined;
  const base = asset.url.split('/').pop()!.replace(/\.[a-z0-9]+$/i, '');
  const dims = asset.metadata?.dimensions;
  // A picture that is already the right shape and a sensible size is used exactly as uploaded.
  const asUploaded = dims && dims.width * height === dims.height * width && dims.width <= width * 2;
  let file: string;
  let source: string;
  if (asUploaded) {
    file = `${base}.${asset.extension}`;
    source = asset.url;
  } else {
    const fx = image?.hotspot ? `&crop=focalpoint&fp-x=${image.hotspot.x.toFixed(3)}&fp-y=${image.hotspot.y.toFixed(3)}` : '';
    file = `${base}-${width}x${height}.jpg`;
    source = `${asset.url}?w=${width}&h=${height}&fit=crop${fx}&fm=jpg&q=85`;
  }
  localImages.set(`${folder}/${file}`, { file: `${folder}/${file}`, source });
  return `/images/cms/${folder}/${file}`;
}

/* ---------- site settings ---------- */

let settingsPromise: Promise<SiteSettings> | undefined;

export function getSettings(): Promise<SiteSettings> {
  settingsPromise ??= loadSettings();
  return settingsPromise;
}

async function loadSettings(): Promise<SiteSettings> {
  const s = await client.fetch(`*[_id == "siteSettings"][0]{ ..., shareImage${IMAGE} }`);
  if (!s) throw missing('the site settings');
  return {
    ...s,
    phoneHref: `tel:+1${String(s.phone).replace(/\D/g, '')}`,
    emailHref: `mailto:${s.email}`,
    shareImage: localImage('share', s.shareImage, 1200, 630),
  };
}

/* ---------- pages ---------- */

const MEMBER = `{ name, title, short, bio, photo${IMAGE} }`;

const PAGE_QUERY = `*[_id == $id][0]{
  seoTitle, seoDescription, shareImage${IMAGE},
  sections[]{
    ...,
    members[]->${MEMBER},
    leaders[]->${MEMBER},
    more[]->${MEMBER},
    faces[]->${MEMBER}
  }
}`;

const pagePromises = new Map<PageKey, Promise<Page>>();

export function getPage(key: PageKey): Promise<Page> {
  if (!pagePromises.has(key)) pagePromises.set(key, loadPage(key));
  return pagePromises.get(key)!;
}

async function loadPage(key: PageKey): Promise<Page> {
  const page = await client.fetch(PAGE_QUERY, { id: PAGE_IDS[key] });
  if (!page?.sections?.length) throw missing(`the ${key} page`);
  return {
    seoTitle: page.seoTitle,
    seoDescription: page.seoDescription || undefined,
    shareImage: localImage('share', page.shareImage, 1200, 630),
    sections: page.sections.map(prepareSection),
  };
}

const LINK_FIELDS = ['primary', 'link', 'cta'];
const MEMBER_FIELDS = ['members', 'leaders', 'more', 'faces'];

function prepareSection(section: Section): Section {
  const out: Section = { ...section };
  for (const f of LINK_FIELDS) if (out[f]) out[f] = toLink(out[f]);
  if (Array.isArray(out.links)) out.links = out.links.map(toLink);
  for (const f of MEMBER_FIELDS) {
    if (Array.isArray(out[f])) out[f] = out[f].filter(Boolean).map(toMember);
  }
  return out;
}

function toLink(l: { label: string; page?: PageKey; anchor?: string }): Link {
  return { label: l.label, href: `${l.page ? nav[l.page] : ''}${l.anchor ? `#${l.anchor}` : ''}` };
}

function toMember(m: any): Member {
  return {
    name: m.name,
    title: m.title,
    short: m.short || undefined,
    bio: m.bio || undefined,
    photo: localImage('team', m.photo, 512, 512) ?? '',
  };
}

/** Every picture the site uses, so they can all be copied in at build time. */
export async function getLocalImages(): Promise<LocalImage[]> {
  await getSettings();
  for (const key of Object.keys(PAGE_IDS) as PageKey[]) await getPage(key);
  return [...localImages.values()];
}

function missing(what: string): Error {
  return new Error(
    `Sanity has no ${showingDrafts ? '' : 'published '}content for ${what}. ` +
      (showingDrafts
        ? 'Check that the content was loaded into the project.'
        : 'The live site only shows published content: publish it in the Studio, or set SANITY_READ_TOKEN to preview drafts.'),
  );
}
