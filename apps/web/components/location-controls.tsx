"use client";

import { usePreviewLocale } from "./language-preview";
import { pageText, type PageKey } from "../lib/page-messages";

import type { DishSearchSort } from "@fysen/contracts";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./location-controls.module.css";

interface LocationControlsProps {
  readonly hasLocation: boolean;
  readonly sort: DishSearchSort;
}

function roundedCoordinate(value: number): string {
  return value.toFixed(4);
}

export function LocationControls({ hasLocation, sort }: LocationControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<PageKey | null>(null);
  const [locating, setLocating] = useState(false);

  function navigate(update: (params: URLSearchParams) => void): void {
    const params = new URLSearchParams(searchParams.toString());
    update(params);
    router.push(`${withPublicBasePath("/search")}?${params.toString()}`, { scroll: false });
  }

  function useLocation(): void {
    if (!navigator.geolocation) {
      setStatus("noLocation");
      return;
    }

    setLocating(true);
    setStatus(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        navigate((params) => {
          params.set("lat", roundedCoordinate(position.coords.latitude));
          params.set("lon", roundedCoordinate(position.coords.longitude));
          params.set("sort", "distance");
        });
        setLocating(false);
      },
      (error) => {
        setLocating(false);
        setStatus(
          error.code === error.PERMISSION_DENIED
            ? "denied"
            : "unavailable",
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 8_000,
        maximumAge: 5 * 60_000,
      },
    );
  }

  function setSort(nextSort: DishSearchSort): void {
    navigate((params) => params.set("sort", nextSort));
  }

  function clearLocation(): void {
    navigate((params) => {
      params.delete("lat");
      params.delete("lon");
      params.set("sort", "relevance");
    });
    setStatus(null);
  }

  return <LocationControlsView hasLocation={hasLocation} sort={sort} locating={locating} status={status} onUseLocation={useLocation} onSort={setSort} onClear={clearLocation} />;
}

export function LocationControlsView({hasLocation,sort,locating,status,onUseLocation,onSort,onClear}: LocationControlsProps & {
  readonly locating:boolean;
  readonly status:PageKey|null;
  readonly onUseLocation:()=>void;
  readonly onSort:(sort:DishSearchSort)=>void;
  readonly onClear:()=>void;
}) {
  const locale=usePreviewLocale();
  const t=(key:PageKey)=>pageText(locale,key);
  const controlsClassName = styles.controls ?? "";
  const primaryClassName = styles.primary ?? "";
  const sortGroupClassName = styles.sortGroup ?? "";
  const sortClassName = styles.sort ?? "";
  const sortActiveClassName = styles.sortActive ?? "";
  const clearClassName = styles.clear ?? "";
  const statusClassName = styles.status ?? "";

  return (
    <div className={controlsClassName} aria-label={t("distanceSort")}>
      {!hasLocation ? (
        <button className={primaryClassName} type="button" onClick={onUseLocation} disabled={locating}>
          {locating ? t("locating") : t("useLocation")}
        </button>
      ) : (
        <>
          <span className={styles.locationActive ?? ""}>{t("active")}</span>
          <div className={sortGroupClassName} role="group" aria-label={t("sort")}>
            <button
              className={`${sortClassName} ${sort === "relevance" ? sortActiveClassName : ""}`.trim()}
              type="button"
              onClick={() => onSort("relevance")}
              aria-pressed={sort === "relevance"}
            >
              {t("best")}
            </button>
            <button
              className={`${sortClassName} ${sort === "distance" ? sortActiveClassName : ""}`.trim()}
              type="button"
              onClick={() => onSort("distance")}
              aria-pressed={sort === "distance"}
            >
              {t("nearest")}
            </button>
          </div>
          <button className={clearClassName} type="button" onClick={onClear}>
            {t("clear")}
          </button>
        </>
      )}
      {status ? <p className={statusClassName} role="status">{t(status)}</p> : null}
    </div>
  );
}
