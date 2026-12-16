import { useState } from 'react';
import { Table, TableProps } from './Tablev2.component';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createPortal } from 'react-dom';
import { FixedSizeList } from 'react-window';

jest.mock('./TableUtils', () => ({
  ...jest.requireActual('./TableUtils'),
  // since convertRemToPixels rely on getComputedStyle(document.documentElement) which is not available in jest
  // we mock it
  convertRemToPixels: () => 12,
}));

let mockDeferAutoSizerChildren = false;

jest.mock('react-virtualized-auto-sizer', () => {
  const { createElement, useEffect, useState } = require('react');
  const size = { height: 600, width: 600 };

  const DeferredChildren = ({ children }) => {
    const [isMeasured, setIsMeasured] = useState(false);
    useEffect(() => {
      setIsMeasured(true);
    }, []);
    return isMeasured ? children(size) : null;
  };

  return ({ children }) =>
    mockDeferAutoSizerChildren
      ? createElement(DeferredChildren, { children })
      : children(size);
});

const data = [
  {
    firstName: 'Sotiria',
    lastName: 'Agathangelou',
    age: 90,
    health: 'healthy',
  },
  {
    firstName: 'Stefania',
    lastName: 'Evgenios',
    age: 27,
    health: 'warning',
  },
  {
    firstName: 'Yohann',
    lastName: 'Rodolph',
    age: 27,
    health: 'critical',
  },
  {
    firstName: 'Ninette',
    lastName: 'Caroline',
    age: 31,
    health: 'healthy',
  },
];
const columns: TableProps['columns'] = [
  {
    Header: 'First Name',
    accessor: 'firstName',
  },
  {
    Header: 'Last Name',
    accessor: 'lastName',
  },
  {
    Header: 'Age',
    accessor: 'age',
  },
  {
    Header: 'Health',
    accessor: 'health',
    sortType: 'health',
  },
];

const originalConsoleError = console.error;
const consoleErrorMessages: string[] = [];

console.error = (...args: unknown[]) => {
  consoleErrorMessages.push(args.map(String).join(' '));
};

afterAll(() => {
  console.error = originalConsoleError;
});

describe('TableV2', () => {
  test('it should display all the data', async () => {
    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={columns}
          data={data}
          defaultSortingKey={'health'}
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    // we check that the table is displaying all the data
    const rows = getAllByRole('row');
    expect(rows[4]).toHaveTextContent(/Ninette/i);
    expect(rows[1]).toHaveTextContent(/yohann/i);
    expect(rows.length).toBe(5);
  });
  test('it should sort by defaultSortingKey', async () => {
    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={columns}
          data={data}
          defaultSortingKey={'firstName'}
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    // we check that the table is displaying all the data
    const rows = getAllByRole('row');
    expect(rows[1]).toHaveTextContent(/ninette/i);
    expect(rows[4]).toHaveTextContent(/Yohann/i);
    expect(rows.length).toBe(5);
  });
  test('it should filterGlobally', async () => {
    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={columns}
          data={data}
          defaultSortingKey={'firstName'}
          globalFilter="an"
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    // we check that the table is displaying all the data
    const rows = getAllByRole('row');
    expect(rows[1]).toHaveTextContent(/an/i); //first name yoh-an-n

    expect(rows[2]).toHaveTextContent(/an/i); //last name agath-an-gelou

    expect(rows[3]).toHaveTextContent(/an/i); //first name stef-an-ia

    expect(rows.length).toBe(4);
  });

  test('it should not produce false positive when searching for JSON brace character', async () => {
    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={columns}
          data={data}
          defaultSortingKey={'firstName'}
          globalFilter="{"
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    const rows = getAllByRole('row');
    // only the header row should remain, no data rows
    expect(rows.length).toBe(1);
  });

  test('it should not produce false positive when searching for a column key name', async () => {
    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={columns}
          data={data}
          defaultSortingKey={'firstName'}
          globalFilter="firstName"
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    const rows = getAllByRole('row');
    // only the header row should remain, no data rows
    expect(rows.length).toBe(1);
  });

  test('it should not produce false positive when searching for ISO date millisecond component', async () => {
    const dateData = [
      { name: 'Alpha', createdAt: new Date('2023-01-01T00:00:00.000Z') },
      { name: 'Beta', createdAt: new Date('2023-06-15T12:30:45.123Z') },
    ];
    const dateColumns: TableProps['columns'] = [
      { Header: 'Name', accessor: 'name' },
      {
        Header: 'Created At',
        accessor: 'createdAt',
        Cell: ({ value }: { value: Date }) => value.toLocaleDateString(),
      },
    ];

    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={dateColumns}
          data={dateData}
          globalFilter=".000"
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    const rows = getAllByRole('row');
    // only the header row should remain, no data rows
    expect(rows.length).toBe(1);
  });

  test('it should still match rows when search term appears in a column value', async () => {
    const { getAllByRole } = render(
      <div>
        <Table
          status="success"
          columns={columns}
          data={data}
          defaultSortingKey={'firstName'}
          globalFilter="Yohann"
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    const rows = getAllByRole('row');
    expect(rows.length).toBe(2); // header + 1 matching data row
    expect(rows[1]).toHaveTextContent(/Yohann/i);
  });

  describe('react-table prop spreading', () => {
    it('does not spread a key into JSX nor miss a key when rendering a sortable single-select table', async () => {
      render(
        <div>
          <Table
            status="success"
            columns={columns}
            data={data}
            defaultSortingKey={'firstName'}
          >
            <Table.SingleSelectableContent
              rowHeight="h40"
              separationLineVariant="backgroundLevel3"
              onRowSelected={jest.fn()}
            />
          </Table>
        </div>,
      );
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getAllByRole('row')).toHaveLength(5);
      expect(
        consoleErrorMessages.filter((message) =>
          message.includes('is being spread into JSX'),
        ),
      ).toEqual([]);
      expect(
        consoleErrorMessages.filter((message) =>
          message.includes('unique "key" prop'),
        ),
      ).toEqual([]);
    });
  });
});

describe('TableV2 responsive columns', () => {
  // jsdom ships no ResizeObserver and getBoundingClientRect always reports 0,
  // so we stub both to drive the container width the Table measures.
  let mockWidth = 1000;
  const originalResizeObserver = global.ResizeObserver;
  const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;

  beforeAll(() => {
    class ResizeObserverMock {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    // @ts-expect-error assigning a stub to the global
    global.ResizeObserver = ResizeObserverMock;
    Element.prototype.getBoundingClientRect = function () {
      return { width: mockWidth, height: 600 } as DOMRect;
    };
  });

  afterAll(() => {
    global.ResizeObserver = originalResizeObserver;
    Element.prototype.getBoundingClientRect = originalGetBoundingClientRect;
  });

  const responsiveColumns: TableProps['columns'] = [
    { Header: 'First Name', accessor: 'firstName' },
    { Header: 'Last Name', accessor: 'lastName' },
    { Header: 'Age', accessor: 'age', dropAt: 500 },
    { Header: 'Health', accessor: 'health', sortType: 'health' },
  ];

  const renderResponsiveTable = () =>
    render(
      <div>
        <Table status="success" columns={responsiveColumns} data={data}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );

  test('it keeps a droppable column visible when the table is wide enough', async () => {
    mockWidth = 1000;
    renderResponsiveTable();
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(screen.getByText('First Name')).toBeInTheDocument();
  });

  test('it hides a droppable column when the table is too narrow', async () => {
    mockWidth = 400;
    renderResponsiveTable();

    await waitFor(() =>
      expect(screen.queryByText('Age')).not.toBeInTheDocument(),
    );
    // columns without a dropAt stay visible at any width
    expect(screen.getByText('First Name')).toBeInTheDocument();
    expect(screen.getByText('Health')).toBeInTheDocument();
  });

  test('it hides a droppable column defined with a function accessor when narrow', async () => {
    mockWidth = 400;
    const columns: TableProps['columns'] = [
      { Header: 'First Name', accessor: 'firstName' },
      {
        Header: 'Full Name',
        id: 'fullName',
        accessor: (row) => `${row.firstName} ${row.lastName}`,
        dropAt: 500,
      },
    ];
    render(
      <div>
        <Table status="success" columns={columns} data={data}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );

    await waitFor(() =>
      expect(screen.queryByText('Full Name')).not.toBeInTheDocument(),
    );
    expect(screen.getByText('First Name')).toBeInTheDocument();
  });

  const renderRevealTable = () =>
    render(
      <div>
        <Table
          status="success"
          columns={responsiveColumns}
          data={data}
          revealDroppedColumns
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );

  test('lets the user read a dropped column value from a per-row popover', async () => {
    mockWidth = 400;
    renderRevealTable();

    // Age (dropAt 500) is no longer shown inline at 400px wide...
    await waitFor(() =>
      expect(screen.queryByText('Age')).not.toBeInTheDocument(),
    );

    // ...but each row offers a trigger that reveals it.
    const triggers = await screen.findAllByRole('button', {
      name: /show 1 hidden column/i,
    });
    await userEvent.click(triggers[0]);

    const popover = screen.getByRole('dialog');
    expect(within(popover).getByText('Age')).toBeInTheDocument();
    expect(within(popover).getByText('90')).toBeInTheDocument();
  });

  test('keeps the popover inside the modal dialog the table sits in', async () => {
    mockWidth = 400;
    render(
      <div role="dialog" aria-modal="true" aria-label="Users">
        <Table
          status="success"
          columns={responsiveColumns}
          data={data}
          revealDroppedColumns
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );

    const triggers = await screen.findAllByRole('button', {
      name: /show 1 hidden column/i,
    });
    await userEvent.click(triggers[0]);

    const popover = within(
      screen.getByRole('dialog', { name: 'Users' }),
    ).getByRole('dialog');
    expect(within(popover).getByText('Age')).toBeInTheDocument();
  });

  test('closes the dropped-columns popover on Escape and returns focus to its trigger', async () => {
    mockWidth = 400;
    renderRevealTable();

    const [trigger] = await screen.findAllByRole('button', {
      name: /show 1 hidden column/i,
    });
    await userEvent.click(trigger);
    // The popover takes the focus once open, so Escape has to give it back.
    const popover = screen.getByRole('dialog', { name: 'Hidden columns' });
    await waitFor(() => expect(popover).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  test('does not offer the reveal trigger while every column fits', async () => {
    mockWidth = 1000;
    renderRevealTable();
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /hidden column/i }),
    ).not.toBeInTheDocument();
  });

  test('shows no reveal trigger when the feature is not opted into', async () => {
    mockWidth = 400;
    renderResponsiveTable();

    await waitFor(() =>
      expect(screen.queryByText('Age')).not.toBeInTheDocument(),
    );
    expect(
      screen.queryByRole('button', { name: /hidden column/i }),
    ).not.toBeInTheDocument();
  });

  test('starts offering the reveal trigger when the feature is enabled while a column is already dropped', async () => {
    mockWidth = 400;
    const TogglingTable = () => {
      const [reveal, setReveal] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setReveal(true)}>
            enable reveal
          </button>
          <Table
            status="success"
            columns={responsiveColumns}
            data={data}
            revealDroppedColumns={reveal}
          >
            <Table.SingleSelectableContent
              rowHeight="h40"
              separationLineVariant="backgroundLevel3"
            />
          </Table>
        </div>
      );
    };
    render(<TogglingTable />);

    // Age is dropped, but with the feature still off there is no reveal trigger.
    await waitFor(() =>
      expect(screen.queryByText('Age')).not.toBeInTheDocument(),
    );
    expect(
      screen.queryByRole('button', { name: /hidden column/i }),
    ).not.toBeInTheDocument();

    // Turning the feature on — while the same column stays dropped — reveals it.
    await userEvent.click(
      screen.getByRole('button', { name: /enable reveal/i }),
    );
    expect(
      await screen.findAllByRole('button', { name: /show 1 hidden column/i }),
    ).not.toHaveLength(0);
  });
});

describe('TableV2 row click vs in-cell controls', () => {
  const withButtonColumns: TableProps['columns'] = [
    { Header: 'First Name', accessor: 'firstName' },
    {
      Header: 'Action',
      accessor: 'lastName',
      disableSortBy: true,
      Cell: ({ row }) => (
        <button onClick={() => row.original.onAction()}>
          Detach {row.original.firstName}
        </button>
      ),
    },
  ];

  const renderWithAction = (onRowSelected, onAction) =>
    render(
      <div>
        <Table
          status="success"
          columns={withButtonColumns}
          data={data.map((entry) => ({ ...entry, onAction }))}
          defaultSortingKey={'firstName'}
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
            onRowSelected={onRowSelected}
          />
        </Table>
      </div>,
    );

  it('leaves the row unselected when a button inside a cell is clicked', async () => {
    const onRowSelected = jest.fn();
    const onAction = jest.fn();
    renderWithAction(onRowSelected, onAction);

    await userEvent.click(
      screen.getByRole('button', { name: /Detach Ninette/ }),
    );

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRowSelected).not.toHaveBeenCalled();
  });

  it('still selects the row when the click lands on plain cell content', async () => {
    const onRowSelected = jest.fn();
    const onAction = jest.fn();
    renderWithAction(onRowSelected, onAction);

    await userEvent.click(screen.getByText('Ninette'));

    expect(onRowSelected).toHaveBeenCalledTimes(1);
    expect(onAction).not.toHaveBeenCalled();
  });

  it('leaves the row unselected when a button inside a cell is activated by keyboard', async () => {
    const onRowSelected = jest.fn();
    const onAction = jest.fn();
    renderWithAction(onRowSelected, onAction);

    const button = screen.getByRole('button', { name: /Detach Ninette/ });
    button.focus();
    await userEvent.keyboard('{Enter}');

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRowSelected).not.toHaveBeenCalled();
  });

  it('still selects the row on Enter when the row itself has focus', async () => {
    const onRowSelected = jest.fn();
    const onAction = jest.fn();
    const { getAllByRole } = renderWithAction(onRowSelected, onAction);

    const row = getAllByRole('row')[1];
    row.focus();
    await userEvent.keyboard('{Enter}');

    expect(onRowSelected).toHaveBeenCalledTimes(1);
    expect(onAction).not.toHaveBeenCalled();
  });

  // The guard's upward bound. `closest()` walks to the document unless it is
  // stopped, so one interactive ancestor anywhere above the table matches for
  // every cell and turns row selection off across the whole table. The
  // clickable wrapper is a fixture for that bound -- any of the selector's
  // elements above the row does it -- not a nesting pattern worth copying.
  it('still selects the row when an interactive ancestor sits above the table', async () => {
    const onRowSelected = jest.fn();
    render(
      <div role="button" tabIndex={0}>
        <Table status="success" columns={columns} data={data}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
            onRowSelected={onRowSelected}
          />
        </Table>
      </div>,
    );

    await userEvent.click(screen.getByText('Ninette'));

    expect(onRowSelected).toHaveBeenCalledTimes(1);
  });

  // The guard's downward bound. A portal leaves the row in the DOM but still
  // bubbles to it through the React tree, so text in an overlay opened from a
  // cell -- the revealDroppedColumns panel, a Select menu -- reached this
  // handler with nothing interactive between it and the row, and selected the
  // row behind the overlay the user was reading.
  it('leaves the row unselected when the click lands in an overlay portalled out of a cell', async () => {
    const onRowSelected = jest.fn();
    const portalColumns: TableProps['columns'] = [
      { Header: 'First Name', accessor: 'firstName' },
      {
        Header: 'Overlay',
        accessor: 'lastName',
        disableSortBy: true,
        Cell: ({ row }) =>
          createPortal(
            <span>{`overlay-${row.original.firstName}`}</span>,
            document.body,
          ),
      },
    ];

    render(
      <div>
        <Table status="success" columns={portalColumns} data={data}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
            onRowSelected={onRowSelected}
          />
        </Table>
      </div>,
    );

    await userEvent.click(screen.getByText('overlay-Ninette'));

    expect(onRowSelected).not.toHaveBeenCalled();
  });
});

describe('TableV2 row selectability', () => {
  const columns: TableProps['columns'] = [
    { Header: 'First Name', accessor: 'firstName' },
    { Header: 'Last Name', accessor: 'lastName' },
  ];

  const renderTable = (onRowSelected?: (row: unknown) => void) => (
    <Table
      status="success"
      columns={columns}
      data={data}
      defaultSortingKey={'firstName'}
    >
      <Table.SingleSelectableContent
        rowHeight="h40"
        separationLineVariant="backgroundLevel3"
        onRowSelected={onRowSelected}
      />
    </Table>
  );

  it('stops offering rows to the keyboard once they are no longer selectable', () => {
    const { rerender, getAllByRole } = render(renderTable(jest.fn()));

    // [0] is the header row.
    expect(getAllByRole('row')[1]).toHaveAttribute('tabindex', '0');

    // Nothing else about the table changes, which is the point: the row
    // renderer is memoized, so a value it reads has to be a dependency of that
    // memo or the rows keep the affordance after it stops being true.
    rerender(renderTable(undefined));

    expect(getAllByRole('row')[1]).not.toHaveAttribute('tabindex');
  });

  it('offers rows to the keyboard once they become selectable', () => {
    const { rerender, getAllByRole } = render(renderTable(undefined));

    expect(getAllByRole('row')[1]).not.toHaveAttribute('tabindex');

    rerender(renderTable(jest.fn()));

    expect(getAllByRole('row')[1]).toHaveAttribute('tabindex', '0');
  });
});

describe('TableV2 truncated header labels', () => {
  // jsdom has no layout, so the label's widths have to be forced. The tooltip
  // is only offered once the label really is cut off — a tooltip repeating a
  // header that reads fine is noise, and this is the difference between them.
  const stubLabelWidths = (scrollWidth: number, clientWidth: number) => {
    jest
      .spyOn(window.HTMLSpanElement.prototype, 'scrollWidth', 'get')
      .mockReturnValue(scrollWidth);
    jest
      .spyOn(window.HTMLSpanElement.prototype, 'clientWidth', 'get')
      .mockReturnValue(clientWidth);
  };

  afterEach(() => jest.restoreAllMocks());

  const renderTable = (cols = columns) =>
    render(
      <div>
        <Table
          status="success"
          columns={cols}
          data={data}
          defaultSortingKey={'firstName'}
        >
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      </div>,
    );

  it('offers the full label in a tooltip when the header is ellipsized', async () => {
    stubLabelWidths(400, 80);
    renderTable();
    const label = await screen.findByText('First Name');

    await userEvent.hover(label);

    await waitFor(() =>
      expect(
        document.querySelector('.sc-tooltip-overlay-text'),
      ).toHaveTextContent('First Name'),
    );
  });

  it('offers no tooltip when the header fits', async () => {
    stubLabelWidths(80, 80);
    renderTable();
    const label = await screen.findByText('First Name');

    await userEvent.hover(label);

    await waitFor(() => screen.getAllByRole('columnheader'));
    expect(
      document.querySelector('.sc-tooltip-overlay-text'),
    ).not.toBeInTheDocument();
  });

  it('offers no tooltip when the header is not a string', async () => {
    stubLabelWidths(400, 80);
    renderTable([
      { Header: <span>Rendered</span>, accessor: 'firstName' },
      ...columns.slice(1),
    ]);
    const label = await screen.findByText('Rendered');

    await userEvent.hover(label);

    await waitFor(() => screen.getAllByRole('columnheader'));
    expect(
      document.querySelector('.sc-tooltip-overlay-text'),
    ).not.toBeInTheDocument();
  });
});

describe('TableV2', () => {
  describe('status', () => {
    let warnSpy: jest.SpyInstance;

    beforeEach(() => {
      warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
      warnSpy.mockRestore();
    });

    const renderStatusTable = (props: Record<string, unknown>) =>
      render(
        <Table columns={columns} data={data} {...(props as any)}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>,
      );

    it('shows "No results found" when a global filter matches nothing with status success', async () => {
      renderStatusTable({ status: 'success', globalFilter: 'zzzzzz' });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(/no results found/i)).toBeInTheDocument();
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });

    it('shows "No results found" when a global filter matches nothing with an unknown status', async () => {
      renderStatusTable({ status: 'ok', globalFilter: 'zzzzzz' });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(/no results found/i)).toBeInTheDocument();
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('ok'));
    });

    it('shows the loader when status is loading and data is empty', async () => {
      renderStatusTable({ status: 'loading', data: [] });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(/loading/i)).toBeInTheDocument();
      expect(screen.queryByText(/no results found/i)).not.toBeInTheDocument();
    });

    it('shows "No results found" when status is success and data is empty', async () => {
      renderStatusTable({ status: 'success', data: [] });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(/no results found/i)).toBeInTheDocument();
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
      expect(warnSpy).not.toHaveBeenCalled();
    });

    it('keeps status and the fetch state props apart at the type level', () => {
      const mixed = () => (
        // @ts-expect-error status cannot be combined with loading
        <Table columns={columns} data={data} status="success" loading>
          <></>
        </Table>
      );
      const undefinedDataWithStatus = () => (
        // @ts-expect-error status needs data to be an array
        <Table columns={columns} data={undefined} status="success">
          <></>
        </Table>
      );
      const withoutStatus = () => (
        <Table columns={columns} data={undefined}>
          <></>
        </Table>
      );
      expect([mixed, undefinedDataWithStatus, withoutStatus]).toHaveLength(3);
    });

    it('shows the error message and names the value when status is unknown and data is empty', async () => {
      renderStatusTable({ status: 'pending', data: [] });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(/an error occurred/i)).toBeInTheDocument();
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('pending'));
    });

    it('renders rows and names the value when status is unknown and data is not empty', async () => {
      renderStatusTable({ status: 'ok' });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getAllByRole('row').length).toBe(data.length + 1);
      expect(screen.queryByText(/an error occurred/i)).not.toBeInTheDocument();
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('ok'));
    });

    it('warns once per invalid value rather than on every render', async () => {
      const tableWithStatus = (status: unknown) => (
        <Table columns={columns} data={[]} {...({ status } as any)}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          />
        </Table>
      );
      const { rerender } = render(tableWithStatus('pending'));
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
      rerender(tableWithStatus('pending'));
      rerender(tableWithStatus('pending'));

      expect(warnSpy).toHaveBeenCalledTimes(1);
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('pending'));

      rerender(tableWithStatus('ok'));

      expect(warnSpy).toHaveBeenCalledTimes(2);
      expect(warnSpy).toHaveBeenLastCalledWith(expect.stringContaining('ok'));

      rerender(tableWithStatus('success'));

      expect(warnSpy).toHaveBeenCalledTimes(2);
    });

    it('shows neither the loader nor "No results" when status is idle', async () => {
      renderStatusTable({ status: 'idle', data: [] });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText('First Name')).toBeInTheDocument();
      expect(screen.getAllByRole('row')).toHaveLength(1);
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/no results found/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/an error occurred/i)).not.toBeInTheDocument();
    });

    it('hides rows without showing the loader when status is idle with data', async () => {
      renderStatusTable({ status: 'idle' });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(
        screen.queryByText(data[0].firstName as string),
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });

    it('shows the loader and hides rows when status is loading with data', async () => {
      renderStatusTable({ status: 'loading' });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(/loading/i)).toBeInTheDocument();
      expect(
        screen.queryByText(data[0].firstName as string),
      ).not.toBeInTheDocument();
    });

    const renderWithEmptyStateRenderFunction = (status: string) =>
      render(
        <Table columns={columns} data={[]} {...({ status } as any)}>
          <Table.SingleSelectableContent
            rowHeight="h40"
            separationLineVariant="backgroundLevel3"
          >
            {(rows) => (
              <div data-testid="render-function-output">
                {rows}
                <span>Nothing attached</span>
              </div>
            )}
          </Table.SingleSelectableContent>
        </Table>,
      );

    it.each([
      ['loading', /loading/i],
      ['error', /an error occurred/i],
      ['pending', /an error occurred/i],
    ])('shows the %s placeholder without calling the children render function', async (status, placeholder) => {
      renderWithEmptyStateRenderFunction(status);
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.getByText(placeholder)).toBeInTheDocument();
      expect(screen.queryByText('Nothing attached')).not.toBeInTheDocument();
    });

    it('keeps the idle body out of the children render function', async () => {
      renderWithEmptyStateRenderFunction('idle');
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.queryByText('Nothing attached')).not.toBeInTheDocument();
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });

    it('passes the no-results message through the children render function', async () => {
      renderWithEmptyStateRenderFunction('success');
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      const output = screen.getByTestId('render-function-output');
      expect(within(output).getByText(/no results found/i)).toBeInTheDocument();
      expect(within(output).getByText('Nothing attached')).toBeInTheDocument();
    });

    it.each([
      'idle',
      'loading',
      'error',
      'success',
    ])('does not warn when status is %s', async (status) => {
      renderStatusTable({ status });
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(warnSpy).not.toHaveBeenCalled();
    });
  });

  describe('fetch state props', () => {
    const entityName = { en: { singular: 'volume', plural: 'volumes' } };
    const failure = new Error('Request failed');

    type FetchProps = {
      data: Record<string, unknown>[] | undefined;
      loading?: boolean;
      error?: unknown;
      globalFilter?: string;
    };

    const tableWith = (
      props: FetchProps,
      children?: (rows: JSX.Element) => JSX.Element,
    ) => (
      <Table columns={columns} entityName={entityName} {...props}>
        <Table.SingleSelectableContent
          rowHeight="h40"
          separationLineVariant="backgroundLevel3"
        >
          {children}
        </Table.SingleSelectableContent>
      </Table>
    );

    const renderWith = async (props: FetchProps) => {
      const result = render(tableWith(props));
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
      return result;
    };

    it('shows the loader while no result has arrived, even without loading', async () => {
      await renderWith({ data: undefined });

      expect(screen.getByText(/loading volumes/i)).toBeInTheDocument();
      expect(screen.queryByText(/no volumes found/i)).not.toBeInTheDocument();
    });

    it('shows neither the loader nor "No results" when nothing is requested', async () => {
      await renderWith({ data: undefined, loading: false });

      expect(screen.getByText('First Name')).toBeInTheDocument();
      expect(screen.getAllByRole('row')).toHaveLength(1);
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/no volumes found/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    });

    it('shows the error when the first request fails', async () => {
      await renderWith({ data: undefined, loading: false, error: failure });

      expect(
        screen.getByText(/an error occurred while loading the volumes/i),
      ).toBeInTheDocument();
    });

    it('shows the loader for an empty array during the first request', async () => {
      await renderWith({ data: [], loading: true });

      expect(screen.getByText(/loading volumes/i)).toBeInTheDocument();
      expect(screen.queryByText(/no volumes found/i)).not.toBeInTheDocument();
    });

    it('shows "No results" for an empty result', async () => {
      await renderWith({ data: [] });

      expect(screen.getByText(/no volumes found/i)).toBeInTheDocument();
    });

    it('keeps "No results" while an empty result refreshes', async () => {
      const { rerender } = await renderWith({ data: [], loading: true });
      rerender(tableWith({ data: [], loading: false }));
      rerender(tableWith({ data: [], loading: true }));

      expect(screen.getByText(/no volumes found/i)).toBeInTheDocument();
      expect(screen.queryByText(/loading volumes/i)).not.toBeInTheDocument();
    });

    it('shows the loader when a query that mounted disabled turns on with an empty array', async () => {
      const { rerender } = await renderWith({ data: [], loading: false });
      rerender(tableWith({ data: [], loading: true }));

      expect(screen.getByText(/loading volumes/i)).toBeInTheDocument();
      expect(screen.queryByText(/no volumes found/i)).not.toBeInTheDocument();
    });

    it('shows the loader when a new query key hands over undefined data', async () => {
      const { rerender } = await renderWith({ data, loading: false });
      rerender(tableWith({ data: undefined, loading: true }));

      expect(screen.getByText(/loading volumes/i)).toBeInTheDocument();
      expect(screen.queryAllByRole('row')).toHaveLength(1);
    });

    it('keeps the rows while they refresh', async () => {
      await renderWith({ data, loading: true });

      expect(screen.getAllByRole('row').length).toBe(data.length + 1);
      expect(screen.queryByText(/loading volumes/i)).not.toBeInTheDocument();
    });

    it('replaces the rows with the error when a refresh fails', async () => {
      await renderWith({ data, error: failure });

      expect(
        screen.getByText(/an error occurred while loading the volumes/i),
      ).toBeInTheDocument();
      expect(
        screen.queryByText(data[0].firstName as string),
      ).not.toBeInTheDocument();
    });

    it('shows "No results" when the filters hide every row', async () => {
      await renderWith({ data, globalFilter: 'zzzzzz' });

      expect(screen.getByText(/no volumes found/i)).toBeInTheDocument();
    });

    it('does not warn without a status', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      await renderWith({ data: undefined });

      expect(warnSpy).not.toHaveBeenCalled();
      warnSpy.mockRestore();
    });

    const renderFunction = (rows: JSX.Element) => (
      <div data-testid="render-function-output">
        {rows}
        <span>Nothing attached</span>
      </div>
    );

    it.each([
      ['loader', { data: undefined }],
      ['empty body', { data: undefined, loading: false }],
      ['error', { data: undefined, loading: false, error: failure }],
    ])('keeps the %s out of the children render function', async (_, props: FetchProps) => {
      render(tableWith(props, renderFunction));
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      expect(screen.queryByText('Nothing attached')).not.toBeInTheDocument();
    });

    it('passes the no-results message through the children render function', async () => {
      render(tableWith({ data: [] }, renderFunction));
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      const output = screen.getByTestId('render-function-output');
      expect(within(output).getByText(/no volumes found/i)).toBeInTheDocument();
    });
  });
});

describe('TableV2 auto-scroll to the selected row', () => {
  const rowColumns: TableProps['columns'] = [
    { Header: 'First Name', accessor: 'firstName' },
    { Header: 'Last Name', accessor: 'lastName' },
  ];

  const buildRows = (count: number) =>
    Array.from({ length: count }, (_, index) => ({
      firstName: `Person ${index}`,
      lastName: 'Doe',
    }));

  const noop = () => {};

  const renderTable = ({
    rows,
    selectedId,
    autoScrollToSelected = true,
    onRowSelected = noop,
    getRowId,
  }: {
    rows: ReturnType<typeof buildRows>;
    selectedId?: string;
    autoScrollToSelected?: boolean;
    onRowSelected?: (row: unknown) => void;
    getRowId?: (row: { firstName: string }) => string;
  }) => (
    <div>
      <Table
        status="success"
        columns={rowColumns}
        data={rows}
        getRowId={getRowId as TableProps['getRowId']}
      >
        <Table.SingleSelectableContent
          rowHeight="h40"
          separationLineVariant="backgroundLevel3"
          selectedId={selectedId}
          onRowSelected={onRowSelected}
          autoScrollToSelected={autoScrollToSelected}
        />
      </Table>
    </div>
  );

  const advance = (ms: number) => act(() => jest.advanceTimersByTime(ms));

  let scrollToItem: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    scrollToItem = jest.spyOn(FixedSizeList.prototype, 'scrollToItem');
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
    mockDeferAutoSizerChildren = false;
  });

  it('scrolls to the selected row when the list mounts after the table', async () => {
    mockDeferAutoSizerChildren = true;
    render(renderTable({ rows: buildRows(100), selectedId: '80' }));

    await advance(100);

    expect(scrollToItem).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Person 80')).toBeInTheDocument();
  });

  it('aligns the initial scroll so that it moves the view only as far as needed', async () => {
    render(renderTable({ rows: buildRows(100), selectedId: '80' }));

    await advance(100);

    expect(scrollToItem).toHaveBeenCalledTimes(1);
    expect(scrollToItem).toHaveBeenCalledWith(80, 'smart');
  });

  it('does not scroll again when the data is refreshed or extended', async () => {
    const { rerender } = render(
      renderTable({ rows: buildRows(100), selectedId: '80' }),
    );
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);

    rerender(renderTable({ rows: buildRows(100), selectedId: '80' }));
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);

    rerender(renderTable({ rows: buildRows(150), selectedId: '80' }));
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);
  });

  it('follows the selected row when a re-sort moves it to another position', async () => {
    const rows = buildRows(100).map((row, index) => ({
      ...row,
      lastName: `Surname ${String(99 - index).padStart(2, '0')}`,
    }));
    const getRowId = (row: { firstName: string }) => row.firstName;
    render(renderTable({ rows, selectedId: 'Person 80', getRowId }));
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);
    expect(scrollToItem).toHaveBeenLastCalledWith(80, 'smart');

    userEvent.click(screen.getByRole('columnheader', { name: /last name/i }));
    await advance(100);

    const sortedIndex = [...rows]
      .sort((a, b) => a.lastName.localeCompare(b.lastName))
      .findIndex((row) => row.firstName === 'Person 80');
    expect(sortedIndex).not.toBe(80);
    expect(scrollToItem).toHaveBeenCalledTimes(2);
    expect(scrollToItem).toHaveBeenLastCalledWith(sortedIndex, 'smart');
  });

  it('does not scroll again when a row is inserted above the selection', async () => {
    const rows = buildRows(100);
    const getRowId = (row: { firstName: string }) => row.firstName;
    const { rerender } = render(
      renderTable({ rows, selectedId: 'Person 80', getRowId }),
    );
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);

    rerender(
      renderTable({
        rows: [{ firstName: 'Newest', lastName: 'Doe' }, ...rows],
        selectedId: 'Person 80',
        getRowId,
      }),
    );
    await advance(100);

    expect(scrollToItem).toHaveBeenCalledTimes(1);
  });

  it('does not scroll again when the parent re-renders', async () => {
    const Parent = () => {
      const [, setCount] = useState(0);
      return (
        <>
          <button onClick={() => setCount((count) => count + 1)}>
            re-render
          </button>
          {renderTable({ rows: buildRows(100), selectedId: '80' })}
        </>
      );
    };
    render(<Parent />);
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);

    userEvent.click(screen.getByRole('button', { name: 're-render' }));
    await advance(100);

    expect(scrollToItem).toHaveBeenCalledTimes(1);
  });

  it('keeps the view in place when a visible row is clicked', async () => {
    const rows = buildRows(100);
    const Controlled = () => {
      const [selectedId, setSelectedId] = useState('80');
      return renderTable({
        rows,
        selectedId,
        onRowSelected: (row) => setSelectedId((row as { id: string }).id),
      });
    };
    render(<Controlled />);
    await advance(100);

    userEvent.click(screen.getByText('Person 75'));
    await advance(100);

    expect(screen.getByText('Person 35')).toBeInTheDocument();
    expect(screen.getByText('Person 75')).toBeInTheDocument();
  });

  it('follows a selection set from outside to an off-screen row', async () => {
    const rows = buildRows(100);
    const { rerender } = render(renderTable({ rows, selectedId: '80' }));
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);

    rerender(renderTable({ rows, selectedId: '95' }));
    await advance(100);

    expect(scrollToItem).toHaveBeenCalledTimes(2);
    expect(screen.getByText('Person 95')).toBeInTheDocument();
  });

  it('scrolls again when auto-scroll is turned off and back on', async () => {
    const rows = buildRows(100);
    const { rerender } = render(renderTable({ rows, selectedId: '80' }));
    await advance(100);
    expect(scrollToItem).toHaveBeenCalledTimes(1);

    rerender(
      renderTable({ rows, selectedId: '80', autoScrollToSelected: false }),
    );
    await advance(100);
    rerender(renderTable({ rows, selectedId: '80' }));
    await advance(100);

    expect(scrollToItem).toHaveBeenCalledTimes(2);
  });
});
