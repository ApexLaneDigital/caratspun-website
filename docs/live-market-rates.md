# Live market rates

The website reads `market_rates/current` with a Firestore `onSnapshot()` listener. The scheduled Node.js scripts run only in GitHub Actions and use `FIREBASE_SERVICE_ACCOUNT_JSON`; no Admin credential or provider key belongs in `NEXT_PUBLIC_*` configuration.

## Sources and units

- Gold and silver use the goldApi.dev live price endpoint with `X-API-Key` authentication: XAU/AED/24 and XAG/AED. The response includes an AED-per-gram value and ISO timestamp, which the updater validates and stores. Gold is labelled 24K spot and silver is labelled spot. The public rate cards link to goldApi.dev for attribution as required by its free-plan terms.
- goldApi.dev documents 100 requests per hour on its free plan. The metals workflow makes two calls every 30 minutes from 11:00 through 23:30 GST and once at midnight GST (54 calls per day, at most 4 calls in any hour). Scheduled runs can still be delayed or skipped by GitHub Actions.
- CaratAtlas documents a public, no-key price API and CC BY 4.0 commercial reuse. The stored benchmark is 1.00 ct, natural G/VS2, round; it is a market benchmark, not a retail quote or an appraisal. Attribution, link, and benchmark date are shown on the card.
- CaratAtlas returns USD per carat. The hourly diamond workflow checks Firestore first and fetches a new source quote only once after 11:00 GST on a Dubai calendar day when there is no successful quote for that day. Failed attempts may retry on the next hourly run. The updater reads the direct USD/AED quote and timestamp from the Central Bank of the UAE and computes `USD per carat × AED per USD`.

## GitHub setup

Add repository Actions secrets:

| Secret | Value |
| --- | --- |
| `GOLD_API_KEY` | GoldAPI token |
| `FIREBASE_PROJECT_ID` | Firebase project ID that owns this Firestore database |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | One-line JSON for a dedicated service account |

Enable the metals workflow by setting the Actions variable `METALS_RATE_UPDATES_ENABLED` to `true` after `GOLD_API_KEY` is populated. The workflow stays skipped by default so missing credentials do not consume a private repository's runner allowance.

The custom Hosting domain is attached to the `caratspun-web` Firebase project (`.firebaserc`). The storefront's Firebase client and rate updater use the `goldencraft-b89ac` Firestore project, whose database ID is literally `default` (without parentheses). Keep `FIREBASE_PROJECT_ID` and the deployed site's `NEXT_PUBLIC_FIREBASE_PROJECT_ID` set to `goldencraft-b89ac`, and deploy `firestore.rules` to that project/database. Hosting deploys must target `caratspun-web`.

The GoldAPI key pasted into the conversation should be revoked and replaced before adding a fresh value as `GOLD_API_KEY`.

No `DIAMOND_API_KEY` or `EXCHANGE_RATE_API_KEY` is currently needed. Grant the service account the minimum Firestore data role needed to read and write these documents (Google Cloud predefined role `Cloud Datastore User`, `roles/datastore.user`, is the narrowest applicable predefined role; use a custom role if the project administer can restrict it further). Do not use a project owner credential. Firebase Admin SDK bypasses Firestore Security Rules, so server credentials must remain private.

Apply `firestore.rules` so browser clients can read current rates and history but cannot write them. `market_rates/_usage_YYYY-MM` is private by the default deny rule.

Both workflows are scheduled every 30 minutes from 07:00 through 19:30 UTC, plus 20:00 UTC (11:00 through midnight Asia/Dubai). Gold/silver fetch on each run. The diamond workflow runs every 30 minutes too, but fetches CaratAtlas only once per Dubai day after 11:00 GST following a successful quote, because CaratAtlas publishes a daily benchmark and says once-daily polling is enough. GitHub scheduled workflows can be delayed during high load, and runs are not guaranteed at an exact minute. Manual runs are available through `workflow_dispatch`.

Standard GitHub-hosted runners are free for public repositories. This schedule starts up to 54 runs per day, about 1,620 minimum billed minutes per month if run in a private repository. Private repositories draw from the account plan's included Actions compute allowance; check current limits and spending controls before relying on them. [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

Firebase Spark has no-cost Firestore quotas (currently 50,000 reads and 20,000 writes per day, 1 GiB stored data, and 10 GiB monthly egress for the eligible database). When a Spark quota is exceeded, that product is shut off for the rest of the applicable period; no automatic paid overage is enabled. See [Firebase plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) and [Firestore pricing](https://firebase.google.com/docs/firestore/pricing).

Historical successful samples are stored at `market_rates/current/history/{metal}_{providerTimestamp}`. Failures update only status, checked time, and a short sanitized error field; they do not overwrite the previous valid price or create history records.
