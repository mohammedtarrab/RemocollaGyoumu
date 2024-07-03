/** Darkens a given hex color by a specified percentage. */
export function darkenColor(hexColor: string, percent: number): string {
  // Ensure the percent is between 0 and 100
  percent = Math.min(100, Math.max(0, percent));

  // Convert hex to RGB
  let r = parseInt(hexColor.slice(1, 3), 16);
  let g = parseInt(hexColor.slice(3, 5), 16);
  let b = parseInt(hexColor.slice(5, 7), 16);

  // Calculate darkened values
  r = Math.round((r * (100 - percent)) / 100);
  g = Math.round((g * (100 - percent)) / 100);
  b = Math.round((b * (100 - percent)) / 100);

  // Convert back to hex
  const darkenedColor = '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);

  return darkenedColor;
}
