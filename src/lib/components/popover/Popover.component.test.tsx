import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { getWrapper } from '../../testUtils';
import { Icon } from '../icon/Icon.component';
import { Modal } from '../modal/Modal.component';
import { Popover } from './Popover.component';

describe('Popover', () => {
  const { Wrapper } = getWrapper();

  const renderPopover = () =>
    render(
      <Wrapper>
        <Popover
          trigger={{
            icon: <Icon name="History" />,
            tooltip: { overlay: 'View the last upgrade' },
          }}
          label="Last upgrade of site-a"
        >
          <p>Upgrade completed</p>
        </Popover>
        <button type="button">Elsewhere</button>
      </Wrapper>,
    );

  it('opens on a click on its trigger and closes on a second one', async () => {
    renderPopover();
    const trigger = screen.getByRole('button', {
      name: 'View the last upgrade',
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    expect(
      screen.getByRole('dialog', { name: 'Last upgrade of site-a' }),
    ).toHaveTextContent('Upgrade completed');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(trigger);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes on a click outside', async () => {
    renderPopover();
    await userEvent.click(
      screen.getByRole('button', { name: 'View the last upgrade' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Elsewhere' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('caps its height to the room it has, so tall content scrolls', async () => {
    renderPopover();
    await userEvent.click(
      screen.getByRole('button', { name: 'View the last upgrade' }),
    );
    const popover = screen.getByRole('dialog');
    await waitFor(() => expect(popover.style.maxHeight).toMatch(/px$/));
    expect(popover).toHaveStyle({ overflowY: 'auto' });
  });

  it('closes on Escape and gives focus back to its trigger', async () => {
    renderPopover();
    const trigger = screen.getByRole('button', {
      name: 'View the last upgrade',
    });
    await userEvent.click(trigger);
    // The popover takes the focus once open, so Escape has to give it back.
    const popover = screen.getByRole('dialog');
    await waitFor(() => expect(popover).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes on Escape without closing the Modal it opened from', async () => {
    const closeModal = jest.fn();
    render(
      <Wrapper>
        <Modal isOpen close={closeModal} title="Storage nodes">
          <Popover trigger={{ label: 'Details' }} label="Node details">
            <p>Content</p>
          </Popover>
        </Modal>
      </Wrapper>,
    );
    const trigger = screen.getByRole('button', { name: 'Details' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: 'Node details' }),
    ).not.toBeInTheDocument();
    expect(closeModal).not.toHaveBeenCalled();

    // Closed, the popover leaves Escape to the Modal.
    trigger.focus();
    await userEvent.keyboard('{Escape}');
    expect(closeModal).toHaveBeenCalled();
  });

  it('follows the open state its caller holds', async () => {
    const Controlled = () => {
      const [open, setOpen] = useState(true);
      return (
        <Wrapper>
          <Popover
            trigger={{ label: 'Details' }}
            label="Details"
            open={open}
            onOpenChange={setOpen}
          >
            <p>Content</p>
          </Popover>
          <span>{open ? 'open' : 'closed'}</span>
        </Wrapper>
      );
    };
    render(<Controlled />);
    expect(screen.getByRole('dialog', { name: 'Details' })).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Details' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('closed')).toBeInTheDocument();
  });

  it('keeps the handlers its caller gives the trigger', async () => {
    const onKeyDown = jest.fn();
    const onKeyUp = jest.fn();
    render(
      <Wrapper>
        <Popover
          trigger={{ label: 'Details', onKeyDown, onKeyUp }}
          label="Details"
        >
          <p>Content</p>
        </Popover>
      </Wrapper>,
    );
    screen.getByRole('button', { name: 'Details' }).focus();
    await userEvent.keyboard('{Enter}');
    expect(onKeyDown).toHaveBeenCalled();
    expect(onKeyUp).toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: 'Details' })).toBeVisible();
  });

  it('stays closed when its caller keeps it closed, telling it of the click', async () => {
    const onOpenChange = jest.fn();
    render(
      <Wrapper>
        <Popover
          trigger={{ label: 'Details' }}
          label="Details"
          open={false}
          onOpenChange={onOpenChange}
        >
          <p>Content</p>
        </Popover>
      </Wrapper>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Details' }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
