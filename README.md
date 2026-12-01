# Client intake form with file uploads for Vite and React

[![CI](https://github.com/jacobfunch/fillo-vite-client-intake-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/jacobfunch/fillo-vite-client-intake-starter/actions/workflows/ci.yml)

Use this starter to collect a client's contact details, project brief and files
in one response. `@usefillo/react` renders the form in the page. The browser
sends files straight to the storage connected to Fillo. The sample accepts
one PDF or image up to 1 MB and requests a human check when published.

[Open the demo](https://jacobfunch.github.io/fillo-vite-client-intake-starter/) ·
[Read the setup guide](https://fillo.so/guides/client-intake-form-with-file-uploads?utm_source=github&utm_medium=referral&utm_campaign=vite-intake-starter) ·
[React SDK](https://www.npmjs.com/package/@usefillo/react) ·
[File upload docs](https://fillo.so/docs/uploads)

![Client intake page with a Fillo form](docs/preview-desktop.png)

<details>
<summary>View the mobile layout</summary>
<br />
<img src="docs/preview-mobile.png" alt="Client intake form on a mobile screen" width="390" />
</details>

## Run the preview

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). With no form ID, the page
renders `starter-form.json` as a local preview. Try the questions and the
success message. Answers stay in the browser. File uploads are disabled.

## Collect responses

Use the ID of your existing published form. For a new intake form, connect
storage and select a destination for client uploads first. Your agent can
check readiness, or you can run `npx @usefillo/cli@latest storage status`
after signing in.

Ask your connected agent to publish `starter-form.json`. From a terminal,
sign in with `npx @usefillo/cli@latest login` if needed, then run this command.

```bash
npx @usefillo/cli@latest push starter-form.json --json
```

Copy `.env.example` to `.env.local` and set `VITE_FILLO_FORM_ID`
to the published `formId`. Restart the dev server.

## Deploy to GitHub Pages

Set the repository Actions variable `VITE_FILLO_FORM_ID` to a published demo
form's ID. Use a dedicated demo workspace and storage destination for public
uploads. Run **Deploy demo to GitHub Pages**. An empty variable deploys the
local-only preview.

## Change the example

Give your agent the form ID and the change you want. It can edit and publish
that form through its existing connection. Keep `name`, `email`, `outcome`, `target-date` and `documents`
stable so saved answers and integrations continue to work. Reload the page to
see published changes. The starter JSON supplies the offline preview.

Style the page and its native controls in `src/styles.css`. Uploads go straight
to the connected provider. [Agent instructions](AGENTS.md)

## Check before production

Run:

```bash
npm run build
```

Then complete these checks:

1. Leave each required field empty and check the error.
2. Select a file type that the form does not accept.
3. Interrupt an upload and try it again.
4. Use the form with a keyboard and on a phone.
5. Submit a response and find its file in Fillo.

## More help

- [Client intake setup guide](https://fillo.so/guides/client-intake-form-with-file-uploads?utm_source=github&utm_medium=referral&utm_campaign=vite-intake-starter)
- [File upload setup](https://fillo.so/docs/uploads)
- [Client intake template](https://fillo.so/templates/client-intake-form)
- [How Fillo handles a form request](https://fillo.so/guides/form-builder-api-vs-submission-endpoint)
