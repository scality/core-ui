import {
  Children,
  createContext,
  FormEvent,
  FormHTMLAttributes,
  forwardRef,
  isValidElement,
  ReactElement,
  ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
} from 'react';
import styled, { css } from 'styled-components';
import { spacing, Stack, Wrap } from '../../spacing';
import { Icon, IconName } from '../icon/Icon.component';
import {
  helpIconReserve,
  IconHelp,
  LabelHelpIcon,
  trimLabelEnd,
} from '../iconhelper/IconHelper';
import { ScrollbarWrapper } from '../scrollbarwrapper/ScrollbarWrapper.component';
import { HelperText, Text } from '../text/Text.component';
import { PAGE_FORM_WIDTH } from './Form.constants';
import { useCurrentRoutePattern } from '../routes/Routes.component';
import { emitUIEvent, isPromiseLike } from '../../telemetry';

const DESCRIPTION_PREFIX = 'describe-';
const LABEL_PREFIX = 'label-';
const maxWidthTooltip = { maxWidth: '20rem' };

type FormProps = Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'noValidate' | 'formNoValidate'
> & {
  children: ReactNode | ReactNode[];
  requireMode?: 'all' | 'partial';
  leftActions?: ReactNode;
  rightActions?: ReactNode;
  banner?: ReactNode;
  /**
   * Makes contained fields fluid: their `size`-derived width becomes a preferred
   * width that shrinks to fit the column (capped at `max-width: 100%`) instead of
   * overflowing. It also lays each `FormSection` out as a two-column grid that
   * auto-flips to a stacked single column on narrow widths — there is no
   * breakpoint prop; the flip point is derived from the layout (see below).
   * Note: `Input`, `PasswordInput`, `Select` and `SearchInput` honor the fluid
   * width — a `TextArea`, sized from its own `cols`, keeps that width.
   *
   * It also declares the Form the `responsive` container, so any
   * `@container responsive` query inside it — `Button iconOnly={number}`, for
   * one — resolves against the Form's width. See the "Responsive" guideline.
   */
  responsive?: boolean;
};

type PageFormProps = {
  layout: {
    kind: 'page';
    title: string;
    subTitle?: string;
    icon?: IconName;
  };
} & FormProps;
type TabFormProps = { layout: { kind: 'tab' } } & FormProps;

// In a `responsive` Form a FormSection lays its FormGroups out as a two-column
// CSS grid (label track + field track) and each FormGroup is a `subgrid` row, so
// labels align per section from content alone — no measurement. Below the section's
// own stacking width the grid collapses to a single column (fields stack under
// their labels) via a `@container` query, so a field never shrinks small enough to
// truncate.
// Both floors are a readability policy, not component-derived: fluid fields carry
// `min-width: 0`, so there is no intrinsic minimum to read.
// - field floor: the `1/2` Input size (10rem) — below this a field stacks.
// - label floor: ~24ch — long labels wrap to about two lines before stacking.
const FIELD_MIN_REM = 10;
const LABEL_MIN_CH = 24;
// Share of the container the label column may claim once there is not enough room
// for its full cap. A grid track satisfies its max before the flexible field track
// flexes, so a constant cap makes the label take its full width while the field
// walks down to FIELD_MIN_REM and the row stacks earlier than it needs to. Capping
// the label as a fraction of the container instead makes the two give ground
// together; above ~2.5x the cap the fraction is the larger of the two and the
// column is sized exactly as before.
const LABEL_MAX_CQI = 40;
// The width below which a section stacks. The floor is a parameter rather than a
// fixed value: a section whose label cap exceeds LABEL_MIN_CH would otherwise
// overflow in the band between the two.
const stackBelow = (labelFloor: string) =>
  `calc(${labelFloor} + ${FIELD_MIN_REM}rem + ${spacing.r32})`;

const StyledForm = styled.form<{
  $layout: PageFormProps['layout'] | TabFormProps['layout'];
  $containerize?: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  height: 100%;
  background-color: ${(props) =>
    props.$layout.kind === 'page' && props.theme.backgroundLevel4};
  ${({ $containerize }) =>
    $containerize &&
    css`
      /* Containment takes the contents out of the intrinsic width, so the width
         has to come from the parent: as a content-sized flex item the form would
         otherwise resolve to 0 and every child would overflow it. Same pairing as
         LeftPanel/RightPanel in layout/v2/panels.tsx. */
      flex: 1 1 auto;
      min-width: 0;
      container-type: inline-size;
      container-name: responsive;
    `}
`;

// The header, the scroll area and the footer all extend this, so it decides how
// wide a form's content is. 45rem is the page layout's *cap*, not its width — a
// pinned width leaves the fields, the section actions and the fixed footer
// outside the page, unreachable, as soon as there is less room than that.
// `width: 100%` needs `box-sizing: border-box`, or the content-box padding
// overflows the parent by exactly that padding. The cap then has to include the
// padding to keep the same 45rem of *content* the pinned width gave.
//
// Both branches carry the same `padding-right`: padding on an ancestor insets the
// scrollbar along with the content, so only the scroller's own layout can put
// space between the two. The header and footer share it so their actions line up
// with the fields.
const BasicPageLayout = styled.div<{ $layoutKind: 'page' | 'tab' }>`
  box-sizing: border-box;
  margin: 0 auto;
  ${(props) =>
    props.$layoutKind === 'page'
      ? `
  width: 100%;
  max-width: ${PAGE_FORM_WIDTH};
  padding-right: ${spacing.f16};
  `
      : `
  width: 100%;
  padding-left: ${spacing.f16};
  padding-right: ${spacing.f16};
  padding-bottom: ${spacing.r24};`}
`;

const FixedHeader = styled(BasicPageLayout)`
  ${(props) =>
    props.$layoutKind === 'page'
      ? `
  border-bottom: 1px solid ${props.theme.border};
  `
      : `
  padding-top: ${spacing.f16};`}
`;

const FixedFooter = styled(BasicPageLayout)`
  border-top: 1px solid ${(props) => props.theme.border};
`;

const PaddedContent = styled.div`
  padding: ${spacing.f16} 0 ${spacing.f16} ${spacing.f16};
`;
const PaddedForHeaderAndFooterContent = styled.div`
  padding: ${spacing.f16};
`;

const ScrollArea = styled(BasicPageLayout)`
  flex-grow: 1;
  align-self: stretch;
  overflow-y: auto;
  /* Reserve the bar's width whether or not it is showing, so the fields do not
     shift left the moment the form starts scrolling. This reserves only the space
     the bar occupies; the gap between bar and content is the padding-right above. */
  scrollbar-gutter: stable;
`;

// Mirrors ScrollArea's `scrollbar-gutter: stable`; the bar's width is
// engine-owned, so it cannot be written as a length. Kept empty: its overflow
// would clip non-portalled popups. As a scroll container its flex minimum is 0,
// hence `flex-shrink: 0`.
const ScrollbarGutterSpacer = styled.div`
  flex-shrink: 0;
  overflow-y: hidden;
  scrollbar-gutter: stable;
`;

const ActionsEndingWithTheFields = styled.div`
  display: flex;
`;

// A FormSection lays its FormGroups out so labels align across the section from
// content alone — no JS measurement. It picks one of two mechanisms based on
// whether the label column is a fixed width (`forceLabelWidth`):
//   - fixed label width: the section is a plain vertical stack and each FormGroup
//     row is a *self-sufficient* two-column grid (see FieldSubgridRow). Every row
//     uses the same fixed label track, so labels align — and because a row needs
//     no parent grid, it keeps its layout even when nested inside another element
//     (a div/Stack/Accordion).
//   - auto label width: the section is a two-column grid and each FormGroup row is
//     a `subgrid` row, so the auto-sized label column is shared across rows. This
//     requires each row to be a direct grid item.
// Either way, non-FormGroup children (an InfoMessage, a Banner) stack full-width.
// `responsive` makes the field track fluid (minmax(10rem, 1fr)) and lets each row
// flip to a stacked single column below the section's stacking width via an
// `@container` query.
const SectionGrid = styled.div<{
  $labelTrack: string;
  $responsive: boolean;
  $fixedLabel: boolean;
  $stackBelow: string;
}>`
  ${({ $labelTrack, $responsive, $fixedLabel, $stackBelow }) =>
    $fixedLabel
      ? css`
          display: flex;
          flex-direction: column;
          gap: ${spacing.r12};
          ${
            $responsive &&
            css`
              @container responsive (max-width: ${$stackBelow}) {
                gap: ${spacing.r20};
              }
            `
          }
        `
      : css`
          display: grid;
          column-gap: ${spacing.r32};
          row-gap: ${spacing.r12};
          /* The field track fills the remaining width (its floor keeps fields from
             shrinking below content — 10rem when responsive, their own size when
             not) so the grid reaches the container edge. That is what lets a
             full-width child actually span it — with a content-sized track the
             grid would stop at its content and a 1 / -1 span with it. */
          grid-template-columns:
            ${$labelTrack}
            ${
              $responsive
                ? `minmax(${FIELD_MIN_REM}rem, 1fr)`
                : 'minmax(max-content, 1fr)'
            };
          /* Non-FormGroup children (InfoMessage, Banner, …) span the full width
             instead of being auto-placed into the label column. */
          & > * {
            grid-column: 1 / -1;
          }
          ${
            $responsive &&
            css`
              @container responsive (max-width: ${$stackBelow}) {
                grid-template-columns: 1fr;
                /* Stacked groups need more separation than side-by-side rows: each
                 group is now two lines (label over field), so widen the gap. */
                row-gap: ${spacing.r20};
              }
            `
          }
        `}
`;

// A FormGroup row. A horizontal row lays label + field on one line; a vertical row
// stacks them. How a horizontal row gets its two columns depends on the label
// width:
//   - fixed (`forceLabelWidth`): the row is a *self-sufficient* two-column grid, so
//     it keeps its layout anywhere in the DOM — including nested inside a div,
//     Stack or Accordion — and all rows align because they share $labelTrack.
//   - auto: the row is a `subgrid` of the SectionGrid so the auto-sized label
//     column is shared across rows. NOTE: `subgrid` only works when this row is a
//     *direct grid item* of a SectionGrid. A FormGroup nested inside another
//     element breaks that chain and the row loses its columns — either set
//     `forceLabelWidth` on the section, or wrap the nested groups in their own
//     FormSection.
const FieldSubgridRow = styled.div<{
  $direction: 'vertical' | 'horizontal';
  $responsive: boolean;
  $labelTrack: string;
  $fixedLabel: boolean;
  $stackBelow: string;
}>`
  display: grid;
  grid-column: 1 / -1;
  row-gap: ${spacing.r4};
  ${({ $direction, $responsive, $labelTrack, $fixedLabel, $stackBelow }) => {
    if ($direction === 'vertical') {
      return css`
        grid-template-columns: 1fr;
      `;
    }
    const fieldTrack = $responsive
      ? `minmax(${FIELD_MIN_REM}rem, 1fr)`
      : 'max-content';
    return css`
      column-gap: ${spacing.r32};
      align-items: baseline;
      grid-template-columns: ${
        $fixedLabel ? `${$labelTrack} ${fieldTrack}` : 'subgrid'
      };
      ${
        $responsive &&
        css`
          @container responsive (max-width: ${$stackBelow}) {
            grid-template-columns: 1fr;
            align-items: stretch;
          }
        `
      }
    `;
  }}
`;

const GridLabelCell = styled.div`
  min-width: 0;
`;

// The label, holding the room its help icon will sit in. See `helpIconReserve`
// for why the room has to be reserved on the label rather than around the icon.
const LabelText = styled(Text)<{ $reserveHelpIcon: boolean }>`
  ${({ $reserveHelpIcon }) => $reserveHelpIcon && helpIconReserve}
`;

// The separator stays an ordinary space: U+00A0 would reach the field's
// accessible name and break an exact-match assertion such as 'User name *'.
const LabelMarker = styled.span`
  white-space: nowrap;
`;

// Carries the section's label-column config down to each FormGroup so a row can
// build its own layout. Null outside a FormSection — a FormGroup then throws.
type SectionLabelConfig = {
  labelTrack: string;
  fixedLabel: boolean;
  stackBelow: string;
};
const FormSectionContext = createContext<SectionLabelConfig | null>(null);

const RequireModeContext = createContext<'all' | 'partial'>('partial');
/** Whether each FormGroup of the Form currently shows an error. */
const FieldErrorsContext = createContext<Map<symbol, boolean> | null>(null);

const FormResponsiveContext = createContext<{
  responsive: boolean;
}>({ responsive: false });

type ContentProps = {
  helper: string;
  error: string;
};

type FormGroupProps = {
  label: string;
  id: string;
  content: ReactElement<ContentProps>;
  direction?: 'vertical' | 'horizontal';
  labelHelpTooltip?: ReactNode;
  help?: string;
  error?: string;
  required?: boolean;
  helpErrorPosition?: 'right' | 'bottom';
  disabled?: boolean;
};

/**
 * One labelled row of a `FormSection`: the label, the required marker and the
 * error text around the control passed as `content`. Name the field here rather
 * than on the control, so the labels of a section align.
 */
const FormGroup = ({
  direction = 'horizontal',
  label,
  id,
  labelHelpTooltip,
  content,
  help,
  error,
  required,
  helpErrorPosition = 'right',
  disabled,
}: FormGroupProps) => {
  const sectionLabel = useContext(FormSectionContext);
  const requireMode = useContext(RequireModeContext);
  const { responsive } = useContext(FormResponsiveContext);
  const fieldErrors = useContext(FieldErrorsContext);
  const hasError = !!error;
  useLayoutEffect(() => {
    if (!fieldErrors) {
      return;
    }
    const key = Symbol();
    fieldErrors.set(key, hasError);
    return () => {
      fieldErrors.delete(key);
    };
  }, [fieldErrors, hasError]);
  if (!sectionLabel) {
    throw new Error('FormGroup cannot be used outside of FormSection');
  }

  const value = {
    disabled: disabled || false,
    error: error || undefined,
    responsive,
  };

  const trimmedLabel = trimLabelEnd(label);

  const labelContent = (
    <label
      htmlFor={id}
      id={`${LABEL_PREFIX}${id}`}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      {/* The key of a key/value pair, dimmed so the pair reads by tone and not by
          position alone. Disabled keeps the primary tone: the wrapping label is
          already at 0.5 opacity, and compounding the two costs more contrast than
          the pairing gains. */}
      <LabelText
        color={disabled ? undefined : 'textSecondary'}
        $reserveHelpIcon={!!labelHelpTooltip}
      >
        {trimmedLabel}
        {requireMode !== 'all' && required && <LabelMarker>{' *'}</LabelMarker>}
        {requireMode === 'all' && !required && (
          <LabelMarker>{' (optional)'}</LabelMarker>
        )}
      </LabelText>
      {labelHelpTooltip && (
        <LabelHelpIcon
          tooltipMessage={labelHelpTooltip}
          aria-label={
            trimmedLabel ? `More information about ${trimmedLabel}` : undefined
          }
        />
      )}
    </label>
  );

  const fieldContent = (
    <Stack
      direction={helpErrorPosition === 'right' ? 'horizontal' : 'vertical'}
      gap={helpErrorPosition === 'right' ? 'r8' : 'r4'}
      style={
        responsive
          ? {
              minWidth: 0,
              // Left-align rather than stretch, so a width-less control (a
              // TextArea sized only by its `cols`) keeps its intrinsic size in
              // the fluid `1fr` field column instead of growing to fill it.
              // Input is unaffected — it caps itself via `max-width: 100%`.
              ...(helpErrorPosition === 'right'
                ? {}
                : { alignItems: 'flex-start' }),
            }
          : undefined
      }
    >
      {content}
      {error ? (
        <HelperText color="statusCritical" id={`${DESCRIPTION_PREFIX}${id}`}>
          {error}
        </HelperText>
      ) : help ? (
        <div style={{ opacity: disabled ? 0.5 : 1 }}>
          <HelperText color="textSecondary" id={`${DESCRIPTION_PREFIX}${id}`}>
            {help}
          </HelperText>
        </div>
      ) : (
        <HelperText>&nbsp;</HelperText>
      )}
    </Stack>
  );

  return (
    <FieldContext.Provider value={value}>
      <FieldSubgridRow
        $direction={direction}
        $responsive={responsive}
        $labelTrack={sectionLabel.labelTrack}
        $fixedLabel={sectionLabel.fixedLabel}
        $stackBelow={sectionLabel.stackBelow}
      >
        <GridLabelCell>{labelContent}</GridLabelCell>
        {fieldContent}
      </FieldSubgridRow>
    </FieldContext.Provider>
  );
};

type FormSectionChild = ReactElement<FormGroupProps> | null | undefined | false;

type FormSectionProps = {
  children: FormSectionChild | FormSectionChild[];
  title?: { name: string; icon?: IconName; helpTooltip?: string };
  /**
   * Caps the label column at this width: labels wider than it wrap rather than
   * widening the column. A number is pixels; a string is an **absolute** length
   * (`px`, `rem`, `em`, `ch`), so `'15rem'` follows the document's root font size
   * where a px value computed once cannot. A percentage or a keyword such as
   * `max-content` is not usable: the width is also fed to the container query
   * that decides when the section stacks, and neither is valid there, so the rule
   * is dropped whole and the section silently stops stacking. In a `responsive`
   * Form the column keeps this width while there is room but shrinks below it
   * (down to the longest word) as the field track is squeezed, so rows stay
   * aligned; otherwise it is pinned to this exact width. When unset, the column
   * auto-sizes to the widest label.
   */
  forceLabelWidth?: number | string;
  rightActions?: ReactNode;
};

/**
 * A block of related `FormGroup`s inside a `Form`, whose labels share one column
 * so every row lines up. Children are expected to be `FormGroup`s; `null`,
 * `undefined` or `false` entries from conditional rendering are allowed and
 * ignored.
 */
const FormSection = ({
  children,
  title,
  forceLabelWidth,
  rightActions,
}: FormSectionProps) => {
  const { responsive } = useContext(FormResponsiveContext);
  //If all the formgroup are not required, add `(optional)` next to form section title.
  const groupNotOptional = Children.toArray(children).find((child) =>
    isValidElement(child) ? child.props.required === true : false,
  );

  // The label column. `forceLabelWidth` sets the column's upper bound to an exact
  // pixel width (labels wider than it wrap, mirroring how `Input`'s `size` fixes
  // the field width); it also makes every FormGroup row self-sufficient, so nesting
  // a group inside another element no longer breaks its layout. When unset, the
  // column's cap is its widest label (`max-content`), shared across rows via
  // `subgrid` — no measurement. Responsive then lets the column shrink from its
  // longest word (`min-content`) up to that cap before the section flips;
  // non-responsive pins it to the cap.
  const fixedLabel = forceLabelWidth != null;
  const labelWidth =
    typeof forceLabelWidth === 'number'
      ? `${forceLabelWidth}px`
      : forceLabelWidth;
  const labelWidthCap = labelWidth ?? 'max-content';
  // Responsive clamps the cap to a share of the container so the label and the
  // field give ground together (see LABEL_MAX_CQI). `min()` needs two lengths, so
  // the clamp only applies to an explicit cap; an auto column's cap is its own
  // text, which is its own limit.
  const labelTrack = responsive
    ? `minmax(min-content, ${
        labelWidth ? `min(${labelWidth}, ${LABEL_MAX_CQI}cqi)` : labelWidthCap
      })`
    : labelWidthCap;
  // Stack on the readability floor, not the cap: the clamped label never occupies its
  // cap at narrow widths, so a cap-derived threshold stacks the row while both columns
  // still fit. A cap under the floor is its own floor — the label cannot use room it
  // was never given.
  const sectionStackBelow = stackBelow(
    labelWidth ? `min(${labelWidth}, ${LABEL_MIN_CH}ch)` : `${LABEL_MIN_CH}ch`,
  );

  return (
    <FormSectionContext.Provider
      value={{ labelTrack, fixedLabel, stackBelow: sectionStackBelow }}
    >
      <Stack direction="vertical" gap="r12">
        {title && (
          <Wrap>
            <Stack direction="horizontal" gap="r8">
              {title.icon && <Icon name={title.icon} color="textPrimary" />}
              <Text isEmphazed>
                {groupNotOptional
                  ? `${title.name}`
                  : `${title.name} (optional)`}
              </Text>
              {title.helpTooltip && (
                <IconHelp
                  tooltipMessage={title.helpTooltip}
                  overlayStyle={maxWidthTooltip}
                />
              )}
            </Stack>
            <div>{rightActions}</div>
          </Wrap>
        )}
        <SectionGrid
          $labelTrack={labelTrack}
          $responsive={responsive}
          $fixedLabel={fixedLabel}
          $stackBelow={sectionStackBelow}
        >
          {children}
        </SectionGrid>
      </Stack>
    </FormSectionContext.Provider>
  );
};

const PageForm = forwardRef<HTMLFormElement, PageFormProps>(
  (
    { layout, leftActions, rightActions, children, banner, ...formProps },
    ref,
  ) => {
    const requireMode = useContext(RequireModeContext);
    const { responsive } = useContext(FormResponsiveContext);
    return (
      <ScrollbarWrapper>
        <StyledForm
          {...formProps}
          noValidate
          ref={ref}
          $layout={layout}
          $containerize={responsive}
        >
          <FixedHeader $layoutKind="page">
            <PaddedForHeaderAndFooterContent>
              <Wrap>
                <Stack direction="vertical">
                  <Text variant="Larger">
                    {layout.icon && (
                      <Icon name={layout.icon} color="textSecondary" />
                    )}{' '}
                    {layout.title}
                  </Text>
                  {layout.subTitle && (
                    <Text variant="Large" isEmphazed>
                      {layout.subTitle}
                    </Text>
                  )}
                </Stack>
                {requireMode === 'partial' && (
                  <Text
                    color="textSecondary"
                    variant="Smaller"
                    style={{ alignSelf: 'flex-end' }}
                    isGentleEmphazed
                  >
                    * are required fields
                  </Text>
                )}
              </Wrap>
            </PaddedForHeaderAndFooterContent>
          </FixedHeader>

          <ScrollArea $layoutKind="page">
            <PaddedContent>
              <div
                style={{
                  paddingBottom: `${spacing.r16}`,
                }}
              >
                {banner}
              </div>
              <Stack direction="vertical" withSeparators gap="r24">
                {Children.toArray(children)}
              </Stack>
            </PaddedContent>
          </ScrollArea>

          <FixedFooter $layoutKind="page">
            <PaddedForHeaderAndFooterContent>
              <Wrap>
                <div>{leftActions}</div>
                <div>{rightActions}</div>
              </Wrap>
            </PaddedForHeaderAndFooterContent>
          </FixedFooter>
        </StyledForm>
      </ScrollbarWrapper>
    );
  },
);

const TabForm = forwardRef<HTMLFormElement, TabFormProps>(
  (
    { layout, leftActions, rightActions, children, banner, ...formProps },
    ref,
  ) => {
    const { responsive } = useContext(FormResponsiveContext);
    return (
      <ScrollbarWrapper>
        <StyledForm
          {...formProps}
          noValidate
          ref={ref}
          $layout={layout}
          $containerize={responsive}
          data-form-layout="tab"
        >
          <FixedHeader $layoutKind="tab">
            <Wrap>
              <div>{leftActions}</div>
              <ActionsEndingWithTheFields>
                {rightActions}
                <ScrollbarGutterSpacer />
              </ActionsEndingWithTheFields>
            </Wrap>
          </FixedHeader>

          <ScrollArea $layoutKind="tab">
            <Stack direction="vertical" gap="r24">
              {banner}
              <Stack direction="vertical" withSeparators gap="r24">
                {Children.toArray(children)}
              </Stack>
            </Stack>
          </ScrollArea>
        </StyledForm>
      </ScrollbarWrapper>
    );
  },
);

/**
 * The frame a screen's fields live in: `FormSection`s with the actions held
 * fixed around them, either as a whole page or inside a tab.
 */
const Form = forwardRef<HTMLFormElement, TabFormProps | PageFormProps>(
  (
    { layout, requireMode, responsive, onSubmit, onChange, ...formProps },
    ref,
  ) => {
    const fieldErrors = useRef(new Map<symbol, boolean>());
    const shownAt = useRef(Date.now());
    const firstChangeAt = useRef<number | null>(null);
    const routePattern = useCurrentRoutePattern();
    const urlTemplate = useRef(routePattern);
    useLayoutEffect(() => {
      urlTemplate.current = routePattern;
    });

    const handleChange = useCallback(
      (event: FormEvent<HTMLFormElement>) => {
        firstChangeAt.current ??= Date.now();
        onChange?.(event);
      },
      [onChange],
    );

    const handleSubmit = useCallback(
      (event: FormEvent<HTMLFormElement>) => {
        const submittedAt = Date.now();
        const startedAt = firstChangeAt.current ?? shownAt.current;
        // Each attempt is timed from the end of the previous one.
        firstChangeAt.current = null;
        shownAt.current = submittedAt;
        const pattern = urlTemplate.current;
        // An event handler's return value is ignored by React; the Form reads
        // it to learn when, and whether, the submission went through.
        const result: unknown = (
          onSubmit as ((e: FormEvent<HTMLFormElement>) => unknown) | undefined
        )?.(event);
        const report = (failed: boolean) => {
          const settledAt = Date.now();
          // Count the fields in error once React has rendered the result of
          // the validation that ran on submit.
          setTimeout(() => {
            let errors = 0;
            fieldErrors.current.forEach((hasError) => {
              if (hasError) {
                errors++;
              }
            });
            emitUIEvent('ui.form_submit', {
              ...(pattern ? { 'url.template': pattern } : {}),
              'form.outcome': failed
                ? 'failed'
                : errors > 0
                  ? 'invalid'
                  : 'submitted',
              'form.errors': errors,
              'form.duration_ms': submittedAt - startedAt,
              'form.settle_ms': settledAt - submittedAt,
            });
          }, 0);
        };
        if (isPromiseLike(result)) {
          Promise.resolve(result).then(
            () => report(false),
            // The app handles the error (onError, inline message): this only
            // records the outcome.
            () => report(true),
          );
        } else {
          report(false);
        }
      },
      [onSubmit],
    );

    return (
      <RequireModeContext.Provider value={requireMode || 'partial'}>
        <FormResponsiveContext.Provider value={{ responsive: !!responsive }}>
          <FieldErrorsContext.Provider value={fieldErrors.current}>
            {layout.kind === 'page' ? (
              <PageForm
                layout={layout}
                {...formProps}
                onSubmit={onSubmit && handleSubmit}
                onChange={handleChange}
                ref={ref}
              ></PageForm>
            ) : (
              <TabForm
                layout={layout}
                {...formProps}
                onSubmit={onSubmit && handleSubmit}
                onChange={handleChange}
                ref={ref}
              ></TabForm>
            )}
          </FieldErrorsContext.Provider>
        </FormResponsiveContext.Provider>
      </RequireModeContext.Provider>
    );
  },
);

type FieldState = {
  error?: string;
  disabled?: boolean;
  required?: boolean;
  responsive?: boolean;
};
const FieldContext = createContext<null | FieldState>(null);

const useFieldContext = () => {
  const fieldContext = useContext(FieldContext);
  if (!fieldContext) {
    return { isContextAvailable: false };
  }

  return { ...fieldContext, isContextAvailable: true };
};

export {
  Form,
  FormSection,
  FormGroup,
  useFieldContext,
  DESCRIPTION_PREFIX,
  LABEL_PREFIX,
};
