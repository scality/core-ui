import { render, screen, waitFor } from '@testing-library/react';
import { Table, type TableProps } from './Tablev2.component';

jest.mock('./TableUtils', () => ({
  ...jest.requireActual('./TableUtils'),
  // convertRemToPixels reads getComputedStyle(document.documentElement), which
  // jsdom does not provide.
  convertRemToPixels: () => 12,
}));

jest.mock('react-virtualized-auto-sizer', () => {
  return ({ children }) => children({ height: 600, width: 600 });
});

const columns: TableProps['columns'] = [
  { Header: 'First Name', accessor: 'firstName' },
  { Header: 'Last Name', accessor: 'lastName' },
];

const data = [
  { firstName: 'Sotiria', lastName: 'Agathangelou' },
  { firstName: 'Yohann', lastName: 'Fernandes' },
];

const renderTableWithSearch = (
  status: TableProps['status'],
  rows = data,
  totalCount?: number,
) =>
  render(
    <Table
      status={status}
      columns={columns}
      data={rows}
      entityName={{ en: { singular: 'volume', plural: 'volumes' } }}
    >
      <Table.Search
        onChange={() => undefined}
        value=""
        totalCount={totalCount}
      />
      <Table.SingleSelectableContent
        rowHeight="h40"
        separationLineVariant="backgroundLevel3"
      />
    </Table>,
  );

describe('TableSearch', () => {
  describe('the total count', () => {
    it('is not shown while the rows are loading', async () => {
      renderTableWithSearch('loading');

      await waitFor(() =>
        expect(screen.getByPlaceholderText('Search')).toBeInTheDocument(),
      );
      expect(screen.queryByText(/Total/)).not.toBeInTheDocument();
      expect(screen.queryByText(/^\d+ volumes?$/)).not.toBeInTheDocument();
    });

    it('is not shown before the fetch has started', async () => {
      renderTableWithSearch('idle');

      await waitFor(() =>
        expect(screen.getByPlaceholderText('Search')).toBeInTheDocument(),
      );
      expect(screen.queryByText(/Total/)).not.toBeInTheDocument();
    });

    it('is not shown when the fetch failed', async () => {
      renderTableWithSearch('error');

      await waitFor(() =>
        expect(screen.getByPlaceholderText('Search')).toBeInTheDocument(),
      );
      expect(screen.queryByText(/Total/)).not.toBeInTheDocument();
    });

    it('counts the rows once they have loaded', async () => {
      renderTableWithSearch('success');

      expect(await screen.findByText(/Total/)).toBeInTheDocument();
      expect(screen.getByText('2 volumes')).toBeInTheDocument();
    });

    it('says zero once an empty result has loaded', async () => {
      renderTableWithSearch('success', []);

      expect(await screen.findByText(/Total/)).toBeInTheDocument();
      expect(screen.getByText('0 volume')).toBeInTheDocument();
    });

    it('says zero when the caller gives a total of zero', async () => {
      renderTableWithSearch('success', data, 0);

      expect(await screen.findByText(/Total/)).toBeInTheDocument();
      expect(screen.getByText('0 volume')).toBeInTheDocument();
    });
  });
});
