import { useContext } from 'react';
import { TabsContext } from './Tabsv2.component';
export type Query = Record<string, string>;
export type TabProps = {
  path: string;
  query?: Query;
  label: JSX.Element | string;
  icon?: JSX.Element;
  textBadge?: JSX.Element;
  children: JSX.Element;
  className?: string;
  exact?: boolean;
  strict?: boolean;
  sensitive?: boolean;
  /**
   * Removes the tab's padding, for content that draws to the tab's frame, such
   * as a table. A tab-layout `Form` does not need it: the tab detects one and
   * drops its padding itself.
   */
  withoutPadding?: boolean;
};

/**
 * Declares one tab of a `Tabs`: the `path` that opens it, its label, and the
 * content to show while that path matches. It renders nothing itself and throws
 * outside a `Tabs`.
 */
function Tab(_: TabProps) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error('Tab cannot be rendered outside the Tabs component');
  }

  return null;
}

export { Tab };
