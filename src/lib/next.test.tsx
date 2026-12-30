import { createElement } from 'react';
import { render, screen } from '@testing-library/react';
import { CoreUiThemeProvider } from './components/coreuithemeprovider/CoreUiThemeProvider';
import { coreUIAvailableThemes } from './style/theme';
import { EmptyCell, TableItemCount } from './next';

jest.mock('./components/editor', () => ({}));

const theme = coreUIAvailableThemes.darkRebrand;

const renderWithTheme = (element: JSX.Element) =>
  render(<CoreUiThemeProvider theme={theme}>{element}</CoreUiThemeProvider>);

describe('next entry point', () => {
  it('exports EmptyCell and TableItemCount as components', () => {
    expect(typeof EmptyCell).toBe('function');
    expect(typeof TableItemCount).toBe('function');
  });

  it('renders the EmptyCell placeholder', async () => {
    renderWithTheme(createElement(EmptyCell));

    expect(await screen.findByLabelText('Unknown')).toBeInTheDocument();
  });

  it('renders the TableItemCount total', () => {
    renderWithTheme(
      createElement(TableItemCount, {
        entity: { singular: 'result', plural: 'results' },
        count: 3,
        locale: 'en',
      }),
    );

    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getByText('3 results')).toBeInTheDocument();
  });
});
