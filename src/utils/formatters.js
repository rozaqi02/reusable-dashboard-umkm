export function formatIDR(value) {
  try {
    return (Number(value) || 0).toLocaleString("id-ID");
  } catch (_error) {
    return String(value ?? 0);
  }
}

export function shortId(value, length = 8) {
  if (!value) return "-";
  return String(value).slice(0, length);
}

export function formatDate(value, locale) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString(locale);
}
