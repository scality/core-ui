# Code Review Criteria

`@scality/core-ui` is a published React component library: TypeScript compiled with `tsc` (no
bundler), styled-components and styled-system, Biome for formatting and linting, Jest with Testing
Library, and Storybook for the documentation. Its callers are separate applications that install it
from npm, so anything reaching `src/lib/index.ts` or `src/lib/next.ts` is a public API that cannot
be changed back quietly.

The conventions below are the ones this repository holds itself to. They live in
`CLAUDE.md` and `CONTRIBUTING.md`; this file is the reviewer's copy.

| Area | What to check |
| --- | --- |
| Published surface | A new component is exported from `src/lib/index.ts`. A new *version* of an existing component goes to `src/lib/next.ts` instead, never into `index.ts`. |
| Component index | CI already fails on a missing row, so judge the row instead: its `use` sentence in `stories/ComponentIndex.data.json` says when to pick the export over its neighbour. `export type` entries need no row. |
| Suppressions | `@ts-ignore`, `@ts-expect-error`, `any` and `biome-ignore` in changed code — see *Where CI is blind*. |
| Tests | One test file per source module, named after the module. Assertions on user-facing behaviour, never on CSS. |
| Stories and guidelines | A story the branch *adds* goes in `stories/<PascalCase>/` with lowercase filenames; a guideline page carries `name="Guideline"`. |
| Types over lint rules | A constraint that can be expressed in a type is expressed there. Deprecate before removing. |
| Accessibility | A control reachable by keyboard, labelled, and with its state in the accessibility tree rather than in styling alone. |
| Comments | The non-obvious *why* only, never a restatement of the code. |
| Breaking changes | A change an application must act on carries its label and its `Consumer action:` line. |
| Security | No secret, token or credential in the diff; no `dangerouslySetInnerHTML` over caller-supplied text. |

## Where CI is blind

These are worth more attention than anything the build already enforces.

**Type suppressions defeat the typecheck gate.** Biome reports `noExplicitAny` and the
`@ts-ignore` rule as warnings by its own defaults, so they can never fail the lint job. A
`@ts-ignore` added to new code therefore passes lint *and* removes the line from `tsc`'s reach.
Flag every new suppression and ask what it hides.

**Tests and stories are never type-checked.** `npm run typecheck` runs against the single
`tsconfig.json`, which excludes test files and the `stories/` tree, and never sees `.storybook/`.
Jest transforms through Babel and Storybook through SWC, and both strip types without checking
them. So a type error in a test or a story reaches the branch unnoticed, and a `@ts-expect-error`
written in a test asserts nothing.

**The Biome warn list is a backlog, not a preference.** The rules set to `warn` under
`linter.rules` in `biome.json` are there only because the repository still violates them. Anything
else fails the build, `useHookAtTopLevel` included — it sits in the same block at `error`. New code
must not add occurrences of a warn-listed rule.

**A `biome-ignore` has to be one line**, directly above the line Biome points at — for a hook rule
that is the hook call, not its dependency array. A second line of prose below it breaks the
suppression: Biome then reports the original diagnostic *and* an unused suppression. On a warn-list
rule the build still passes, so the only trace is in the log; on `useHookAtTopLevel` the lint job
fails.

## The published surface

`index.ts` is the stable surface; `next.ts` holds a newer version of an existing component so a
redesign ships without breaking the one in use. A redesign landing in `index.ts` is a finding.

A symbol reachable only through `dist/…` resolves, but nothing promises its path or shape. If
callers are meant to use it, it belongs on an entry point.

Every exported component carries a JSDoc first sentence saying **what it is for** — when a reader
should reach for it rather than its neighbour, not what it renders. It is what IDE hover and the
Storybook props table show, and for most callers it is the only description they will ever read.
A new or renamed export without one is a finding; an older export that still lacks one is not a
finding.

`stories/ComponentIndex.mdx` is generated from `stories/ComponentIndex.data.json`, which holds the
rows, and `stories/ComponentIndex.template.md`, which holds the prose. A contributor edits one of
those two; editing the page directly is lost work, since the next generation overwrites it and
`npm run check:component-index` fails until they agree.

## Tests

One test file per source module, never one per feature. `<Source>.test.ts(x)` sits beside
`<Source>.ts(x)`; a new behaviour goes in a nested `describe` inside the file that already covers
the module. Two files covering one component both pass CI, and the next
contributor tests the same component in two places.

Tests assert what a user can observe — a role, a label, text, what a click does. A test that reads
a style declaration back out asserts that the code says what it says, and is worth deleting.

## Stories and documentation

Stories and guidelines a branch adds go in `stories/<PascalCase>/`, with lowercase filenames
(`stories/Modal/modal.stories.tsx`, `stories/Modal/modal.guideline.mdx`). Files already flat at
`stories/` are not a finding. Documentation that is not about a single component goes in
`stories/guideline/`, titled `Guidelines/<Name>`: use it for a choice between sibling components or
a behaviour spanning several components.

A guideline page's `<Meta>` needs `name="Guideline"`. Without it the page takes the props table's
place in the sidebar.

Story files import `Meta` and `StoryObj` from `@storybook/react-webpack5`, never
`@storybook/react` — only the former is a dependency here. MDX pages import from
`@storybook/addon-docs/blocks`, never `@storybook/blocks`.

## Types instead of lint rules

There is no custom lint plugin, and none is wanted. Where a constraint can be expressed in a type,
it is expressed there: make an invalid prop combination unrepresentable with a discriminated union,
narrow a prop that accepts more than the component supports, and mark a superseded prop
`@deprecated` with a migration note. A type is checked in every calling repository across the
package boundary, with no adoption step and nothing to install.

Changes stay opt-in and non-breaking: deprecate before removing, and narrow a type behind a major
version or in `next.ts`.

## Pull request hygiene

A change that breaks applications unless they change code carries the `breaking-change` label; one
they must change code to benefit from carries `consumer-action`. Either needs the `Consumer action:`
line the PR template describes. The release notes group pull requests by these labels, so an
unlabelled one lands under "Other changes" and its callers never hear about it.

Branches are prefixed `feature/`, `improvement/` or `bugfix/`.

## What not to report

Formatting, import order and anything Biome or `tsc` already fails the build on: saying it again
is noise. Report a suppression that *disables* one of
those gates instead.
