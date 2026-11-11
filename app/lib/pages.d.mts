export type Page = { path: string; hidden?: boolean };
export const PAGES: ReadonlyArray<Page>;
export const VISIBLE_PATHS: string[];
export function isPageHidden(path: string): boolean;
