"use client";
import { MenuOrderingNotice } from "./menu-ordering-notice";
import { useState, useEffect } from "react";
import { safeMapMenuUrl } from "../lib/map-menu-evidence";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./restaurant-map.module.css";
import visualStyles from "./map-restaurant-menu.module.css";
import { DishEditorialImage, findDishImage } from "./dish-editorial-image";
import { loadStaticMapIndex, staticRestaurantMenu, staticRestaurantTastingMenus } from "../lib/static-map-menu";
import type { TastingMenuOffer } from "@fysen/contracts";
import { parseRestaurantTastingMenus } from "../lib/restaurant-tasting-menus";
import { RestaurantTastingMenus } from "./restaurant-tasting-menus";

type Item = { name: string; price: string; sourceUrl: string; date: string };
function isItem(value: unknown): value is Item {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.name === "string" && typeof v.price === "string" &&
    typeof v.date === "string" && typeof v.sourceUrl === "string" && safeMapMenuUrl(v.sourceUrl);
}

export function MapRestaurantMenu({ slug, onIllustration }: { slug: string; onIllustration?: (slug: string, dish: string) => void }) {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [offers, setOffers] = useState<TastingMenuOffer[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"all" | "photos">("all");
  const [attempt, setAttempt] = useState(0);
  // Pages uses the build-time verified public index rather than a missing server route.
  useEffect(() => {
    if (!items || !onIllustration) return;
    const match = items.find(item => findDishImage(null, item.name)?.kind === "KI-illustrasjon");
    if (match) onIllustration(slug, match.name);
  }, [items, slug, onIllustration]);
  const staticPreview = withPublicBasePath("/") !== "/";
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setOffers([]);
    if (staticPreview) {
      loadStaticMapIndex().then(index => { if (!controller.signal.aborted) { setItems(staticRestaurantMenu(index, slug)); setOffers(staticRestaurantTastingMenus(index, slug)); setNow(new Date()); } })
        .catch(() => { if (!controller.signal.aborted) setFailed(true); });
      return () => controller.abort();
    }
    const menuEndpoint = process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? "https://fysen.vercel.app/api/native/restaurant-menu" : withPublicBasePath("/api/restaurants/menu");
    fetch(menuEndpoint + "?" + new URLSearchParams({ restaurant: slug }), {
      signal: controller.signal, ...(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? { credentials: "omit" as const, cache: "no-store" as const, redirect: "error" as const } : {}), headers: { accept: "application/json" },
    }).then(async response => {
      if (!response.ok) throw new Error("Menu unavailable");
      const payload: unknown = await response.json();
      if (!payload || typeof payload !== "object") throw new Error("Invalid menu response");
      const value = payload as Record<string, unknown>;
      if (value.restaurant !== slug || value.realtime !== false || !Array.isArray(value.items) || !value.items.every(isItem)) throw new Error("Invalid menu response");
      if (!controller.signal.aborted) {
        setItems(value.items);
        setOffers(parseRestaurantTastingMenus(value.tastingMenus, slug));
        setNow(new Date());
      }
    }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [open, slug, staticPreview, attempt]);
  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, [open]);
  const matches = items?.filter(item => item.name.toLocaleLowerCase("nb-NO").includes(query.trim().toLocaleLowerCase("nb-NO")));
  const photoCount = matches?.filter(item => Boolean(findDishImage(null, item.name))).length ?? 0;
  const filtered = view === "photos" ? matches?.filter(item => Boolean(findDishImage(null, item.name))) : matches;
  return <section className={styles.fullMenu} aria-label="Registrert meny">
    <div className={styles.menuHeading}><h3>Meny</h3><button className={styles.more} type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? "Skjul registrert meny" : "Vis registrert meny"}</button></div>
    {open && <>
      <MenuOrderingNotice slug={slug} />
      <RestaurantTastingMenus offers={offers} now={now} />
      {failed ? <p role="status">Kunne ikke hente menyen. Bruk menykilden eller <button type="button" onClick={() => { setFailed(false); setItems(null); setAttempt(n => n + 1); }}>prøv igjen</button>.</p> : items === null ? <p role="status">Henter meny…</p> : items.length === 0 ? <p>Ingen registrerte retter for dette spisestedet. Se menykilden hvis tilgjengelig.</p> : <>
        <p>{items.length} registrerte retter. Kontroller aktuell meny hos restauranten.</p>
        <label className={styles.search}>Finn i menyen<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Søk etter rett" /></label>
        <div className={visualStyles.viewControls} role="group" aria-label="Menyvisning">
          <button type="button" aria-pressed={view === "all"} onClick={() => setView("all")}>Alle retter</button>
          <button type="button" aria-pressed={view === "photos"} onClick={() => setView("photos")}>Med bilder</button>
        </div>
        {view === "photos" && <p className={visualStyles.visualNote}>{photoCount} retter med eksempelbilder i søket. Bildene viser rettstypen, ikke restaurantens egen servering.</p>}
        <ul className={visualStyles.menu} data-view={view}>{filtered?.map((item, index) => {
          const image = findDishImage(null, item.name);
          return <li key={item.sourceUrl + item.name + index} className={visualStyles.item}>
            {image && <div className={visualStyles.visual}>
              <DishEditorialImage query={item.name} thumbnail />
              <span className={visualStyles.disclaimer}>Eksempelbilde · ikke restaurantfoto</span>
            </div>}
            <div className={visualStyles.identity}><strong>{item.name}</strong><span>{item.price}</span></div>
            <small><time dateTime={item.date}>{item.date.slice(0, 10)}</time> · <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Menykilde ↗</a></small>
          </li>;
        })}</ul>
        {filtered?.length === 0 && <p>{view === "photos" ? "Ingen registrerte retter med eksempelbilder i dette søket." : "Ingen retter passer søket."} {view === "photos" && <button type="button" onClick={() => setView("all")}>Vis alle retter</button>}</p>}
      </>}
    </>}
  </section>;
}
