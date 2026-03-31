// baseconv.js — Base conversion utilities

const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';

export function toBase(num, base) {
  if (base < 2 || base > 36) throw new Error('Base must be 2-36');
  if (num === 0) return '0';
  const neg = num < 0;
  num = Math.abs(num);
  let result = '';
  while (num > 0) { result = DIGITS[num % base] + result; num = Math.floor(num / base); }
  return neg ? '-' + result : result;
}

export function fromBase(str, base) {
  if (base < 2 || base > 36) throw new Error('Base must be 2-36');
  const neg = str[0] === '-';
  if (neg) str = str.slice(1);
  let result = 0;
  for (const ch of str.toLowerCase()) {
    const val = DIGITS.indexOf(ch);
    if (val < 0 || val >= base) throw new Error(`Invalid digit '${ch}' for base ${base}`);
    result = result * base + val;
  }
  return neg ? -result : result;
}

export function convert(str, fromBaseNum, toBaseNum) {
  return toBase(fromBase(str, fromBaseNum), toBaseNum);
}

// Convenience
export const toBinary = (n) => toBase(n, 2);
export const toOctal = (n) => toBase(n, 8);
export const toHex = (n) => toBase(n, 16);
export const toBase36 = (n) => toBase(n, 36);

export const fromBinary = (s) => fromBase(s, 2);
export const fromOctal = (s) => fromBase(s, 8);
export const fromHex = (s) => fromBase(s, 16);
export const fromBase36 = (s) => fromBase(s, 36);

// Format with prefix
export function format(num, base) {
  const prefixes = { 2: '0b', 8: '0o', 16: '0x' };
  return (prefixes[base] || '') + toBase(num, base);
}
