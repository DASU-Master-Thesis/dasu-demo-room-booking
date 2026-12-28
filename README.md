# Room Booking

A small app for booking meeting rooms in an office with 10 rooms on one floor. You can see the rooms, check when a room is free on a chosen day, and book it for a specific time.

This is a demo app for DASU, a platform that measures how applications use a given design system. It is not meant for real-world use: there is no backend, and the example bookings and any new ones live in memory, so new bookings are lost when the page is refreshed.

It is built with Angular and Angular Material.

## Run it

```bash
npm install
npm start
```

Then open <http://localhost:4200/>.

## Test and build

```bash
npm test
npm run build
```

## Booking rules

- Rooms can be booked between 08:00 and 18:00, in 30-minute steps.
- A booking needs a start time, a later end time and a name.
- A booking cannot start in the past.
- A booking cannot overlap another one in the same room, but it can start exactly when another one ends.

## Code structure

- `src/app/features`: the rooms page (`rooms`) and the room page with its booking form (`room`).
- `src/app/shared`: components, services, types, mock data and booking rules that are not tied to one feature.
