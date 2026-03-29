import type { APIRoute } from 'astro';
import { absoluteUrl, statusPayload } from '../data/site';

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify(
      {
        ...statusPayload,
        canonicalPage: absoluteUrl(statusPayload.canonicalPage),
        canonicalFeed: absoluteUrl(statusPayload.canonicalFeed)
      },
      null,
      2
    ),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300'
      }
    }
  );
};
