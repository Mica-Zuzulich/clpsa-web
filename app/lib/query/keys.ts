/**
 * Central query-key registry. Keeping keys here rather than inline keeps
 * invalidation greppable and stops two call sites from drifting apart.
 */
export const queryKeys = {
  all: ['hibusoft'] as const,
  contact: ['hibusoft', 'contact'] as const,
} as const;
