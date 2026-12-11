import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getWrapper } from '../../testUtils';
import { Drawer } from '../drawer/Drawer.component';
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

  it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
  ])('runs the highlighted item action once when %s is pressed', async (_, key) => {
    const rename = jest.fn();
    const remove = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          text="Actions"
          items={[
            { label: 'Rename', onClick: rename },
            { label: 'Delete', onClick: remove },
          ]}
        />
      </Wrapper>,
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await userEvent.keyboard(key);

    expect(remove).toHaveBeenCalledTimes(1);
    expect(rename).not.toHaveBeenCalled();
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('treats Space as part of a typeahead search rather than choosing the item', async () => {
    const rename = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          text="Actions"
          items={[{ label: 'Rename it', onClick: rename }]}
        />
      </Wrapper>,
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('r ');

    expect(rename).not.toHaveBeenCalled();
  });

  it('runs the action once while Enter is held down', async () => {
    const rename = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          text="Actions"
          items={[{ label: 'Rename', onClick: rename }]}
        />
      </Wrapper>,
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('{ArrowDown}{Enter>3/}');

    expect(rename).toHaveBeenCalledTimes(1);
  });

  it('highlights no item when reopened after an action ran', async () => {
    const remove = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          text="Actions"
          items={[
            { label: 'Rename', onClick: jest.fn() },
            { label: 'Delete', onClick: remove },
          ]}
        />
      </Wrapper>,
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('{Enter}');

    expect(remove).toHaveBeenCalledTimes(1);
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

  it('keeps its menu inside a Drawer that has no overlay', async () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Drawer isOpen close={jest.fn()} title="Filters">
          <Dropdown
            text="Period"
            items={[{ label: 'Last 7 days', onClick: jest.fn() }]}
          />
        </Drawer>
      </Wrapper>,
    );

    await userEvent.click(screen.getByText('Period'));

    expect(screen.getByRole('dialog', { name: 'Filters' })).toContainElement(
      screen.getByRole('listbox'),
    );
  });

  it('portals its menu into the nearest dialog when dialogs are nested', async () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <div role="dialog" aria-modal="true" aria-label="Settings">
          <div role="dialog" aria-label="Advanced">
            <Dropdown
              text="Period"
              items={[{ label: 'Last 7 days', onClick: jest.fn() }]}
            />
          </div>
        </div>
      </Wrapper>,
    );

    await userEvent.click(screen.getByText('Period'));

    expect(screen.getByRole('dialog', { name: 'Advanced' })).toContainElement(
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
