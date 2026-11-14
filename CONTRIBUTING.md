# Contributing to FindingGPT

Use synthetic cases in examples, issues, screenshots and pull requests. Reproduce with the local demo and describe expected behavior. Keep changes focused and include manual verification steps.

```sh
node --check web/app.js
python3 -m json.tool examples/sample_case.json >/dev/null
git diff --check
```

Manually verify all four workspace sections. Draft and clear a fictional observation, change a map destination, and compare walking and vehicle reachability at 20 minutes. Follow the private reporting guidance in [SECURITY.md](SECURITY.md) for vulnerabilities.

## Your first contribution

1. Pick a starter issue or open a proposal with a fictional example. Describe the user need and what would demonstrate that the change works.
2. Fork the repository, create a branch, and run the app using the README instructions.
3. Open a pull request against `main`. Link the issue, explain the change, and describe the checks you ran.
4. Respond to review feedback. Changes that affect map assumptions, evidence handling, or agency handoff should explain their impact on those workflows.

Testers can contribute keyboard and mobile findings. Search-and-rescue practitioners can propose synthetic tabletop scenarios and clearer handoff fields. Public materials should exclude names, photos, device identifiers, and location histories tied to real people.

## Project governance

Arjun Malarmannan owns the project and makes final decisions on merges, releases, and roadmap priorities. Development is open to everyone through GitHub. Contributions are submitted under the repository's Apache 2.0 license. Use synthetic data for all development and testing. Only verified law-enforcement personnel may receive critical access in an agency deployment.
