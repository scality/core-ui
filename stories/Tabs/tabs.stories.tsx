import React from 'react';
import { TextBadge } from '../../src/lib/components/textbadge/TextBadge.component';
import { Tabs, Tab } from '../../src/lib/components/tabsv2/Tabsv2.component';
import { Button } from '../../src/lib/components/buttonv2/Buttonv2.component';
import {
  Form,
  FormGroup,
  FormSection,
} from '../../src/lib/components/form/Form.component';
import { Input } from '../../src/lib/components/inputv2/inputv2';
import { Wrapper, Title } from '../common';
import { BrowserRouter, useLocation } from 'react-router';
import { coreUIAvailableThemes } from '../../src/lib/style/theme';
import styled from 'styled-components';
import { spacing, Stack } from '../../src/lib';

const Content = styled.div`
  padding: ${spacing.r24};
  color: ${(props) => props.theme.textPrimary};
  height: 100%;
`;
export default {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  decorators: [
    (story) => (
      <BrowserRouter>
        <Wrapper style={{ minHeight: '30rem' }}>{story()}</Wrapper>
      </BrowserRouter>
    ),
  ],
  argTypes: {
    activeTabSeparator: {
      control: {
        type: 'color',
      },
    },
  },
};

const messages = [
  'Really long',
  'Long',
  'Really long long long long long',
  'Hello',
];

const generateTab = (n = 10, selectedIndex = 0) => {
  return Array.from(new Array(n)).map((_, index) => (
    <Tab
      key={index}
      path={index === selectedIndex ? '/iframe.html' : `/path${index}`}
      exact={index !== 0}
      label={`Tab ${index}${
        messages.length > index ? ` ${messages[index]}` : ''
      }`}
      textBadge={index % 3 === 0 ? <TextBadge text="0" /> : undefined}
    >
      <Content>Content {index}</Content>
    </Tab>
  ));
};

const customTabStyle = {
  activeTabColor: coreUIAvailableThemes.darkRebrand.selectedActive,
  activeTabSeparator: coreUIAvailableThemes.darkRebrand.statusHealthy,
  tabLineColor: coreUIAvailableThemes.darkRebrand.backgroundLevel3,
  inactiveTabColor: coreUIAvailableThemes.darkRebrand.highlight,
  tabContentColor: coreUIAvailableThemes.darkRebrand.buttonPrimary,
  separatorColor: coreUIAvailableThemes.darkRebrand.statusCritical,
  tabHoverColor: coreUIAvailableThemes.darkRebrand.statusHealthy,
};

const DefaultTabsDetails = (props) => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);

  const details = () => {
    const tabName = query.get('tab');

    if (tabName === 'group') {
      return <Content>Group Content</Content>;
    } else if (tabName === 'role @') {
      return <Content>Roles Content</Content>;
    } else if (tabName === 'policies') {
      return <Content>Policies Content</Content>;
    }

    return <Content>Some Content</Content>;
  };

  return (
    <>
      <Title>
        {location.pathname} / {location.search}
      </Title>

      <Tabs {...props}>
        <Tab path="/path" label="Users" withoutPadding>
          <Content>Users Content</Content>
        </Tab>
        <Tab
          path="/path1"
          query={{
            tab: 'group',
          }}
          label="Groups"
        >
          {details()}
        </Tab>
        <Tab
          path="/path1"
          query={{
            tab: 'role',
          }}
          label="Roles"
          withoutPadding
        >
          <Content>Roles content</Content>
        </Tab>
        <Tab
          path="/path1"
          query={{
            tab: 'policies',
          }}
          label="Policies"
        >
          <Content>Policies content</Content>
        </Tab>
        <Tab path="/path4" label="Storage Location">
          <Content>Storage Location Content</Content>
        </Tab>
        <Tab path="/path5" label="Properties">
          <Content>Properties Content</Content>
        </Tab>
      </Tabs>
    </>
  );
};

export const Default = {
  render: (args) => <DefaultTabsDetails {...args} />,
};

export const CustomizedTabs = {
  ...Default,
  args: { ...customTabStyle },
};

export const FormInATab = {
  render: (args) => (
    <>
      <Title>
        A tab form insets itself, and its tab drops its padding on its own
      </Title>

      <Tabs {...args}>
        <Tab path="/iframe.html" label="Settings">
          <Form
            layout={{ kind: 'tab' }}
            rightActions={
              <Stack gap="r16">
                <Button variant="outline" label="Cancel" />
                <Button variant="primary" label="Save" />
              </Stack>
            }
          >
            <FormSection title={{ name: 'General' }}>
              {[
                'Instance name',
                'Description',
                'Contact',
                'Region',
                'Endpoint',
                'Retention',
              ].map((label) => {
                const id = label.toLowerCase().replace(' ', '-');
                return (
                  <FormGroup
                    key={id}
                    direction="horizontal"
                    label={label}
                    id={id}
                    content={<Input id={id} />}
                  />
                );
              })}
            </FormSection>
          </Form>
        </Tab>

        <Tab path="/path1" label="Members">
          <Content>An ordinary tab keeps its inset.</Content>
        </Tab>
      </Tabs>
    </>
  ),
};

export const ScrollableTabs = {
  render: (args) => (
    <>
      <Title>Default Tabs - scrollable 10 tabs</Title>
      <Tabs {...args}>{generateTab(10, 10)}</Tabs>
      <Title>Default Tabs - scrollable 20 tabs</Title>
      <Tabs {...args}>{generateTab(20, 10)}</Tabs>
      <Title>Default Tabs - scrollable 35 tabs</Title>
      <Tabs {...args}>{generateTab(35, 10)}</Tabs>
    </>
  ),
};

export const WithIconOnlyTab = {
  render: (args) => (
    <Tabs {...args}>
      <Tab
        path="/path"
        label=""
        icon={<i className="fas fa-hat-cowboy" />}
        query={{ tab: 'icon' }}
      >
        <Content>Icon only tab content</Content>
      </Tab>
      <Tab
        path="/path"
        label=""
        icon={<i className="fas fa-hat-cowboy" />}
        textBadge={<TextBadge text="3" />}
        query={{ tab: 'icon-badge' }}
      >
        <Content>Icon and badge tab content</Content>
      </Tab>
      <Tab
        path="/path"
        label="With icon"
        icon={<i className="fas fa-hat-cowboy" />}
        query={{ tab: 'icon-label' }}
      >
        <Content>Icon and label tab content</Content>
      </Tab>
      <Tab path="/path" label="Label only" query={{ tab: 'label' }}>
        <Content>Label only tab content</Content>
      </Tab>
    </Tabs>
  ),
};

export const WithQueryParams = {
  render: (args) => {
    const obj = { search: 'test' };
    return (
      <Tabs {...args}>
        <Tab
          path={'/path'}
          label={`Tab 1`}
          query={{ ...obj, tab: '1' }}
          textBadge={<TextBadge text="test" />}
          icon={<i className="fas fa-hat-cowboy" />}
        >
          <Content>Tab 1 content</Content>
        </Tab>
        <Tab path={'/path'} label={`Tab 2`} query={{ ...obj, tab: '2' }}>
          <Content>Tab 2 content</Content>
        </Tab>
      </Tabs>
    );
  },
};
