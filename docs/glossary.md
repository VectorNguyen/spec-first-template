# Glossary

> One word, one meaning. Specs, code, UI text and issues use these terms and nothing else.
> `/grill` and `/clarify` add terms here; `/analyze` and `/critique` flag any word that differs from this list.
> When two people (or the AI) use different words for the same thing, pick one here and list the others under "Avoid".

| Term | Meaning | Avoid | In code |
|---|---|---|---|
| *Booking* | *A customer's reservation of one room for a time slot, from request until it ends or is cancelled.* | *order, reservation* | *`Booking`, `bookings` table* |
| *Member* | *A signed-in user who belongs to a group.* | *user (too broad), account* | *`member`* |

## States

Write the allowed states for each important thing, so everyone (and the AI) uses the same names.

| Thing | States (in order) | Who can move it to the next state |
|---|---|---|
| *Booking* | *requested → confirmed → completed · cancelled* | *customer cancels; staff confirms* |
