import { useEffect, useState } from "react";

/**
 * useRealtimeUpdate — Custom hook untuk mengelola subscription live update
 * melalui mekanisme Supabase Realtime (Postgres Changes).
 *
 * Hook ini mengabstraksikan logika subscription dan debounce sehingga dapat
 * digunakan secara independen oleh consumer yang membutuhkan live update
 * tanpa menggunakan useReusableDashboard secara penuh.
 *
 * @param {object}   params
 * @param {object}   params.dataSource  - Objek data source yang mengimplementasikan
 *                                        `subscribeLiveUpdate(callback): unsubscribeFn`.
 * @param {Function} params.onUpdate    - Callback yang dipanggil saat ada perubahan data.
 *                                        Dipanggil setelah debounce selesai.
 * @param {number}   [params.debounceMs=350] - Durasi debounce dalam milidetik.
 *
 * @returns {{ liveUpdateEnabled: boolean }} State apakah live update aktif.
 *
 * @example
 * const { liveUpdateEnabled } = useRealtimeUpdate({
 *   dataSource,
 *   onUpdate: () => refresh({ silent: true }),
 * });
 */
export function useRealtimeUpdate({ dataSource, onUpdate, debounceMs = 350 }) {
  const [liveUpdateEnabled, setLiveUpdateEnabled] = useState(false);

  useEffect(() => {
    if (!dataSource?.subscribeLiveUpdate) return undefined;

    let debounceId;
    setLiveUpdateEnabled(true);

    const unsubscribe = dataSource.subscribeLiveUpdate(() => {
      clearTimeout(debounceId);
      debounceId = setTimeout(() => {
        onUpdate?.();
      }, debounceMs);
    });

    return () => {
      clearTimeout(debounceId);
      setLiveUpdateEnabled(false);
      unsubscribe?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataSource, debounceMs]);
  // Note: onUpdate sengaja tidak dimasukkan dependency array untuk menghindari
  // re-subscribe yang tidak perlu saat parent re-render. Consumer harus
  // memoize callback-nya dengan useCallback jika ingin reaktivitas penuh.

  return { liveUpdateEnabled };
}
