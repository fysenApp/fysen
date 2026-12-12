# DIGG – stale first-party menu regression, 2026-12-05

## Actual failure

Actions run 47491982455, job 145586565189: all five DIGG entries in `apps/menu-worker/research/oslo-batch-03.seed.json` failed with HTTP 404. Their common registered source is https://digg.no/meny-2. The seed previously excluded third-party ordering data; do not silently change that policy or remove these restaurants to make the regression pass.

The official Majorstuen page links to https://order.ninito.no/group/digg as its web-ordering channel. Its location pages identify the venues. The following branch-specific order pages were located in the available indexed source results on 2026-12-05; they are candidates, not fresh machine evidence.

| Existing slug | Candidate order source | Address |
| --- | --- | --- |
| digg-majorstuen-oslo | https://order.ninito.com/no/group/digg/digg-majorstuen | Bogstadveien 62, 0366 Oslo |
| digg-torggata-oslo | https://order.ninito.com/no/group/digg/digg-torggata | Torggata 18, 0181 Oslo |
| digg-storo-oslo | https://order.ninito.com/no/group/digg/storo | Vitaminveien 7-9, 0485 Oslo |
| digg-grunerlokka-oslo | https://order.ninito.com/no/group/digg/tmg | Thorvald Meyers gate 40A, 0555 Oslo |
| digg-bislett-oslo | https://order.ninito.com/no/group/digg/bislett | Pilestredet 65, 0350 Oslo |

Before replacing the seed: verify the current official ordering link and allowed redirect origin; fetch each location page with a fresh digest, confirm venue ID/address, inspect structured data and extraction completeness, distinguish individual pizzas from meal deals, modifiers, drinks and duplicate category listings. Order-channel prices must not be represented as dine-in prices without evidence. Preserve historical source provenance and existing slug. The old URL remains in the seed pending this work. No production writes or changes to the intake gate.

Official branch page: https://digg.no/majorstuen
