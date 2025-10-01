import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import App from './App.js';

describe('App', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  it('fetches and displays message after button click', async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      text: async () => 'Hi from MavsAI',
    });

    render(<App />);

    // Click the button to trigger fetch
    fireEvent.click(screen.getByText('Fetch Message'));

    // First, check if loading state shows
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Message from API:')).toBeInTheDocument();
      expect(screen.getByText('Hi from MavsAI')).toBeInTheDocument();
    });
  });

  it('displays error when API call fails', async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => 'Internal Server Error',
    });

    render(<App />);

    fireEvent.click(screen.getByText('Fetch Message'));

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });
});
