# Avviklingspulje 1 — oppgavespesifikke foto-workflows

K4, oppfølging av #1527 og #1522. Dette er en **klargjort avviklingskandidat**, ikke en godkjent eller fullført avvikling. Ikke merge før alle porter nedenfor er bekreftet. Historiske YAML-filer kan gjenfinnes på base-commit 031b34ad09b1b14330b4321e49d1eb07f650ca0a.

| Fjernes fra permanent katalog i denne kandidaten | Historisk merget PR |
|---|---|
| `.github/workflows/fysen-promote-butter-chicken.yml` | #1234 |
| `.github/workflows/fysen-promote-carbonara.yml` | #1239 |
| `.github/workflows/fysen-promote-cheeseburger.yml` | #1246 |
| `.github/workflows/fysen-promote-grillet-biff.yml` | #1249 |
| `.github/workflows/fysen-promote-grillet-laks.yml` | #1247 |
| `.github/workflows/fysen-promote-pasta-bolognese.yml` | #1251 |
| `.github/workflows/fysen-promote-pizza-margherita.yml` | #1245 |
| `.github/workflows/fysen-promote-ramen.yml` | #1242 |
| `.github/workflows/fysen-promote-rekesmorbrod.yml` | #1250 |

## Evidens
- Alle ni opprinnelige PR-er er merget til main. Alle opprinnelige branch-heads samsvarte med de mergede PR-enes head-SHA ved kontrollrunde 2.
- Alle ni arbeidsgrener rapporterte null queued og in_progress. Dette er ikke en fullstendig kontroll på tvers av refs; workflowene har også workflow_dispatch.
- GitHub code search ga ingen resultater ved søk på de ni filnavnene. Det er begrenset negativ evidens, ikke bevis på fravær av avhengigheter.
- Kun oppgavespesifikke YAML-filer foreslås fjernet. Ingen bilder, originaler, scripts, testfiler, generelle validerings-, arkiv- eller publiseringsworkflows er endret.

## Mergeporter (ikke fullført)
- [ ] Kontroller full per-workflow kjøringsstatus inklusive manuell dispatch på main/andre refs og alle ikke-terminale statuser.
- [ ] Bekreft fravær av workflow_call/workflow_run-/policyavhengigheter og at ingen aktiv oppfølging trenger disse jobbene.
- [ ] Bekreft eksisterende fag-/kvalitetsporter og gjeldende branch protection/rulesets.
- [ ] Gjennomfør eksisterende relevant CI på endelig head. Ingen manuelle duplikatkjøringer.
- [ ] Bekreft #1522 og felles kontrollstandard er integrert eller samordnet; behold separate PR-er og oppdater bare ved reell konflikt eller endring.
- [ ] Merge og kontroller permanent filinventar. Ingen besparelse i runner-minutter er målt.

Ingen arbeidsgrener slettes. Ikke avbryt aktive skrivejobber. Fremtidige fotopromoteringer bruker permanent gjenbrukbar prosess med dokumentert kilde, rettigheter, original og derivat; ikke innfør nye per-rett-workflows.
