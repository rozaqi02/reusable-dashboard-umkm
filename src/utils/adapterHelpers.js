


export function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}


export function buildDayBuckets(daysWindow, fromISO, dateLocale) {
  const start = new Date(fromISO);
  return Array.from({ length: daysWindow }).map((_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return {
      dateKey: day.toISOString().slice(0, 10),
      label: day.toLocaleDateString(dateLocale, {
        day: "2-digit",
        month: "short",
      }),
      count: 0,
      revenue: 0,
      pendingCount: 0,
    };
  });
}


export function sortMapEntries(map, direction) {
  return Array.from(map.entries()).sort((a, b) =>
    direction === "asc" ? a[1] - b[1] : b[1] - a[1]
  );
}
