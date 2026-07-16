"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Building2, UserRound } from "lucide-react";

import { EmptyState } from "./EmptyState";
import { PropertyGridSkeleton } from "./LoadingSkeleton";
import { PortfolioSummary } from "./PortfolioSummary";
import { PropertyCard } from "./PropertyCard";
import { PropertyDrawer } from "./PropertyDrawer";
import {
  filterLabels,
  filterProperties,
  type PropertyFilter,
} from "@/lib/onboarding";
import type { DashboardViewModel } from "@/types/onboarding";
import styles from "./Dashboard.module.css";

const filters: PropertyFilter[] = [
  "all",
  "needs_attention",
  "in_progress",
  "live",
  "not_started",
];

const FILTER_LOADING_DELAY_MS = 1000;

interface DashboardProps {
  data: DashboardViewModel;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function Dashboard({ data }: DashboardProps) {
  const [selectedFilter, setSelectedFilter] = useState<PropertyFilter>("all");
  const [loadedFilters, setLoadedFilters] = useState<PropertyFilter[]>(["all"]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  useEffect(() => {
    if (
      data.filterCounts[selectedFilter] === 0 ||
      loadedFilters.includes(selectedFilter)
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setLoadedFilters((currentFilters) => {
        return currentFilters.includes(selectedFilter)
          ? currentFilters
          : [...currentFilters, selectedFilter];
      });
    }, FILTER_LOADING_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [data.filterCounts, loadedFilters, selectedFilter]);

  const closeDrawer = useCallback(() => setSelectedPropertyId(null), []);
  const selectFilter = useCallback(
    (filter: PropertyFilter) => {
      if (filter === selectedFilter) {
        return;
      }

      setSelectedFilter(filter);
    },
    [selectedFilter],
  );
  const visibleProperties = useMemo(
    () => filterProperties(data.properties, selectedFilter),
    [data.properties, selectedFilter],
  );
  const selectedProperty = useMemo(
    () => data.properties.find((property) => property.id === selectedPropertyId) ?? null,
    [data.properties, selectedPropertyId],
  );
  const firstName = data.owner.name.trim().split(/\s+/)[0] || "there";
  const selectedFilterCount = data.filterCounts[selectedFilter];
  const isFilterLoading =
    selectedFilterCount > 0 && !loadedFilters.includes(selectedFilter);
  const skeletonCardCount = selectedFilter === "all"
    ? 6
    : Math.max(3, selectedFilterCount);

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <nav className={styles.topbar} aria-label="Owner dashboard">
          <div className={styles.brand} aria-label="Madestays">
            <span className={styles.brandMark} aria-hidden="true">
              <Building2 size={18} strokeWidth={1.8} />
            </span>
            <span>Madestays</span>
          </div>

          <div className={styles.ownerIdentity}>
            <span className={styles.avatar} aria-hidden="true">
              {getInitials(data.owner.name)}
            </span>
            <span className={styles.ownerName}>{data.owner.name}</span>
          </div>
        </nav>

        <header className={styles.header}>
          <div className={styles.intro}>
            <p className={styles.kicker}>Owner portfolio</p>
            <h1>Welcome back, {firstName}</h1>
            <p>Everything needed to bring your properties to market, in one clear view.</p>
          </div>

          <div className={styles.teamPanel} aria-label="Your portfolio partner">
            <span className={styles.teamIcon} aria-hidden="true">
              <UserRound size={18} />
            </span>
            <span>
              <small>Your portfolio partner</small>
              <strong>{data.owner.accountManager}</strong>
            </span>
          </div>
        </header>

        <PortfolioSummary totals={data.totals} />

        <section className={styles.portfolioSection} aria-labelledby="properties-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Portfolio</p>
              <h2 id="properties-heading">Your properties</h2>
            </div>
            <p aria-live="polite">
              Showing {visibleProperties.length} of {data.properties.length}
            </p>
          </div>

          <div className={styles.toolbar} role="tablist" aria-label="Filter properties by status">
            {filters.map((filter) => (
              <button
                className={selectedFilter === filter ? styles.activeFilter : styles.filterButton}
                id={`filter-${filter}`}
                key={filter}
                type="button"
                role="tab"
                aria-controls="property-list"
                aria-selected={selectedFilter === filter}
                onClick={() => selectFilter(filter)}
              >
                <span>{filterLabels[filter]}</span>
                <strong>{data.filterCounts[filter]}</strong>
              </button>
            ))}
          </div>

          <div
            id="property-list"
            role="tabpanel"
            aria-labelledby={`filter-${selectedFilter}`}
            tabIndex={0}
            className={styles.results}
            aria-busy={isFilterLoading}
          >
            {isFilterLoading ? (
              <PropertyGridSkeleton cardCount={skeletonCardCount} />
            ) : visibleProperties.length > 0 ? (
              <div className={styles.propertyGrid} aria-label="Properties">
                {visibleProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onSelect={setSelectedPropertyId}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                isPortfolioEmpty={data.properties.length === 0}
                onReset={() => selectFilter("all")}
              />
            )}
          </div>
        </section>
      </div>

      {selectedProperty ? (
        <PropertyDrawer property={selectedProperty} onClose={closeDrawer} />
      ) : null}
    </main>
  );
}
