import {lazy} from 'react'

// Studio keeps its internals entry out of the first load, so it must only be reached through `import()`
const loadInternals = () =>
  import('sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy')

export const ChangeIndicator = lazy(() =>
  loadInternals().then((m) => ({default: m.ChangeIndicator})),
)
export const ChangeList = lazy(() => loadInternals().then((m) => ({default: m.ChangeList})))
export const DiffCard = lazy(() => loadInternals().then((m) => ({default: m.DiffCard})))
export const DiffTooltip = lazy(() => loadInternals().then((m) => ({default: m.DiffTooltip})))
export const FieldPresenceWithOverlay = lazy(() =>
  loadInternals().then((m) => ({default: m.FieldPresenceWithOverlay})),
)
