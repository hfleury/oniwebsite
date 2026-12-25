import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { I18nProvider } from '../i18n';
import Methodology from './Methodology';

// Design order, hardcoded so a reorder or dropped pillar in Methodology.tsx fails here.
const EXPECTED_PILLARS = ['transparency', 'quality_first', 'data_driven'];

function renderMethodology() {
  window.__INITIAL_STATE__ = {};
  return render(
    <I18nProvider>
      <Methodology />
    </I18nProvider>
  );
}

afterEach(() => {
  cleanup();
  delete window.__INITIAL_STATE__;
});

describe('Methodology', () => {
  it('renders the eyebrow and a single section heading', () => {
    renderMethodology();

    expect(screen.getByText('methodology_subheading')).toBeInTheDocument();
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings.map((h) => h.textContent)).toEqual(['methodology_heading']);
  });

  it('renders the three pillars in design order, each with its description', () => {
    renderMethodology();

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(EXPECTED_PILLARS.map((p) => `methodology_${p}_title`));

    for (const pillar of EXPECTED_PILLARS) {
      expect(screen.getByText(`methodology_${pillar}_description`)).toBeInTheDocument();
    }
  });

  it('exposes the how-we-work anchor on the section', () => {
    const { container } = renderMethodology();

    const section = container.querySelector('#how-we-work');
    expect(section?.tagName).toBe('SECTION');
  });
});
