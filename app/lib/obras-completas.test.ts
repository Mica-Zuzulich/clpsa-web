import { describe, expect, it } from 'vitest';

import { FULL_LIST, FULL_LIST_CATEGORY_IDS } from './obras-completas';
import { TRACK_RECORD } from './track-record';

describe('FULL_LIST (listado completo de obras)', () => {
  it('usa solo los campos permitidos: año, nombre, localidad, comitente y rubro', () => {
    const allowed = new Set(['year', 'name', 'place', 'client', 'category']);
    for (const entry of FULL_LIST) {
      expect(Object.keys(entry).every((key) => allowed.has(key))).toBe(true);
    }
  });

  it('tiene nombre, localidad y comitente en todas las filas y un rubro válido', () => {
    for (const entry of FULL_LIST) {
      expect(entry.name.trim()).not.toBe('');
      expect(entry.place.trim()).not.toBe('');
      expect(entry.client.trim()).not.toBe('');
      expect(FULL_LIST_CATEGORY_IDS).toContain(entry.category);
    }
  });

  it('no repite filas ni obras ya destacadas en Antecedentes', () => {
    const keys = FULL_LIST.map((e) => `${e.name}|${e.place}|${e.client}`);
    expect(new Set(keys).size).toBe(keys.length);
    const featured = new Set(TRACK_RECORD.map((e) => e.name.toLowerCase()));
    for (const entry of FULL_LIST) expect(featured.has(entry.name.toLowerCase())).toBe(false);
  });
});
