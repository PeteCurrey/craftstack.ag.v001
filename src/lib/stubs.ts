// src/lib/supabase/client.ts
export const supabase = { auth: {}, from: () => ({ select: () => ({}) }) };

// src/lib/sanity/client.ts
export const sanityClient = { fetch: async () => [] };
export const urlFor = (source: any) => ({ url: () => "" });

// src/lib/algolia/client.ts
export const searchClient = { initIndex: (name: string) => ({ search: async () => ({ hits: [] }) }) };

// src/lib/stripe/client.ts
export const stripePromise = Promise.resolve(null);
export const getStripe = () => null;

// src/lib/mapbox/config.ts
export const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

// src/lib/resend/client.ts
export const resend = { emails: { send: async () => ({ id: "mock-id" }) } };
