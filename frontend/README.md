# SEN 412 frontend prototype

React and TypeScript interface work for the academic Hospital Management System. The routed application includes login/registration, dashboard, patients, appointments, and staff screens. Billing, reports, pharmacy, and prescription files remain disconnected scaffolding.

This frontend is a prototype. It expects an API backend that is not included in this repository; some dashboard data is illustrative. Do not use it with real patient data or for clinical work.

## Run locally

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run build
npm run lint
```

The build and lint scripts check the application code reachable from `src/main.tsx`. Unconnected feature scaffolding is not covered. A passing frontend build does not establish that the API is deployed or that this prototype is suitable for clinical use.
