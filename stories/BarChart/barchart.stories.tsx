import { Meta, StoryObj } from '@storybook/react-webpack5';
import React, { useState } from 'react';
import { useTheme } from 'styled-components';
import {
  Barchart,
  BarchartProps,
  BarchartSortFn,
  BarchartTooltipFn,
  ChartLegendWrapper,
  ChartLegend,
} from '../../src/lib/components/charts';
import { Button } from '../../src/lib/components/buttonv2/Buttonv2.component';
import { Text } from '../../src/lib/components/text/Text.component';
import { spacing, Stack, Wrap } from '../../src/lib/spacing';
import { CoreUITheme } from '../../src/lib/style/theme';
import { Wrapper } from '../common';

type Story = StoryObj<typeof Barchart>;

const meta: Meta<typeof Barchart> = {
  title: 'Components/Data Display/Charts/Barchart',
  component: Barchart,
  decorators: [
    (story) => (
      <Wrapper style={{ height: '100vh', width: '100vw' }}>{story()}</Wrapper>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const Playground: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const exampleData = [
      {
        label: 'Success',
        data: [
          ['category1', 0.001],
          ['category2', 0.005],
          ['category3', 0.002],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 0.01],
          ['category2', 0.05],
          ['category3', 0.02],
        ],
      },
    ] as const;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Stack direction="vertical" gap="r16">
          <Barchart
            type={{ type: 'category' }}
            bars={exampleData}
            title="Playground"
          />
          <ChartLegend shape="rectangle" direction="horizontal" />
        </Stack>
      </ChartLegendWrapper>
    );
  },
};

export const AllZeroValues: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const allZeroData = [
      {
        label: 'Success',
        data: [
          ['category1', 0],
          ['category2', 0],
          ['category3', 0],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 0],
          ['category2', 0],
          ['category3', 0],
        ],
      },
    ] as const;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Stack direction="vertical" gap="r16">
          <Barchart
            type={{ type: 'category' }}
            bars={allZeroData}
            title="All Zero Values"
          />
          <ChartLegend shape="rectangle" direction="horizontal" />
        </Stack>
      </ChartLegendWrapper>
    );
  },
};

const timeData7Days = [
  {
    label: 'Success',
    data: [
      // 7 days ago - aligned to the exact timestamp that generateTimestamps will create
      [new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), 15],
      // 6 days ago
      [new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), 12],
      // 5 days ago
      [new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), 30],
      // 4 days ago
      [new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), 20],
      // 3 days ago
      [new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), 25],
      // 2 days ago
      [new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), 18],
      // 1 day ago
      [new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), 32],
    ],
  },
  {
    label: 'Failed',
    data: [
      // 7 days ago
      [new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), 5],
      // 6 days ago
      [new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), 8],
      // 5 days ago
      [new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), 2],
      // 4 days ago
      [new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), 12],
      // 3 days ago
      [new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), 6],
      // 2 days ago
      [new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), 9],
      // 1 day ago
      [new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), 7],
    ],
  },
] as const;

export const Time7Days: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Stack direction="vertical" gap="r16">
          <Barchart
            title="Time 7 Days"
            type={{
              type: 'time',
              timeRange: {
                startDate: new Date(
                  new Date(Date.now()).setHours(0, 0, 0, 0) -
                    7 * 24 * 60 * 60 * 1000,
                ),
                endDate: new Date(
                  new Date(Date.now()).setHours(0, 0, 0, 0) -
                    1 * 24 * 60 * 60 * 1000,
                ),
                interval: 24 * 60 * 60 * 1000,
              },
            }}
            bars={timeData7Days}
          />
          <ChartLegend shape="line" />
        </Stack>
      </ChartLegendWrapper>
    );
  },
};

const timeData7DaysWithMissingData = [
  {
    label: 'Success',
    data: [
      // 7 days ago
      [new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 12), 15],
      // 5 days ago
      [new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), 30],
      // 4 days ago
      [new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), 20],
      // 3 days ago
      // 2 days ago
      [new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), 18],
      // 1 day ago
      [new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), 32],
    ],
  },
  {
    label: 'Failed',
    data: [
      // 7 days ago
      [new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), 5],
      // 6 days ago
      // 5 days ago
      [new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), 1],
      // 4 days ago
      // 3 days ago
      [new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), 6],
      // 2 days ago
      [new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), 9],
      // 1 day ago
      [new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), 7],
    ],
  },
] as const;

export const Time7DaysWithMissingData: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Barchart
          title="Time 7 Days With Missing Data"
          type={{
            type: 'time',
            timeRange: {
              startDate: new Date(
                new Date(Date.now()).setHours(0, 0, 0, 0) -
                  7 * 24 * 60 * 60 * 1000,
              ),
              endDate: new Date(
                new Date(Date.now()).setHours(0, 0, 0, 0) -
                  1 * 24 * 60 * 60 * 1000,
              ),
              interval: 24 * 60 * 60 * 1000,
            },
          }}
          bars={timeData7DaysWithMissingData}
        />
      </ChartLegendWrapper>
    );
  },
};

const timeDataLast24Hours = [
  {
    label: 'Success',
    data: [
      [new Date(Date.now() - 24 * 60 * 60 * 1000), 15],
      [new Date(Date.now() - 23 * 60 * 60 * 1000), 12],
      [new Date(Date.now() - 22 * 60 * 60 * 1000), 30],
      [new Date(Date.now() - 21 * 60 * 60 * 1000), 20],
      [new Date(Date.now() - 20 * 60 * 60 * 1000), 25],
      [new Date(Date.now() - 19 * 60 * 60 * 1000), 18],
      [new Date(Date.now() - 18 * 60 * 60 * 1000), 32],
      [new Date(Date.now() - 17 * 60 * 60 * 1000), 19],
      [new Date(Date.now() - 16 * 60 * 60 * 1000), 10],
      [new Date(Date.now() - 15 * 60 * 60 * 1000), 11],
      [new Date(Date.now() - 14 * 60 * 60 * 1000), 12],
      [new Date(Date.now() - 13 * 60 * 60 * 1000), 13],
      [new Date(Date.now() - 12 * 60 * 60 * 1000), 11],
      [new Date(Date.now() - 11 * 60 * 60 * 1000), 17],
      [new Date(Date.now() - 10 * 60 * 60 * 1000), 16],
      [new Date(Date.now() - 9 * 60 * 60 * 1000), 13],
      [new Date(Date.now() - 8 * 60 * 60 * 1000), 15],
      [new Date(Date.now() - 7 * 60 * 60 * 1000), 16],
      [new Date(Date.now() - 6 * 60 * 60 * 1000), 17],
      [new Date(Date.now() - 5 * 60 * 60 * 1000), 18],
      [new Date(Date.now() - 4 * 60 * 60 * 1000), 19],
      [new Date(Date.now() - 3 * 60 * 60 * 1000), 20],
      [new Date(Date.now() - 2 * 60 * 60 * 1000), 21],
      [new Date(Date.now() - 1 * 60 * 60 * 1000), 22],
    ],
  },
  {
    label: 'Failed',
    data: [
      [new Date(Date.now() - 24 * 60 * 60 * 1000), 5],
      [new Date(Date.now() - 23 * 60 * 60 * 1000), 8],
      [new Date(Date.now() - 22 * 60 * 60 * 1000), 2],
      [new Date(Date.now() - 21 * 60 * 60 * 1000), 12],
      [new Date(Date.now() - 20 * 60 * 60 * 1000), 6],
      [new Date(Date.now() - 19 * 60 * 60 * 1000), 9],
      [new Date(Date.now() - 18 * 60 * 60 * 1000), 7],
      [new Date(Date.now() - 17 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 16 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 15 * 60 * 60 * 1000), 2],
      [new Date(Date.now() - 14 * 60 * 60 * 1000), 4],
      [new Date(Date.now() - 13 * 60 * 60 * 1000), 2],
      [new Date(Date.now() - 12 * 60 * 60 * 1000), 3],
      [new Date(Date.now() - 11 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 10 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 9 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 8 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 7 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 6 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 5 * 60 * 60 * 1000), 1],
      [new Date(Date.now() - 4 * 60 * 60 * 1000), 5],
      [new Date(Date.now() - 3 * 60 * 60 * 1000), 3],
      [new Date(Date.now() - 2 * 60 * 60 * 1000), 2],
      [new Date(Date.now() - 1 * 60 * 60 * 1000), 1],
    ],
  },
] as const;

export const TimeLast24Hours: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
      >
        <Barchart
          title="Time Last 24 Hours"
          type={{
            type: 'time',
            timeRange: {
              startDate: new Date(
                new Date(Date.now()).setMinutes(0, 0, 0) - 24 * 60 * 60 * 1000,
              ),
              endDate: new Date(new Date(Date.now()).setMinutes(0, 0, 0)),
              interval: 60 * 60 * 1000,
            },
          }}
          bars={timeDataLast24Hours}
        />
      </ChartLegendWrapper>
    );
  },
};

const capacityDataWithUnitRange = [
  {
    label: 'Free',
    data: [
      ['category1', 2000000],
      ['category2', 4000000],
      ['category3', 6000000],
    ],
  },
  {
    label: 'Used',
    data: [
      ['category1', 8000000],
      ['category2', 10000000],
      ['category3', 12000000],
    ],
  },
] as const;

export const CapacityWithUnitRange: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    return (
      <ChartLegendWrapper
        colorSet={{
          Free: theme.selectedActive,
          Used: theme.infoSecondary,
        }}
      >
        <Barchart
          title="Capacity With Unit Range"
          type={{ type: 'category' }}
          bars={capacityDataWithUnitRange}
          unitRange={[
            {
              threshold: 0,
              label: 'B',
            },
            {
              threshold: 1024,
              label: 'KiB',
            },
            {
              threshold: 1024 * 1024,
              label: 'MiB',
            },
            {
              threshold: 1024 * 1024 * 1024,
              label: 'GiB',
            },
          ]}
        />
      </ChartLegendWrapper>
    );
  },
};

const stackedData: BarchartProps<
  {
    label: 'Success' | 'Failed' | 'Warning';
    data: [string, number][];
  }[]
>['bars'] = [
  {
    label: 'Success',
    data: [
      ['category1', 25],
      ['category2', 72],
      ['category3', 52],
    ],
  },
  {
    label: 'Failed',
    data: [
      ['category1', 0],
      ['category2', 0],
      ['category3', 0],
    ],
  },
  {
    label: 'Warning',
    data: [
      ['category1', 0],
      ['category2', 0],
      ['category3', 0],
    ],
  },
];

export const Stacked: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
          Warning: theme.statusWarning,
        }}
        sortOrder="status"
      >
        <Stack direction="vertical" gap="r16">
          <Barchart
            type={{ type: 'category' }}
            bars={stackedData}
            stacked
            title="Stacked"
          />
          <ChartLegend shape="rectangle" />
        </Stack>
      </ChartLegendWrapper>
    );
  },
};

export const DefaultSort: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const defaultSortData = [
      {
        label: 'Success',
        data: [
          ['AZ', 15],
          ['BB', 10],
          ['CC', 25],
          ['DD', 18],
          ['AA', 22],
          ['EE', 15],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['AZ', 8],
          ['BB', 1],
          ['CC', 3],
          ['DD', 1],
          ['AA', 5],
          ['EE', 5],
        ],
      },
    ] as const;
    const customSort: BarchartSortFn<typeof defaultSortData> = (
      pointA,
      pointB,
    ) => {
      const totalA = pointA.Success + pointA.Failed;
      const totalB = pointB.Success + pointB.Failed;
      return totalA - totalB > 0 ? -1 : totalA - totalB < 0 ? 1 : 0; // Descending order
    };
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Barchart
          type={{ type: 'category' }}
          stacked
          bars={defaultSortData}
          defaultSort={customSort}
          title="Default Sort"
        />
      </ChartLegendWrapper>
    );
  },
};

export const WithCustomTooltip: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const exampleData = [
      {
        label: 'Success',
        data: [
          ['category1', 2],
          ['category2', 4],
          ['category3', 6],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 8],
          ['category2', 10],
          ['category3', 12],
        ],
      },
    ] as const;
    const customTooltip: BarchartTooltipFn<typeof exampleData> = (pointA) => {
      return (
        <Stack
          direction="vertical"
          gap="r4"
          style={{
            width: '150px',
            backgroundColor: 'black',
            padding: '10px',
            borderRadius: '10px',
            color: 'white',
          }}
        >
          <Text style={{ textAlign: 'center', color: 'white' }}>
            {pointA.category}
          </Text>
          {pointA.values.map((point) => (
            <Text
              key={point.label}
              isEmphazed={point.isHovered}
              style={{
                color: point.isHovered ? 'yellow' : 'white',
              }}
            >
              <Wrap>
                <span>{point.label}:</span>
                <span>{point.value}</span>
              </Wrap>
            </Text>
          ))}
        </Stack>
      );
    };
    return (
      <Stack direction="vertical" gap="r16">
        <Text variant="Large">External Tooltip & Sort Functions</Text>
        <Text variant="Basic" color="textSecondary">
          Tooltip and sort functions defined outside with full type safety
        </Text>
        <ChartLegendWrapper
          colorSet={{
            Success: theme.statusHealthy,
            Failed: theme.statusCritical,
          }}
          sortOrder="status"
        >
          <Stack direction="vertical" gap="r16">
            <Barchart
              title="Custom Tooltip"
              type={{ type: 'category' }}
              bars={exampleData}
              tooltip={customTooltip}
              height={300}
            />
            <ChartLegend shape="line" />
          </Stack>
        </ChartLegendWrapper>
      </Stack>
    );
  },
};

const exampleData = [
  {
    label: 'Success',
    data: [
      ['category1', 1000000],
      ['category2', 2000000],
      ['category3', 3000000],
    ],
  },
  {
    label: 'Failed',
    data: [
      ['category1', 1000000],
      ['category2', 2000000],
      ['category3', 3000000],
    ],
  },
] as const;

export const StatusColors: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const statusData = [
      {
        label: 'Success Rate',
        data: [
          ['API', 95],
          ['Database', 87],
          ['Queue', 92],
        ],
      },
      {
        label: 'Failed Requests',
        data: [
          ['API', 5],
          ['Database', 13],
          ['Queue', 8],
        ],
      },
      {
        label: 'Warning Events',
        data: [
          ['API', 2],
          ['Database', 4],
          ['Queue', 1],
        ],
      },
    ] as const;
    return (
      <ChartLegendWrapper
        colorSet={{
          'Success Rate': theme.statusHealthy,
          'Failed Requests': theme.statusCritical,
          'Warning Events': theme.statusWarning,
        }}
        sortOrder={(a, b) => {
          const statusOrder: Record<string, number> = {
            'Success Rate': 0,
            'Warning Events': 1,
            'Failed Requests': 2,
          };
          return statusOrder[a] - statusOrder[b];
        }}
      >
        <Stack direction="vertical" gap="r16">
          <Barchart
            type={{ type: 'category' }}
            bars={statusData}
            stacked
            title="System Health Metrics"
          />
          <ChartLegend shape="rectangle" />
        </Stack>
      </ChartLegendWrapper>
    );
  },
};

export const LegendShapes: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const exampleData = [
      {
        label: 'Success',
        data: [
          ['category1', 25],
          ['category2', 40],
          ['category3', 35],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 15],
          ['category2', 20],
          ['category3', 18],
        ],
      },
      {
        label: 'Warning',
        data: [
          ['category1', 8],
          ['category2', 12],
          ['category3', 10],
        ],
      },
    ] as const;
    return (
      <Stack direction="vertical" gap="r24">
        <Text variant="Large">Legend Shapes</Text>

        <ChartLegendWrapper
          colorSet={{
            Success: theme.statusHealthy,
            Failed: theme.statusCritical,
            Warning: theme.statusWarning,
          }}
          sortOrder="status"
        >
          <Stack direction="vertical" gap="r16">
            <Barchart
              type={{ type: 'category' }}
              bars={exampleData}
              height={200}
              title="Horizontal Rectangle Legend"
            />
            <ChartLegend shape="rectangle" />
          </Stack>
        </ChartLegendWrapper>
        <ChartLegendWrapper
          colorSet={{
            Success: theme.statusHealthy,
            Failed: theme.statusCritical,
            Warning: theme.statusWarning,
          }}
          sortOrder="status"
        >
          <Stack direction="vertical" gap="r16">
            <Barchart
              type={{ type: 'category' }}
              bars={exampleData}
              height={200}
              title="Vertical Line Legend"
            />
            <ChartLegend shape="line" direction="vertical" />
          </Stack>
        </ChartLegendWrapper>
      </Stack>
    );
  },
};

export const BarchartsWithSingleLegend: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const exampleData = [
      {
        label: 'Success',
        data: [
          ['category1', 25],
          ['category2', 40],
          ['category3', 35],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 15],
          ['category2', 20],
          ['category3', 18],
        ],
      },
      {
        label: 'Warning',
        data: [
          ['category1', 8],
          ['category2', 12],
          ['category3', 10],
        ],
      },
    ] as const;
    return (
      <Stack direction="vertical" gap="r24">
        <Text variant="Large">Barcharts with Single Shared Legend</Text>

        <ChartLegendWrapper
          colorSet={{
            Success: theme.statusHealthy,
            Failed: theme.statusCritical,
            Warning: theme.statusWarning,
          }}
          sortOrder="status"
        >
          <Barchart
            type={{ type: 'category' }}
            bars={exampleData}
            height={200}
            title="Barchart 1"
          />

          <Barchart
            type={{ type: 'category' }}
            bars={exampleData}
            height={200}
            title="Barchart 2"
          />
          <ChartLegend shape="rectangle" />
        </ChartLegendWrapper>
      </Stack>
    );
  },
};

export const ErrorState: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Barchart
          type={{ type: 'category' }}
          bars={[]}
          isError
          title="Error State"
          helpTooltip="This chart data could not be loaded"
        />
        <ChartLegend shape="rectangle" />
      </ChartLegendWrapper>
    );
  },
};

export const StackedBarSort: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const [sort, setSort] = useState<'default' | 'legend'>('default');
    const statusesData = [
      {
        label: 'Success',
        data: [
          ['category1', 100],
          ['category2', 80],
          ['category3', 50],
        ],
      },
      {
        label: 'Warning',
        data: [
          ['category1', 10],
          ['category2', 20],
          ['category3', 30],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 30],
          ['category2', 40],
          ['category3', 50],
        ],
      },
    ] as const;
    return (
      <ChartLegendWrapper
        colorSet={{
          Success: theme.statusHealthy,
          Warning: theme.statusWarning,
          Failed: theme.statusCritical,
        }}
        sortOrder="status"
      >
        <Barchart
          type={{ type: 'category' }}
          bars={statusesData}
          stacked
          stackedBarSort={sort}
          title="Stacked Bar Chart"
          helpTooltip="This chart data could not be loaded"
          rightTitle={
            <Button
              label={sort === 'default' ? 'Sort by Legend' : 'Sort by Default'}
              onClick={() => setSort(sort === 'default' ? 'legend' : 'default')}
            />
          }
        />
        <ChartLegend shape="rectangle" />
      </ChartLegendWrapper>
    );
  },
};

export const CompleteExample: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<
      BarchartProps<typeof data>['bars'] | undefined
    >(undefined);
    const customTooltip: BarchartTooltipFn<typeof data> = (pointA) => {
      return (
        <Stack
          direction="vertical"
          gap="r4"
          style={{
            width: '150px',
            backgroundColor: 'black',
            padding: '10px',
            borderRadius: '10px',
            color: 'white',
          }}
        >
          <Text style={{ textAlign: 'center', color: 'white' }}>
            {pointA.category}
          </Text>
          {pointA.values.map((point) => (
            <Text
              key={point.label}
              isEmphazed={point.isHovered}
              style={{
                fontWeight: point.isHovered ? 'bold' : 'normal',
              }}
            >
              <Wrap>
                <span>{point.label}:</span>
                <span>{point.value}</span>
              </Wrap>
            </Text>
          ))}
        </Stack>
      );
    };
    return (
      <div
        style={{
          width: '50%',
          padding: spacing.r16,
          borderRadius: spacing.r8,
          backgroundColor: theme.backgroundLevel2,
        }}
      >
        <ChartLegendWrapper
          colorSet={{
            Success: 'lineColor1',
            Failed: 'lineColor2',
          }}
          sortOrder="status"
        >
          <Barchart
            type={{ type: 'category' }}
            title="Loading BarChart"
            helpTooltip="Click on the button to load or unload data"
            secondaryTitle={isLoading ? 'Loading...' : 'Loaded data'}
            rightTitle={
              <Button
                label={isLoading ? 'Load data' : 'Fake loading data'}
                onClick={() => {
                  setIsLoading(!isLoading);
                  if (isLoading) {
                    setData(exampleData);
                  } else {
                    setData(undefined);
                  }
                }}
              />
            }
            bars={data}
            tooltip={customTooltip}
            isLoading={isLoading}
            height={200}
          />
          <ChartLegend shape="rectangle" direction="horizontal" />
        </ChartLegendWrapper>
      </div>
    );
  },
};

export const Histogram: Story = {
  render: () => {
    const histogramData = [
      {
        label: 'Success',
        data: [
          ['0-10', 1],
          ['10-20', 5],
          ['20-30', 15],
          ['30-40', 40],
          ['40-50', 45],
          ['50-60', 50],
          ['60-70', 40],
          ['70-80', 15],
          ['80-90', 5],
          ['90-100', 1],
        ],
      },
    ] as const;
    const theme = useTheme() as CoreUITheme;
    return (
      <div style={{ width: '50%', padding: spacing.r16 }}>
        <ChartLegendWrapper
          colorSet={{
            Success: theme.statusHealthy,
          }}
        >
          <Barchart
            type={{ type: 'category', gap: 0 }}
            bars={histogramData}
            title="Histogram"
          />
          <ChartLegend shape="rectangle" />
        </ChartLegendWrapper>
      </div>
    );
  },
};

/**
 * A bucket label may contain a `"\n"` to render on two lines — here the bucket
 * that crosses midnight shows the date (`02 Jun`) on a second line. The caller
 * supplies these strings; the chart renders them as-is via `CustomTick`'s
 * multi-line support.
 *
 * The values span several orders of magnitude (like a response-code histogram),
 * so `unitRange` scales the axis to `k` while the tooltip re-derives each unit
 * per value — the `Success` bars read e.g. `4.5 k`, the small `Errors` series
 * stays bare (`12`) in the same tooltip.
 */
export const HistogramWithMultilineLabels: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const labels = [
      '11:00',
      '14:00',
      '17:00',
      '20:00',
      '23:00',
      '02:00\n02 Jun',
      '05:00',
      '08:00',
    ];
    const success = [1840, 3020, 4500, 5010, 4200, 2000, 1500, 2500];
    const errors = [12, 30, 8, 45, 6, 9, 4, 15];
    const histogramData = [
      {
        label: 'Success',
        data: labels.map((label, i) => [label, success[i]] as [string, number]),
      },
      {
        label: 'Errors',
        data: labels.map((label, i) => [label, errors[i]] as [string, number]),
      },
    ];
    return (
      <div style={{ width: '50%', padding: spacing.r16 }}>
        <ChartLegendWrapper
          colorSet={{
            Success: theme.statusHealthy,
            Errors: theme.statusCritical,
          }}
        >
          <Barchart
            type={{ type: 'category', gap: 0 }}
            bars={histogramData}
            stacked
            unitRange={[
              { threshold: 1, label: '' },
              { threshold: 1000, label: 'k' },
              { threshold: 1000000, label: 'M' },
            ]}
            title="Requests over 24h"
          />
          <ChartLegend shape="rectangle" />
        </ChartLegendWrapper>
      </div>
    );
  },
};

export const ModernPreset: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const data = [
      {
        label: 'Success',
        data: [
          ['category1', 25],
          ['category2', 40],
          ['category3', 35],
          ['category4', 28],
          ['category5', 47],
        ],
      },
      {
        label: 'Failed',
        data: [
          ['category1', 8],
          ['category2', 12],
          ['category3', 6],
          ['category4', 15],
          ['category5', 9],
        ],
      },
    ] as const;
    return (
      <Stack direction="vertical" gap="r24" style={{ width: '600px' }}>
        <div
          style={{
            padding: spacing.r16,
            borderRadius: spacing.r8,
            backgroundColor: theme.backgroundLevel2,
          }}
        >
          <Text variant="Large">Default preset</Text>
          <ChartLegendWrapper
            colorSet={{
              Success: theme.statusHealthy,
              Failed: theme.statusCritical,
            }}
            sortOrder="status"
          >
            <Stack direction="vertical" gap="r16">
              <Barchart
                type={{ type: 'category' }}
                bars={data}
                title="Operations"
                displayPreset="default"
              />
              <ChartLegend shape="rectangle" direction="horizontal" />
            </Stack>
          </ChartLegendWrapper>
        </div>

        <div
          style={{
            padding: spacing.r16,
            borderRadius: spacing.r8,
            backgroundColor: theme.backgroundLevel2,
          }}
        >
          <Text variant="Large">Modern preset</Text>
          <ChartLegendWrapper
            colorSet={{
              Success: theme.statusHealthy,
              Failed: theme.statusCritical,
            }}
            sortOrder="status"
          >
            <Stack direction="vertical" gap="r16">
              <Barchart
                type={{ type: 'category' }}
                bars={data}
                title="Operations"
                displayPreset="modern"
              />
              <ChartLegend shape="rectangle" direction="horizontal" />
            </Stack>
          </ChartLegendWrapper>
        </div>
      </Stack>
    );
  },
};

export const StackedHistogram: Story = {
  render: () => {
    const histogramData = [
      {
        label: 'Test 1',
        data: [
          ['0-10', 1],
          ['10-20', 5],
          ['20-30', 15],
          ['30-40', 40],
          ['40-50', 45],
          ['50-60', 50],
          ['60-70', 40],
          ['70-80', 15],
          ['80-90', 5],
          ['90-100', 1],
        ],
      },
      {
        label: 'Test 2',
        data: [
          ['0-10', 1],
          ['10-20', 2],
          ['20-30', 4],
          ['30-40', 4],
          ['40-50', 5],
          ['50-60', 6],
          ['60-70', 6],
          ['70-80', 3],
          ['80-90', 2],
          ['90-100', 1],
        ],
      },
    ] as const;
    const theme = useTheme() as CoreUITheme;
    return (
      <div
        style={{
          width: '50%',
          padding: spacing.r16,
          backgroundColor: theme.backgroundLevel2,
        }}
      >
        <ChartLegendWrapper
          colorSet={{
            'Test 1': theme.statusHealthy,
            'Test 2': theme.statusWarning,
          }}
        >
          <Barchart
            type={{ type: 'category', gap: 0 }}
            bars={histogramData}
            title="Stacked Histogram"
            stacked
          />
          <ChartLegend shape="rectangle" />
        </ChartLegendWrapper>
      </div>
    );
  },
};

/**
 * The same dataset on both scales.
 *
 * Values spanning four orders of magnitude are the case a linear axis cannot serve: the axis is
 * sized by the largest bar, so everything below one thousandth of it lands on the baseline and
 * reads as zero. A log axis gives every decade the same height, so "2" and "40 000" are both
 * legible — at the cost of no longer being able to compare bars by eye, which is the trade-off to
 * make consciously.
 *
 * Note that the scale is a display choice only: no value is rescaled, and the tooltips still read
 * 2, 45, 1200 and 40000.
 *
 * `category5` is 0. Zero has no logarithm, so the axis reserves a slot below its first decade,
 * labels it `0`, and draws the bar there as a stub — visible, and distinct from an absent bar,
 * which draws nothing at all. The tooltip still reads 0.
 */
export const LogarithmicScale: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const spanningData = [
      {
        label: 'Requests',
        data: [
          ['category1', 2],
          ['category2', 45],
          ['category3', 1200],
          ['category4', 40000],
          ['category5', 0],
        ],
      },
    ] as const;

    return (
      <div style={{ width: '60%', padding: spacing.r16 }}>
        <ChartLegendWrapper colorSet={{ Requests: theme.statusHealthy }}>
          <Stack direction="vertical" gap="r24">
            <Stack direction="vertical" gap="r8">
              <Text variant="Basic" isEmphazed>
                Linear — only the tallest bar is readable
              </Text>
              <Barchart
                type={{ type: 'category' }}
                bars={spanningData}
                title="Requests per endpoint"
                height={200}
              />
            </Stack>
            <Stack direction="vertical" gap="r8">
              <Text variant="Basic" isEmphazed>
                Logarithmic — one decade per step; category5 (0) sits at the
                reserved 0
              </Text>
              <Barchart
                type={{ type: 'category' }}
                bars={spanningData}
                title="Requests per endpoint"
                height={200}
                yAxisScale="log"
              />
            </Stack>
            <ChartLegend shape="rectangle" direction="horizontal" />
          </Stack>
        </ChartLegendWrapper>
      </div>
    );
  },
};

/**
 * An axis whose decades fall under the scientific threshold.
 *
 * Below `1e-3` the tick labels switch from decimals to scientific notation — `0.001` is the last
 * decade written out in full, and everything under it reads as a bare power. The switch is
 * `formatISONumber`'s, so the axis changes notation exactly where every other number in the
 * library does.
 *
 * A 5xx error rate is the shape that gets here: healthy endpoints sit several decades below the
 * one endpoint that is failing, and a linear axis collapses all of them onto zero.
 */
export const LogarithmicScaleBelowTheScientificThreshold: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const tinyData = [
      {
        label: 'Error rate',
        data: [
          ['frontend', 0.42],
          ['objects', 0.0031],
          ['iam', 0.000042],
          ['metadata', 0.0000015],
          ['storage', 0],
        ],
      },
    ] as const;

    return (
      <div style={{ width: '60%', padding: spacing.r16 }}>
        <ChartLegendWrapper colorSet={{ 'Error rate': theme.statusWarning }}>
          <Stack direction="vertical" gap="r24">
            <Stack direction="vertical" gap="r8">
              <Text variant="Basic" isEmphazed>
                Linear — every endpoint but the first reads as zero
              </Text>
              <Barchart
                type={{ type: 'category' }}
                bars={tinyData}
                title="5xx error rate per service (%)"
                height={200}
              />
            </Stack>
            <Stack direction="vertical" gap="r8">
              <Text variant="Basic" isEmphazed>
                Logarithmic — 0.001 is spelled out, 1e-4 and below are bare
                powers
              </Text>
              <Barchart
                type={{ type: 'category' }}
                bars={tinyData}
                title="5xx error rate per service (%)"
                height={200}
                yAxisScale="log"
              />
            </Stack>
            <ChartLegend shape="rectangle" direction="horizontal" />
          </Stack>
        </ChartLegendWrapper>
      </div>
    );
  },
};

/**
 * A **linear** axis whose whole domain sits under the scientific threshold.
 *
 * The tick labels are what this one is about, not the scale: with no bar above `4.2e-4`, every
 * tick of the linear axis is written in scientific notation. What precedes the `e` keeps a fixed
 * two digits — `2.00e-4`, `4.00e-4` — rather than a width derived from the axis magnitude.
 *
 * No log axis is involved: a dataset that never leaves the millionths needs no decades to be
 * mislabelled, only a small enough maximum.
 */
export const LinearAxisUnderTheScientificThreshold: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const tinyDomain = [
      {
        label: 'Error rate',
        data: [
          ['frontend', 0.00042],
          ['objects', 0.00008],
          ['iam', 0.000013],
          ['metadata', 0.0000021],
          ['storage', 0],
        ],
      },
    ] as const;

    return (
      <div style={{ width: '60%', padding: spacing.r16 }}>
        <ChartLegendWrapper colorSet={{ 'Error rate': theme.statusWarning }}>
          <Stack direction="vertical" gap="r8">
            <Text variant="Basic" isEmphazed>
              Linear — ticks read 2.00e-4, not 2.00000e-4
            </Text>
            <Barchart
              type={{ type: 'category' }}
              bars={tinyDomain}
              title="5xx error rate per service (%)"
              height={200}
            />
            <ChartLegend shape="rectangle" direction="horizontal" />
          </Stack>
        </ChartLegendWrapper>
      </div>
    );
  },
};

/**
 * A log axis and a stack do not combine, so `yAxisScale="log"` is ignored here and the axis stays
 * linear.
 *
 * Stacking places each segment at a running total, so on a log axis a segment's height would be
 * `log(cumulative) - log(previous cumulative)` — unrelated to the value it represents. The chart
 * would still draw, and it would be wrong. Compare the two: the ticks are identical.
 */
export const LogarithmicScaleIgnoredWhenStacked: Story = {
  render: () => {
    const theme = useTheme() as CoreUITheme;
    const stackedData = [
      {
        label: 'Test 1',
        data: [
          ['category1', 5],
          ['category2', 500],
        ],
      },
      {
        label: 'Test 2',
        data: [
          ['category1', 3000],
          ['category2', 40],
        ],
      },
    ] as const;

    return (
      <div style={{ width: '60%', padding: spacing.r16 }}>
        <ChartLegendWrapper
          colorSet={{
            'Test 1': theme.statusHealthy,
            'Test 2': theme.statusWarning,
          }}
        >
          <Stack direction="vertical" gap="r24">
            <Stack direction="vertical" gap="r8">
              <Text variant="Basic" isEmphazed>
                stacked with yAxisScale="log" — falls back to linear
              </Text>
              <Barchart
                type={{ type: 'category' }}
                bars={stackedData}
                title="Stacked"
                height={200}
                stacked
                yAxisScale="log"
              />
            </Stack>
            <Stack direction="vertical" gap="r8">
              <Text variant="Basic" isEmphazed>
                stacked with no scale asked for
              </Text>
              <Barchart
                type={{ type: 'category' }}
                bars={stackedData}
                title="Stacked"
                height={200}
                stacked
              />
            </Stack>
            <ChartLegend shape="rectangle" direction="horizontal" />
          </Stack>
        </ChartLegendWrapper>
      </div>
    );
  },
};

/**
 * The scale as a control, for poking at it against your own numbers.
 *
 * `stacked` is here on purpose: turn it on and the axis snaps back to linear, because a stack
 * places each segment at a cumulative sum and its height would stop matching its value.
 */
export const LogarithmicScalePlayground: StoryObj<{
  yAxisScale: 'linear' | 'log';
  stacked: boolean;
  height: number;
  spread: number;
}> = {
  argTypes: {
    yAxisScale: { control: { type: 'radio' }, options: ['linear', 'log'] },
    stacked: {
      control: 'boolean',
      description: 'Forces the axis back to linear — a log stack misreads',
    },
    height: { control: { type: 'range', min: 120, max: 480, step: 20 } },
    spread: {
      control: { type: 'range', min: 1, max: 6, step: 1 },
      description: 'Orders of magnitude between the smallest and largest bar',
    },
  },
  args: { yAxisScale: 'log', stacked: false, height: 240, spread: 4 },
  render: (args) => {
    const theme = useTheme() as CoreUITheme;
    // One bar per decade, so the spread control is exactly what it says.
    const bars = [
      {
        label: 'Requests',
        data: Array.from(
          { length: args.spread + 1 },
          (_, index) => [`1e${index}`, 10 ** index * 2] as [string, number],
        ),
      },
    ] as const;

    return (
      <div style={{ width: '60%', padding: spacing.r16 }}>
        <ChartLegendWrapper colorSet={{ Requests: theme.statusHealthy }}>
          <Stack direction="vertical" gap="r16">
            <Barchart
              type={{ type: 'category' }}
              bars={bars}
              title="Requests per endpoint"
              height={args.height}
              stacked={args.stacked}
              yAxisScale={args.yAxisScale}
            />
            <ChartLegend shape="rectangle" direction="horizontal" />
          </Stack>
        </ChartLegendWrapper>
      </div>
    );
  },
};
