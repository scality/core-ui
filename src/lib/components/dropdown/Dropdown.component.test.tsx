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

  it('renders its menu outside the ancestors that would clip it', async () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <div
          data-testid="clipping-container"
          style={{ overflow: 'hidden', height: 40 }}
        >
          <Dropdown
            text="Last 1 hour"
            items={[{ label: 'Last 7 days', onClick: jest.fn() }]}
          />
        </div>
      </Wrapper>,
    );

    await userEvent.click(screen.getByText('Last 1 hour'));

    const menu = screen.getByRole('listbox');
    expect(screen.getByTestId('clipping-container')).not.toContainElement(menu);
    expect(menu).toBeVisible();
  });

  it('keeps its menu inside the modal dialog it is opened from', async () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <div role="dialog" aria-modal="true" aria-label="Settings">
          <Dropdown
            text="Period"
            items={[{ label: 'Last 7 days', onClick: jest.fn() }]}
          />
        </div>
      </Wrapper>,
    );

    await userEvent.click(screen.getByText('Period'));

    expect(screen.getByRole('dialog', { name: 'Settings' })).toContainElement(
      screen.getByRole('listbox'),
    );
  });

  it('logs no error when it mounts', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          text="Period"
          items={[{ label: 'Last 7 days', onClick: jest.fn() }]}
        />
      </Wrapper>,
    );

    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});
