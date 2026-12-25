# Security and privacy

## What is implemented

- **No data leaves the browser.** No accounts, cookies, analytics, fonts, CDNs or APIs. The content
  security policy sets `connect-src 'none'`, so page code cannot make network requests.
- **Strict content security policy** (meta tag in `index.html`): `default-src 'none'`; scripts and styles
  from this origin only; no inline script, no inline style attributes, no `eval`; `object-src`, `base-uri`
  and `form-action` set to none.
- **No HTML injection path.** All content and all user input is written with `textContent` or DOM
  attributes; `innerHTML` is not used. Links are limited to `https://` and in-site `#/` targets, and
  external links carry `rel="noopener noreferrer"`. `Referrer-Policy` is `no-referrer`.
- **Input limits.** Pasted and uploaded input is size-capped; the DER parser checks every length against
  the buffer; text containing a private key is refused, not analyzed.
- **Safe exports.** CSV cells that start with `=`, `+`, `-` or `@` are neutralized against formula injection.
- **Integrity.** Status packets and completion records carry a SHA-256 digest computed with the browser's
  Web Crypto API (FIPS 180-4 algorithm). A digest shows a copy is unchanged; it is not a signature and
  does not prove who made the record.
- **No dependencies.** There is no package tree to audit or update.
- **Accessibility.** Keyboard operable, visible focus, labelled controls, live regions, reduced-motion and
  dark-mode support. Not yet audited against WCAG 2.2 AA by a third party.

## What the host controls

- **Transport.** GitHub Pages serves over TLS; turn on "Enforce HTTPS". The algorithms and any post-quantum
  key exchange are GitHub's choice. Check them with the course's own lab:
  `openssl s_client -connect <user>.github.io:443 -brief`.
- **HTTP headers.** GitHub Pages does not let a site set response headers. `frame-ancestors`
  (clickjacking protection), HSTS preload and `X-Content-Type-Options` cannot be set from a meta tag.
  The site has no sign-in and no state-changing actions, which limits what framing could achieve. If you
  need those headers, put the site behind a host or proxy that sets them:
  `Content-Security-Policy: frame-ancestors 'none'`, `Strict-Transport-Security: max-age=63072000; includeSubDomains`,
  `X-Content-Type-Options: nosniff`, `Permissions-Policy: geolocation=(), camera=(), microphone=()`.
- **Repository.** Protect the default branch, require signed commits and two-factor sign-in, and review
  every change to `assets/js`, since that code runs in learners' browsers.

## Data stored on the learner's device

`localStorage` key `crm.progress.v1`: sector and role choice, module scores, notes, tool entries.
Learners can export or erase it on the Progress page. Shared computers keep it until it is erased.

## Reporting a problem

Open a private security advisory on the repository.
