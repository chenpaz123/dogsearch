// Returns "DD/MM/YYYY" for a real calendar date (31/02 is refused), else null. The server expects exactly this format.
export function checkTypedDate(text) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!m) return null;
  const [day, month, year] = [m[1], m[2], m[3]].map(Number);
  const d = new Date(year, month - 1, day);
  const real = year >= 1000 && d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
  return real ? m[0] : null;
}
