import { render, screen } from '@testing-library/react';
import CharacterPage from './CharacterPage';

describe('CharacterPage', () => {
  it('renders page', () => {
    render(<CharacterPage />);
    expect(screen.getByRole('heading', { level: 1, name: /Character page/iu })).toBeVisible();
  });
});
