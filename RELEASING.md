# Releasing

`package.json` ships only `dist`, the README and the licence. The README is the public npm page, so keep internal notes here.

`.github/workflows/publish.yml` publishes to npm with trusted publishing (OIDC) when a GitHub release is published. There
is no npm token in this repo or its secrets.

## One-time setup (a person with the npm account does this)

On npmjs.com: the `n8n-nodes-allgas-ai` package -> Settings -> Trusted publishing -> GitHub Actions:

- Organization or user: `allgas-ai`
- Repository: `n8n-nodes-allgas-ai`
- Workflow filename: `publish.yml`
- Environment name: leave empty
- Allowed actions: tick `npm publish` (without it npm only accepts staged publishes)

npm drops a new trusted publisher that has not published within 2 days, so do this just before the next release.

## Each release

1. Raise `version` in `package.json` and `package-lock.json`, and merge through a PR with green tests.
2. GitHub -> Releases -> Draft a new release, new tag `vX.Y.Z` on `master` (must equal the package version), publish it.
3. Check `npm view n8n-nodes-allgas-ai version`, and that `npx @n8n/scan-community-package n8n-nodes-allgas-ai` passes.
4. For the verified listing in n8n, submit the version in the n8n Creator Portal.

A version cannot be published twice. To fix a bad release, release a new version and deprecate the bad one.
