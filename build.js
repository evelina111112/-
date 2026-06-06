#!/usr/bin/env node
// scripts/build.js — сборка Expo Web для SWEB
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const root = path.resolve(__dirname, '..');

console.log('Building Expo Web...');

try {
  execSync('npx expo export --platform web --output-dir dist', {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production',
    },
  });
  console.log('Build complete → dist/');
} catch (err) {
  console.error('Build failed:', err.message);
  process.exit(1);
}
