// @ts-nocheck
import { CSSProperties, useCallback, useRef } from 'react';
import styled, { css } from 'styled-components';
import { zIndex } from '../../style/theme';
import { spacing } from '../../spacing';
import { fontSize, fontWeight } from '../../style/theme';
import { getPopoverPortalRoot, getThemePropSelector } from '../../utils';
import { Icon } from '../icon/Icon.component';
import { useSelect } from 'downshift';
import { FocusVisibleStyle } from '../buttonv2/Buttonv2.component';
import {
  flip,
  offset,
  type Placement,
  shift,
  size as sizeMiddleware,
} from '@floating-ui/dom';
import {
  useFloating,
  useInteractions,
  autoUpdate,
  FloatingPortal,
} from '@floating-ui/react';

export type Item = {
  label: string;
  name?: string;
  selected?: boolean;
  onClick: (arg0: any) => void;
};
type Items = Array<Item>;
type Props = {
  text?: string;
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
   * case. Overrides the label reference the underlying select would set.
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

const DropdownMenuStyled = styled.ul`
  position: absolute;
  margin: 0;
  padding: 0;
  border: 1px solid ${getThemePropSelector('backgroundLevel1')};
  z-index: ${zIndex.dropdown};
  max-height: ${(props) => props.$maxHeight};
  overflow: auto;
  display: ${(props) => (props.$isOpen ? 'block' : 'none')};
`;

const DropdownMenuItemStyled = styled.li`
  display: flex;
  align-items: center;
  padding: ${spacing.r16};
  white-space: nowrap;
  cursor: pointer;
  font-size: ${fontSize.base};
  ${(props) => {
    return props.$isSelected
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
const Caret = styled.span`
  margin-left: ${spacing.r16};
`;

const ButtonStyled = styled.button`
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

const ButtonIcon = styled.span`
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

const Trigger = styled(ButtonStyled).attrs({ as: 'div' })``;
const TriggerStyled = styled(Trigger)`
  // :focus-visible is the keyboard-only version of :focus
  &:focus-visible {
    ${FocusVisibleStyle}
    color: ${(props) => props.theme.textPrimary};
  }
`;

/**
 * A trigger that opens a short list of `items`, each carrying its own `onClick`
 * — a menu of actions, not a form field. Reach for `Select` when the user is
 * choosing a value rather than doing something.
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
  const {
    isOpen,
    getToggleButtonProps,
    getMenuProps,
    getItemProps,
    highlightedIndex,
    inputValue,
  } = useSelect({
    items,
    itemToString: (item) => item?.label || '',
    // Items are actions, not a value: reopening the menu must not highlight the last one run.
    selectedItem: null,
  });

  const { refs, floatingStyles, elements } = useFloating({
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

  const { getReferenceProps, getFloatingProps } = useInteractions();

  // The portal mounts the menu after downshift's mount-time ref check, which would log a false error.
  const menuProps = getMenuProps({}, { suppressRefError: true });
  // One stable ref: downshift's merged ref is new on every render, and on React 18 each reattach
  // sets floating-ui state, which loops when a click lands before the hover update is flushed.
  const latestDownshiftMenuRef = useRef(menuProps.ref);
  latestDownshiftMenuRef.current = menuProps.ref;
  const setFloating = refs.setFloating;
  const menuRef = useCallback(
    (node: HTMLUListElement | null) => {
      latestDownshiftMenuRef.current(node);
      setFloating(node);
    },
    [setFloating],
  );

  return (
    <DropdownStyled {...rest} ref={refs.setReference}>
      <TriggerStyled
        $variant={variant}
        $size={size}
        className="trigger"
        title={title}
        {...getToggleButtonProps({
          // downshift selects the highlighted item on these keys but never calls its onClick.
          // During a typeahead search, downshift reads Space as a character, not a choice.
          onKeyDown: (event) => {
            const choosesItem =
              event.key === 'Enter' || (event.key === ' ' && !inputValue);
            if (
              isOpen &&
              highlightedIndex >= 0 &&
              choosesItem &&
              !event.repeat
            ) {
              items[highlightedIndex]?.onClick(event);
            }
          },
        })}
        {...getReferenceProps()}
        {...(triggerAriaLabel
          ? { 'aria-label': triggerAriaLabel, 'aria-labelledby': undefined }
          : {})}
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
      <FloatingPortal root={getPopoverPortalRoot(elements.domReference)}>
        <DropdownMenuStyled
          className="menu-item"
          $isOpen={isOpen}
          $maxHeight={menuMaxHeight}
          style={floatingStyles}
          {...getFloatingProps()}
          {...menuProps}
          ref={menuRef}
        >
          {items.map((item, index) => {
            return (
              <DropdownMenuItemStyled
                className="menu-item-label"
                key={item.label}
                {...getItemProps({
                  item,
                  index,
                  onClick: item.onClick,
                })}
                $isSelected={index === highlightedIndex}
              >
                {item.label}
              </DropdownMenuItemStyled>
            );
          })}
        </DropdownMenuStyled>
      </FloatingPortal>
    </DropdownStyled>
  );
}

export { Dropdown };
