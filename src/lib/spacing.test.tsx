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

  it('puts no separator after the only child that renders', () => {
    const { Wrapper } = getWrapper();
    const canDelete = false;
    render(
      <Stack withSeparators data-testid="stack">
        <span>edit</span>
        {canDelete && <span>delete</span>}
      </Stack>,
      { wrapper: Wrapper },
    );
    const rendered = screen.getByTestId('stack').children;
    expect(rendered).toHaveLength(1);
    expect(rendered[0]).toHaveTextContent('edit');
  });

  it('puts no separator next to a false, null or empty-string child', () => {
    const { Wrapper } = getWrapper();
    const label = '';
    const showLast = false;
    render(
      <Stack withSeparators data-testid="stack">
        {null}
        <span>first</span>
        {label && <span>{label}</span>}
        <span>second</span>
        {showLast && <span>last</span>}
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
