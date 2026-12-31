import { action } from 'storybook/actions';
import React, { useState } from 'react';
import { Icon } from '../../src/lib';
import { Button } from '../../src/lib/components/buttonv2/Buttonv2.component';
import { Dropdown } from '../../src/lib/components/dropdown/Dropdown.component';
import { Drawer } from '../../src/lib/components/drawer/Drawer.component';
import { Modal } from '../../src/lib/components/modal/Modal.component';
import { Wrapper } from '../common';
import {
  iconArgType,
  sizesOptions as sizes,
  variantsOptions as variants,
} from '../controls';

const items = [
  {
    label: 'About',
    onClick: action('About clicked'),
    'data-cy': 'About',
  },
  {
    label: 'Documentation',
    onClick: action('Documentation clicked'),
    'data-cy': 'Documentation',
  },
  {
    label: 'Onboarding',
    onClick: action('Onboarding clicked'),
    'data-cy': 'Onboarding',
  },
];

export default {
  title: 'Components/Navigation/Dropdown',
  component: Dropdown,
  decorators: [
    (story) => (
      <Wrapper
        style={{
          minHeight: '40vh',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0',
        }}
        className="storybook-dropdown"
      >
        {story()}
      </Wrapper>
    ),
  ],
  args: {
    items,
  },
  argTypes: {
    icon: iconArgType,
    size: {
      options: sizes,
      control: {
        type: 'radio',
      },
    },
    variant: {
      options: variants,
      control: {
        type: 'radio',
      },
    },
  },
  render: ({ icon, items, ...args }) => (
    <Dropdown
      items={items}
      icon={icon && <Icon name={icon}></Icon>}
      {...args}
    />
  ),
};

export const Playground = {
  args: {
    text: 'Playground',
  },
};

export const DropdownWithText = {
  args: {
    text: 'Help',
  },
};

export const DropdownWithIcon = {
  args: {
    icon: 'Info-circle',
    'aria-label': 'Help',
    caret: false,
  },
};

export const DropdownWithTextAndIcon = {
  args: {
    text: 'Help',
    icon: 'Info-circle',
  },
};

export const DropdownVariant = {
  render: ({ icon, ...args }) => {
    return (
      <>
        {variants.map((variant, i) => {
          return (
            <Dropdown
              key={i}
              items={items}
              icon={icon && <Icon name={icon}></Icon>}
              text="Help"
              variant={variant}
              {...args}
            />
          );
        })}
      </>
    );
  },
};

export const DifferentSizes = {
  render: ({ icon, ...args }) => {
    return (
      <>
        {sizes.map((size, i) => {
          return (
            <Dropdown
              key={i}
              items={items}
              icon={icon && <Icon name={icon}></Icon>}
              text="Help"
              size={size}
              {...args}
            />
          );
        })}
      </>
    );
  },
  args: {
    text: 'Help',
    icon: 'Info-circle',
  },
};

export const DropdownInModal = {
  render: ({ icon, items, ...args }) => {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);
    return (
      <>
        <Button
          label="Open modal"
          variant="primary"
          onClick={() => setIsOpen(true)}
        />
        <Modal
          title="Choose a section"
          isOpen={isOpen}
          close={close}
          actions={{
            cancel: { onClick: close },
            confirm: { label: 'Done', onClick: close },
          }}
        >
          <Dropdown
            items={items}
            icon={icon && <Icon name={icon}></Icon>}
            {...args}
          />
        </Modal>
      </>
    );
  },
  args: {
    text: 'Help',
  },
};

export const DropdownInDrawer = {
  render: ({ icon, items, ...args }) => {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);
    return (
      <>
        <Button
          label="Open drawer"
          variant="primary"
          onClick={() => setIsOpen(true)}
        />
        <Drawer isOpen={isOpen} close={close} title="Settings" overlay={false}>
          <Dropdown
            items={items}
            icon={icon && <Icon name={icon}></Icon>}
            {...args}
          />
        </Drawer>
      </>
    );
  },
  args: {
    text: 'Help',
  },
};

export const NavigationMenu = {
  args: {
    text: 'Views',
    items: [
      {
        label: 'Overview',
        selected: true,
        onClick: action('Overview clicked'),
      },
      { label: 'Settings', onClick: action('Settings clicked') },
      {
        label: (
          <>
            <Icon name="Log-out" /> Sign out
          </>
        ),
        onClick: action('Sign out clicked'),
      },
    ],
  },
};

const timespans = ['Last 1 hour', 'Last 24 hours', 'Last 7 days'];

export const ValueChoice = {
  render: () => {
    const [timespan, setTimespan] = useState('Last 24 hours');
    return (
      <Dropdown
        icon={<Icon name="History" />}
        text={timespan}
        aria-label={`Time span: ${timespan}`}
        items={timespans.map((label) => ({
          label,
          checked: label === timespan,
          onClick: () => setTimespan(label),
        }))}
      />
    );
  },
};
