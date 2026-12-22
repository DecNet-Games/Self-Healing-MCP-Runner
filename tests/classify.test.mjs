import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyError } from '../build/classify.js';

test('classifies a missing dependency', () => {
  const result = classifyError("Error: Cannot find module 'react'", '');
  assert.equal(result.type, 'DEPENDENCY_MISSING');
  assert.equal(result.details, 'react');
});

test('classifies a port conflict', () => {
  const result = classifyError('Error: listen EADDRINUSE: address already in use :::3000', '');
  assert.equal(result.type, 'PORT_IN_USE');
});

test('classifies TypeScript compiler errors', () => {
  const result = classifyError('TypeScript error TS2304: Cannot find name foo', '');
  assert.equal(result.type, 'TS_ERROR');
});

test('returns UNKNOWN when no known pattern matches', () => {
  const result = classifyError('something unexpected happened', '');
  assert.equal(result.type, 'UNKNOWN');
});
