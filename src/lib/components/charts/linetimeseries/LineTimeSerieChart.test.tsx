import { render, screen } from '@testing-library/react';
import type React from 'react';
import { LineTimeSerieChart } from './LineTimeSerieChart';
import type { LineChartProps, Serie } from './LineTimeSerieChart.types';
import {
  ChartLegendWrapper,
  useChartLegend,
} from '../legend/ChartLegendWrapper';
import { CoreUiThemeProvider } from '../../coreuithemeprovider/CoreUiThemeProvider';
import { coreUIAvailableThemes } from '../../../style/theme';

// ResponsiveContainer measures its parent, which has no size in jsdom, so the
// chart would render an empty SVG. Give it a fixed box — the same trick
// Barchart.test.tsx uses — so the axes exist and their ticks can be asserted.
jest.mock('recharts', () => {
  const actual = jest.requireActual('recharts');

  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <actual.ResponsiveContainer aspect={3} height={300}>
        {children}
      </actual.ResponsiveContainer>
    ),
  };
});

const TestSeries = [
  {
    resource: 'Series 1',
    getTooltipLabel: () => `Series 1`,
    data: [
      [1622505600000, 10],
      [1622509200000, 20],
      [1622512800000, 30],
    ] as [number, number][],
  },
  {
    resource: 'Series 2',
    getTooltipLabel: () => `Series 2`,
    data: [
      [1622505600000, 15],
      [1622509200000, 25],
      [1622512800000, 35],
    ] as [number, number][],
  },
];

const ColorSet = {
  'Series 1': '#FF0000',
  'Series 2': '#00FF00',
};

const renderLineTimeSerieChart = (props: Partial<LineChartProps> = {}) => {
  return render(
    <CoreUiThemeProvider theme={coreUIAvailableThemes.artescaLight}>
      <ChartLegendWrapper colorSet={ColorSet}>
        <LineTimeSerieChart
          {...({
            title: 'Test Chart',
            yAxisType: 'default',
            series: TestSeries,
            height: 400,
            startingTimeStamp: TestSeries[0].data[0][0],
            interval: TestSeries[0].data[1][0] - TestSeries[0].data[0][0],
            duration:
              TestSeries[0].data[TestSeries[0].data.length - 1][0] -
              TestSeries[0].data[0][0],
            unitRange: [{ label: 'units', value: 1 }],
            ...props,
          } as LineChartProps)}
        />
      </ChartLegendWrapper>
    </CoreUiThemeProvider>,
  );
};

describe('LineTimeSerieChart logarithmic Y axis', () => {
  /**
   * The Y-axis tick labels, whitespace stripped: formatISONumber groups
   * thousands with a non-breaking space, which is not what a test wants to pin
   * down.
   */
  const yAxisTicks = (container: HTMLElement) =>
    Array.from(
      container.querySelectorAll('.recharts-yAxis-tick-labels text'),
    ).map((tick) => (tick.textContent ?? '').replace(/\s/g, ''));

  // Two decades apart, with a zero sample a log axis has no place for.
  const SpanningSeries = [
    {
      resource: 'Series 1',
      getTooltipLabel: () => 'Series 1',
      data: [
        [1622505600, 4],
        [1622509200, 0],
        [1622512800, 700],
      ] as [number, number][],
    },
  ];

  const renderChart = (props: Record<string, unknown>) =>
    render(
      <CoreUiThemeProvider theme={coreUIAvailableThemes.artescaLight}>
        <ChartLegendWrapper colorSet={{ 'Series 1': '#FF0000' }}>
          <LineTimeSerieChart
            {...({
              title: 'Test Chart',
              series: SpanningSeries,
              height: 400,
              startingTimeStamp: 1622505600,
              interval: 3600,
              duration: 7200,
              ...props,
            } as LineChartProps)}
          />
        </ChartLegendWrapper>
      </CoreUiThemeProvider>,
    );

  it('labels the axis with the decades enclosing the data, plus a zero', () => {
    const { container } = renderChart({ yAxisScale: 'log' });

    // 4..700 gives a 1..1000 scale — a log axis cannot start at zero — and the
    // series holds a zero sample, so the axis reserves a slot below it for one.
    expect(yAxisTicks(container)).toEqual(['0', '1', '10', '100', '1000']);
  });

  it('reserves no zero slot when the series has none', () => {
    const { container } = renderChart({
      yAxisScale: 'log',
      series: [
        {
          resource: 'Series 1',
          getTooltipLabel: () => 'Series 1',
          data: [
            [1622505600, 4],
            [1622509200, 40],
            [1622512800, 700],
          ] as [number, number][],
        },
      ],
    });

    expect(yAxisTicks(container)).toEqual(['1', '10', '100', '1000']);
  });

  it('keeps the linear ticks when no scale is asked for', () => {
    const { container } = renderChart({});

    // A linear axis starts at zero and tops out at the data, not at a decade.
    expect(yAxisTicks(container)[0]).toBe('0');
    expect(yAxisTicks(container)).not.toContain('1000');
  });

  it('plots a symlog axis without reserving anything for zero', () => {
    // Symlog has a real position for the zero sample, so no slot is spent.
    const { container } = renderChart({ yAxisScale: 'symlog' });

    expect(yAxisTicks(container)).toEqual(['0', '1', '10', '100', '1000']);
  });

  it('labels both sides of a symmetrical symlog axis', () => {
    const { container } = renderChart({
      yAxisType: 'symmetrical',
      yAxisScale: 'symlog',
      series: {
        above: SpanningSeries,
        // A distinct label: above and below are keyed by it.
        below: [
          {
            resource: 'Series 2',
            getTooltipLabel: () => 'Series 2',
            data: [
              [1622505600, 4],
              [1622509200, 0],
              [1622512800, 700],
            ] as [number, number][],
          },
        ],
      },
    });

    const ticks = yAxisTicks(container);
    expect(ticks).toContain('0');
    expect(ticks.some((tick) => tick.startsWith('-'))).toBe(true);
    // Decades, not the evenly spaced ticks of a linear axis.
    expect(ticks).toContain('1000');
    expect(ticks).toContain('-1000');
  });

  it('sizes the linear middle from the data, not from a fixed 1', () => {
    // All below 1: with the d3 default constant this would read as linear.
    const { container } = renderChart({
      yAxisScale: 'symlog',
      series: [
        {
          resource: 'Series 1',
          getTooltipLabel: () => 'Series 1',
          data: [
            [1622505600, 0.002],
            [1622509200, 0.05],
            [1622512800, 0.4],
          ] as [number, number][],
        },
      ],
    });

    // Decades below 1 only appear if the window was pulled down to the data.
    expect(yAxisTicks(container)).toContain('0.001');
  });

  it('derives the linear window from normalized values, not raw ones', () => {
    // The axis plots MB/s while the series carries B/s.
    const { container } = renderChart({
      yAxisScale: 'symlog',
      unitRange: [
        { threshold: 0, label: 'B/s' },
        { threshold: 1000, label: 'kB/s' },
        { threshold: 1000000, label: 'MB/s' },
      ],
      series: [
        {
          resource: 'Series 1',
          getTooltipLabel: () => 'Series 1',
          data: [
            [1622505600, 30000],
            [1622509200, 0],
            [1622512800, 200000000],
          ] as [number, number][],
        },
      ],
    });

    const ticks = yAxisTicks(container);
    expect(ticks).toContain('0');
    // 30 kB/s is 0.03 MB/s, so the window sits at 0.01 and the axis reaches
    // 0.1. Left at the default 1 its lowest decade would be 1.
    expect(ticks).toContain('0.1');
  });

  it('ignores the scale on a symmetrical chart, whose axis goes negative', () => {
    // The prop type forbids this pairing; the cast is a plain-JS caller
    // reaching past it.
    const { container } = renderChart({
      yAxisType: 'symmetrical',
      yAxisScale: 'log',
      series: { above: SpanningSeries, below: [] },
    });

    // A negative tick is proof the axis stayed linear.
    expect(yAxisTicks(container).some((tick) => tick.startsWith('-'))).toBe(
      true,
    );
  });
});

describe('LineTimeSerieChart', () => {
  it('should render when with basic parameters', async () => {
    const { container } = renderLineTimeSerieChart();
    expect(container).toBeInTheDocument();
  });

  it('should render when no unitRange is provided', async () => {
    const { container } = renderLineTimeSerieChart({ unitRange: undefined });
    expect(container).toBeInTheDocument();
  });

  // @test-review-deferred: shared-tooltip-label — tooltip labels key the chart data, so two series sharing one already overwrite each other
  describe('dashed series', () => {
    const LineStyleReadout = ({ resource }: { resource: string }) => {
      const { isLineDashed } = useChartLegend();
      return (
        <span>{`${resource} ${isLineDashed(resource) ? 'dashed' : 'solid'}`}</span>
      );
    };

    const [solidSerie, otherSerie] = TestSeries;

    const renderWithReadout = (series: Serie[]) =>
      render(
        <CoreUiThemeProvider theme={coreUIAvailableThemes.artescaLight}>
          <ChartLegendWrapper colorSet={ColorSet}>
            <LineTimeSerieChart
              title="Test Chart"
              series={series}
              height={400}
              startingTimeStamp={solidSerie.data[0][0]}
              interval={solidSerie.data[1][0] - solidSerie.data[0][0]}
              duration={solidSerie.data[2][0] - solidSerie.data[0][0]}
            />
            <LineStyleReadout resource="Series 1" />
            <LineStyleReadout resource="Series 2" />
          </ChartLegendWrapper>
        </CoreUiThemeProvider>,
      );

    it('declares its dashed resources to the legend', () => {
      renderWithReadout([solidSerie, { ...otherSerie, isLineDashed: true }]);

      expect(screen.getByText('Series 1 solid')).toBeInTheDocument();
      expect(screen.getByText('Series 2 dashed')).toBeInTheDocument();
    });

    it('keeps a resource solid when it is drawn both solid and dashed', () => {
      renderWithReadout([
        solidSerie,
        {
          ...solidSerie,
          getTooltipLabel: () => 'Series 1 forecast',
          isLineDashed: true,
        },
      ]);

      expect(screen.getByText('Series 1 solid')).toBeInTheDocument();
    });
  });
});
