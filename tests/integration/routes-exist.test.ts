import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';

// Every authenticated route the frontend calls must exist: without a token it
// must answer 401 (route found, auth required), never 404 (route missing).
const ID = '00000000-0000-0000-0000-000000000001';
const AUTHED_ROUTES: [method: 'get' | 'post' | 'patch' | 'delete', path: string][] = [
  ['get', '/api/v1/auth/me'],
  ['get', '/api/v1/projects'],
  ['get', `/api/v1/projects/${ID}`],
  ['get', `/api/v1/projects/${ID}/analyses`],
  ['get', `/api/v1/projects/${ID}/generations`],
  ['get', '/api/v1/analyses'],
  ['get', `/api/v1/analyses/${ID}`],
  ['post', `/api/v1/analyses/${ID}/rerun`],
  ['get', '/api/v1/generations'],
  ['get', `/api/v1/generations/${ID}`],
  ['post', `/api/v1/exports/project/${ID}`],
  ['get', '/api/v1/exports'],
  ['get', '/api/v1/billing/subscription'],
  ['post', '/api/v1/billing/create-checkout-session'],
  ['post', '/api/v1/billing/create-portal-session'],
  ['get', '/api/v1/settings'],
  ['patch', '/api/v1/settings/profile'],
  ['patch', '/api/v1/settings/password'],
  ['get', `/api/v1/ad-scores/${ID}`],
  ['post', `/api/v1/ad-scores/${ID}`],
  ['post', '/api/v1/audience'],
  ['get', `/api/v1/audience/project/${ID}`],
  ['delete', `/api/v1/audience/${ID}`],
  ['get', '/api/v1/variations/styles'],
  ['post', '/api/v1/variations'],
  ['post', `/api/v1/variations/all/${ID}`],
  ['get', `/api/v1/variations/${ID}`],
  ['get', '/api/v1/admin/users'],
  ['get', '/api/v1/admin/subscriptions'],
  ['get', '/api/v1/admin/usage'],
  ['get', '/api/v1/admin/settings/providers'],
  ['get', '/api/v1/blog/posts'],
];

describe('API route registration', () => {
  const app = createApp();

  it.each(AUTHED_ROUTES)('%s %s is registered and requires auth', async (method, path) => {
    const res = await request(app)[method](path);
    expect(res.status).toBe(401);
  });

  it('returns a structured 404 for unknown API routes', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});
