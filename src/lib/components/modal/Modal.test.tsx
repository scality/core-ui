import '@testing-library/jest-dom';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StrictMode, useState } from 'react';
import { MemoryRouter, Route, useNavigate } from 'react-router';
import styled from 'styled-components';
import { setUIEventSink } from '../../telemetry';
import { getWrapper } from '../../testUtils';
import { RoutePatternProvider, Routes } from '../routes/Routes.component';
import { Modal } from './Modal.component';

/**
 * Every open Modal gets the same `z-index`, so paint order is decided by the
 * order of its host node in `<body>`: later sibling paints on top. These tests
 * assert that order, which is the mechanism jsdom can observe — a real browser
 * turns it into "which modal receives the click".
 */
const bodyIndexOf = (text: string) => {
  const node = screen.getByText(text);
  return Array.from(document.body.children).findIndex((child) =>
    child.contains(node),
  );
};

const lastBodyIndex = () => document.body.children.length - 1;

describe('Modal stacking order', () => {
  const { Wrapper } = getWrapper();

  const TwoModals = ({ aOpen, bOpen }: { aOpen: boolean; bOpen: boolean }) => (
    <Wrapper>
      <Modal isOpen={aOpen} title="A" footer={null}>
        first mounted
      </Modal>
      <Modal isOpen={bOpen} title="B" footer={null}>
        second mounted
      </Modal>
    </Wrapper>
  );

  it('claims no place in <body> while closed', () => {
    render(<TwoModals aOpen={false} bOpen={false} />);

    // Testing Library's own render container is the only child left.
    expect(document.body.children).toHaveLength(1);
  });

  it('paints an open modal above one that merely mounted earlier', () => {
    render(<TwoModals aOpen={false} bOpen={true} />);

    expect(bodyIndexOf('second mounted')).toBe(lastBodyIndex());
  });

  it('orders two open modals by open order, not mount order', () => {
    const { rerender } = render(<TwoModals aOpen={false} bOpen={false} />);

    rerender(<TwoModals aOpen={true} bOpen={false} />);
    rerender(<TwoModals aOpen={true} bOpen={true} />);

    expect(bodyIndexOf('first mounted')).toBeLessThan(
      bodyIndexOf('second mounted'),
    );
  });

  it('raises a modal that is closed and opened again', () => {
    const { rerender } = render(<TwoModals aOpen={true} bOpen={true} />);

    rerender(<TwoModals aOpen={false} bOpen={true} />);
    rerender(<TwoModals aOpen={true} bOpen={true} />);

    expect(bodyIndexOf('first mounted')).toBeGreaterThan(
      bodyIndexOf('second mounted'),
    );
  });
});

describe('Modal hook class', () => {
  const { Wrapper } = getWrapper();

  it('keeps the sc-modal hook class when wrapped in styled()', () => {
    const WideModal = styled(Modal)`
      width: 80vw;
    `;
    render(
      <Wrapper>
        <WideModal isOpen title="Styled" footer={null}>
          <p>Content</p>
        </WideModal>
      </Wrapper>,
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveClass('sc-modal');
    // the styled() wrapper's generated class must survive alongside it
    expect(
      Array.from(dialog.classList).filter((c) => c !== 'sc-modal').length,
    ).toBeGreaterThan(0);
  });
});

describe('Modal actions', () => {
  const { Wrapper } = getWrapper();
  let events: [string, Record<string, unknown>][];
  let unregister: () => void;

  beforeEach(() => {
    events = [];
    unregister = setUIEventSink((name, attributes) => {
      events.push([name, attributes]);
    });
  });
  afterEach(async () => {
    // Unmount now and let the deferred `closed` reports run, so they don't
    // reach the next test's sink.
    cleanup();
    await new Promise((resolve) => setTimeout(resolve, 0));
    unregister();
  });

  const deferred = () => {
    let resolve: () => void = () => {};
    let reject: (error: Error) => void = () => {};
    const promise = new Promise<void>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };

  const ConfirmModal = ({
    onConfirm,
    closeOnConfirm = false,
    pattern,
  }: {
    onConfirm: () => unknown;
    closeOnConfirm?: boolean;
    pattern?: string;
  }) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <Wrapper>
        <button type="button" onClick={() => setIsOpen(true)}>
          Open
        </button>
        <Modal
          isOpen={isOpen}
          title="Delete group?"
          role="alertdialog"
          actions={{
            confirm: {
              label: 'Delete',
              variant: 'danger',
              onClick: () => {
                if (closeOnConfirm) {
                  setIsOpen(false);
                }
                return onConfirm();
              },
            },
            cancel: { onClick: () => setIsOpen(false) },
          }}
        >
          {pattern}
        </Modal>
      </Wrapper>
    );
  };

  const outcomes = () =>
    events.map(([name, attributes]) => [
      name,
      attributes['modal.confirm_label'],
      attributes['modal.outcome'],
    ]);

  const confirmButton = () => screen.getByRole('button', { name: /delete/i });
  const cancelButton = () => screen.getByRole('button', { name: /cancel/i });

  it('shows the confirm button loading and blocks closing until the promise settles', async () => {
    const call = deferred();
    render(<ConfirmModal onConfirm={() => call.promise} />);

    await userEvent.click(confirmButton());

    expect(confirmButton()).toBeDisabled();
    expect(cancelButton()).toBeDisabled();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();

    await act(async () => call.resolve());

    expect(confirmButton()).toBeEnabled();
    expect(cancelButton()).toBeEnabled();
  });

  it('reports a success when the confirm promise resolves', async () => {
    const call = deferred();
    render(<ConfirmModal onConfirm={() => call.promise} />);

    await userEvent.click(confirmButton());
    await act(async () => call.resolve());
    await userEvent.click(cancelButton());
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)));

    expect(outcomes()).toEqual([['ui.modal_action', 'Delete', 'success']]);
  });

  it('reports a failure, surfaces the error, then reports closed when the user gives up', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation();
    const call = deferred();
    const error = new Error('refused');
    render(<ConfirmModal onConfirm={() => call.promise} />);

    await userEvent.click(confirmButton());
    await act(async () => call.reject(error));
    await userEvent.click(cancelButton());

    await waitFor(() =>
      expect(outcomes()).toEqual([
        ['ui.modal_action', 'Delete', 'failure'],
        ['ui.modal_action', 'Delete', 'closed'],
      ]),
    );
    expect(consoleError).toHaveBeenCalledWith(error);
    consoleError.mockRestore();
  });

  it('reports the settled promise when the app closes the modal before it settles', async () => {
    const call = deferred();
    render(<ConfirmModal onConfirm={() => call.promise} closeOnConfirm />);

    await userEvent.click(confirmButton());
    await act(async () => call.resolve());
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)));

    expect(outcomes()).toEqual([['ui.modal_action', 'Delete', 'success']]);
  });

  it('keeps a reopened modal usable while the previous call is still running', async () => {
    const call = deferred();
    render(<ConfirmModal onConfirm={() => call.promise} closeOnConfirm />);

    await userEvent.click(confirmButton());
    await userEvent.click(screen.getByText('Open'));

    expect(confirmButton()).toBeEnabled();
    await act(async () => call.resolve());
    expect(confirmButton()).toBeEnabled();
  });

  it('reports only closed when the confirm handler returns no promise', async () => {
    render(<ConfirmModal onConfirm={() => undefined} closeOnConfirm />);

    await userEvent.click(confirmButton());

    await waitFor(() =>
      expect(outcomes()).toEqual([['ui.modal_action', 'Delete', 'closed']]),
    );
  });

  it('reports the route the modal was opened on, even after navigating away', async () => {
    const call = deferred();
    const Page = () => {
      const navigate = useNavigate();
      return (
        <ConfirmModal
          onConfirm={() => call.promise.then(() => navigate('/groups'))}
        />
      );
    };
    render(
      <MemoryRouter initialEntries={['/groups/admins']}>
        <RoutePatternProvider>
          <Routes>
            <Route path="/groups/:name" element={<Page />} />
            <Route path="/groups" element={<p>groups</p>} />
          </Routes>
        </RoutePatternProvider>
      </MemoryRouter>,
    );

    await userEvent.click(confirmButton());
    await act(async () => call.resolve());

    await waitFor(() => expect(events).toHaveLength(1));
    expect(events[0][1]['url.template']).toBe('/groups/:name');
  });

  it('sends no closed event for the double effect run of StrictMode', async () => {
    render(
      <StrictMode>
        <ConfirmModal onConfirm={() => undefined} />
      </StrictMode>,
    );
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)));

    expect(events).toEqual([]);
  });

  it('reports closed without a label for a modal using footer', async () => {
    const { rerender } = render(
      <Wrapper>
        <Modal isOpen title="Legacy" footer={null}>
          body
        </Modal>
      </Wrapper>,
    );
    rerender(
      <Wrapper>
        <Modal isOpen={false} title="Legacy" footer={null}>
          body
        </Modal>
      </Wrapper>,
    );

    await waitFor(() =>
      expect(outcomes()).toEqual([['ui.modal_action', undefined, 'closed']]),
    );
    expect(events[0][1]['modal.duration_ms']).toEqual(expect.any(Number));
  });
});
