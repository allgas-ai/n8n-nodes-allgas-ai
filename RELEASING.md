# Releasing

`package.json` ships only `dist`, the README and the licence. The README is the public npm page, so keep internal notes here.

1. Raise `version` in `package.json` and `package-lock.json`, and merge through a PR with green tests.
2. Run `npm run lint`: it must report no errors.
3. Publish. A published version cannot be replaced.
4. For the verified listing in n8n, the version must be published from GitHub Actions with provenance, and
   `npx @n8n/scan-community-package n8n-nodes-allgas-ai` must pass. Then submit it in the n8n Creator Portal.
