# Instructions for coding agents

This is the owner's live portfolio site (Next.js, Clerk, Vercel Blob).

## Where code runs

Run each command in the `dev-env` container, never on the Windows host:

    MSYS_NO_PATHCONV=1 docker exec -w /workspace/projects/portfolio-site dev-env <command>

## Commands

| Purpose | Command |
|---|---|
| The gate: run it before each commit | `npm run gate` |
| Browser tests | `npm run e2e` |

- The gate is slow, because the container reads the Windows disk. Run it in the background.
- The dev server does not see edits from the Windows host. Restart it after each change.
- The first browser test after a restart can time out while the page compiles. Run it again before you call it a failure.
- The Blob store test needs a fresh token in `.env.local`. Its 4 failures without one are not a fault of the code.

## Rules for a change

- Never write or change the text of the site, unless the owner asks for a draft.
- Only something that a visitor can click may move under the pointer.
- Never print a value from `.env.local`.

## Release

- A push to `main` deploys the live site.
- Stop at an open pull request. The owner releases with a fast-forward of `main`, never with the merge button.
- Use the same commit author as the latest commit on `main`. Vercel refuses other authors.

## Definition of done

1. `npm run gate` passes.
2. A change that a visitor can see was checked in a browser, also at a width of 375 px.
3. The pull request names the commands that ran and their results.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
