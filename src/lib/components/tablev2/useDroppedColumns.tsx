import type { Hooks, Row } from 'react-table';
import styled from 'styled-components';
import { spacing } from '../../spacing';
import { fontFamily } from '../../style/theme';
import { getThemePropSelector } from '../../utils';
import { Icon } from '../icon/Icon.component';
import { PopoverBase } from '../popover/Popover.component';
import { Text } from '../text/Text.component';
import { useTableContext } from './Tablev2.component';

/**
 * Id of the synthetic trailing column injected by {@link useDroppedColumns}. It
 * starts hidden (listed in the table's `initialState.hiddenColumns`) and is
 * revealed by the responsive effect only while at least one `dropAt` column is
 * currently dropped and `revealDroppedColumns` is enabled.
 */
export const DROPPED_COLUMNS_COLUMN_ID = 'droppedColumns';

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
`;

const TriggerButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.r4};
  height: 100%;
  padding: 0 ${spacing.r8};
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: ${fontFamily};
  color: ${getThemePropSelector('textPrimary')};
  &:hover {
    background-color: ${getThemePropSelector('highlight')};
  }
`;

const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.r16};
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.r2};
`;

const DroppedColumnsCell = ({ row }: { row: Row<object> }) => {
  const { droppedColumnIds } = useTableContext();

  // react-table keeps hidden columns' cells on `row.allCells`, so the dropped
  // values stay reachable here even though they are not rendered inline.
  const dropped = row.allCells.filter((cell) =>
    droppedColumnIds.has(cell.column.id),
  );

  if (dropped.length === 0) {
    return null;
  }

  const name = `Show ${dropped.length} hidden ${
    dropped.length > 1 ? 'columns' : 'column'
  }`;

  return (
    <Container>
      <PopoverBase
        label="Hidden columns"
        placement="bottom-end"
        renderTrigger={({ ref, getReferenceProps }) => (
          <TriggerButton
            type="button"
            ref={ref}
            aria-label={name}
            {...getReferenceProps()}
          >
            <span>{`+${dropped.length}`}</span>
            <Icon name="Chevron-down" />
          </TriggerButton>
        )}
      >
        <Fields>
          {dropped.map((cell) => (
            <Field key={cell.column.id}>
              <Text variant="Small" color="textSecondary">
                {cell.column.render('Header')}
              </Text>
              <Text>{cell.render('Cell')}</Text>
            </Field>
          ))}
        </Fields>
      </PopoverBase>
    </Container>
  );
};

/**
 * Appends a trailing column whose per-row trigger opens a popover listing the
 * `Header: value` pairs of any column currently dropped for responsiveness, so
 * the data stays reachable on narrow viewports. Mirrors {@link useCheckbox}:
 * the column is injected through `hooks.visibleColumns` and its visibility is
 * driven by the table's existing responsive effect via `setHiddenColumns`.
 */
export const useDroppedColumns = (hooks: Hooks<object>) => {
  hooks.visibleColumns.push((columns, { instance }) =>
    instance.revealDroppedColumns
      ? [
          ...columns,
          {
            id: DROPPED_COLUMNS_COLUMN_ID,
            Header: () => null,
            Cell: DroppedColumnsCell,
            disableSortBy: true,
            /* `flex`, not `width`: cells are reset to `min-width: 0`, so a bare width
               stays shrinkable and an overflowing row squeezes this cell to zero. */
            cellStyle: { flex: '0 0 60px', justifyContent: 'center' },
          },
        ]
      : columns,
  );
  // Re-run the visibleColumns memo when the feature is toggled at runtime, so
  // the synthetic column is added or removed accordingly.
  hooks.visibleColumnsDeps.push((deps, { instance }) => [
    ...deps,
    instance.revealDroppedColumns,
  ]);
};

useDroppedColumns.pluginName = 'useDroppedColumns';
