# Nordic menu production: targeted validation and consolidated final review

Effective 2026-12-16. Applies to ongoing Nordic menu review work.

- Collect independent source reviews, parser corrections and metadata changes on a shared working branch before updating the review PR. Do not advance the PR for every restaurant or minor change.
- During production, run only inexpensive, relevant checks needed to establish the correctness of the changed scope. A documentation-only change does not justify a fresh live source run. Do not run the whole Nordic live review or unrelated Oslo intake solely to verify a local menu correction.
- Reuse completed evidence at its actual commit and source observation time for unchanged scopes, for diagnostic comparison only. Never represent historical evidence as fresh or waive final reader/source checks.
- Once a coherent batch is ready, integrate it with an expected-head guard and run the required consolidated checks once. Avoid duplicate manual dispatches when the PR already triggers the same checks. Do not cancel an active consolidated review just to insert a minor change.
- Distinguish deterministic failures from transient source failures and access restrictions. Do not repeatedly retry known robots.txt blocks, access challenges, HTTP 404s or unchanged parser failures without new evidence or a relevant correction.
- After a failed final check, address the exact failed scope and group independent fixes. Rerun only affected checks when supported; retain all mandatory final checks required by branch protection and publication policy.
- Keep historical price snapshots, source identities, verification levels and activation restrictions intact. No test reduction authorizes publication, changes source access policy, or permits bypassing required gates.

Existing active workflows are not cancelled by this policy. Workflow triggers and branch protection remain unchanged.
