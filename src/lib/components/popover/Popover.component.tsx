import {
  autoUpdate,
  FloatingFocusManager,
  FloatingPortal,
  flip,
  offset,
  type Placement,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from '@floating-ui/react';
import { type HTMLProps, type ReactNode, useCallback, useState } from 'react';
import styled from 'styled-components';
import { spacing } from '../../spacing';
import { zIndex } from '../../style/theme';
import { getPopoverPortalRoot, getThemePropSelector } from '../../utils';
import {
  Button,
  type Props as ButtonProps,
} from '../buttonv2/Buttonv2.component';

const Trigger = styled.span`
  display: inline-flex;
`;

const Panel = styled.div`
  box-sizing: border-box;
  min-width: 14rem;
  max-width: 24rem;
  padding: ${spacing.r12} ${spacing.r16};
  background-color: ${getThemePropSelector('backgroundLevel1')};
  border: 1px solid ${getThemePropSelector('border')};
  border-radius: 4px;
  color: ${getThemePropSelector('textPrimary')};
  z-index: ${zIndex.popover};
  overflow-y: auto;
  &:focus-visible {
    outline: none;
  }
`;

// Omit applied to each branch of a union, so Button's icon-only rule survives.
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

type OpenState =
  | {
      /** Controls the open state; `onOpenChange` must then feed it back. */
      open: boolean;
      onOpenChange: (open: boolean) => void;
    }
  | {
      open?: never;
      /** Told of each change while the popover holds its own state. */
      onOpenChange?: (open: boolean) => void;
    };

export type PopoverProps = OpenState & {
  /** The button that opens and closes the popover: any core-ui `Button` props but `onClick`. */
  trigger: DistributiveOmit<ButtonProps, 'onClick'>;
  /** Names the popover for assistive technologies, such as "Last upgrade of site-a". */
  label: string;
  children: ReactNode;
  /** Where the popover opens; it flips to the other side when there is no room. */
  placement?: Placement;
};

type PopoverBaseProps = OpenState & {
  label: string;
  children: ReactNode;
  placement?: Placement;
  /**
   * Renders the trigger. It must attach `ref` to the element the popover
   * anchors on and returns focus to, and spread `getReferenceProps`, passing
   * through any handler of its own so both run.
   */
  renderTrigger: (trigger: {
    ref: (node: HTMLElement | null) => void;
    getReferenceProps: (own?: HTMLProps<Element>) => Record<string, unknown>;
  }) => ReactNode;
};

/**
 * The popover's behaviour and panel around any trigger. Internal: for core-ui
 * components that keep a trigger of their own; applications use `Popover`.
 *
 * @internal
 */
export const PopoverBase = ({
  label,
  children,
  placement = 'bottom-start',
  open,
  onOpenChange,
  renderTrigger,
}: PopoverBaseProps) => {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setOwnOpen(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  const { refs, floatingStyles, context, elements } = useFloating({
    open: isOpen,
    onOpenChange: setOpen,
    placement,
    middleware: [
      offset(4),
      flip(),
      shift({ padding: 8 }),
      // Caps the panel to the room left on its side, so tall content scrolls
      // inside it instead of running past the viewport.
      size({
        padding: 8,
        apply({ availableHeight, elements }) {
          elements.floating.style.maxHeight = `${Math.max(0, availableHeight)}px`;
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context),
    useDismiss(context),
    useRole(context, { role: 'dialog' }),
  ]);

  return (
    <>
      {renderTrigger({ ref: refs.setReference, getReferenceProps })}
      {isOpen && (
        <FloatingPortal root={getPopoverPortalRoot(elements.domReference)}>
          <FloatingFocusManager context={context} modal={false}>
            <Panel
              ref={refs.setFloating}
              style={floatingStyles}
              aria-label={label}
              {...getFloatingProps()}
            >
              {children}
            </Panel>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
};

type ButtonTriggerProps = {
  trigger: PopoverProps['trigger'];
  anchor: (node: HTMLElement | null) => void;
  getReferenceProps: (own?: HTMLProps<Element>) => Record<string, unknown>;
};

const ButtonTrigger = ({
  trigger,
  anchor,
  getReferenceProps,
}: ButtonTriggerProps) => {
  // Button does not forward a ref, so the popover anchors on, and returns
  // focus to, the button its wrapper holds.
  const setWrapper = useCallback(
    (node: HTMLSpanElement | null) =>
      anchor(node?.querySelector('button') ?? null),
    [anchor],
  );
  return (
    <Trigger ref={setWrapper}>
      <Button
        {...trigger}
        // Floating UI sets these handlers too: passing the caller's through
        // it merges them instead of replacing them.
        {...getReferenceProps({
          onKeyDown: trigger.onKeyDown,
          onKeyUp: trigger.onKeyUp,
          onPointerDown: trigger.onPointerDown,
          onMouseDown: trigger.onMouseDown,
        })}
      />
    </Trigger>
  );
};

/**
 * Shows details, or a short form, next to the button that opens them, on
 * click. Reach for a Tooltip for a hover hint, a Dropdown for a list of
 * actions, and a Modal when the user must decide before going on.
 */
export const Popover = ({ trigger, ...rest }: PopoverProps) => (
  <PopoverBase
    {...rest}
    renderTrigger={({ ref, getReferenceProps }) => (
      <ButtonTrigger
        trigger={trigger}
        anchor={ref}
        getReferenceProps={getReferenceProps}
      />
    )}
  />
);
