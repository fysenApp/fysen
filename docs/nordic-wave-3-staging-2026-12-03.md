# Third-wave partial staging

The December 1 source job (https://github.com/Paradispartiet/fysen/actions/runs/46654493630/job/142667160905) compiled successfully and passed all eight parser tests. Four reports uploaded; Kappeli failed with "Unexpected public price in Kappeli", Harald with "Changed Harald public price: 1". The 56 Finnish rows remain review-only and are excluded from this staging path. Do not loosen price comparisons.

First subset: Old Iceland 16, Animo 18, Aamanns 1921 43, Prinsen 27 = 104 observations. Aamanns is date-limited through December 28. This workflow repeats four live source probes and stages a copy of the latest v2 archive with exact counts, freshness, source, duplicate and append invariants. Actual web/API readers must find every offer. No write permissions or release trigger. Previous eight tests are not repeated by this focused job; normal repository CI still applies. The new stage code has not yet passed CI. Explicit release review and current archive SHA gate remain required.

Wave 4 file count reconciled from PR #1474 at c7deb7767cbe3e4b215716aaf179aba375890cb6: 39 + 39 + 35 + 27 = 140 rows, not the outdated PR title's 87. Wave 3 total 160 confirmed from three row files, without double-counting source assertions. Other waves not yet recounted. No publication.
