/*
  Copies the pictures stored in Sanity (team photos, share images) into the site
  when it is built. Visitors then load them from our own address, never from Sanity.
*/
import type { APIRoute, GetStaticPaths } from 'astro';
import { getLocalImages } from '../../../lib/content';

export const getStaticPaths: GetStaticPaths = async () => {
  const images = await getLocalImages();
  return images.map((image) => ({ params: { file: image.file }, props: { source: image.source } }));
};

export const GET: APIRoute = async ({ props }) => {
  const response = await fetch(props.source);
  if (!response.ok) throw new Error(`Could not copy a picture from Sanity (${response.status}): ${props.source}`);
  return new Response(await response.arrayBuffer(), {
    headers: { 'Content-Type': response.headers.get('content-type') ?? 'image/jpeg' },
  });
};
