"use client";

import { useCallback, useMemo, useState } from "react";

import { EmptyState } from "./EmptyState";
import { LoadingSkeleton } from "./LoadingSkeleton";
import { PortfolioSummary } from "./PortfolioSummary";
import { PropertyCard } from "./PropertyCard";
import { PropertyDrawer } from "./PropertyDrawer";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import {
  filterLabels,
  filterProperties,
  getFilterCounts,
  getPortfolioTotals,
  type PropertyFilter,
} from "@/lib/onboarding";
import type { Property } from "@/types/onboarding";
import styles from "./Dashboard.module.css";

const filters: PropertyFilter[] = [
  "all",
  "needs_attention",
  "in_progress",
  "live",
  "not_started",
];

export function Dashboard() {
  const { data, isLoading } = useOnboardingData();
  const [selectedFilter, setSelectedFilter] = useState<PropertyFilter>("all");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const closeDrawer = useCallback(() => setSelectedProperty(null), []);

  const totals = useMemo(() => (data ? getPortfolioTotals(data) : null), [data]);
  const counts = useMemo(() => (data ? getFilterCounts(data) : null), [data]);
  const visibleProperties = useMemo(
    () => (data ? filterProperties(data, selectedFilter) : []),
    [data, selectedFilter],
  );

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Madestays owner dashboard</p>
            <h1>Welcome back, {data?.owner.name.split(" ")[0] ?? "Charlotte"}</h1>
            <p>Track your properties as they move through the Madestays onboarding process.</p>
          </div>
          <div className={styles.teamPanel} aria-label="Your onboarding team">
            <span>Your onboarding team</span>
            <strong>{data?.owner.accountManager ?? "Madestays Onboarding Team"}</strong>
          </div>
        </header>

        {isLoading || !data || !totals || !counts ? (
          <LoadingSkeleton />
        ) : (
          <>
            <PortfolioSummary totals={totals} />

            <section className={styles.toolbar} aria-label="Property filters">
              {filters.map((filter) => (
                <button
                  className={selectedFilter === filter ? styles.activeFilter : styles.filterButton}
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  aria-pressed={selectedFilter === filter}
                >
                  <span>{filterLabels[filter]}</span>
                  <strong>{counts[filter]}</strong>
                </button>
              ))}
            </section>

            {visibleProperties.length > 0 ? (
              <section className={styles.propertyGrid} aria-label="Properties">
                {visibleProperties.map((property) => (
                  <PropertyCard
                    definitions={data.onboardingStepDefinitions}
                    key={property.id}
                    property={property}
                    onSelect={setSelectedProperty}
                  />
                ))}
              </section>
            ) : (
              <EmptyState onReset={() => setSelectedFilter("all")} />
            )}
          </>
        )}
      </div>

      {data && selectedProperty ? (
        <PropertyDrawer
          definitions={data.onboardingStepDefinitions}
          property={selectedProperty}
          onClose={closeDrawer}
        />
      ) : null}
    </main>
  );
}
