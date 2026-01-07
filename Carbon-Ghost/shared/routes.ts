import { z } from 'zod';
import { onboardingSchema, carbonProfiles } from './schema';

export const errorSchemas = {
  unauthorized: z.object({ message: z.string() }),
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  profile: {
    create: {
      method: 'POST' as const,
      path: '/api/profile',
      input: onboardingSchema,
      responses: {
        200: z.custom<typeof carbonProfiles.$inferSelect>(),
        401: errorSchemas.unauthorized,
        400: errorSchemas.validation,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/profile',
      responses: {
        200: z.custom<typeof carbonProfiles.$inferSelect>(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
  },
  scan: {
    identify: {
      method: 'POST' as const,
      path: '/api/scan/identify',
      input: z.object({ image: z.string().optional() }),
      responses: {
        200: z.object({
          item: z.string(),
          co2: z.number(),
          description: z.string(),
        }),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type OnboardingInput = z.infer<typeof api.profile.create.input>;
export type ProfileResponse = z.infer<typeof api.profile.get.responses[200]>;
export type ScanResponse = z.infer<typeof api.scan.identify.responses[200]>;
