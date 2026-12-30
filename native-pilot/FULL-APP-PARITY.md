# Fysen full-app acceptance – first implementation batch

Goal: retain the existing active user-facing web functionality in Android, iPhone and iPad. No silent dead links, no unsupported feature presented as complete, no unapproved AHA activation. Current branch is still a release candidate.

| Area | Implementation / verification status |
|---|---|
| Home, Matlyst, lexicon, search, five-city selection | Existing shared components and browser fixture coverage; repeat all on current main with latest images |
| About Fysen / menu-data explanation | Shared AboutSurface rendered locally, same web content, actual archive and optional refresh dates; local navigation/history regression added |
| Restaurant contact | User-click tel/email validation and OS app launcher, exact v8 plugin pinned; no CALL_PHONE/SEND_SMS privileges; physical device dialer/composer still untested |
| Restaurant lists | Public canonical share links instead of localhost; explicit local paste/import with preview, no remote retrieval; browser regression added; real device clipboard/persistence still untested |
| Maps and restaurant profiles | Oslo only per existing data; do not invent coverage; compare all filters, favorites, profile actions and source evidence next |
| Min mat | Local favorites/diary and explicit export/import; AHA is paused in web and native; native restaurant collection now has a separate strict backup/import; physical upgrade remains unresolved |
| Notifications, permissions, offline, orientation, font scale, OS back | Actual physical device acceptance still required |
| Business/account routes, all local links, menu listing completeness | Inventory and review remaining active web routes and account/claim functions before declaring total parity |

Second CI round: local exports compiled; browser tests exposed native list import overlay covering the restaurant back button; move native import inside Explore rather than over the profile. Web shared-link prompt stays unchanged. The About source test now checks the shared AboutSurface and its page wiring. Re-run browser and quality jobs before acceptance.

Visual parity: public production candidate uses the same HomeSurface, shared header, black palette, Matlyst and lexicon as the web. No production diagnostic ribbon above the header. Privacy stays one tap from the header menu and renders in About; data failure is shown inline near search. The five-tab native navigation stays for device ergonomics. Browser and Android screen proof now check the revised flow. Visual comparison on physical iPhone/iPad still required.

Search visual and navigation parity: use shared PageText/MapText messages, loading skeletons, shared SearchState and the same list/map links as web. The map route remains in history, reports missing catalogue positions, retains the search form's map mode and permits filtered live-result map controls. Native location controls now reuse the web controls, calculate distances locally for fetched live results and known Oslo archive positions, and preserve sorting within a city for the current session. They do not send coordinates or assert server-wide nearest-first completeness. Unknown archive coordinates stay at the end of nearest-first sorting; native physical permission confirmation remains open.

The build is not an App Store or Play approval. Work remains. Do not mark Android fully complete solely from bundle and screenshot checks.
