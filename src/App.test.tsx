import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders without crashing', () => {
  render(<App />);
  // Look for your app's header text
  const headerElement = screen.getByText(/ProjectFlow/i);
  expect(headerElement).toBeInTheDocument();
});