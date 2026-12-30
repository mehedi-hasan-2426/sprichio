# Maintaining Sprichio

Notes for running, checking and deploying the app. The [README](../README.md) has the short version.

## Local Google sign-in

For local Google login, configure the variables below privately in `.env.local`.
Use `NEXTAUTH_URL=http://localhost:3000` with the development server and register
`http://localhost:3000/api/auth/callback/google` in a separate development OAuth
client. Never put secrets in source or chat. Missing configuration disables Google
sign-in and cloud progress; guest lessons remain available.

## Checks

```sh
npm run lint
npm run typecheck        # also rebuilds and validates the course data
npm test                 # unit tests and content tests
npm run verify           # security checks
npm run verify:negative  # proves the security checks fail when broken
npm run build            # build plus CSP scan of the generated HTML
node scripts/test-server.mjs # production-route tests with synthetic sessions
```

## Dependency updates

[Renovate](../renovate.json) opens update PRs on Mondays before 06:00 (Europe/Berlin)
for releases that are at least three days old. Next.js and React come in one PR,
GitHub Actions in another. Security fixes ignore the schedule and the waiting time.
Nothing merges by itself: check that the PR is green, then merge it.

TypeScript stays below 6.1.0 because typescript-eslint does not support newer
versions yet. Raise `allowedVersions` when its peer range allows it. Use npm 11 or
newer to edit the lockfile; npm 10 drops the `libc` fields Linux installs need.

## Content pipeline

1. The course is written as Markdown notes outside this repository.
2. `node scripts/sync-source.mjs <notes folder>` copies an **allowlist** of course files
   into `content/source/`. The learner profile and personal logs are never copied and
   the learner's name is replaced. Do not edit `content/source/` by hand.
3. `scripts/build-content.ts` parses the Markdown into typed data
   (`content/generated/course.json`, not committed). It fails the build if any exercise
   lacks an answer, answer numbering does not match, a week is missing a skill, or a
   writing task lacks a model text.
4. The same script translates interface/supporting instructions using
   `src/content/en.ts` (keyed by a hash of the German text; `"="` keeps German practice
   material). Reading/writing instructions and prompts remain German. The build
   fails if a required instruction has no English entry. After changing the
   course, run `node --experimental-strip-types scripts/dump-strings.ts` to list all
   instruction strings with their keys.
5. `src/content/feedback-hints.ts` holds hints and one-line rules per exercise group;
   `src/content/overrides.ts` holds the few answers that cannot be derived mechanically.
6. `src/content/vocabulary.ts` and `src/content/enrichment.ts` own bilingual glosses
   and original additions. These survive re-syncing the source notes. Unchanged
   exercise IDs are preserved and schema-v1 progress exports still import.
   Extra reading responses are self-assessed, not exact-match graded.
7. `src/content/reading.ts` replaces the twelve topic readings before translation.
   Changed questions use `wN-lesen-v2-K` IDs so older answers do not mark the new
   questions complete. `src/content/checkpoint-exams.ts` adds independent reading,
   writing and speaking tasks for topics 1-4, 5-8 and 9-12 after translation.
   Old checkpoint scores stay in saved progress but do not grade the new tasks.
   These are original telc-aligned practice tasks, not complete official mock
   exams; the longer checkpoint texts are labelled A2 stretch practice.
8. Other levels are written directly as typed data in `src/content/levels/<id>/`.
   `buildLevel` in `src/content/levels/build.ts` turns each into
   `content/generated/<id>.json` with the same sections as A2 and fails on a
   wrong answer option, a gap count mismatch or a model text outside its word
   range. B1 has 12 original topics with 30 words each (extra words in
   `src/content/levels/b1/words.ts`) and 21 grammar topics in
   `src/content/levels/b1/grammar-*.ts`; listening and checkpoints are not built yet.
   `src/content/levels/b1/practice-*.ts` adds sentence building (IDs `-s-`), a gap
   text (`-b-`), words in context (`-w-`) and a long reading (`-t-`) to every topic.
   In gap texts and long readings the correct option comes first in the source and
   is shuffled per ID. The build fails if a gap has no answer or if the quoted
   evidence for a reading answer is not in the text.
   Lassen and the passive moved from the A2 list to B1 with their exercise IDs
   unchanged, so saved answers still count. `/material/grammatik` asks for a level
   first; `?level=a2` or `?level=b1` opens that level's topics.
   To add B2, create `src/content/levels/b2/`, add it to
   `src/content/levels/index.ts` and set `available: true` in `src/lib/levels.ts`.

The [learning references](learning-sources.md) record sources used for the
initial enrichment. Additional practice links are available inside grammar topics.

## Security model

The root introduction is public and contains only original sample content and
public configuration flags, not sessions, learner progress or course data.
Its canonical URL is `https://sprichio.de/`; the sitemap allowlist contains only
that URL. Robots directives supplement, never replace, access control.
The legacy `/signin` URL redirects to the introduction; guest and Google entry
continue to the protected `/learn` level home. Its switch offers A2 and B1, with
A1 and B2 shown as coming soon. The chosen level is kept in the URL
(`?level=a2` or `?level=b1`) and in the same-site `sprungbrett.level` cookie,
which accepts only listed level IDs; other values redirect to `/learn`. A2 topics
stay at `/woche/<n>`; other levels use `/stufe/<level>/<n>`. The former placement test route `/einstufung` redirects to
`/learn`; saved placement answers stay in progress data and exports.

The document head advertises the stable `/apple-touch-icon.png` as a square
180-by-180 PNG favicon for search compatibility, alongside `/favicon.svg` for
SVG-capable browsers. Keep both assets publicly crawlable. After changing icons,
request indexing of `https://sprichio.de/` through Google Search Console's URL
Inspection tool. Google may take days to weeks to refresh its favicon and does
not guarantee display; see [Google's favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search).

Server rendering with an account or explicit guest check on every course page and
Next data request; no static course export or publicly bundled lesson data. Guest
entry sets an HTTP-only, same-site course marker via a same-origin request. It is not
an identity and never authorizes the progress API. Guest storage is not automatically
uploaded or merged when signing in. Google sign-in
requires verified email and an exact server-side two-address allowlist. Sessions
use encrypted HTTP-only cookies, PKCE/state/nonce checks and an eight-hour absolute
maximum. Strict CSP (`default-src 'none'`, `script-src 'self'`, `style-src 'self'`,
no `unsafe-*`), no HTML injection, validated imports, five pinned runtime dependencies,
SHA-pinned CI actions, CodeQL and gitleaks. The project builds with `--webpack` because
Next.js 16's default Turbopack output contains an inline bootstrap script that a strict
CSP would block. See [SECURITY.md](../SECURITY.md) and
[docs/threat-model.md](threat-model.md).

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Framework preset: **Next.js**. Use `npm run build` and leave Output Directory
   override disabled; do not select `out` or deploy with the legacy static preview.
3. In Google Auth Platform, create a **Web application** OAuth client. For personal
   Gmail accounts choose an External audience, initially Testing, and add the two
   intended users. Register exactly
   `https://YOUR_DOMAIN/api/auth/callback/google`. Only `openid email` is requested;
   Gmail, Drive and Calendar permissions are unnecessary.
4. Set server-only environment variables in the intended Vercel environment:

   | Variable | Value |
   | --- | --- |
   | `NEXTAUTH_URL` | Canonical HTTPS site origin |
   | `NEXTAUTH_SECRET` | Privately generated random secret, at least 32 characters |
   | `GOOGLE_CLIENT_ID` | OAuth client ID |
   | `GOOGLE_CLIENT_SECRET` | OAuth client secret |
   | `ALLOWED_EMAILS` | Exactly two distinct comma-separated Google-account emails |
   | `DATABASE_URL` | Server-only Neon pooled connection string, Production only |

   Store both secrets using Vercel's Secret type. No variable uses `NEXT_PUBLIC_`.
   Environment changes apply to new deployments. Use a separate OAuth client and
   canonical callback URL for previews; otherwise previews intentionally deny access.
5. Deploy, then check the response headers of the deployed site (for example in the
   browser's network tab) and confirm the `Content-Security-Policy` from `vercel.json`
   is present and the browser console shows no CSP violations.
6. Verify lesson/data requests without an account or guest marker redirect to sign-in.
   Enter as a guest and confirm browser-only progress and no progress API requests.
   Sign in using both approved users, reject a third account, then check sign-out
   and progress export/import. Synthetic tests validate application policy but not Google's real consent
   flow. Do not claim that flow passed until it has actually been exercised.

Anonymous progress is not automatically assigned to any user. On Progress, explicit
confirmation can migrate the previous browser data to the signed-in account; the
old copy is removed only after saving. Export before replacing account progress.
Shared browser profiles can inspect local storage; use separate profiles when
privacy between people using the same machine matters. Login does not erase source
already published in this public repository or copies from earlier deployments.

## Connect sprichio.de

1. In the existing Vercel project, open **Settings -> Domains** and add
   `sprichio.de` and `www.sprichio.de`. Redirect `www` to `sprichio.de`.
2. In STRATO's DNS settings, enter the records Vercel shows for each hostname.
   Use the displayed values rather than an old example IP or CNAME. Remove
   conflicting records for those hostnames only; preserve mail records.
3. Wait for Vercel to report valid DNS configuration and issue the HTTPS
   certificate. No separate STRATO SSL package is needed for Vercel hosting.
4. In the existing Google OAuth web client, add `https://sprichio.de` as an
   authorized JavaScript origin and
   `https://sprichio.de/api/auth/callback/google` as an authorized redirect URI.
   Keep the old URI during the transition.
5. Set `NEXTAUTH_URL=https://sprichio.de` in Vercel's **Production** environment,
   then redeploy. Keep the existing Google client, session secret, approved
   emails and Production database connection unchanged.
6. Test guest entry and Google sign-in on the new hostname before redirecting
   the old hostname. Account identity and cloud progress remain unchanged.
   Browser-only progress is tied to its origin: export it on the old site and
   import it on the new site before abandoning the old hostname.

The application keeps its existing database table, cookie names, browser-storage
keys and internal event names for compatibility. They are not visible branding.

## Progress Storage

Progress imports and cloud saves require real `YYYY-MM-DD` calendar dates for
card due dates, study days and the new-card counter. Impossible dates such as
`2026-02-29` are rejected rather than silently rolled into another month. Valid
leap days and the empty day of an unused new-card counter remain supported.

Create a Neon **Free** database through Vercel Marketplace and connect only the
Production environment. Keep optional Neon Auth, Realtime and deployment branching
off. Existing Google authentication remains the identity boundary. Check the actual
Free plan before accepting it; no paid upgrade or add-on is needed for two users.

Apply the statements in `scripts/progress-schema.sql` using the database's query
editor. Vercel's prepared-statement editor requires running each statement
separately. The migration creates only `public.sprungbrett_progress`, revokes public
table grants, and enables row security. The managed database owner may bypass RLS;
per-user isolation is enforced by the authenticated server API, not by pretending
owner connections are subject to user-specific RLS policies.

`GET /api/progress` selects only the signed-in account. `PUT /api/progress` accepts
validated `{revision, progress}` with a same-origin request and custom request
header. Identity is never accepted from request data. SQL uses driver parameters;
an atomic revision comparison returns HTTP 409 instead of overwriting newer work.
Preview deployments cannot activate this storage adapter, even if credentials were
mistakenly configured. Keep production credentials out of Preview regardless.

The first device can seed an empty account record from its existing validated local
progress. A new device loads cloud progress. Concurrent, offline, or imported copies
that disagree with changed cloud data require a choice on Progress; the other copy
is retained under an account-specific recovery key before replacement. Sign-out
tries to flush queued changes and asks before leaving if sync has not finished.
The save indicator distinguishes cloud success from local-only availability.

Resets replace the current cloud record with an empty progress snapshot; they do not
erase exports, recovery files or provider historical backups. No recording is
uploaded. Learning text is protected in transit and by server access checks, not
end-to-end encrypted against the hosting/database operator. Keep independent exports
and monitor the provider's free quotas. If a quota or network failure blocks cloud
saves, local progress is kept and sync reports failure instead of claiming success.

After changing integration scope, previous deployments still retain old credentials.
Rotate the Neon resource secrets and redeploy Production to revoke such access.
Never expose or log connection values. Do not rotate unrelated Google/session secrets.
