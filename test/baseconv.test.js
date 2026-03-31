import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { toBase, fromBase, convert, toBinary, toOctal, toHex, toBase36, fromBinary, fromHex, format } from '../src/index.js';

describe('toBase', () => {
  it('should convert to binary', () => assert.equal(toBinary(42), '101010'));
  it('should convert to octal', () => assert.equal(toOctal(42), '52'));
  it('should convert to hex', () => assert.equal(toHex(255), 'ff'));
  it('should convert to base36', () => assert.equal(toBase36(35), 'z'));
  it('should handle zero', () => assert.equal(toBase(0, 2), '0'));
  it('should handle negative', () => assert.equal(toBinary(-5), '-101'));
});

describe('fromBase', () => {
  it('should parse binary', () => assert.equal(fromBinary('101010'), 42));
  it('should parse hex', () => assert.equal(fromHex('ff'), 255));
  it('should parse negative', () => assert.equal(fromBinary('-101'), -5));
  it('should reject invalid digit', () => assert.throws(() => fromBase('2', 2)));
});

describe('convert', () => {
  it('should convert between bases', () => assert.equal(convert('ff', 16, 2), '11111111'));
  it('should roundtrip', () => assert.equal(convert(convert('42', 10, 16), 16, 10), '42'));
});

describe('format', () => {
  it('should add binary prefix', () => assert.equal(format(5, 2), '0b101'));
  it('should add hex prefix', () => assert.equal(format(255, 16), '0xff'));
  it('should add octal prefix', () => assert.equal(format(8, 8), '0o10'));
});

describe('Edge cases', () => {
  it('should reject base < 2', () => assert.throws(() => toBase(5, 1)));
  it('should reject base > 36', () => assert.throws(() => toBase(5, 37)));
});
