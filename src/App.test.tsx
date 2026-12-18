import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it("shows the main heading Where's Santa?", () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: "Where's Santa?" }),
    ).toBeInTheDocument();
  });
});
