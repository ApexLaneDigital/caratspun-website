# Live market rates

The website reads `market_rates/current` with a Firestore `onSnapshot()` listener. The scheduled Node.js scripts run only in GitHub Actions and use `FIREBASE_SERVICE_ACCOUNT_JSON`; no Admin credential or provider key belongs in `NEXT_PUBLIC_*` configuration.

## Sources and units

- Gold and silver use GoldAPI `XAU/AED` and `XAG/AED`. GoldAPI quotes a troy-ounce spot price; the scripts divide by 31.1034768 to store AED per gram. Gold is labelled 24K spot and silver is labelled spot.
- GoldAPI currently documents 150 shared requests per calendar month on its free plan. The 15-minute schedule would require roughly 5,760 requests per 30 days, so the script reserves no more than 150 requests monthly (two per fetch) and spaces fetches at least 9 hours 36 minutes apart. After the cap, it keeps each last valid price and writes an error status. Under this cap, successful updates can happen about 75 times per month, not every 15 minutes. A paid provider tier would be needed to meet the source-request cadence literally.
- CaratAtlas documents a public, no-key price API and CC BY 4.0 commercial reuse. The stored benchmark is 1.00 ct, natural G/VS2, round; it is a market benchmark, not a retail quote or an appraisal. Attribution, link, and benchmark date are shown on the card.
- CaratAtlas returns USD per carat. The daily job reads the direct USD/AED quote and update timestamp from the Central Bank of the UAE and computes `USD per carat × AED per USD`. It rejects invalid or older-than-five-day FX readings.

## GitHub setup

Add repository Actions secrets:

| Secret | Value |
| --- | --- |
| `GOLD_API_KEY` | GoldAPI token |
| `FIREBASE_PROJECT_ID` | Firebase project ID that owns this Firestore database |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | One-line JSON for a dedicated service account |

Enable the metals workflow by setting the Actions variable `METALS_RATE_UPDATES_ENABLED` to `true` after `GOLD_API_KEY` is populated. The workflow stays skipped by default so missing credentials do not consume a private repository's runner allowance.

Before running either workflow, make the Firebase project IDs match. `lib/firebase/client.ts` falls back to `goldencraft-b89ac`, and `.firebaserc` is configured to that verified CaratSpun project. The project's Firestore database ID is literally `default` (without parentheses), so the web and Admin SDKs set their database IDs to `default`. The workflow’s `FIREBASE_PROJECT_ID` and the deployed site’s `NEXT_PUBLIC_FIREBASE_PROJECT_ID` must identify the same project. Deploy `firestore.rules` to that same project and database.

The GoldAPI key pasted into the conversation should be revoked and replaced before adding a fresh value as `GOLD_API_KEY`. The current `.env.local` and `.env` files are absent, and the dedicated Firebase service-account JSON has not been provided or created, so those credentials still need to be provisioned and added to GitHub Actions Secrets.

No `DIAMOND_API_KEY` or `EXCHANGE_RATE_API_KEY` is currently needed. Grant the service account the minimum Firestore data role needed to read and write these documents (Google Cloud predefined role `Cloud Datastore User`, `roles/datastore.user`, is the narrowest applicable predefined role; use a custom role if the project administer can restrict it further). Do not use a project owner credential. Firebase Admin SDK bypasses Firestore Security Rules, so server credentials must remain private.

Apply `firestore.rules` so browser clients can read current rates and history but cannot write them. `market_rates/_usage_YYYY-MM` is private by the default deny rule.

The gold/silver workflow is scheduled every 15 minutes. The diamond workflow is scheduled daily at 03:17 UTC (07:17 Asia/Dubai). GitHub scheduled workflows can be delayed during high load, and runs are not guaranteed at an exact minute. Manual runs are available through `workflow_dispatch`.

Standard GitHub-hosted runners are free for public repositories. Private repositories draw from the account plan's included Actions compute allowance; GitHub Free currently includes 2,000 Linux minutes per month, and excess usage can be billed if billing is enabled. At a minimum one-minute charge per invocation, the 15-minute workflow alone could consume about 2,880 minutes in a 30-day month, before the daily workflow. Keep the repository public for free standard runners, or account for the private-repository allowance and set an Actions spending limit. [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

Firebase Spark has no-cost Firestore quotas (currently 50,000 reads and 20,000 writes per day, 1 GiB stored data, and 10 GiB monthly egress for the eligible database). When a Spark quota is exceeded, that product is shut off for the rest of the applicable period; no automatic paid overage is enabled. See [Firebase plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) and [Firestore pricing](https://firebase.google.com/docs/firestore/pricing).

Historical successful samples are stored at `market_rates/current/history/{metal}_{providerTimestamp}`. Failures update only status, checked time, and a short sanitized error field; they do not overwrite the previous valid price or create history records.
