# Sample CI Run Log (GitHub Actions)

```
✓ checkout
✓ setup-python 3.12
✓ lint
✓ unit tests (coverage gate 80% changed code)
✓ security scan (SAST/SCA, secret scanning)
✓ build Docker image retail:<commit-sha>
✓ deploy staging + health check
✓ E2E smoke: browse -> pay -> pickup
⏸ production: waiting manual approval (environment protection)
✓ canary 5% -> monitor error rate/latency -> 100%
```
Rollback: redeploy previous image tag (<10 min). Alerts: payment success drop >2%, p95 latency >800ms.
