import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runDoctor } from '../build/doctor.js';

test('doctor reports a missing package.json', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'self-healing-mcp-'));
  try {
    const issues = runDoctor(dir);
    assert.equal(issues.length, 1);
    assert.equal(issues[0].type, 'MISSING_FILE');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('doctor accepts a minimal installed Node project', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'self-healing-mcp-'));
  try {
    fs.writeFileSync(path.join(dir, 'package.json'), '{"name":"demo"}\n');
    fs.writeFileSync(path.join(dir, 'package-lock.json'), '{"lockfileVersion":3}\n');
    fs.mkdirSync(path.join(dir, 'node_modules'));
    assert.deepEqual(runDoctor(dir), []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
