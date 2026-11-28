# Plan
1. Inspect public V1/V2 album mappings and available upstream metadata. Flutter is read-only; internal plugins are out of scope.
2. Preserve authoritative album track totals and dates in both maintained public formats, retaining unknown values as unknown.
3. Add regression coverage for search output, zero and missing totals, invalid dates, and public format parity.
4. Run targeted/full checks, review diff locally (external Claude disabled), archive task, and commit coherent changes.
