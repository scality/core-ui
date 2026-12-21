import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { useState } from 'react';
import { Button } from '../../src/lib/components/buttonv2/Buttonv2.component';
import { Icon } from '../../src/lib/components/icon/Icon.component';
import { Input } from '../../src/lib/components/inputv2/inputv2';
import { Popover } from '../../src/lib/components/popover/Popover.component';
import { Text } from '../../src/lib/components/text/Text.component';
import { Stack } from '../../src/lib/spacing';
import { Wrapper } from '../common';

const meta: Meta<typeof Popover> = {
  title: 'Components/Feedback/Popover',
  component: Popover,
  decorators: [
    (story) => <Wrapper style={{ minHeight: '20rem' }}>{story()}</Wrapper>,
  ],
};
export default meta;

type Story = StoryObj<typeof Popover>;

const Detail = ({ when, what }: { when: string; what: string }) => (
  <Stack gap="r16">
    <Text color="textSecondary">{when}</Text>
    <Text>{what}</Text>
  </Stack>
);

const lastUpgrade = (
  <Stack direction="vertical" gap="r8">
    <Detail
      when="2026-12-03 14:31"
      what="Upgrade from 4.4.0 to 4.4.1 started"
    />
    <Detail when="2026-12-03 16:09" what="Upgrade completed, now on 4.4.1" />
  </Stack>
);

/** Read-only details behind a ghost button in a table row. */
export const Default: Story = {
  render: () => (
    <Stack gap="r8">
      <Text color="textSecondary">Up to date</Text>
      <Popover
        trigger={{
          icon: <Icon name="History" />,
          tooltip: { overlay: 'View the last upgrade', placement: 'top' },
        }}
        label="Last upgrade of site-a"
      >
        {lastUpgrade}
      </Popover>
    </Stack>
  ),
};

/** A short form: focus moves into the popover, Escape gives it back. */
export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <Popover
        trigger={{ label: 'Add label', icon: <Icon name="Create-add" /> }}
        label="Add a label"
        open={open}
        onOpenChange={setOpen}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <Stack direction="vertical" gap="r12">
            <Input id="new-label" aria-label="Label" placeholder="site:paris" />
            <Stack gap="r8">
              <Button type="submit" variant="primary" label="Add" />
              <Button
                type="button"
                variant="outline"
                label="Cancel"
                onClick={() => setOpen(false)}
              />
            </Stack>
          </Stack>
        </form>
      </Popover>
    );
  },
};

/** Wraps at its maximum width. */
export const LongContent: Story = {
  render: () => (
    <Popover trigger={{ label: 'Details', variant: 'outline' }} label="Details">
      <Text>
        The upgrade ran its pre-checks, then the operating system update on
        every node, then the platform upgrade. Each step reports its own start
        and end in the platform's own history.
      </Text>
    </Popover>
  ),
};

const history = Array.from({ length: 30 }, (_, i) => ({
  when: `2026-11-${String(30 - i).padStart(2, '0')} 09:00`,
  what: i % 2 ? 'Upgrade ended' : 'Upgrade started',
}));

/** Taller than the room on its side, it stops at the window's edge and scrolls inside. */
export const TallContent: Story = {
  render: () => (
    <Popover trigger={{ label: 'History', variant: 'outline' }} label="History">
      <Stack direction="vertical" gap="r8">
        {history.map(({ when, what }) => (
          <Detail key={`${when} ${what}`} when={when} what={what} />
        ))}
      </Stack>
    </Popover>
  ),
};

/** Opened near the bottom of the viewport, it flips above its trigger. */
export const NearTheEdge: Story = {
  render: () => (
    <div
      style={{
        height: '20rem',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <Popover
        trigger={{
          icon: <Icon name="History" />,
          tooltip: { overlay: 'View the last upgrade', placement: 'top' },
        }}
        label="Last upgrade of site-z"
      >
        {lastUpgrade}
      </Popover>
    </div>
  ),
};
