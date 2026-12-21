export type UIEventAttributes = Record<string, string | number | boolean>;

/**
 * Receives the usage events core-ui components report, such as
 * `ui.modal_action`. Attributes are constants written in code, enums and
 * numbers: never text a user typed or the name of a resource.
 */
export type UIEventSink = (
  name: `ui.${string}`,
  attributes: UIEventAttributes,
) => void;

const SINK_KEY = Symbol.for('@scality/core-ui/ui-event-sink/v1');

// A micro-app may bundle its own copy of core-ui, so the slot lives on
// globalThis for the host's sink to receive the remotes' events. Its shape is
// shared across core-ui versions: change it only under a new key.
const host = globalThis as typeof globalThis & {
  [SINK_KEY]?: { sink: UIEventSink | null };
};
host[SINK_KEY] ??= { sink: null };
const slot = host[SINK_KEY];

/**
 * Registers the function that receives core-ui's usage events, for the host
 * app to forward them to its telemetry. Returns a function that unregisters
 * it. Until a sink is set, events are dropped.
 */
export const setUIEventSink = (sink: UIEventSink) => {
  slot.sink = sink;
  return () => {
    if (slot.sink === sink) {
      slot.sink = null;
    }
  };
};

export const emitUIEvent: UIEventSink = (name, attributes) => {
  try {
    slot.sink?.(name, attributes);
  } catch {
    // Telemetry must never break the UI.
  }
};

export const isPromiseLike = (value: unknown): value is PromiseLike<unknown> =>
  typeof (value as PromiseLike<unknown> | null)?.then === 'function';

/**
 * Surfaces an error a component caught only to observe it, the way an
 * uncaught error is: error trackers listening to `error` events still see it.
 */
export const surfaceError = (error: unknown) => {
  if (typeof globalThis.reportError === 'function') {
    globalThis.reportError(error);
  } else {
    console.error(error);
  }
};
