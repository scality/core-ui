import {
  compareHealth,
  DEFAULT_VISIBLE_ROWS,
  isExplicitRowCount,
  resolveLegacyTableView,
  resolveShownRowCount,
  resolveTableView,
  translatedMessages,
} from './TableUtils';
it('should return 0 for the equal status', () => {
  const result = compareHealth('healthy', 'healthy');
  expect(result).toEqual(0);
});
it('should return -1 or 1 to sort the status', () => {
  const result = compareHealth('critical', 'healthy');
  const result2 = compareHealth('warning', 'critical');
  expect(result).toEqual(1);
  expect(result2).toEqual(-1);
});
it('should return undefined for the unknown status', () => {
  const consoleErrorMockHandle = jest
    .spyOn(console, 'error')
    .mockImplementation(() => {});
  const result = compareHealth('invalidStatus' as any, 'healthy');
  const result2 = compareHealth('none', 'invalidStatus' as any);
  expect(consoleErrorMockHandle).toHaveBeenCalled();
  consoleErrorMockHandle.mockRestore();
  expect(result).toEqual(undefined);
  expect(result2).toEqual(undefined);
});

describe('resolveTableView', () => {
  const rows = [{ name: 'vol-1' }, { name: 'vol-2' }];
  const failure = new Error('Request failed');
  const base = { visibleRowCount: 0, hasSettled: true };

  it.each([
    ['no result yet, loading not given', { data: undefined }, 'loader'],
    [
      'no result yet, loading not given, request failed',
      { data: undefined, error: failure },
      'error',
    ],
    [
      'no result yet, request in flight',
      { data: undefined, loading: true },
      'loader',
    ],
    [
      'no result yet, nothing requested',
      { data: undefined, loading: false },
      'idle',
    ],
    [
      'no result yet, request failed',
      { data: undefined, loading: false, error: failure },
      'error',
    ],
    // A failure is reported until a request succeeds, whether or not a retry
    // is running. react-query clears `error` itself when it retries a query
    // that has no data, so this case comes from callers that keep it.
    [
      'no result yet, retry in flight after a failure',
      { data: undefined, loading: true, error: failure },
      'error',
    ],
    [
      'empty array during the first request',
      { data: [], loading: true, hasSettled: false },
      'loader',
    ],
    [
      'empty array during the first request, after a failure',
      { data: [], loading: true, hasSettled: false, error: failure },
      'error',
    ],
    [
      'empty array refreshing after a settled request',
      { data: [], loading: true },
      'empty',
    ],
    ['empty result', { data: [] }, 'empty'],
    [
      'empty result whose last request failed',
      { data: [], error: failure },
      'error',
    ],
    ['rows', { data: rows, visibleRowCount: 2 }, 'rows'],
    [
      'rows refreshing',
      { data: rows, visibleRowCount: 2, loading: true, hasSettled: false },
      'rows',
    ],
    [
      'rows whose refresh failed',
      { data: rows, visibleRowCount: 2, error: failure },
      'error',
    ],
    [
      'rows, retry in flight after a failed refresh',
      { data: rows, visibleRowCount: 2, loading: true, error: failure },
      'error',
    ],
    ['rows hidden by the filters', { data: rows, visibleRowCount: 0 }, 'empty'],
  ] as const)('%s: %s', (_, input, expected) => {
    expect(resolveTableView({ ...base, ...input })).toBe(expected);
  });
});

describe('resolveLegacyTableView', () => {
  it.each([
    ['idle', true, 0, 'idle'],
    // Rows present on purpose: the deprecated loading and error statuses
    // replace them.
    ['loading', false, 2, 'loader'],
    ['error', false, 2, 'error'],
    ['success', true, 0, 'empty'],
    ['success', false, 0, 'empty'],
    ['success', false, 2, 'rows'],
    ['pending', true, 0, 'error'],
    ['pending', false, 2, 'rows'],
  ])('status %s, data empty %s, %s visible rows: %s', (status, isDataEmpty, visibleRowCount, view) => {
    expect(
      resolveLegacyTableView({
        status: status as any,
        isDataEmpty,
        visibleRowCount,
      }),
    ).toBe(view);
  });
});

describe('isExplicitRowCount', () => {
  it.each([
    ['a count', 3, true],
    ['zero', 0, true],
    ['nothing', undefined, false],
    ['NaN', Number.NaN, false],
    ['Infinity', Number.POSITIVE_INFINITY, false],
  ])('sizes on %s', (_name, visibleRows, expected) => {
    expect(isExplicitRowCount(visibleRows)).toBe(expected);
  });
});

describe('resolveShownRowCount', () => {
  it.each([
    ['no visibleRows: the default cap', 500, undefined, DEFAULT_VISIBLE_ROWS],
    ['fewer rows than the cap: every row', 3, undefined, 3],
    ['visibleRows under the data: that many', 500, 3, 3],
    ['visibleRows over the data: the data', 4, 50, 4],
    ['visibleRows of zero: one row', 500, 0, 1],
    ['a negative visibleRows: one row', 500, -5, 1],
    ['NaN: the default cap', 500, Number.NaN, DEFAULT_VISIBLE_ROWS],
    [
      'Infinity: the default cap',
      500,
      Number.POSITIVE_INFINITY,
      DEFAULT_VISIBLE_ROWS,
    ],
    ['no rows at all: one row', 0, undefined, 1],
  ])('shows %s', (_name, rowCount, visibleRows, expected) => {
    expect(resolveShownRowCount({ view: 'rows', rowCount, visibleRows })).toBe(
      expected,
    );
  });

  // The rows stay loaded behind an error or a reload, but the stand-in message
  // is what the body holds, and it is one row tall.
  it.each([
    'idle',
    'loader',
    'error',
    'empty',
  ] as const)('sizes the %s view as one row however many rows are loaded', (view) => {
    expect(resolveShownRowCount({ view, rowCount: 500, visibleRows: 50 })).toBe(
      1,
    );
  });
});

describe('translatedMessages', () => {
  describe('the French "no result" message', () => {
    it('agrees with a feminine entity', () => {
      expect(
        translatedMessages(
          'noResult',
          {
            en: { singular: 'archive', plural: 'archives' },
            fr: {
              singular: 'archive',
              plural: 'archives',
              gender: 'feminine',
            },
          },
          'fr',
        ),
      ).toBe('Aucune archive trouvée');
    });

    it('agrees with a masculine entity', () => {
      expect(
        translatedMessages(
          'noResult',
          {
            en: { singular: 'object', plural: 'objects' },
            fr: {
              singular: 'objet',
              plural: 'objets',
              gender: 'masculine',
            },
          },
          'fr',
        ),
      ).toBe('Aucun objet trouvé');
    });

    it('reads as masculine when the entity declares no gender', () => {
      expect(
        translatedMessages(
          'noResult',
          {
            en: { singular: 'object', plural: 'objects' },
            fr: { singular: 'objet', plural: 'objets' },
          },
          'fr',
        ),
      ).toBe('Aucun objet trouvé');
    });

    it('stays masculine on the fallback noun, whatever gender was declared', () => {
      expect(
        translatedMessages(
          'noResult',
          {
            en: { singular: 'archive', plural: 'archives' },
            // A caller outside TypeScript can leave the French name out while
            // still declaring a gender; the message then names "résultat".
            fr: { gender: 'feminine' } as never,
          },
          'fr',
        ),
      ).toBe('Aucun résultat trouvé');
    });

    it('names no entity when none is given', () => {
      expect(translatedMessages('noResult', undefined, 'fr')).toBe(
        'Aucun résultat trouvé',
      );
    });
  });

  it('leaves the English message naming the plural', () => {
    expect(
      translatedMessages(
        'noResult',
        {
          en: { singular: 'archive', plural: 'archives' },
          fr: { singular: 'archive', plural: 'archives', gender: 'feminine' },
        },
        'en',
      ),
    ).toBe('No archives found');
  });
});
