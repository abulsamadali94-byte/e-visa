/**
 * Turns user input into a canonical serial number.
 * "1" -> "DEMO-0001", " demo-0002 " -> "DEMO-0002".
 * Returns null when the input is not a plausible serial.
 */
export function normalizeSerial(input) {
  if (typeof input !== 'string') return null;
  let value = input.trim().toUpperCase().replace(/\s+/g, '');
  if (/^\d{1,4}$/.test(value)) value = `DEMO-${value.padStart(4, '0')}`;
  return /^[A-Z0-9-]{3,32}$/.test(value) ? value : null;
}
