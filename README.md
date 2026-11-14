# FindingGPT

FindingGPT is a browser-based training prototype for organizing missing-person search information and preparing structured handoffs. The public edition uses a fictional case and general-purpose map landmarks.

## Run locally

Requires Python 3.10+ and a modern browser. The app has no package-install step.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory web
```

Visit http://127.0.0.1:8000.

1. Open **Sample case** to review a fictional evidence timeline. Select a public landmark and travel mode to prepare Google Maps directions. Satellite imagery opens in Google Maps.
2. Open **Evidence intake** and select the fixture at `examples/sample_case.json`. Add a fictional time, location, and observation, then choose **Draft a tip**. The draft and local previews reset on refresh. The prototype sends no tip.
3. Open **Find a device** to see links to Apple and Google’s official services. Access and any available device location are managed by the provider.
4. Open **Training simulator**. Set 20 minutes, run the walking and vehicle scenarios, and compare the travel-time bands. These deterministic results illustrate reachability under stated assumptions. The training brief can be copied for optional use in ChatGPT.

## Repository map

| Path | Purpose |
|---|---|
| `web/` | HTML, CSS, JavaScript and browser-local workflow |
| `examples/` | Synthetic intake fixture |
| `docs/architecture.md` | Services, data model, APIs, reliability and deployment |
| `docs/enterprise-roadmap.md` | Pilot milestones and measurable release gates |
| `SECURITY.md` | Threats, engineering controls and reporting guidance |
| `.github/workflows/check.yml` | Public-sample checks on pushes and pull requests |

The current prototype implements a local training workflow. The enterprise design proposes authenticated case management, evidence custody, review and export, and agency-approved integrations. Production use requires validation with participating agencies.
