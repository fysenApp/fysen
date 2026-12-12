# Native Min mat — release boundary

The native Min mat hub has three distinct surfaces:

| Surface | Data | Storage |
| --- | --- | --- |
| Favoritter | Existing saved dish search queries | Existing local favorites key |
| Matdagbok | User-entered meals, date, optional restaurant/city and explicit like/dislike | Separate device-local AsyncStorage key; no Fysen synchronization or server transmission |
| Privat samling | Existing AHA collection of canonical menu item UUIDs | Existing authenticated web/browser flow only |

The local journal must not imply verified restaurant visits, current prices, allergy safety or a nutritional/medical assessment. No automatic logging of searches, map selections, favorite toggles or purchases. No account identifiers or tokens in local journal storage. OS backups may include app data; AsyncStorage is not encrypted by Fysen. User can delete one or all records with confirmation. 500-entry cap rejects additions rather than evicting existing records.

## AHA release gate

The old archive/Min mat recovery branch #1241 remains HOLD. Do not merge it wholesale, run migrations, activate the pilot flag, expose a database, or move private data. The new public capability endpoint only reflects the existing pilot flag; it is not authentication or evidence of database readiness. Native app opens the existing browser page on explicit user action. The browser owns its HTTP-only cookies, PKCE flow and handoff consent.

Before true native account/sync:
- separately approve recovery, canonical schema and migration ledger; preserve historical private data;
- verify session scopes, revocation, PKCE/state and app-owned redirect handling in an isolated environment; secure token storage only, never AsyncStorage;
- exercise cross-user isolation, expiry, logout, deletion, replay protection and actual native save/remove against canonical menu IDs;
- design explicit opt-in migration of local entries if desired; never infer canonical IDs or upload automatically;
- document retention, backups, privacy disclosures and user deletion; release only on explicit approval and successful physical device checks.

No private production migration, account activation or store submission is included here.
