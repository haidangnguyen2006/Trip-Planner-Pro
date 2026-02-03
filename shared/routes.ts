import { z } from 'zod';
import { insertDaySchema, insertSlotSchema, insertOptionSchema, days, slots, options } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  days: {
    list: {
      method: 'GET' as const,
      path: '/api/days',
      responses: {
        200: z.array(z.custom<typeof days.$inferSelect & { slots: (typeof slots.$inferSelect & { options: typeof options.$inferSelect[] })[] }>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/days',
      input: insertDaySchema,
      responses: {
        201: z.custom<typeof days.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/days/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  slots: {
    create: {
      method: 'POST' as const,
      path: '/api/slots',
      input: insertSlotSchema,
      responses: {
        201: z.custom<typeof slots.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/slots/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  options: {
    create: {
      method: 'POST' as const,
      path: '/api/options',
      input: insertOptionSchema,
      responses: {
        201: z.custom<typeof options.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/options/:id',
      input: insertOptionSchema.partial(),
      responses: {
        200: z.custom<typeof options.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/options/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
    toggleSelection: {
      method: 'PATCH' as const,
      path: '/api/options/:id/toggle',
      responses: {
        200: z.custom<typeof options.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },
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
