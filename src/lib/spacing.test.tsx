import { render, screen } from '@testing-library/react';
import { Stack } from './spacing';
import { getWrapper } from './testUtils';

describe('Stack with separators', () => {
  it('puts one separator between two children', () => {
    const { Wrapper } = getWrapper();
    render(
      <Stack withSeparators data-testid="stack">
        <span>first</span>
        <span>second</span>
      </Stack>,
      { wrapper: Wrapper },
    );
    const rendered = screen.getByTestId('stack').children;
    expect(rendered).toHaveLength(3);
    expect(rendered[0]).toHaveTextContent('first');
    expect(rendered[1]).toBeEmptyDOMElement();
    expect(rendered[2]).toHaveTextContent('second');
  });
});
