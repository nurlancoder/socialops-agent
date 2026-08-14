/**
 * Firestore timestamp-ini ("2026-08-14T...") insan-oxunaqlı nisbi vaxta çevirir.
 * Firestore serverTimestamp-i client-də { _seconds, _nanoseconds } və ya
 * ISO string kimi gələ bilər - hər ikisini idarə edirik.
 */
export function formatRelativeTime(timestamp) {
  if (!timestamp) return "indicə";

  let date;
  if (typeof timestamp === "object" && timestamp._seconds) {
    date = new Date(timestamp._seconds * 1000);
  } else {
    date = new Date(timestamp);
  }

  if (isNaN(date.getTime())) return "indicə";

  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);

  if (diffSec < 10) return "indicə";
  if (diffSec < 60) return `${diffSec} saniyə əvvəl`;
  if (diffMin < 60) return `${diffMin} dəqiqə əvvəl`;
  if (diffHour < 24) return `${diffHour} saat əvvəl`;
  return date.toLocaleDateString("az-AZ", { day: "numeric", month: "short" });
}
