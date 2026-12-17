import { memo, useEffect, useMemo, useRef } from 'react';
import { areEqual, FixedSizeList, ListChildComponentProps } from 'react-window';
import { Row } from 'react-table';
import { useTableContext } from './Tablev2.component';
import {
  HeadRow,
  TableRow,
  TableBody,
  TableHeader,
  SortCaret,
  HeaderContent,
} from './Tablestyle';
import {
  TableHeightKeyType,
  TableLocalType,
  TableVariantType,
} from './TableUtils';
import {
  bodyCellStyle,
  shouldIgnoreRowEvent,
  TableRows,
  TruncatableHeaderLabel,
  useTableBodyHeight,
  useTableScrollbar,
} from './TableCommon';
import useSyncedScroll from './useSyncedScroll';
import { Loader } from '../loader/Loader.component';
import { Box } from '../box/Box';
import { spacing } from '../../spacing';

export type SingleSelectableContentProps<
  DATA_ROW extends Record<string, unknown> = Record<string, unknown>,
> = {
  rowHeight: TableHeightKeyType;
  separationLineVariant: TableVariantType;

  onRowSelected?: (row: Row<DATA_ROW>) => void;
  selectedId?: string;
  locale?: TableLocalType;
  customItemKey?: (index: number, data: DATA_ROW) => string;
  hasScrollbar?: boolean;
  isLoadingMoreItems?: boolean;
  children?: (rows: JSX.Element) => JSX.Element;
  autoScrollToSelected?: boolean;
};

export function SingleSelectableContent<
  DATA_ROW extends Record<string, unknown> = Record<string, unknown>,
>({
  rowHeight = 'h40',
  separationLineVariant = 'backgroundLevel3',

  locale = 'en',
  selectedId,
  isLoadingMoreItems,
  onRowSelected,
  customItemKey,
  children,
  autoScrollToSelected = false,
}: SingleSelectableContentProps<DATA_ROW>) {
  if (selectedId && !onRowSelected) {
    console.error('Please specify the onRowSelected function.');
  }

  const { headerRef } = useSyncedScroll<DATA_ROW>();
  const { hasScrollbar } = useTableScrollbar();
  const listRef = useRef<FixedSizeList<Row<DATA_ROW>[]>>(null);
  const { headerGroups, prepareRow, rows, setRowHeight, sortBy } =
    useTableContext<DATA_ROW>();
  const bodyHeight = useTableBodyHeight(rowHeight);

  useEffect(() => {
    setRowHeight(rowHeight);
  }, [rowHeight, setRowHeight]);

  const sortSignature = useMemo(
    () =>
      sortBy.map(({ id, desc }) => `${id}:${desc ? 'desc' : 'asc'}`).join(','),
    [sortBy],
  );

  /**
   * Last selectedId and sort order that were actually scrolled to. Rows inserted or removed above
   * the selection (a refetch, an appended page, a newest-first list refreshing) shift its index
   * without the user asking for anything, so the index is not part of the key; only a change of
   * sort order re-opens the scroll.
   */
  const autoScrolledRef = useRef<{ id: string; sort: string } | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!autoScrollToSelected) {
      autoScrolledRef.current = undefined;
      return;
    }
    if (!selectedId) return;

    const handled = autoScrolledRef.current;
    if (handled && handled.id === selectedId && handled.sort === sortSignature)
      return;

    const selectedIndex = rows.findIndex((row) => row.id === selectedId);
    if (selectedIndex < 0) return;

    const timer = setTimeout(() => {
      if (!listRef.current) return;
      listRef.current.scrollToItem(selectedIndex, 'smart');
      autoScrolledRef.current = { id: selectedId, sort: sortSignature };
    }, 100);

    return () => clearTimeout(timer);
  }, [autoScrollToSelected, selectedId, rows, sortSignature]);

  /**
   * `prepareRow` and `onRowSelected` change identity on every render. We read them through refs
   * so the row renderer below can keep a stable identity (see RenderRow).
   */
  const prepareRowRef = useRef(prepareRow);
  prepareRowRef.current = prepareRow;
  const onRowSelectedRef = useRef(onRowSelected);
  onRowSelectedRef.current = onRowSelected;

  /**
   * Rendered output -- tabIndex and the hover affordance -- not something only a
   * handler reads, so a plain value and a memo dependency rather than the ref above.
   * The ref reads fresh today only because react-window never bails out of the memo,
   * which is not a guarantee this component makes.
   */
  const isSelectable = Boolean(onRowSelected);

  /**
   * RenderRow MUST keep a stable identity across re-renders. It used to be redefined inline on
   * every render, so react-window saw a new component type each time and remounted (not just
   * re-rendered) every row — and therefore every cell — whenever the table re-rendered for any
   * reason. That made async cell content reload and flash. We now read the row from react-window's
   * `data` (itemData) prop and the volatile callbacks from refs, so the component only needs to be
   * recreated when something that affects the rendered output (selectedId / separationLineVariant)
   * actually changes.
   */
  const RenderRow = useMemo(
    () =>
      memo(
        ({ index, style, data }: ListChildComponentProps<Row<DATA_ROW>[]>) => {
          const row = data[index];
          prepareRowRef.current(row);
          const { key: rowKey, ...baseRowProps } = row.getRowProps({
            /**
             * Note: We need to pass the style property to the row component.
             * Otherwise when we scroll down, the next rows are flashing
             * because they are re-rendered in loop.
             */
            style: { ...style },
          });

          let rowProps = baseRowProps;
          rowProps = {
            ...rowProps,
            ...{
              onClick: (event) => {
                if (shouldIgnoreRowEvent(event)) return;
                const onRowSelected = onRowSelectedRef.current;
                if (onRowSelected) return onRowSelected(row);
              },
              tabIndex: isSelectable ? 0 : undefined,
              onKeyDown: (event) => {
                // `keydown` bubbles, so without the same guard Enter or Space on
                // a focused in-cell control selects the row *and* preventDefault()s
                // the control's own activation.
                if (shouldIgnoreRowEvent(event)) return;
                const onRowSelected = onRowSelectedRef.current;
                if (
                  onRowSelected &&
                  (event.key === ' ' ||
                    event.key === 'Enter' ||
                    event.key === 'Spacebar')
                ) {
                  event.preventDefault();
                  onRowSelected(row);
                }
              },
            },
          };

          return (
            <TableRow
              key={rowKey}
              {...rowProps}
              $isSelected={selectedId === row.id}
              aria-selected={selectedId === row.id ? 'true' : 'false'}
              $separationLineVariant={separationLineVariant}
              $selectable={isSelectable}
              className="tr"
            >
              {row.cells.map((cell) => {
                const { key: cellKey, ...cellProps } = cell.getCellProps({
                  style: bodyCellStyle(cell.column.cellStyle),
                  role: 'gridcell',
                });

                return (
                  <div key={cellKey} {...cellProps} className="td">
                    {cell.render('Cell')}
                  </div>
                );
              })}
            </TableRow>
          );
        },
        areEqual,
      ),
    [selectedId, separationLineVariant, isSelectable],
  );

  return (
    <>
      <div className="thead" role="rowgroup">
        {headerGroups.map((headerGroup) => {
          const { key: headerGroupKey, ...headerGroupProps } =
            headerGroup.getHeaderGroupProps();
          return (
            <HeadRow
              key={headerGroupKey}
              {...headerGroupProps}
              ref={headerRef}
              $separationLineVariant={separationLineVariant}
              $rowHeight={rowHeight}
              $hasScrollBar={hasScrollbar}
              style={{ overflow: 'hidden' }}
            >
              {headerGroup.headers.map((column) => {
                const { key: headerKey, ...headerStyleProps } =
                  column.getHeaderProps(
                    Object.assign(column.getSortByToggleProps(), {
                      style: { ...column.cellStyle, position: 'relative' },
                    }),
                  );
                return (
                  <TableHeader
                    key={headerKey}
                    {...headerStyleProps}
                    role="columnheader"
                    tabIndex={!column.disableSortBy ? 0 : undefined}
                    onKeyDown={(event) => {
                      if (
                        !column.disableSortBy &&
                        (event.key === ' ' ||
                          event.key === 'Enter' ||
                          event.key === 'Spacebar')
                      ) {
                        event.preventDefault();
                        // @ts-expect-error - getSortByToggleProps is joined to getHeaderProps
                        headerStyleProps.onClick(event);
                      }
                    }}
                  >
                    <HeaderContent
                      $align={column.cellStyle?.textAlign}
                      $sortable={!column.disableSortBy}
                    >
                      <TruncatableHeaderLabel header={column.Header}>
                        {column.render('Header')}
                      </TruncatableHeaderLabel>
                      <SortCaret column={column} />
                    </HeaderContent>
                  </TableHeader>
                );
              })}
            </HeadRow>
          );
        })}
      </div>
      <TableBody role="rowgroup" className="tbody" $ownHeight={bodyHeight}>
        <TableRows
          locale={locale}
          children={children}
          customItemKey={customItemKey}
          RenderRow={RenderRow}
          listRef={listRef}
        />
      </TableBody>
      {isLoadingMoreItems && (
        <Box
          display="flex"
          justifyContent="center"
          marginTop={spacing.r16}
          marginBottom={spacing.r16}
        >
          <Loader size="large" />
        </Box>
      )}
    </>
  );
}
