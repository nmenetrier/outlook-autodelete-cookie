# Outlook Cookie Autodelete

Firefox extension that, every time Firefox starts, closes all `outlook.cloud.microsoft` tabs (e.g. restored from the previous session) and deletes all its cookies (including subdomains).

## Install

1. Get the signed `.xpi` (see below).
2. In Firefox: `about:addons` → ⚙ → **Install Add-on From File…** → select the `.xpi`.

Requires Firefox 142+.

## Sign

Signing is needed for a permanent install. Get API keys at <https://addons.mozilla.org/developers/addon/api/key/>, then:

```bash
export AMO_JWT_ISSUER='...' AMO_JWT_SECRET='...'
npx web-ext sign --channel=unlisted --api-key="$AMO_JWT_ISSUER" --api-secret="$AMO_JWT_SECRET"
```

The signed `.xpi` lands in `web-ext-artifacts/`. Bump `version` in `manifest.json` before each new signing.

## Limitations

- Tabs and cookies are only cleared at startup, not while Firefox is running.
- Only cookies are deleted, not other site data (localStorage, IndexedDB).
