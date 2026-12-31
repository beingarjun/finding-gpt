# Evidence intake exercise (synthetic)

This exercise uses only fictional data. Do not enter real names, locations, or case details.

## Goal

Practice loading a case fixture and drafting a tip that separates firsthand observations from unverified reports.

## Files

- Fixture: `examples/evidence_intake_case.json` (format follows `examples/sample_case.json`)

## Steps

1. Start the local app (see README) and open **Evidence intake**.
2. In "Import case JSON", select `examples/evidence_intake_case.json`. Confirm the preview shows case `TRAINING-002` and four observations.
3. Draft a tip using the fields in the form:
   - Observation time and time zone: `2026-11-14 6:20 p.m. ET (from fixture)`
   - Observed public area: `Training transit plaza (fictional)`
   - What did you observe firsthand?: use only details you could have seen yourself.
4. Example firsthand draft text (fictional):
   > "I was at the training transit plaza at 6:20 p.m. ET. I saw Jordan Lee leave the plaza on foot heading east. Jordan was carrying a blue backpack with a white patch."
5. Choose **Draft a tip** and review the draft. Copy it only for this training exercise.

## Which details are firsthand vs unverified

Use the fixture's `observations` to decide what belongs in a firsthand tip:

| Observation from fixture | Status | How to handle in the tip |
|---|---|---|
| Participant left the training transit plaza on foot heading east. (Exercise facilitator, on site) | firsthand | Safe to include as a direct observation if you personally saw it. Name the time, place, and direction. |
| Participant was carrying a blue backpack with a white patch. (Volunteer observer, on site) | firsthand | Safe to include as a direct observation if you personally saw it. Keep clothing/item details factual. |
| A dark sedan stopped near the plaza around the same time. (Social media post, anonymous) | unverified | Do not report as something you saw. If shared at all, label it clearly as an unverified report and name the source. |
| Participant may have boarded a northbound bus. (Secondhand report from a bystander) | unverified | Do not report as firsthand. Treat as a lead to pass on with its source, not as a confirmed fact. |

## Expected fields in the fixture

- `case_id` (string): training case identifier.
- `person` (string): fictional participant name.
- `last_seen` (ISO 8601 datetime string): fictional last-seen time.
- `area` (string): fictional area.
- `observations` (array): each item has `claim` (string), `source` (string), and `status` (`firsthand`, `unverified`, or other exercise label).

## Rule of thumb

A firsthand detail is something the reporting person directly saw or heard. An unverified detail is a rumor, social post, or secondhand report; it may be useful context, but it must not be written as a direct observation.
