/**
 * Central query-key registry. Keeping keys here rather than inline keeps
 * invalidation greppable and stops two call sites from drifting apart.
 */
export const queryKeys = {
  all: ['clpsa'] as const,
  contact: ['clpsa', 'contact'] as const,
} as const;
