# Contributing to FindingGPT

Use synthetic cases in examples, issues, screenshots and pull requests. Reproduce with the local demo and describe expected behavior. Keep changes focused and include manual verification steps.

```sh
node --check web/app.js
python3 -m json.tool examples/sample_case.json >/dev/null
git diff --check
```

Manually verify all four workspace sections. Draft and clear a fictional observation, change a map destination, and compare walking and vehicle reachability at 20 minutes. Follow the private reporting guidance in [SECURITY.md](SECURITY.md) for vulnerabilities.
