# ADR 0003 — Estimate monetary representation and rounding

- Date: 2026-12-23
- Status: Proposed — business policy requires approval; do not implement by default.

## Context

Korriban accepts decimal hours and hourly rates and uses JavaScript numbers
for multiplication and totals. Individual values are rounded by display
formatting rather than a single calculation policy. Two tasks of 0.01 h
each at 0.50 PLN/h display 0.01 PLN per task but 0.01 PLN in the total.
This discrepancy was reproduced on the existing implementation.

The current supported currencies are PLN and EUR. Range and fixed refer to
hour estimates. Category rates can override the default hourly rate.

## Candidate decision

Use deterministic decimal or scaled-integer arithmetic. Normalize input once,
retain exact calculation precision until the chosen rounding boundary, and
publish a single calculated estimate result. Given input precision of two
decimal places, a scaled integer representation can model hundredths of an
hour and currency minor units per hour; multiplication must account for both
scales, intermediate overflow and bounded input. An arbitrary-precision
decimal library is another viable implementation.

Recommended business policy for review: round each task endpoint to currency
minor units using a documented tie-breaking rule, then sum the displayed
line amounts through category and estimate totals. This keeps visible
subtotals consistent. It may differ from rounding only after aggregating
unrounded task costs. Both policies can be legitimate; select one explicitly.

## Alternatives

- Round once at estimate/category level: retains more aggregate precision
  but requires a clear way to reconcile displayed lines.
- Round per line: directly reconciles totals with displayed tasks, but can
  accumulate rounding differences versus unrounded aggregates.
- Retain binary floating-point operations and round only during rendering:
  minimal implementation change, insufficient to guarantee consistency.

## Acceptance conditions

Before implementation, agree on:

1. Rounding boundary and tie-breaking method (including exact half-minor-unit).
2. Numeric representation, allowed values and justified safe bounds.
3. Currency handling and the meaning of minimum/maximum values.
4. Compatibility of existing persisted v1 drafts; no silent change of units.
5. Tests covering decimals, edge cases, overrides, and equality of editor,
   preview and PDF totals under the chosen policy.

## Consequences

The selected policy can change displayed amounts in edge cases. Keep that
change explicit, test it and record a revised Accepted decision before
implementing. Do not add a decimal dependency until the representation and
constraints are agreed.
