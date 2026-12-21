import '@testing-library/jest-dom';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Link, MemoryRouter, Route, useNavigate } from 'react-router';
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
  afterEach(() => {
    // Unmount while this test's sink is registered: an open modal reports
    // `closed` as it unmounts.
    cleanup();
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
    initiallyOpen = true,
  }: {
    onConfirm: () => unknown;
    closeOnConfirm?: boolean;
    initiallyOpen?: boolean;
  }) => {
    const [isOpen, setIsOpen] = useState(initiallyOpen);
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
          body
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

  it.each([
    'confirm',
    'cancel',
  ] as const)('shows the spinner of the %s action marked as loading, and only on it', (loading) => {
    render(
      <Wrapper>
        <Modal
          isOpen
          title="Delete group?"
          actions={{
            confirm: {
              label: 'Delete',
              isLoading: loading === 'confirm',
              onClick: () => {},
            },
            cancel: { isLoading: loading === 'cancel', onClick: () => {} },
          }}
        >
          body
        </Modal>
      </Wrapper>,
    );

    const [loadingButton, otherButton] =
      loading === 'confirm'
        ? [confirmButton(), cancelButton()]
        : [cancelButton(), confirmButton()];
    expect(loadingButton).toBeDisabled();
    expect(loadingButton.querySelector('svg')).not.toBeNull();
    expect(otherButton).toBeEnabled();
    expect(otherButton.querySelector('svg')).toBeNull();
  });

  it('leaves the buttons as they are while the promise runs', async () => {
    const call = deferred();
    render(<ConfirmModal onConfirm={() => call.promise} />);

    await userEvent.click(confirmButton());

    expect(confirmButton()).toBeEnabled();
    expect(cancelButton()).toBeEnabled();
    await act(async () => call.resolve());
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

  it('reports a failure, then closed when the user gives up', async () => {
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
  });

  it('reports the settled promise when the app closes the modal before it settles', async () => {
    const call = deferred();
    render(<ConfirmModal onConfirm={() => call.promise} closeOnConfirm />);

    await userEvent.click(confirmButton());
    await act(async () => call.resolve());
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)));

    expect(outcomes()).toEqual([['ui.modal_action', 'Delete', 'success']]);
  });

  it('reports one success for a double click', async () => {
    const calls = [deferred(), deferred()];
    let call = 0;
    render(<ConfirmModal onConfirm={() => calls[call++].promise} />);

    await userEvent.dblClick(confirmButton());
    await act(async () => {
      calls[0].resolve();
      calls[1].resolve();
    });

    expect(outcomes()).toEqual([['ui.modal_action', 'Delete', 'success']]);
  });

  it('waits for every running confirm before reporting closed', async () => {
    const calls = [deferred(), deferred()];
    let call = 0;
    render(<ConfirmModal onConfirm={() => calls[call++].promise} />);

    await userEvent.dblClick(confirmButton());
    await act(async () => calls[0].reject(new Error('refused')));
    await userEvent.click(cancelButton());
    await act(async () => calls[1].resolve());

    expect(outcomes()).toEqual([
      ['ui.modal_action', 'Delete', 'failure'],
      ['ui.modal_action', 'Delete', 'success'],
    ]);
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
          initiallyOpen={false}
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

    await userEvent.click(screen.getByText('Open'));
    await userEvent.click(confirmButton());
    await act(async () => call.resolve());

    await waitFor(() => expect(events).toHaveLength(1));
    expect(events[0][1]['url.template']).toBe('/groups/:name');
  });

  const RoutedModal = () => {
    const navigate = useNavigate();
    return (
      <Modal
        isOpen
        title="Delete group?"
        actions={{
          confirm: { label: 'Delete', onClick: () => navigate('/groups') },
          cancel: { onClick: () => navigate('/groups') },
        }}
      >
        body
      </Modal>
    );
  };

  const GroupsApp = ({ initialEntry }: { initialEntry: string }) => (
    <Wrapper>
      <MemoryRouter initialEntries={[initialEntry]}>
        <RoutePatternProvider>
          <Routes>
            <Route
              path="/groups"
              element={<Link to="/groups/admins/delete">Delete admins</Link>}
            />
            <Route path="/groups/:name/delete" element={<RoutedModal />} />
          </Routes>
        </RoutePatternProvider>
      </MemoryRouter>
    </Wrapper>
  );

  it('reports the route of a modal that opens with its own route', async () => {
    render(<GroupsApp initialEntry="/groups" />);

    await userEvent.click(screen.getByText('Delete admins'));
    await userEvent.click(cancelButton());

    await waitFor(() => expect(events).toHaveLength(1));
    expect(events[0][1]['url.template']).toBe('/groups/:name/delete');
  });

  it('reports the route of a modal open on a direct load of its route', async () => {
    render(<GroupsApp initialEntry="/groups/admins/delete" />);

    await userEvent.click(cancelButton());

    await waitFor(() => expect(events).toHaveLength(1));
    expect(events[0][1]['url.template']).toBe('/groups/:name/delete');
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
