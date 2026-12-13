# Fysen — agentregler for kontroller og publisering

Les [Felles kontrollstandard v1.0](https://github.com/Paradispartiet/History-Go/blob/main/docs/COMMON_CONTROL_STANDARD_V1.md) før kontrollplan, CI og merge. Dersom lenken ennå ikke er integrert i main, er innføringen av den felles standarden ikke fullført; behold gjeldende lokale krav og obligatoriske checks.

- Klassifiser K0–K4 etter risiko: dokumentasjon, data/media, avgrenset kode, funksjoner/integrasjoner, kritiske systemer. Høyeste berørte nivå gjelder. Les eksisterende relevante fag-, kilde-, data- og publiseringskontrakter; denne filen svekker ingen av dem.
- K1: kontroller berørte data og referanser. Meny: identitet, korrekt kilde/restaurant, aktualitet, koordinater ved endring og offentlig arkivintegritet. Bilder/logoer: bevar originalfil, dokumenter bruksgrunnlag, riktig restaurant, filintegritet, merk illustrasjoner. Oversettelser: betydning, dekning, skjema, mengder og fallback.
- K2–K4: velg relevante eksisterende pnpm lint/typecheck/test/build og pakke-/integrasjonstester; behold påkrevde checks. Ved migrasjon eller sikkerhetsendring gjelder utvidet relevant validering.
- Samle produksjon i puljer. Ikke start identiske queued/running kjøringer; kjør kun nødvendig kontroll etter ferdig pulje. Ikke erstatt final-head-gates med gamle resultater. Fortsett uavhengig produksjon mens GitHub og Vercel står i kø.
- PR: scope, K-nivå, begrunnelse, relevante regler, kontroller med faktisk resultat/evidens og head-SHA, blockers. Skill produsert, overført, validert, merget, Vercel-kø og live-verifisert. Ingen omgåelse av branch protection.
- Før workflow-endring: kartlegg eksisterende krav, kommandoer og required checks. Ingen gate fjernes uten verifisert kontraktparitet. Planlegg stabilt aggregert sluttsignal, endringsbasert ruting og kansellering bare av utdaterte ikke-skrivende jobber. Nattlige brede tester kan ikke erstatte obligatoriske gates uten godkjent migrasjon.
