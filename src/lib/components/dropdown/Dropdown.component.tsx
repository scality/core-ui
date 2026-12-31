import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useRef,
  useState,
} from 'react';
import styled, { css } from 'styled-components';
import { zIndex } from '../../style/theme';
import { spacing } from '../../spacing';
import { fontSize, fontWeight } from '../../style/theme';
import { getPopoverPortalRoot, getThemePropSelector } from '../../utils';
import { Icon } from '../icon/Icon.component';
import { FocusVisibleStyle } from '../buttonv2/Buttonv2.component';
import {
  flip,
  offset,
  type Placement,
  shift,
  size as sizeMiddleware,
} from '@floating-ui/dom';
import {
  autoUpdate,
  FloatingFocusManager,
  FloatingPortal,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useRole,
  useTypeahead,
} from '@floating-ui/react';

type ItemBase = {
  /** May hold an icon next to the text; the rendered text names the item and drives typeahead. */
  label: ReactNode;
  /** Identifies the item among its siblings; must be unique when given. */
  name?: string;
  onClick: (event: MouseEvent<HTMLElement>) => void;
};
export type Item = ItemBase & {
  /** The current view in a navigation menu, exposed as `aria-current="page"`. */
  selected?: boolean;
  checked?: never;
};
export type ChoiceItem = ItemBase & {
  /** Makes the item a value choice, exposed as `menuitemradio` with `aria-checked`. */
  checked: boolean;
  selected?: never;
};
export type Items = Array<Item> | Array<ChoiceItem>;
/**
 * A trigger that may show no text needs a `title` or an `aria-label`, or it
 * renders as a button with no accessible name.
 */
export type DropdownTriggerName =
  | { text: string }
  | { text?: string; title: string }
  | { text?: string; 'aria-label': string };
type Props = DropdownTriggerName & {
  size?: string;
  variant?: string;
  title?: string;
  items: Items;
  icon?: JSX.Element;
  caret?: boolean;
  placement?: Placement;
  /**
   * Accessible name for the trigger. Set this when the trigger is icon-only
   * (no visible `text`) so it still has a name; falls back to `title` in that
   * case.
   */
  'aria-label'?: string;
  /**
   * Height past which the menu scrolls, `200px` by default. The menu renders
   * in a portal, so a style on an ancestor of the Dropdown cannot reach it.
   */
  menuMaxHeight?: CSSProperties['maxHeight'];
  className?: string;
};
const DropdownStyled = styled.div.withConfig({
  componentId: 'sc-dropdown',
})`
  position: relative;
  user-select: none;
  cursor: pointer;
  .trigger {
    margin: 0;
    border-radius: 0;
  }
`;

const DropdownMenuStyled = styled.ul<{
  $maxHeight: CSSProperties['maxHeight'];
}>`
  position: absolute;
  margin: 0;
  padding: 0;
  border: 1px solid ${getThemePropSelector('backgroundLevel1')};
  z-index: ${zIndex.dropdown};
  max-height: ${(props) => props.$maxHeight};
  overflow: auto;
  list-style: none;
  &:focus {
    outline: none;
  }
`;

const DropdownMenuItemStyled = styled.li<{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  white-space: nowrap;
  cursor: pointer;
  font-size: ${fontSize.base};
  ${(props) => {
    return props.$isActive
      ? `background-color: ${props.theme.highlight};`
      : `background-color: ${props.theme.backgroundLevel1};`;
  }}

  color: ${getThemePropSelector('textPrimary')};
  border-top: 0.3px solid ${getThemePropSelector('border')};
  border-left: 0.3px solid ${getThemePropSelector('border')};
  border-right: 0.3px solid ${getThemePropSelector('border')};

  &:hover {
    background-color: ${getThemePropSelector('highlight')};
  }
  &:active {
    background-color: ${getThemePropSelector('highlight')};
  }
  &:last-child {
    border-bottom: 0.3px solid ${getThemePropSelector('border')};
  }
`;

const MenuItemButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  margin: 0;
  padding: ${spacing.r16};
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-align: inherit;
  cursor: inherit;
  &:focus {
    outline: none;
  }
`;
const CheckSlot = styled.span`
  display: inline-flex;
  width: 1em;
  margin-right: ${spacing.r8};
`;
const Caret = styled.span`
  margin-left: ${spacing.r16};
`;

const ButtonStyled = styled.button<{ $size: string; $variant: string }>`
  -webkit-appearance: none;
  -moz-appearance: none;
  position: relative;
  display: inline-flex;
  user-select: none;
  vertical-align: middle;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  text-decoration: none;
  border: none;
  font-family: inherit;
  text-align: start;
  font-weight: ${fontWeight.base};

  &:hover,
  &:focus,
  &:active {
    outline: none;
    cursor: pointer;
  }

  ${(props) => {
    switch (props.$size) {
      case 'smaller':
        return css`
          padding: 7px 14px;
          font-size: ${fontSize.smaller};
          border-radius: 4px;
          height: 27px;
        `;

      case 'small':
        return css`
          padding: 8px 16px;
          font-size: ${fontSize.small};
          border-radius: 5px;
          height: 30px;
        `;

      case 'large':
        return css`
          padding: 10px 20px;
          font-size: ${fontSize.large};
          border-radius: 7px;
          height: 40px;
        `;

      case 'larger':
        return css`
          padding: 11px 22px;
          font-size: ${fontSize.larger};
          border-radius: 8px;
          height: 48px;
        `;

      case 'base':
      default:
        return css`
          padding: 12px 16px;
          font-size: ${fontSize.base};
          border-radius: 6px;
          height: 32px;
        `;
    }
  }}

  ${(props) => {
    if (props.$variant === 'buttonPrimary') {
      return css`
        background-color: ${props.theme.buttonPrimary};
        border: 1px solid ${props.theme.buttonPrimary};
        color: ${props.theme.textPrimary};
        &:hover {
          background-color: ${props.theme.highlight};
          outline: none;
          border: 1px solid ${props.theme.infoPrimary};
        }
      `;
    } else if (props.$variant === 'buttonSecondary') {
      return css`
        background-color: ${props.theme.buttonSecondary};
        border: 1px solid ${props.theme.buttonSecondary};
        color: ${props.theme.textPrimary};
        &:hover {
          background-color: ${props.theme.infoPrimary};
          border: 1px solid ${props.theme.infoPrimary};
        }
      `;
    } else if (props.$variant === 'buttonDelete') {
      return css`
        background-color: ${props.theme.buttonDelete};
        border: 1px solid ${props.theme.buttonDelete};
        color: ${props.theme.statusCritical};
        &:hover {
          background-color: ${props.theme.statusCritical};
          border: 1px solid ${props.theme.infoPrimary};
          color: ${props.theme.textPrimary};
        }
      `;
    } else if (props.$variant === 'backgroundLevel1') {
      return css`
        background-color: ${props.theme.backgroundLevel1};
        color: ${props.theme.textPrimary};
        &:hover {
          background-color: ${props.theme.highlight};
        }
      `;
    } else {
      return css`
        background-color: ${props.theme.backgroundLevel1};
        border: 1px solid ${props.theme.backgroundLevel1};
        color: ${props.theme.statusCritical};
        &:hover {
          background-color: ${props.theme.backgroundLevel1};
          border: 1px solid ${props.theme.infoPrimary};
          color: ${props.theme.textPrimary};
        }
      `;
    }
  }}
`;

const ButtonIcon = styled.span<{ $text?: string; $size?: string }>`
  ${(props) =>
    props.$text &&
    css`
      padding-right: 8px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    `}
`;

const ButtonText = styled.span`
  display: inline-flex;
  justify-content: center;
  align-items: center;
`;

const TriggerStyled = styled(ButtonStyled)`
  // :focus-visible is the keyboard-only version of :focus
  &:focus-visible {
    ${FocusVisibleStyle}
    color: ${(props) => props.theme.textPrimary};
  }
`;

// A held Enter clicks whatever has focus on each repeat: the item runs and gives focus back to the
// trigger, which then reopens the menu, so the action would run again on every other repeat.
const ignoreHeldEnter = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key === 'Enter' && event.repeat) {
    event.preventDefault();
  }
};

/**
 * A trigger that opens a short menu of actions or links, each item carrying its
 * own `onClick`. Items can also be value choices (`checked`) for a toolbar or
 * header choice that applies at once; a value submitted with a form is a `Select`.
 */
function Dropdown({
  items,
  text,
  icon,
  size = 'base',
  variant = 'buttonSecondary',
  title,
  caret = true,
  placement = 'bottom',
  'aria-label': ariaLabel,
  menuMaxHeight = '200px',
  ...rest
}: Props) {
  // Fall back to the tooltip text for an icon-only trigger so it still has an
  // accessible name when the visible label is hidden.
  const triggerAriaLabel = ariaLabel ?? (icon && !text ? title : undefined);
  const isChoiceMenu = items.some((item) => item.checked !== undefined);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const listRef = useRef<Array<HTMLElement | null>>([]);
  const labelsRef = useRef<Array<string | null>>([]);

  const { refs, floatingStyles, elements, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [
      offset(10),
      flip(),
      shift(),
      // The portal detaches the menu from the trigger, so a CSS percentage can no longer size it.
      sizeMiddleware({
        apply({ rects, elements }) {
          elements.floating.style.minWidth = `${rects.reference.width}px`;
        },
      }),
    ],
    placement: placement,
    whileElementsMounted: autoUpdate,
  });

  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions(
    [
      useClick(context),
      useDismiss(context),
      useRole(context, { role: 'menu' }),
      useListNavigation(context, {
        listRef,
        activeIndex,
        onNavigate: setActiveIndex,
        loop: true,
      }),
      useTypeahead(context, {
        listRef: labelsRef,
        activeIndex,
        onMatch: setActiveIndex,
      }),
    ],
  );

  return (
    <DropdownStyled {...rest}>
      <TriggerStyled
        type="button"
        $variant={variant}
        $size={size}
        className="trigger"
        title={title}
        ref={refs.setReference}
        aria-label={triggerAriaLabel}
        {...getReferenceProps({ onKeyDown: ignoreHeldEnter })}
      >
        {icon && (
          <ButtonIcon $text={text} $size={size}>
            {icon}
          </ButtonIcon>
        )}
        {text && <ButtonText className="sc-trigger-text">{text}</ButtonText>}
        {caret && (
          <Caret>
            <Icon name="Dropdown-down" />
          </Caret>
        )}
      </TriggerStyled>
      {isOpen && (
        <FloatingPortal root={getPopoverPortalRoot(elements.domReference)}>
          <FloatingFocusManager
            context={context}
            modal={false}
            initialFocus={-1}
          >
            <DropdownMenuStyled
              className="menu-item"
              $maxHeight={menuMaxHeight}
              ref={refs.setFloating}
              style={floatingStyles}
              {...getFloatingProps()}
            >
              {items.map((item, index) => (
                <DropdownMenuItemStyled
                  role="none"
                  className="menu-item-label"
                  key={item.name ?? index}
                  $isActive={index === activeIndex}
                >
                  <MenuItemButton
                    type="button"
                    role={isChoiceMenu ? 'menuitemradio' : 'menuitem'}
                    aria-checked={item.checked}
                    tabIndex={index === activeIndex ? 0 : -1}
                    aria-current={item.selected ? 'page' : undefined}
                    ref={(node) => {
                      listRef.current[index] = node;
                      labelsRef.current[index] =
                        node?.textContent?.trim() ?? null;
                    }}
                    {...getItemProps({
                      onKeyDown: ignoreHeldEnter,
                      onClick(event) {
                        item.onClick(event);
                        setIsOpen(false);
                      },
                    })}
                  >
                    {isChoiceMenu && (
                      <CheckSlot>
                        {item.checked && <Icon name="Check" />}
                      </CheckSlot>
                    )}
                    {item.label}
                  </MenuItemButton>
                </DropdownMenuItemStyled>
              ))}
            </DropdownMenuStyled>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </DropdownStyled>
  );
}

export { Dropdown };
