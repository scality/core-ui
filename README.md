# Welcome to Scality Core-UI

Core-UI is a component library containing all components, layouts, icons and themes used for all Scality UI projects.

**[Browse the documentation](https://scality.github.io/core-ui/)** — every component with its stories and usage guidelines, plus the cross-cutting pages: *Introduction* for the design principles, and *Guidelines* for behaviour that spans components, such as responsive layout, colour, spacing, typography and formatting.

## Installation

```sh
npm install @scality/core-ui
```

Five packages are peer dependencies, so core-ui uses your application's copy rather than
bringing its own:

| Package | Versions |
| --- | --- |
| `react`, `react-dom` | `^18.0.0 \|\| ^19.0.0` |
| `styled-components` | `^6.4.3` |
| `react-router` | `^7.13.0` |
| `react-hook-form` | `^7.28.1` |

npm 7 and later installs missing peers by itself, but not with `legacy-peer-deps=true`.
Declare them in your `package.json` either way:

```sh
npm install react react-dom styled-components react-router react-hook-form
```

### Module Federation

An application that composes federated remotes must share all five peers as singletons
in its federation config, loaded eagerly if the host renders before its remotes. Each
carries a React context, so a second copy leaves its components without one: two copies
of React break hooks, a second styled-components has no theme and renders unstyled, a
second react-router throws `useNavigate() may be used only in the context of a <Router>`,
and a second react-hook-form makes `useFormContext()` return null.

## Usage

Import a component from `@scality/core-ui/dist/next` or `@scality/core-ui`, and use props to change its appearance and behaviour:

```jsx
import { Button } from '@scality/core-ui/dist/next';
import { Icon } from '@scality/core-ui';

<Button
  variant="primary"
  onClick={handleClick}
  label="Save"
  icon={<Icon name="Save" />}
/>;
```

`@scality/core-ui` holds the stable components; `@scality/core-ui/dist/next` holds newer versions of existing components, so a redesign can ship without breaking the one in use.

## Guidelines

The package ships the design system guidelines in `stories/`:

- `stories/<Component>/<component>.guideline.mdx`: when and how to use a component. A few older ones sit directly under `stories/`, such as `form.guideline.mdx`.
- The other `.mdx` files directly under `stories/` and under `stories/guideline/`, except the authoring template `docs-template.mdx`: rules for every screen, such as typography, formats and the design principles in `Introduction.mdx`.

Read the guideline of a component before using it, and the cross-cutting pages before building a screen. The same pages are on the [documentation site](https://scality.github.io/core-ui/).

AI agents do not read this README on their own. They read the instruction file of the project they work in, such as `CLAUDE.md` or `AGENTS.md`. To make an agent follow the guidelines, add this line to that file:

```
Before using a @scality/core-ui component, read its guideline in node_modules/@scality/core-ui/stories/, and the .mdx pages directly under stories/ and stories/guideline/ (except docs-template.mdx, an authoring template).
```

## Theming

Components are themed through the [styled-components theming concept](https://www.styled-components.com/docs/advanced). Wrap your app in a `ThemeProvider` and give it a theme:

```jsx
import { ThemeProvider } from 'styled-components';
import { Layout } from '@scality/core-ui';
import { coreUIAvailableThemes as themes } from '@scality/core-ui/dist/style/theme';

<ThemeProvider theme={themes.darkRebrand}>
  <Layout sidebar={sidebar} navbar={navbar}>
    ...
  </Layout>
</ThemeProvider>;
```

Two themes ship with the library, `darkRebrand` and `artescaLight`, both defined in [`src/lib/style/theme.ts`](src/lib/style/theme.ts). You can modify one or create your own, as long as it extends the `CoreUITheme` type:

```tsx
import { CoreUITheme } from '@scality/core-ui/dist/next';
```

### Fonts

Most components inherit the page's font, and a few, such as buttons and inputs, set `'Lato', system-ui, sans-serif` themselves. Code views ask for `'Fira Code'` instead, falling back to `'Courier New'` — the editor, and `TextArea`, whose `variant` is `code` unless it is set to `text`.

Importing a component loads no font and no global style, so the page keeps its own root font size and font declarations. To use the Lato and Fira Code files that ship with the library, import their stylesheet once, in the application that owns the page:

```js
import '@scality/core-ui/dist/index.css';
```

## Contributing

Everything about working *on* core-ui — cloning, branch naming, creating a component, writing stories and guidelines, linting, testing, releasing — is in [CONTRIBUTING.md](CONTRIBUTING.md).
