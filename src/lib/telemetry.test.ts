import { emitUIEvent, setUIEventSink } from './telemetry';

describe('UI event sink', () => {
  it('drops events while no sink is registered', () => {
    expect(() => emitUIEvent('ui.test', {})).not.toThrow();
  });

  it('never lets a failing sink break the caller', () => {
    const unregister = setUIEventSink(() => {
      throw new Error('sink down');
    });
    expect(() => emitUIEvent('ui.test', {})).not.toThrow();
    unregister();
  });

  it('unregisters only its own sink', () => {
    const first = jest.fn();
    const second = jest.fn();
    const unregisterFirst = setUIEventSink(first);
    const unregisterSecond = setUIEventSink(second);

    unregisterFirst();
    emitUIEvent('ui.test', { a: 1 });

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith('ui.test', { a: 1 });
    unregisterSecond();
  });

  it('shares the sink with other copies of core-ui on the page', () => {
    const sink = jest.fn();
    const unregister = setUIEventSink(sink);
    jest.isolateModules(() => {
      const copy = require('./telemetry') as typeof import('./telemetry');
      copy.emitUIEvent('ui.test', {});
    });
    expect(sink).toHaveBeenCalledTimes(1);
    unregister();
  });
});
