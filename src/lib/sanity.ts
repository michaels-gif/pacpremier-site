/*
  Connection to Sanity, where the site's words and pictures live.

  The live site only ever reads PUBLISHED content.
  Preview links and local previews read DRAFTS too, but only when a read-only key
  is present in SANITY_READ_TOKEN. The key is never stored in this repository.
*/
import { createClient } from '@sanity/client';

// Not secrets: the project ID is part of every public content address.
export const projectId = '22p13xd7';
export const dataset = 'production';

const token = process.env.SANITY_READ_TOKEN;
// Netlify sets CONTEXT to "production" for the live site.
const isLiveSite = process.env.CONTEXT === 'production';

/** True for Netlify preview addresses (pull request previews and the standing preview branch). */
export const isPreviewSite = Boolean(process.env.CONTEXT) && !isLiveSite;

/** True when this build shows drafts (preview links and local previews with a key). */
export const showingDrafts = Boolean(token) && !isLiveSite;

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-02-19',
  useCdn: false,
  perspective: showingDrafts ? 'drafts' : 'published',
  token: showingDrafts ? token : undefined,
});
