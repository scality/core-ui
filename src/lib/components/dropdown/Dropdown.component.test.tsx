import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getWrapper } from '../../testUtils';
import { Drawer } from '../drawer/Drawer.component';
import { Icon } from '../icon/Icon.component';
import { Modal } from '../modal/Modal.component';
import { Dropdown, type Items } from './Dropdown.component';

describe('Dropdown', () => {
  it('runs the chosen item action once and closes the menu', async () => {
    const onClick = jest.fn();
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown text="Actions" items={[{ label: 'Rename', onClick }]} />
      </Wrapper>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveAttribute(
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

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await userEvent.keyboard(key);

    expect(remove).toHaveBeenCalledTimes(1);
    expect(rename).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveAttribute(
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

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.keyboard('r ');

    expect(rename).not.toHaveBeenCalled();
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

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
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
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    const item = screen.getByRole('menuitem', { name: 'Rename' });

    act(() => {
      item.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
      item.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveAttribute(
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

    const menu = screen.getByRole('menu');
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
      screen.getByRole('menu'),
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
      screen.getByRole('menu'),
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
      screen.getByRole('menu'),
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
  const renderActions = (
    items: Items = [
      { label: 'Rename', onClick: jest.fn() },
      { label: 'Duplicate', onClick: jest.fn() },
      { label: 'Delete', onClick: jest.fn() },
    ],
  ) => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown text="Actions" items={items} />
      </Wrapper>,
    );
    return screen.getByRole('button', { name: 'Actions' });
  };

  const openWithKeyboard = async (trigger: HTMLElement) => {
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() =>
      expect(screen.getAllByRole('menuitem')[0]).toHaveFocus(),
    );
  };

  it.each([
    ['ArrowDown', '{ArrowDown}'],
    ['Enter', '{Enter}'],
    ['Space', ' '],
  ])('opens with %s on the trigger', async (_, key) => {
    const trigger = renderActions();
    trigger.focus();

    await userEvent.keyboard(key);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('moves focus to the first item when opened with ArrowDown', async () => {
    const trigger = renderActions();

    await openWithKeyboard(trigger);

    expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
  });

  it('cancels the repeats of a held Enter on the trigger and on an item', async () => {
    const trigger = renderActions();
    await openWithKeyboard(trigger);
    const item = screen.getByRole('menuitem', { name: 'Rename' });

    expect(fireEvent.keyDown(item, { key: 'Enter' })).toBe(true);
    // dispatchEvent returns false when the default is prevented, which is what stops the repeat from clicking.
    expect(fireEvent.keyDown(item, { key: 'Enter', repeat: true })).toBe(false);
    expect(fireEvent.keyDown(trigger, { key: 'Enter', repeat: true })).toBe(
      false,
    );
  });

  it.each([
    ['Escape is pressed', () => userEvent.keyboard('{Escape}')],
    [
      'an item is chosen',
      () => userEvent.click(screen.getByRole('menuitem', { name: 'Rename' })),
    ],
  ])('returns focus to the trigger when %s', async (_, close) => {
    const trigger = renderActions();
    await openWithKeyboard(trigger);

    await close();

    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when Tab moves focus out of the menu', async () => {
    const trigger = renderActions();
    await openWithKeyboard(trigger);

    await userEvent.tab();

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('moves the highlight with Home, End and typeahead', async () => {
    const trigger = renderActions();
    await openWithKeyboard(trigger);

    await userEvent.keyboard('{End}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    await userEvent.keyboard('du');
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus();
  });

  it('names an icon-only trigger from its title', () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          icon={<Icon name="More" />}
          title="More actions"
          items={[{ label: 'Rename', onClick: jest.fn() }]}
        />
      </Wrapper>,
    );

    expect(
      screen.getByRole('button', { name: 'More actions' }),
    ).toBeInTheDocument();
  });

  it('names the trigger from its aria-label rather than its title', () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Dropdown
          icon={<Icon name="More" />}
          title="More"
          aria-label="More actions"
          items={[{ label: 'Rename', onClick: jest.fn() }]}
        />
      </Wrapper>,
    );

    expect(
      screen.getByRole('button', { name: 'More actions' }),
    ).toBeInTheDocument();
  });

  it('requires a title or an aria-label at the type level when the trigger may have no visible text', () => {
    const items = [{ label: 'Rename', onClick: jest.fn() }];
    const userName = undefined as string | undefined;
    const unnamed = () => (
      // @ts-expect-error
      <Dropdown icon={<Icon name="More" />} items={items} />
    );
    const unnamedWhenTextMissing = () => (
      // @ts-expect-error
      <Dropdown icon={<Icon name="User" />} text={userName} items={items} />
    );
    const namedByTitle = () => (
      <Dropdown icon={<Icon name="More" />} title="More" items={items} />
    );
    const namedByAriaLabel = () => (
      <Dropdown
        icon={<Icon name="More" />}
        aria-label="More actions"
        items={items}
      />
    );
    const optionalTextNamedByTitle = () => (
      <Dropdown
        icon={<Icon name="User" />}
        text={userName}
        title="Account"
        items={items}
      />
    );
    expect([
      unnamed,
      unnamedWhenTextMissing,
      namedByTitle,
      namedByAriaLabel,
      optionalTextNamedByTitle,
    ]).toHaveLength(5);
  });

  it('returns focus to the trigger inside a Modal after an item is chosen', async () => {
    const { Wrapper } = getWrapper();
    render(
      <Wrapper>
        <Modal
          isOpen
          title="Settings"
          close={jest.fn()}
          actions={{ confirm: { label: 'Done', onClick: jest.fn() } }}
        >
          <Dropdown
            text="Actions"
            items={[{ label: 'Rename', onClick: jest.fn() }]}
          />
        </Modal>
      </Wrapper>,
    );
    const trigger = screen.getByRole('button', { name: 'Actions' });

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));

    expect(trigger).toHaveFocus();
  });

  it('names an item and finds it by typeahead from a label made of an icon and text', async () => {
    const trigger = renderActions([
      { label: 'English', onClick: jest.fn() },
      {
        label: (
          <>
            <Icon name="Language" /> Français
          </>
        ),
        onClick: jest.fn(),
      },
    ]);
    await openWithKeyboard(trigger);

    await userEvent.keyboard('fr');

    expect(screen.getByRole('menuitem', { name: 'Français' })).toHaveFocus();
  });

  it('marks the selected item as the current page', async () => {
    const trigger = renderActions([
      { label: 'Overview', selected: true, onClick: jest.fn() },
      { label: 'Settings', onClick: jest.fn() },
    ]);

    await userEvent.click(trigger);

    expect(screen.getByRole('menuitem', { name: 'Overview' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByRole('menuitem', { name: 'Settings' }),
    ).not.toHaveAttribute('aria-current');
  });

  describe('value choices', () => {
    const renderTimespan = (onClick = jest.fn()) => {
      const { Wrapper } = getWrapper();
      render(
        <Wrapper>
          <Dropdown
            text="Last 24 hours"
            items={[
              { label: 'Last 1 hour', checked: false, onClick },
              { label: 'Last 24 hours', checked: true, onClick: jest.fn() },
            ]}
          />
        </Wrapper>,
      );
      return screen.getByRole('button', { name: 'Last 24 hours' });
    };

    it('renders value choices as radio menu items with the current one checked', async () => {
      await userEvent.click(renderTimespan());

      expect(screen.getAllByRole('menuitemradio')).toHaveLength(2);
      expect(
        screen.getByRole('menuitemradio', { name: 'Last 24 hours' }),
      ).toHaveAttribute('aria-checked', 'true');
      expect(
        screen.getByRole('menuitemradio', { name: 'Last 1 hour' }),
      ).toHaveAttribute('aria-checked', 'false');
    });

    it('runs the onClick of the chosen value', async () => {
      const onClick = jest.fn();
      await userEvent.click(renderTimespan(onClick));

      await userEvent.click(
        screen.getByRole('menuitemradio', { name: 'Last 1 hour' }),
      );

      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('lists the current value again when reopened after a choice', async () => {
      const trigger = renderTimespan();
      await userEvent.click(trigger);
      await userEvent.click(
        screen.getByRole('menuitemradio', { name: 'Last 1 hour' }),
      );

      await userEvent.click(trigger);

      expect(
        screen.getByRole('menuitemradio', { name: 'Last 24 hours' }),
      ).toHaveAttribute('aria-checked', 'true');
      expect(
        screen.getByRole('menuitemradio', { name: 'Last 1 hour' }),
      ).toHaveAttribute('aria-checked', 'false');
    });

    it('shows a check mark on the checked item only', async () => {
      await userEvent.click(renderTimespan());

      const checkMark = '[data-icon="check"]';
      expect(
        screen
          .getByRole('menuitemradio', { name: 'Last 24 hours' })
          .querySelector(checkMark),
      ).toBeVisible();
      expect(
        screen
          .getByRole('menuitemradio', { name: 'Last 1 hour' })
          .querySelector(checkMark),
      ).toBeNull();
    });
  });
});
