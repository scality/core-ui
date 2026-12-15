import {
  autoUpdate,
  FloatingFocusManager,
  FloatingPortal,
  flip,
  offset,
  type Placement,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from '@floating-ui/react';
import { type ReactNode, useCallback, useState } from 'react';
import styled from 'styled-components';
import { spacing } from '../../spacing';
import { zIndex } from '../../style/theme';
import { getThemePropSelector } from '../../utils';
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

/**
 * Shows details, or a short form, next to the button that opens them, on
 * click. Reach for a Tooltip for a hover hint, a Dropdown for a list of
 * actions, and a Modal when the user must decide before going on.
 */
export const Popover = ({
  trigger,
  label,
  children,
  placement = 'bottom-start',
  open,
  onOpenChange,
}: PopoverProps) => {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setOwnOpen(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setOpen,
    placement,
    middleware: [offset(4), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context),
    useDismiss(context),
    useRole(context, { role: 'dialog' }),
  ]);

  // Button does not forward a ref, so the popover anchors on, and returns
  // focus to, the button its wrapper holds.
  const setTrigger = useCallback(
    (node: HTMLSpanElement | null) => {
      refs.setReference(node?.querySelector('button') ?? null);
    },
    [refs],
  );

  return (
    <>
      <Trigger ref={setTrigger}>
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
      {isOpen && (
        <FloatingPortal>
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
