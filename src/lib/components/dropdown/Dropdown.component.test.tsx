import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getWrapper } from '../../testUtils';
import { Dropdown } from './Dropdown.component';

describe('Dropdown', () => {
  it('runs the chosen item action once and closes the menu', async () => {
    const onClick = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown text="Actions" items={[{ label: 'Rename', onClick }]} />
      </Wrapper>,
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Rename' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('does not crash when an item is clicked before its hover is processed', async () => {
    const onClick = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown text="Actions" items={[{ label: 'Rename', onClick }]} />
      </Wrapper>,
    );
    await userEvent.click(screen.getByRole('combobox'));
    const item = screen.getByRole('option', { name: 'Rename' });

    act(() => {
      item.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
      item.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
