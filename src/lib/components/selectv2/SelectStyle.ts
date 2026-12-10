import Select from 'react-select';
import styled from 'styled-components';
import { spacing } from '../../spacing';
import { fontSize, fontWeight, zIndex } from '../../style/theme';
import { getThemePropSelector } from '../../utils';

type SelectStyleProps = {
  width: string;
  fluid: boolean;
  isDefault: boolean;
  isMenuBottom: boolean;
  itemsPerScrollWindow: number;
  setIsMenuBottom: (isMenuBottom: boolean) => void;
  keyboardFocusEnabled: boolean;
  selectedOption: unknown;
  groupIdPrefix: string;
  groupIndexByLabel: Record<string, number>;
};

const SelectStyle = styled(Select)<SelectStyleProps>`
  font-size: ${fontSize.base};
  box-sizing: border-box;
  width: ${({ width }) => width};
  ${({ fluid }) => fluid && `max-width: 100%; min-width: 0;`}
  ${({ isDefault }) =>
    isDefault ? `height: ${spacing.r32}` : `height: ${spacing.r24}`};

  ${({ isDefault }) => !isDefault && `font-weight: ${fontWeight.bold};`}
  .sc-select__control {
    ${({ isDefault }) =>
      isDefault ? `min-height: ${spacing.r32}` : `min-height: ${spacing.r24}`};
    padding-left: ${({ isDefault }) => (isDefault ? spacing.r8 : spacing.r16)};
    cursor: pointer;

    caret-color: ${({ isDefault }) =>
      getThemePropSelector(isDefault ? 'textSecondary' : 'textPrimary')};
    background-color: ${({ isDefault }) =>
      getThemePropSelector(isDefault ? 'backgroundLevel1' : 'selectedActive')};
    height: auto;
    border-radius: ${({ isDefault }) => (isDefault ? spacing.r4 : spacing.r12)};
    border: ${spacing.r1} solid
      ${({ isDefault }) =>
        getThemePropSelector(isDefault ? 'border' : 'selectedActive')};

    &:hover {
      border: ${spacing.r1} solid
        ${({ isDefault }) =>
          getThemePropSelector(isDefault ? 'infoPrimary' : 'selectedActive')};
      ${({ isDefault }) =>
        !isDefault && `background-color: ${getThemePropSelector('highlight')};`}
    }

    &.sc-select__control--is-disabled {
      pointer-events: auto;
      cursor: not-allowed;
      opacity: 0.5;

      &:hover {
        border: ${spacing.r1} solid
          ${({ isDefault }) =>
            getThemePropSelector(isDefault ? 'border' : 'selectedActive')};
      }
    }

    &.sc-select__control--menu-is-open {
      ${(props) =>
        props.isDefault
          ? `background-color: ${props.theme.backgroundLevel1};`
          : `
            border-radius: ${
              props.isMenuBottom
                ? `${spacing.r12} ${spacing.r12} 0 0`
                : `0 0 ${spacing.r12} ${spacing.r12}`
            };
            background-color: ${props.theme.selectedActive} !important;
      `}
    }

    &.sc-select__control--is-focused {
      .sc-select__placeholder {
        ${(props) => props.isSearchable && `opacity: 0.5;`}
      }
      ${(props) =>
        props.isDefault
          ? `border-color: ${props.theme.infoPrimary};`
          : `
             border-color: ${props.theme.selectedActive};
             background-color: ${props.theme.highlight};
      `}
      box-shadow: none;
      outline: none;
    }

    .sc-select__input-container {
      ${({ isDefault }) => isDefault && `margin-top: ${spacing.r1};`}
      color: ${getThemePropSelector('textPrimary')};
    }

    .sc-select__input {
      font-weight: inherit;
      font-family: inherit;
    }

    .sc-select__placeholder {
      font-style: italic;
      color: ${getThemePropSelector('textSecondary')};
    }

    .sc-select__value-container {
      ${({ isDefault }) => !isDefault && `max-height: ${spacing.r24};`}
      padding: 0;
      display: flex;
      align-items: center;

      .value-container-content {
        display: grid;
        align-items: center;
        flex: 1;
        min-width: 0;
      }

      input {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        opacity: 1 !important;
      }

      .value-container-icon {
        color: ${getThemePropSelector('textPrimary')};
        padding-right: ${spacing.r4};
      }
    }

    .sc-select__single-value {
      color: ${getThemePropSelector('textPrimary')};
    }

    .sc-select__indicator,
    .sc-select__dropdown-indicator {
      padding: 0 ${spacing.r8} 0 ${spacing.r8};
      color: ${({ isDefault }) =>
        getThemePropSelector(isDefault ? 'textSecondary' : 'textPrimary')};
    }
  }

  .sc-select__menu {
    width: ${({ fluid, width }) => (fluid ? '100%' : width)};
    border: ${spacing.r1} solid
      ${({ isDefault }) =>
        getThemePropSelector(isDefault ? 'border' : 'selectedActive')};
    ${(props) =>
      props.options &&
      props.options.length === 0 &&
      !props.isDefault &&
      `
      border: none;
    `}
    color: ${getThemePropSelector('textPrimary')};
    background-color: ${getThemePropSelector('backgroundLevel1')};
    box-sizing: border-box;
    overflow: hidden;
    margin: 0;
    ${(props) =>
      !props.isDefault &&
      `
        border-radius: ${
          props.isMenuBottom
            ? `0 0 ${spacing.r12} ${spacing.r12}`
            : `${spacing.r12} ${spacing.r12} 0 0`
        };
    `}
    z-index: ${zIndex.dropdown};

    .sc-select__menu-list {
      padding: 0;
      overflow: hidden;
      ${({ isDefault, itemsPerScrollWindow }) => {
        // Has to be the option height the rows are actually drawn at, which
        // MenuList also measures react-window's rows with -- a smaller value
        // here silently caps the window below itemsPerScrollWindow.
        const optionHeight = isDefault ? spacing.r40 : spacing.r24;
        return `max-height: calc(${optionHeight} * ${itemsPerScrollWindow} + ${optionHeight} / 2);`;
      }}

      .sc-select__menu-notice {
        color: ${({ isDefault }) =>
          getThemePropSelector(isDefault ? 'textSecondary' : 'textPrimary')};
        &.sc-select__menu-notice--no-options {
          background-color: ${({ isDefault }) =>
            getThemePropSelector(
              isDefault ? 'backgroundLevel3' : 'selectedActive',
            )};
        }
      }
      .sc-tooltip {
        width: 100%;
      }

      div > .react-window-option > .sc-select__option,
      .sc-select__option {
        cursor: pointer;
        background-color: ${getThemePropSelector('backgroundLevel1')};
        height: ${({ isDefault }) => (isDefault ? spacing.r40 : spacing.r24)};
        display: flex;
        align-items: center;
        justify-content: space-between;
        border: ${spacing.r1} solid transparent;
        border-radius: 0;
        ${(props) =>
          props.isDefault &&
          `border-bottom: ${spacing.r1} solid ${props.theme.border};`}
        padding-left: 0;

        .option-icon {
          padding-right: ${spacing.r4};
        }

        &.sc-select__option--is-focused {
          ${({ isDefault }) =>
            isDefault &&
            `background-color: ${getThemePropSelector('backgroundLevel1')};`}
          border: ${spacing.r1} dashed
            ${getThemePropSelector('selectedActive')};
        }

        &.sc-select__option:hover {
          border: ${spacing.r1} solid transparent;
          background-color: ${getThemePropSelector('highlight')};
        }

        &.sc-select__option--is-disabled {
          cursor: not-allowed;
          opacity: 50%;
          background-color: ${getThemePropSelector('backgroundLevel2')};
          font-style: italic;
          i {
            color: ${getThemePropSelector('textPrimary')};
          }
        }

        &.sc-select__option--is-selected {
          &:before {
            content: '';
            background: ${getThemePropSelector('selectedActive')};
            position: absolute;
            right: 0;
            height: ${spacing.r24};
            width: ${spacing.r4};
          }
          background-color: ${getThemePropSelector('highlight')};
          color: ${(props) => props.theme.textPrimary};
        }

        &.sc-select__option--is-disabled:hover {
          opacity: 50%;
          background-color: ${getThemePropSelector('backgroundLevel2')};
        }

        .sc-highlighted-matching-text {
          color: ${getThemePropSelector('selectedActive')};
        }

        .option-value-wrapper {
          display: flex;
          align-items: center;
          width: stretch;
          padding: ${spacing.r4} ${spacing.r8} ${spacing.r4} ${spacing.r16};

          &.option-value-wrapper--grouped {
            padding-left: ${spacing.r32};
          }
        }
      }

      div > .react-window-option > .sc-select__group-heading,
      .sc-select__group-heading {
        box-sizing: border-box;
        height: ${({ isDefault }) => (isDefault ? spacing.r40 : spacing.r24)};
        display: flex;
        align-items: center;
        padding: 0 ${spacing.r8} 0 ${spacing.r16};
        background-color: ${getThemePropSelector('backgroundLevel1')};
        color: ${getThemePropSelector('textSecondary')};
        font-weight: ${fontWeight.bold};
        cursor: default;
        border-top: ${spacing.r1} solid ${getThemePropSelector('border')};
        border-bottom: ${spacing.r1} solid
          ${getThemePropSelector('backgroundLevel3')};

        &.sc-select__group-heading--first {
          border-top: none;
        }
      }

      ${({ isDefault }) =>
        isDefault &&
        `
          div > .react-window-option:first-of-type > .sc-select__option,
          div > .react-window-option:first-of-type > .sc-select__group-heading,
          .sc-select__option:first-of-type,
          .sc-select__group-heading:first-of-type {
            border-radius: ${spacing.r4} ${spacing.r4} 0 0;
          }

          div > .react-window-option:last-of-type > .sc-select__option,
          div > .react-window-option:last-of-type > .sc-select__group-heading,
          .sc-select__option:last-of-type {
            border-bottom: ${spacing.r1} solid transparent;
            border-radius: 0 0 ${spacing.r4} ${spacing.r4};
          }
        `}
    }

    .sc-select__group-descriptions {
      position: absolute;
      width: ${spacing.r1};
      height: ${spacing.r1};
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
`;
export { SelectStyle };
