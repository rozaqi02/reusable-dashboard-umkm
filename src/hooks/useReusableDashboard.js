import { useCallback, useEffect, useMemo, useState } from "react";
import { createDefaultFilters, resolveDateRange } from "../utils/dateRange.js";
import { useRealtimeUpdate } from "./useRealtimeUpdate.js";

export function useReusableDashboard({
  config,
  dataSource,
  adapter,
  createEmptyState,
  languageCode,
  dateLocale,
  labels,
}) {
  const [filters, setFilters] = useState(() =>
    createDefaultFilters(config?.defaultFilters)
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null);
  const [data, setData] = useState(() => createEmptyState());


  const range = useMemo(
    () =>
      resolveDateRange({
        daysPreset: filters.daysPreset,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo,
      }),
    [filters.daysPreset, filters.dateFrom, filters.dateTo]
  );

  const refresh = useCallback(
    async ({ silent = false } = {}) => {
      if (!dataSource?.fetchDashboardSnapshot) return;

      if (!silent) {
        setLoading(true);
        setError("");
      }

      try {
        const raw = await dataSource.fetchDashboardSnapshot({
          fromISO: range.fromISO,
          toISO: range.toISO,
          audience: filters.audience,
          statusScope: filters.statusScope,
          languageCode,
        });

        const adapted = adapter({
          raw,
          filters,
          range,
          dateLocale,
          languageCode,
          labels,
        });

        setData(adapted);
        setLastUpdatedAt(new Date());
        if (!silent) setError("");
      } catch (loadError) {
        console.error(loadError);
        if (!silent) {
          setError(labels.loadFailed);
          setData(createEmptyState());
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [
      dataSource,
      range,
      filters,
      languageCode,
      adapter,
      dateLocale,
      labels,
      createEmptyState,
    ]
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  const { liveUpdateEnabled } = useRealtimeUpdate({
    dataSource,
    onUpdate: () => refresh({ silent: true }),
  });

  const updateFilter = useCallback((field, value) => {
    setFilters((current) => ({
      ...current,
      [field]: value,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(createDefaultFilters(config?.defaultFilters));
  }, [config?.defaultFilters]);

  return {
    filters,
    updateFilter,
    resetFilters,
    loading,
    error,
    data,
    refresh,
    range,
    liveUpdateEnabled,
    lastUpdatedAt,
  };
}
