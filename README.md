# Hospital Management System (SEN 412)

An academic hospital-management project combining a Python clinical-records exercise, database and use-case diagrams, team documentation, and an in-progress React frontend. It is not a production hospital system and must not be used with real patient information.

## Repository contents

- `clinical_records.py` — Python clinical-records module.
- `Project_schema/` — ERD and use-case diagram.
- `docs/` — testing notes and user guides.
- `todo.md` — team plan and unfinished work.
- `frontend/` — React, TypeScript, and Vite interface prototype.

The frontend currently routes to authentication, dashboard, patient, appointment, and staff screens. Additional billing, reports, pharmacy, and prescription modules are still scaffolding and are not fully integrated. The repository does not include the matching API server expected by the frontend, so data operations require a separately configured backend. The screens and sample data are not evidence of a clinically validated system.

## Frontend setup

Requires Node.js and npm.

```sh
cd frontend
npm ci
npm run dev
```

Available checks:

```sh
npm run build
npm run lint
```

`npm run build` and `npm run lint` check the application module graph reachable from `src/main.tsx`. Separate feature scaffolding that is not imported by the app is not covered by these checks. API calls require a separately implemented and configured backend.

## Python exercise

Inspect `clinical_records.py` and the supporting project notes for its current dependencies and runnable behavior before execution. This repository does not provide a complete deployment configuration for the Python module.

## Privacy and safety

Use synthetic data only. This coursework prototype has not been validated for patient care, privacy compliance, access control, or production security.
