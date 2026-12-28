# Room Booking

A simple app for booking meeting rooms in an office. The office is on a single floor and has 10 rooms. The people who work there book a room for a specific day and time.

This is a demo app for DASU, a platform that measures how applications use a given design system. It should look and work like a real small app, but it is not meant for real-world use.

## What the user can do

### See the rooms
A list of the 10 rooms on the floor. The list is fixed: rooms are not added or removed.

### Check when a room is free
For a chosen day, the user sees at which times the room is booked and at which it is free.

### Book a room
A booking has:
- a room
- a day
- a start and end time
- the name of the person booking it

A room cannot have two bookings that overlap in time.

## Out of scope
- registration, login and roles
- synchronization with calendars or other systems
- real-time updates between users
- notifications and emails
- recurring bookings
- more than one floor or office

## The repository
This is a monorepo: everything the app needs lives here.

## Guiding principle
Keep the app small and simple. If something is not described here, ask before adding it.