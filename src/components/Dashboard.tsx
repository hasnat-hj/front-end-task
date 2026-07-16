"use client";

import { useCallback, useMemo, useState } from "react";
import { Building2, UserRound } from "lucide-react";

import { EmptyState } from "./EmptyState";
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
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  const closeDrawer = useCallback(() => setSelectedPropertyId(null), []);
  const visibleProperties = useMemo(
    () => filterProperties(data.properties, selectedFilter),
    [data.properties, selectedFilter],
  );
  const selectedProperty = useMemo(
    () => data.properties.find((property) => property.id === selectedPropertyId) ?? null,
    [data.properties, selectedPropertyId],
  );
  const firstName = data.owner.name.trim().split(/\s+/)[0] || "there";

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
                onClick={() => setSelectedFilter(filter)}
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
          >
            {visibleProperties.length > 0 ? (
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
                onReset={() => setSelectedFilter("all")}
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
