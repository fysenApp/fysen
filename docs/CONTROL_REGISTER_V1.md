# Kontrollregister v1 — Fysen (første operative adapter)

Felles standard: History-Go/docs/COMMON_CONTROL_STANDARD_V1.md (innførings-PR #7670). Eksisterende [GitHub-first release policy](github-first-release-policy.md), [menykildepolicy](menu-source-policy.md) og [discovery quality](discovery-quality-v1.md) gjelder. Full filinventar: [control-workflow-inventory-v1.json](control-workflow-inventory-v1.json). Dette er ikke et komplett required-check-register.

| ID | Eier/workflow | Faktisk kontroll | Risiko/utløser | Evidens |
|---|---|---|---|---|
| FY-CI | ci.yml | scope; pnpm turbo run lint typecheck test build --affected eller full pnpm-suite | K0–K4; shared config eskalerer | scope, quality |
| FY-DB | ci.yml | migrate; verify:production; test:integration i isolert PostGIS | K4, database/menu-core eller full | database |
| FY-MENU-SMOKE | ci.yml | pnpm --filter @fysen/menu-worker... build; browser:smoke | K2–K4, menu runtime | quality |
| FY-CANDIDATE | validate-restaurant-candidates.yml | validate:manifest / validate:batch | K1–K4, kandidat/katalog/parser | validate |
| FY-INTAKE | restaurant-batch-intake.yml | intake:batch og validate:batch candidates | K1–K4, research seed/parser | intake |
| FY-ARCHIVE | verify-fysen-menu-archive.yml | verified-menu-archive.test.mjs, archived-matlyst-coverage.test.mjs med live proof | K1–K4, archive reader | prove-current-archive |
| FY-RESP | fysen-home-responsive-proof.yml | contracts/web build og home-mobile-tablet-proof.mjs | K2–K4, nå apps/web/** | Mobile and iPad visual browser proof |
| FY-MOBILE-LIVE | verify-fysen-mobile-readonly.yml | oslo-readonly-mobile-proof.mjs; upstream release qualification | post-release og spesifikke PR-endringer | proof |
| FY-NORDIC | nordic-menu-source-previews.yml | source-matrix, pris/preview-test, probe, release verification | K1–K4; hybrid med betinget public-index-write | matrix/release |
| FY-REFRESH | refresh-fysen-free-menus.yml | focused refresh tests, bounded 12 sources, audited static index push | planlagt/main writer, 6 ganger daglig | manifest + commit |
| FY-RELEASE | vercel-production-release.yml | kvalifisering og serialisert Vercel-batch | post-merge, app/runtime | release job og public proof |

## Kontroll- og køregler
- Behold GitHub-first, maks tre daglige Vercel-produksjonsbatcher og originalfilpolicy (SHA-256 før/etter, provenance, rettighetsavklaring).
- Bruk offisiell menykilde først, behold siste godkjente meny ved feil, skill levering/restaurantpris, omtrent annenhver uke for normal oppdatering. Ingen fuzzy treff som sikre treff.
- Bruk eksisterende affected-Turbo scope; ikke innfør en parallell generell testpipeline.
- Ikke sett PR-markøren Live-proof catalog: true uten reelt fullkatalogbehov; eksisterende målrettet kontroll er standard.
- Kandidat for optimalisering: broad apps/web/** i FY-RESP. Lag endringsklassifikasjon med delte avhengigheter og full sluttkontroll ved faktisk UI-/runtimepåvirkning. Behold check-navn og negativ test; ikke fjern gates før parity.
- FY-CANDIDATE og FY-INTAKE har edited-trigger. Vurder å unngå ny dyr validering ved rent redaksjonell PR-body-endring, men behold nødvendige body-styrte modusskifter.
- FY-NORDIC har betinget skrivejobb selv om tittelen sier read-only; ikke behandle hele workflowen som trygg å kansellere. Vurder å skille preview og publisering med eget låst, idempotent release-manifest.
- FY-MOBILE-LIVE støtter workflow_call og workflow_run: undersøk om begge brukes for samme release-SHA før deduplisering; behold public proof.
- Branch protection ga 403. Ingen required checks, workflows eller publiseringsregler er endret i denne puljen.

## First technical optimization: FY-RESP draft/ready routing

The existing mobile/iPad visual browser job is deferred while a PR is a draft; existing ordinary CI continues to run. Ready-for-review and subsequent ready-PR pushes run the unchanged full visual proof. Converting back to draft cancels obsolete read-only runs. No merge based on a skipped draft job: require actual successful visual evidence for the final head whenever FY-RESP applies. Preserve existing job name and all assertions. For candidate/restaurant intake workflows, edited triggers remain because PR-body live-proof settings affect required validation. Do not cancel or remove those jobs without verified equivalent behavior.

## FY-CI shared build reuse and documentation scope

The root CI classifies AGENTS.md alongside other non-runtime documentation. The existing quality status still runs; no app build is needed solely for an agent instruction edit. Changes to workflows, scripts, package configuration, dependencies and actual runtime still retain existing scope logic. Menu-worker browser smoke now invokes the same Turbo build task (filter @fysen/menu-worker, dependsOn ^build, outputs dist/**) as the preceding quality suite, allowing local task-cache reuse within the same job; cache misses rebuild. The smoke command itself is unchanged. Actual cache-hit rates remain unmeasured. Do not introduce cross-run build-artifact reuse without exact dependency resolution and environment parity, especially given lockfile-free install behavior. Restaurant intake and live candidate validation are distinct proofs, and body-driven edited events cannot be removed without equivalent proof-input invalidation.
