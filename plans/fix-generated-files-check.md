# Check generated files in pull requests

## Problem

`Update Build` rebuilt `lib`, the READMEs and `docs/agentDocs` after each merge and pushed the result to `main`. `main` accepts pushes only from listed accounts, and the workflow is not one of them, so every run that had something to commit failed and the documents went stale.

## Change

- `yarn generate` runs every generation step in one command.
- The workflow runs it on pull requests and on `main`, and fails when the committed files differ. It no longer pushes and needs only read access.
- Generated documents contained the absolute path of the machine that made them. `src/normalizeDocPaths.ts` makes those paths relative to the repository, so every machine produces the same text.
- The stale files are regenerated once.

## Not chosen

Letting the workflow push to `main`. The branch protection would have to list `github-actions` twice: as an account that may push, and as one that may skip the pull request. It would keep commits that no pull request has checked.

Detecting leftovers. `tsc` never deletes its old output, so files of a removed agent stay until someone deletes them.
