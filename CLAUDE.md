
# Architecture & Code Conventions (portable — React + TypeScript)

Project CLAUDE.md overrides anything here. Stack-specific names (Query lib, store lib, UI kit) come from the project file.

## Structure
- **Naming (React convention)**: components → PascalCase file = component name (`FoodCard.tsx` exports `FoodCard`), one component per file. Hooks → `useXxx.ts`. Other modules (utils, services, constants, data) → camelCase (`gachaMath.ts`, `filter.ts`). Types/interfaces/components PascalCase; functions/variables camelCase; true constants `UPPER_SNAKE`. Folders → lowercase kebab-case (`features/gacha/`). Fixed names stay as-is: `index.ts`, `types.ts`, `constants.ts`, `__tests__/`. Tests mirror source name: `gachaMath.test.ts`. No diacritics in file names — strip Vietnamese accents (`bunPho.ts`, not `bún-phở.ts`).
- **Functions**: prefer arrow functions over `function` declarations — components (`export const FoodCard = ({ … }: Props) => …`), hooks, helpers, handlers. Exceptions where `function` is required: generator functions, class methods, and type-guard/overload signatures that can't be expressed cleanly as arrows.
- **Imports**: path alias (`@/`) across modules, never `../../`. Same-folder `./x` is fine.
- **Limits**: files <~300 lines, components <250. Over → logic to hook/service, UI to child components, static data/schemas/mocks to `constants.ts`/`types.ts`/`*Schema.ts`. Split BEFORE adding a feature to a near-limit file. Split by what changes together (one reason to change per file), never by line count — no `part1`/`part2` files; if you can't name a piece by its job, the split is wrong.
- **Folders**: ~7 source files and ~7 subfolders per folder, max ~5 levels deep in a module. Not counted: `index.ts`, tests (live in `__tests__/`), `__mocks__/`. Over → group by a concept that changes together (`tools/arcs/`), never by file type or just to hit the count. Too deep → probably two modules; split instead of nesting. Exception: a catalog folder of interchangeable peers (same base/interface, same naming) may stay flat. Apply by ratchet; don't reorganize unasked.
- **Barrel files** (`index.ts`): one per module/subfolder = its public API. Explicit named re-exports only (`export { X } from './x'`, `export type { T } from './t'`) — no `export *`, no logic, no side effects. Export only what outsiders need. Inside a module import siblings by direct path, never via own barrel (avoids cycles). Outside a module import only via its barrel — no deep paths.

## Architecture
- **Layer direction**: `routes/pages → feature modules → core/lib`. Lower layers never import higher ones. Domain reaches core only via injected handlers/ports (dependency inversion).
- **Module boundaries**: never import across sibling feature modules except via their barrel.
- **Placement**: code lives in the deepest folder containing all its users. Second user in a sibling folder → propose moving it to their nearest common parent, named by concept (`tools/snapping/`, not `tools/shared/`); never import into a sibling's internals. Only generic code (math, geometry, formatting) moves up to `core/`/`lib/`; domain code stays in its module, and core gets an interface instead. Merge duplicates only if a change to one must always change the other; unsure → keep copies. Ask before moving files outside my owned folders.
- **Data boundary (anti-corruption layer)**: fetchers schema-parse the DTO and map to a domain type; components/tools/engines never see raw DTOs. One mapper per external shape. After the boundary, trust types — no defensive `?.` on validated data.
- **State placement**: server data → query cache; shareable/reload-safe (filters, tab, selected id) → URL params; cross-component UI → store; rest → local state. Never copy server data into a UI store.
- **Stores own one slice**: a store never imports unrelated domain stores or reaches into imperative engines for domain logic. Cross-domain behavior → handler slot (`xxx: Handlers | null` + `setXxx`) implemented in a service, registered once at app shell. Side-effects at call-site/injected service.
- **Discriminated unions** over `kind` + optional-field piles: `type T = A | B` with shared base. Lets TS narrow, removes guards.
- **Pure logic separate from UI**: inputs→result functions (no DOM/network/engine/store) live in `utils/`/`services/`/`*Math.ts`, never inline in component/hook/tool.
- **Facade for god objects**: a large entry class only delegates; new feature = new module + thin delegation.
- **Lifecycle**: every subscribe/listener/registration/GPU resource has paired teardown (`unload`/`deactivate`/effect cleanup). No raw `window` key listeners — route through the hotkey layer.
- **Input ownership**: each key/pointer event has exactly one owner at a time. Priorities live in one documented table; a handler that claims an event stops it. No second listener "just in case".

## Legacy code: ratchet
- Record a baseline of violation counts (cross-layer imports, oversized files, `export *` barrels, oversized folders). Counts only go down.
- Never add a new violation. When editing a file that has one, fix it if cheap (same PR, separate commit). No big-bang rewrites.
- Code you don't own: follow existing patterns, minimal diffs, no drive-by refactors.

## React
- **Component order**: context/hooks → refs → state → derived → effects → early returns → render.
- If React Compiler is on, no manual `useMemo`/`useCallback`/`memo` unless profiled.
- **a11y**: semantic HTML over `<div>`; keyboard nav (Tab/Enter/Space); `aria-label`/alt on icon buttons/images; focus management + ARIA for custom widgets/modals.
- **Styling**: no inline `style={{}}` except dynamic computed values. No hardcoded colors — design tokens/CSS vars. Never `!important`.
- **Errors**: Error Boundaries on major routes + state-heavy widgets. Catch API errors at query/mutation level with one standard un-wrapper. Actionable toasts + fallback UI, no infinite spinners. Never silently swallow.
- **UX safety**: destructive actions require confirmation. Numeric inputs have one max shared by form/schema/message/API.
- **i18n**: no hardcoded user-facing text.

## Quality
- **Testing**: new/changed pure logic ships with unit tests in the same PR. UI/engine: e2e only for critical flows.
- **Decisions**: non-trivial design choice → ADR `docs/adr/NNNN-title.md` (context, decision, alternatives, consequences).
- **Comments**: max 3 lines; only complex algorithms, unintuitive math, caveats/invariants. Never obvious code. Explain changes in the reply, not in comments.
