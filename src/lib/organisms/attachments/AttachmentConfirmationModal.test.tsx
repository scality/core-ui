import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { getWrapper } from '../../testUtils';
import { AttachmentConfirmationModal } from './AttachmentConfirmationModal';
import { AttachmentAction, type AttachmentOperation } from './AttachmentTypes';

jest.mock('../../components/tablev2/TableUtils', () => ({
  ...jest.requireActual('../../components/tablev2/TableUtils'),
  convertRemToPixels: () => 12,
}));
jest.mock('@uiw/react-codemirror', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('codemirror-json-schema', () => ({ jsonSchema: () => [] }));
jest.mock(
  'react-virtualized-auto-sizer',
  () =>
    ({ children }) =>
      children({ height: 600, width: 600 }),
);

const { Wrapper } = getWrapper();

const operations: AttachmentOperation<string>[] = [
  {
    action: AttachmentAction.ADD,
    entity: { name: 'user-a', id: 'a', type: 'USER' },
  },
  {
    action: AttachmentAction.REMOVE,
    entity: { name: 'user-b', id: 'b', type: 'USER' },
  },
];

const renderModal = (
  applyAttachmentOperation: (operation: { id: string }) => Promise<unknown>,
) => {
  const onExit = jest.fn();
  render(
    <MemoryRouter>
      <AttachmentConfirmationModal
        attachmentOperations={operations}
        applyAttachmentOperation={applyAttachmentOperation}
        resourceType="GROUP"
        resourceName="group-1"
        redirectUrl="/"
        EntityIcon={({ type }) => <>{type}</>}
        onExit={onExit}
      />
    </MemoryRouter>,
    { wrapper: Wrapper },
  );
  return { onExit };
};

const confirmButton = () => screen.getByRole('button', { name: /confirm/i });

describe('AttachmentConfirmationModal', () => {
  it('applies each operation and reports which ones succeeded and failed', async () => {
    const applyAttachmentOperation = jest.fn((operation: { id: string }) =>
      operation.id === 'a' ? Promise.resolve() : Promise.reject('denied'),
    );
    const { onExit } = renderModal(applyAttachmentOperation);

    await userEvent.click(screen.getByRole('button', { name: /save/i }));
    await userEvent.click(confirmButton());

    const dialog = screen.getByRole('dialog');
    expect(await within(dialog).findByText('Success')).toBeInTheDocument();
    expect(await within(dialog).findByText(/Error/)).toBeInTheDocument();
    expect(applyAttachmentOperation).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'a', action: AttachmentAction.ADD }),
    );

    await userEvent.click(screen.getByRole('button', { name: /exit/i }));
    expect(onExit).toHaveBeenCalledWith([operations[0]], [operations[1]]);
  });

  it('shows an Error row when the operation throws instead of rejecting', async () => {
    const applyAttachmentOperation = jest.fn((operation: { id: string }) => {
      if (operation.id === 'a') throw new Error('denied');
      return Promise.resolve();
    });
    renderModal(applyAttachmentOperation);

    await userEvent.click(screen.getByRole('button', { name: /save/i }));
    await userEvent.click(confirmButton());

    const dialog = screen.getByRole('dialog');
    expect(await within(dialog).findByText(/Error/)).toBeInTheDocument();
    expect(await within(dialog).findByText('Success')).toBeInTheDocument();
  });

  it('does not send an operation again while it is still running', async () => {
    const applyAttachmentOperation = jest.fn((operation: { id: string }) =>
      operation.id === 'a'
        ? new Promise<void>(() => {})
        : Promise.reject('denied'),
    );
    renderModal(applyAttachmentOperation);

    await userEvent.click(screen.getByRole('button', { name: /save/i }));
    await userEvent.click(confirmButton());
    await userEvent.click(
      await screen.findByRole('button', { name: /retry/i }),
    );

    await waitFor(() =>
      expect(
        applyAttachmentOperation.mock.calls.filter(([op]) => op.id === 'b'),
      ).toHaveLength(2),
    );
    expect(
      applyAttachmentOperation.mock.calls.filter(([op]) => op.id === 'a'),
    ).toHaveLength(1);
  });
});
