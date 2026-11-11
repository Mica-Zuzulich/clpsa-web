import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { SiteHeader } from '~/components/layout/site-header';

function setup() {
  render(
    <MemoryRouter initialEntries={['/es']}>
      <SiteHeader />
      <button type="button">afuera</button>
    </MemoryRouter>
  );
  const trigger = screen
    .getAllByRole('button', { expanded: false })
    .find((el) => el.hasAttribute('aria-haspopup'))!;
  return { trigger, user: userEvent.setup() };
}

const isOpen = (el: HTMLElement) => el.getAttribute('aria-expanded') === 'true';

describe('SiteHeader desplegable de navegación', () => {
  it('abre con un clic y cierra con el segundo', async () => {
    const { trigger, user } = setup();
    await user.click(trigger);
    expect(isOpen(trigger)).toBe(true);
    await user.click(trigger);
    expect(isOpen(trigger)).toBe(false);
  });

  it('cierra al hacer clic afuera', async () => {
    const { trigger, user } = setup();
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'afuera' }));
    expect(isOpen(trigger)).toBe(false);
  });

  it('cierra con Escape', async () => {
    const { trigger, user } = setup();
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(isOpen(trigger)).toBe(false);
  });

  it('cierra al navegar a otra página', async () => {
    const { trigger, user } = setup();
    await user.click(trigger);
    expect(isOpen(trigger)).toBe(true);
    // Un enlace de dentro del propio menú: el clic no cuenta como "afuera",
    // así que solo el cambio de ruta puede cerrarlo.
    const panel = document.getElementById(trigger.getAttribute('aria-controls')!)!;
    await user.click(within(panel).getAllByRole('link')[0]!);
    expect(isOpen(trigger)).toBe(false);
  });
});
