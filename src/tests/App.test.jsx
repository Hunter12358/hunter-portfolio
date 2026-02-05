import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App Component', () => {
  it('renders hero section with correct name', () => {
    render(<App />);
    const nameElement = screen.getByText(/Hunter/i);
    expect(nameElement).toBeInTheDocument();
  });

  it('renders the Guess Number Game project card', () => {
    render(<App />);
    const gameTitle = screen.getByText(/Guess Number Game/i);
    expect(gameTitle).toBeInTheDocument();
    
    const viewCodeButtons = screen.getAllByText(/View Code/i);
    expect(viewCodeButtons[0].closest('a')).toHaveAttribute('href');
  });
});