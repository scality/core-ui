import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { getWrapper } from '../../testUtils';
import { Breadcrumb } from './Breadcrumb.component';

describe('Breadcrumb', () => {
  const { Wrapper } = getWrapper();

  it('should mark only the last item as the current page', () => {
    render(
      <Breadcrumb
        paths={[
          <a key="home" href="/home">
            Home
          </a>,
          <a key="section" href="/section">
            Section
          </a>,
          <a key="detail" href="/detail">
            Detail
          </a>,
        ]}
      />,
      { wrapper: Wrapper },
    );

    expect(screen.getByText('Detail').closest('li')).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByText('Home').closest('li')).not.toHaveAttribute(
      'aria-current',
    );
    expect(screen.getByText('Section').closest('li')).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('should mark the only item as the current page', () => {
    render(<Breadcrumb paths={[<span key="home">Home</span>]} />, {
      wrapper: Wrapper,
    });

    expect(screen.getByText('Home').closest('li')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});
