# AGENTS.md

This repository contains a small Vite and React client intake form. Keep the
example small enough to understand in one sitting.

## Purpose

The app controls the route, access, layout, styles and success state. Fillo
controls the form schema, validation, uploads, responses, versions, exports and
delivery.

## Work on the app

Read `README.md` and `src/IntakeForm.tsx`. Run `npm install`, `npm run build`
and `npm run dev`. Keep accessible native controls, keyboard behavior and the
existing layout. Maintain light and dark styling.

With `VITE_FILLO_FORM_ID` empty the app must preview `starter-form.json`
without sending answers or files. With a published form ID it must fetch that
definition and submit to it. Keep account and storage credentials out of the
client. Verify preview and live behavior independently.

## Work on the form

Use the existing authorized connection to the target project. If you need a
connection, run `npx @usefillo/cli@latest login --headless` and share the
approval link.

Check storage readiness before publishing. For client files, select a durable
destination. If provider authorization is needed, give the owner the setup
link and keep the file field.

For a new form, push `starter-form.json` and set `VITE_FILLO_FORM_ID`
to the returned published `formId`. For later edits, pull that ID, keep the
base revision and field IDs, then push the requested change. A routine push
publishes directly. If it returns `requiresReview`, read the combined draft
and publish its exact fingerprint through the same connection when the request
covers those changes. On a conflict, pull again and reconcile.

Preserve `name`, `email`, `outcome`, `target-date` and `documents` when editing the sample questions.
Verify a fictional submission and its file reference when authorized.
Run the production build and check desktop and mobile layouts.
