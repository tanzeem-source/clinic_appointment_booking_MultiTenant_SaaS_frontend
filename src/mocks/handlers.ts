import { http, HttpResponse } from 'msw'

/*
 * Fake endpoints for backend routes that do not exist yet.
 * Turn them on with VITE_USE_MOCKS=true in .env, then delete each handler
 * the day the real endpoint is built. Requests with no handler here go
 * straight through to the real backend.
 */
export const handlers = [
  // Example: pretend a patient is logged in. Uncomment to test the header when logged in.
  // http.get('/api/auth/me', () =>
  //   HttpResponse.json({ user: { id: '1', name: 'Test Patient', email: 'patient@example.com', role: 'PATIENT' } }),
  // ),

  // Default: nobody is logged in
  http.get('/api/auth/me', () => HttpResponse.json({ message: 'Not logged in' }, { status: 401 })),
]