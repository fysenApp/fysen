"use client";

import { useState } from "react";
import { restaurantVisuals, restaurantCardLogoBackground } from "../lib/restaurant-visuals";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./restaurant-map.module.css";

type Identity = { name: string; address: string };

export function restaurantExplorePhoto(restaurant: Identity) {
  const visuals = restaurantVisuals(restaurant);
  if (!visuals?.exterior || !("photoCredit" in visuals) || !visuals.photoCredit) return null;
  return {
    path: "exteriorPreviewSmall" in visuals ? visuals.exteriorPreviewSmall : visuals.exterior,
    label: "exteriorLabel" in visuals ? String(visuals.exteriorLabel) : "Fasade",
    credit: visuals.photoCredit,
    year: visuals.photoDate?.slice(0, 4) ?? null,
    license: !visuals.licenseUrl ? null : visuals.licenseUrl.includes("/publicdomain/") ? "Public domain" :
      (visuals.licenseUrl.includes("/by-sa/") ? "CC BY-SA " : "CC BY ") +
      (visuals.licenseUrl.match(/\/by(?:-sa)?\/([\d.]+)/u)?.[1] ?? ""),
  };
}

export function ExploreRestaurantPhoto({ restaurant }: { restaurant: Identity }) {
  const photo = restaurantExplorePhoto(restaurant);
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return null;
  return <span className={styles.explorePhoto}>
    <img src={withPublicBasePath(photo.path)} alt={photo.label + " hos " + restaurant.name} width={1536} height={1024} loading="lazy" decoding="async" onError={() => setFailed(true)} />
    <small>{[photo.label, photo.year, photo.credit, photo.license, "Se kilde i restaurantkortet"].filter(Boolean).join(" · ")}</small>
  </span>;
}

/** Compact identity artwork is decorative: the adjacent restaurant name labels the button. */
export function ExploreRestaurantLogo({ restaurant }: { restaurant: Identity }) {
  const visuals = restaurantVisuals(restaurant);
  const logo = visuals?.logo;
  const [failedLogo, setFailedLogo] = useState<string | null>(null);
  const initials = (restaurant.name.match(/[\p{L}\p{N}]+/gu) ?? []).slice(0, 2)
    .map(word => Array.from(word)[0]).join("").toLocaleUpperCase("nb-NO") || "R";
  return <span className={styles.exploreIdentityArt} aria-hidden="true"
    style={logo && failedLogo !== logo ? { backgroundColor: restaurantCardLogoBackground(visuals) } : undefined}>
    {logo && failedLogo !== logo
      ? <img data-restaurant-list-logo="" src={withPublicBasePath(logo)} alt="" width={64} height={48}
          loading="lazy" decoding="async" onError={() => setFailedLogo(logo)} />
      : <b>{initials}</b>}
  </span>;
}
