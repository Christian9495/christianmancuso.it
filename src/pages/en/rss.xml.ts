import type { APIRoute } from 'astro';
import { feedArticoli } from '../../lib/feed';

export const GET: APIRoute = () => feedArticoli('en');
