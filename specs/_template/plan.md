# Plan: [FEATURE NAME]

**Spec:** `spec.md` v[x] · **Status:** Draft | Approved · **Approved by:** @who on YYYY-MM-DD

> How we will build what the spec asks. Mark unknowns `[NEEDS CLARIFICATION]`.

## 1. Summary

The approach in three sentences.

## 2. Constitution check

| Principle | Respected? | Note |
|---|---|---|
| P1 Spec before code | ✅ | |
| P2 Test first | | |
| P3 Real data paths | | |
| P4 Security | | |
| P5 Simplicity | | |

Any ❌ must be fixed in the plan or justified in `docs/DECISIONS.md` before approval.

## 3. Approaches considered

| Option | Pros | Cons | Chosen? |
|---|---|---|---|
| A | | | ✅ |
| B | | | |

## 4. Architecture

Components and how they talk. A short diagram is welcome:

```mermaid
flowchart LR
  UI --> API --> DB
```

## 5. Data model

| Entity | Fields | Rules (unique, required, states) |
|---|---|---|
| | | |

Access rules: who can read and write each entity.

## 6. Interfaces

Endpoints, functions or events, with request and response shapes and error cases.

## 7. Reuse

Existing components, hooks, services and utilities this feature will use instead of writing new ones.

## 8. Risks and open questions

- …

## 9. Setup the owner must provide

Environment variables, accounts, keys, third-party settings. Never paste secret values here.
