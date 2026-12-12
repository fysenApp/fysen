# Trattorian: menu revision conflict — 2026-12-05

Existing reviewed observation: 45 rows, source https://rzoojrkfcqrmvkvu.public.blob.vercel-storage.com/Trattorian_Huvudmeny%202026%20(2).pdf. Latest consolidated probe (run 47491982389) fetched the linked PDF but failed embedded address evidence `kajplats 464 stockholm`. Do not weaken the identity check based on that message alone.

Separate manual web retrieval of https://www.trattorian.se/en/meny exposed a different linked PDF on cdn.sanity.io: https://cdn.sanity.io/files/k4q79v1n/production/1f18e9d65d013b77a267e9905ad791f754d3e9c6.pdf . The web snapshot was crawled months ago and is not contemporaneous with the fresh CI request. It has one page rather than the reviewed two; several price and dish differences appear. Visual page rendering via the web tool was unavailable. Therefore this is only a version-conflict diagnostic; do not register the cached PDF as the current menu or supersede the 45-row review. A fresh linked-PDF hash, page render and complete line/price/section reconciliation are required.

No changes to reviewed price values or activation scope.
