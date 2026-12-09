# Clarify checklist: unit tests for the spec

> This checks whether the **requirements** are complete and unambiguous, not whether the code works.
> ✅ "Is 'fast' given a number?" ❌ "Does the page load fast?"
> Mark each area Clear / Partial / Missing. Ask at most 5 questions, biggest impact first. Write every answer back into `spec.md`.

## Scope and behaviour
- [ ] Are the goals and the **out-of-scope** list written down?
- [ ] Is every role named, with what it can and cannot do?
- [ ] Is each user story testable and shippable on its own?

## Data and states
- [ ] Are the main things the system stores listed, with their states and allowed transitions?
- [ ] Is it clear what makes a record unique (no duplicate orders, users, bookings)?
- [ ] Is the expected amount of data given a rough number?

## Screens and flows
- [ ] Are loading, empty and error states described for each screen?
- [ ] Is the language, accessibility and device target stated (phone, desktop)?

## Errors and edge cases
- [ ] Is the behaviour defined when the network is slow or offline?
- [ ] Is it defined what happens when two people change the same thing?
- [ ] Is invalid or missing input handled for every form?
- [ ] Are external-service failures (payment, AI, maps) covered?

## Non-functional
- [ ] Are performance words ("fast", "instant") given numbers?
- [ ] Is it stated who may read and write each kind of data?
- [ ] Are secrets, personal data and payments handled explicitly?

## Consistency
- [ ] Is each term used with one meaning only, and does it match `docs/glossary.md` (no "order" vs "booking" for the same thing)?
- [ ] Does anything conflict with `docs/constitution.md` or `docs/DECISIONS.md`?

## Testability
- [ ] Can every acceptance criterion be checked by a test or a clear manual step?
- [ ] Are there no `[NEEDS CLARIFICATION]` markers left (or are the remaining ones explicitly deferred)?
